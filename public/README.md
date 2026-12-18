# social-assistant-website
Official website for Social Assistant iOS app

## Security checklist (do once)
1. Google Cloud Console > APIs & Services > Credentials: restrict the Firebase API key to your website domain (HTTP referrers) and the OAuth client to your authorized JavaScript origins.
2. Firebase Console > Firestore > Rules: publish `firestore.rules`.
3. Firebase Console > Authentication > Settings: keep authorized domains to your real domains only.
4. Enable Firebase App Check (reCAPTCHA) for extra abuse protection.
5. If you host on a platform that allows headers, also send `X-Content-Type-Options: nosniff` and `frame-ancestors 'none'` (meta tags cannot set these).
