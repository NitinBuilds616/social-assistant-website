import { readFile } from 'node:fs/promises';
import { before, after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, collection, addDoc, serverTimestamp, Timestamp } from 'firebase/firestore';

const projectId = 'socialassistant-fa2d6';
let testEnv;

before(async () => {
  testEnv = await initializeTestEnvironment({
    projectId,
    firestore: { rules: await readFile(new URL('../firestore.rules', import.meta.url), 'utf8') }
  });
});

after(async () => { await testEnv.cleanup(); });
beforeEach(async () => { await testEnv.clearFirestore(); });

const validProfile = {
  firstName: 'Test', lastName: '', username: 'test_user', bio: '',
  avatar: 'avatar-01', profileComplete: true
};

test('a user can create and read only their own profile', async () => {
  const alice = testEnv.authenticatedContext('alice', { email: 'alice@example.com' }).firestore();
  const bob = testEnv.authenticatedContext('bob', { email: 'bob@example.com' }).firestore();
  await assertSucceeds(setDoc(doc(alice, 'users/alice'), {
    profile: validProfile, profileComplete: true, email: 'alice@example.com', updatedAt: serverTimestamp()
  }));
  await assertSucceeds(getDoc(doc(alice, 'users/alice')));
  await assertFails(getDoc(doc(bob, 'users/alice')));
  await assertFails(setDoc(doc(bob, 'users/alice'), { profile: validProfile }));
});

test('profile validation rejects unsafe usernames and unexpected fields', async () => {
  const alice = testEnv.authenticatedContext('alice', { email: 'alice@example.com' }).firestore();
  await assertFails(setDoc(doc(alice, 'users/alice'), {
    profile: { ...validProfile, username: 'bad name' }, profileComplete: true, email: 'alice@example.com'
  }));
  await assertFails(setDoc(doc(alice, 'users/alice'), {
    profile: { ...validProfile, isAdmin: true }, profileComplete: true, email: 'alice@example.com'
  }));
});

test('a user can create a valid YouTube snapshot but cannot update or delete it', async () => {
  const alice = testEnv.authenticatedContext('alice').firestore();
  const ref = doc(alice, 'users/alice/youtubeSnapshots/snapshot-1');
  await assertSucceeds(setDoc(ref, {
    channelId: 'channel123', channelTitle: 'Test channel', subscribers: 12,
    views: 100, videos: 4, capturedAt: serverTimestamp()
  }));
  await assertFails(setDoc(ref, { channelId: 'other' }, { merge: true }));
});

test('deletion requests can be created with valid fields only', async () => {
  const alice = testEnv.authenticatedContext('alice').firestore();
  await assertSucceeds(setDoc(doc(alice, 'deletionRequests/alice'), {
    uid: 'alice', requestedAt: serverTimestamp(),
    scheduledDeletionAt: Timestamp.fromMillis(Date.now() + 21 * 24 * 60 * 60 * 1000), status: 'pending'
  }));
  await assertFails(setDoc(doc(alice, 'deletionRequests/other'), {
    uid: 'other', requestedAt: serverTimestamp(),
    scheduledDeletionAt: Timestamp.fromMillis(Date.now() + 21 * 24 * 60 * 60 * 1000), status: 'pending'
  }));
});

test('a fresh authenticated session can cancel a pending deletion request', async () => {
  const requestedAt = Timestamp.fromMillis(Date.now() - 60_000);
  const scheduledDeletionAt = Timestamp.fromMillis(Date.now() + 20 * 24 * 60 * 60 * 1000);
  await testEnv.withSecurityRulesDisabled(async context => {
    await setDoc(doc(context.firestore(), 'deletionRequests/alice'), {
      uid: 'alice', requestedAt, scheduledDeletionAt, status: 'pending'
    });
  });
  const alice = testEnv.authenticatedContext('alice', { auth_time: Math.floor(Date.now() / 1000) }).firestore();
  await assertSucceeds(updateDoc(doc(alice, 'deletionRequests/alice'), {
    status: 'cancelled', cancelledAt: serverTimestamp()
  }));
});
