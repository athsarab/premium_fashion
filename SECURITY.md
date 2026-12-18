# Security notes

## What this app protects

- HTML responses receive a per-request nonce-based Content Security Policy and standard browser security headers.
- Next.js version disclosure is disabled.
- Production browser source maps are disabled.
- Production builds now fail on TypeScript errors instead of publishing an unchecked build.
- The cart is stored in browser `localStorage` only. It contains product names and quantities, not passwords, payment details, or customer records.
- Authentication and profiles are handled by Supabase. Passwords are never stored by this application; profile rows have Row Level Security policies, per-user access checks, and length constraints.

## Sessions and cookies

Supabase Auth manages account sessions using its SSR cookie integration; the application does not put auth tokens in `localStorage`. The cart remains in `localStorage` and is not an authoritative order or price record. This storefront has no custom API routes, checkout API, file uploads, or webhook handlers.

When checkout or other state-changing server endpoints are added:

```text
HttpOnly; Secure; SameSite=Lax; Path=/
```

Use a maintained provider such as Supabase Auth or the payment provider's hosted checkout rather than implementing password storage or payment handling in the browser. Validate prices, stock, quantities, and order ownership again on the server; never trust values submitted by the cart UI.

## Controls owned by providers

Supabase handles password hashing and authentication abuse limits. Configure appropriate Auth rate limits, password requirements, and allowed OAuth redirect URLs in the Supabase project dashboard; this frontend cannot enforce those settings. The public anon key is expected in the client and must only be used with RLS enabled. Never put a Supabase service-role key or other secret in a `NEXT_PUBLIC_` variable.

## Deployment checklist

1. Keep the canonical HTTPS origin in `lib/seo.ts` aligned with the production domain.
2. Serve the site behind HTTPS and keep the HSTS header enabled.
3. Configure Supabase Auth's production callback URLs, allowed redirects, password requirements, and rate limits.
4. Keep payment processing on a PCI-compliant hosted provider.
5. Add server-side validation, authorization, rate limiting, and CSRF protections to any state-changing endpoints when they are introduced.