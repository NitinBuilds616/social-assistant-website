# Recommended production response headers

GitHub Pages does not let repository owners set arbitrary HTTP response headers. The CSP meta tag in `index.html` is only a partial fallback; notably, `frame-ancestors` and HSTS must be delivered as HTTP headers. If the site is later served through Cloudflare or another CDN that supports response-header rules, configure and test headers there.

Suggested starting policy (test in report-only mode first and adjust for the exact Google/Firebase flows used):

```text
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; upgrade-insecure-requests
```

The full CSP must explicitly allow the required Google Identity Services, Firebase, YouTube API, fonts, image and video origins. Do not copy the abbreviated policy above directly into production without browser testing; it will block some existing features.
