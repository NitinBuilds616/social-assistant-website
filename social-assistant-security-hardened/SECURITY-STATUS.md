# Social Assistant security status

## Repository controls added
- Owner-only Firestore profile and snapshot access rules.
- Field/type/length validation for profile, snapshots and deletion requests.
- Deletion-request creation and fresh-authentication-only cancellation rules.
- Client-side signup guidance for an 8-character mixed-case numeric password.
- Email verification required by the website before password login proceeds.
- Password reset response avoids confirming whether an email address has an account.
- YouTube recent-video display filters to `privacyStatus == public`.
- Firestore rules unit-test harness, Dependabot configuration and CI syntax checks.
- Security reporting policy and `/.well-known/security.txt`.

## Not yet verified / requires operator action
- Firebase Console password policy, email enumeration protection, authorized domains and App Check.
- Google API key and OAuth client restrictions.
- Publishing Firestore rules and passing emulator tests in the operator's environment.
- Actual deletion backend. Requests are recorded but deletion is not automated.
- Production response security headers; GitHub Pages cannot configure arbitrary headers.
- Live browser, Firebase Auth, Firestore and YouTube OAuth end-to-end tests.

**Status:** Security improvements implemented in repository; production security verification is pending. This is not a certification or guarantee of complete security.
