# Social Assistant website

Official website for Social Assistant.

## Local security tests

1. Install Node.js 22 or newer.
2. Run `npm install` in the repository root.
3. Run `npm run test:rules` to start the Firestore emulator and execute the Firestore Rules tests.
4. Review `FIREBASE-CONSOLE-CHECKLIST.md` and complete each project-side setting manually.

## Deploy Firestore Rules

Install Firebase CLI, authenticate with the project owner account, then run:

```sh
firebase deploy --only firestore:rules
```

The GitHub Pages website deployment remains separate from Firebase Rules deployment.

## Important limitations

- Browser Firebase config and OAuth client ID are public identifiers. Restrict them in Google Cloud Console; do not treat them as passwords.
- Account deletion requests are recorded only. No scheduled backend deletion worker is included.
- GitHub Pages does not support arbitrary custom HTTP response headers.
- See `SECURITY-STATUS.md` before describing the site as verified or secure.
