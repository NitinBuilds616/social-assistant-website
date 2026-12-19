# Firebase Console security checklist

These settings are project-side controls; a repository file cannot switch them on.

1. **Authentication > Settings**
   - Enable email/password only if that is the intended sign-in method.
   - Enable email enumeration protection.
   - Configure the password policy to require at least 8 characters, uppercase, lowercase and a numeric character (match the signup UI).
   - Keep authorized domains limited to the production GitHub Pages domain and any explicitly used test domain.
   - Configure the email verification template and confirm sender/domain settings.
2. **Firestore > Rules**
   - Publish the repository's `firestore.rules` using Firebase Console or `firebase deploy --only firestore:rules`.
   - Run `npm install` then `npm run test:rules` before production deployment.
3. **Google Cloud > APIs & Services > Credentials**
   - Restrict the browser API key by HTTP referrer to the exact production origin/path pattern and restrict APIs to only those required.
   - Restrict the OAuth web client to exact authorized JavaScript origins and redirect URIs actually used.
   - Never place OAuth client secrets or service-account keys in this repository.
4. **App Check**
   - Register the web app in Firebase App Check and configure reCAPTCHA Enterprise or the currently supported provider.
   - Monitor metrics first, then enforce for supported Firebase services after confirming legitimate traffic works.
5. **Account deletion**
   - This project currently records a deletion request only. It does not automatically delete Firebase Auth users or related Firestore data.
   - Do not describe requests as automatically scheduled/deleted until a trusted backend deletion worker is deployed and tested. Scheduled Cloud Functions may require a billing-enabled Firebase/Google Cloud plan.
6. **Hosting headers**
   - GitHub Pages does not provide arbitrary custom response headers. If stronger headers (CSP, HSTS, frame protections, Permissions-Policy) are required, serve through a host/CDN that supports response-header configuration and test the deployed response.

Do not mark the site as security-certified based only on these files. Verify the live project configuration and deployment.
