<div align="center">

# GFONSECA Password

**Strong passwords, generated in your browser.**

Random, high-entropy passwords that never leave your machine — generated with `crypto.getRandomValues`, scored in bits of entropy, copied with one click.

[**Open password.gfonseca.site**](https://password.gfonseca.site)

[![CI](https://github.com/guizeira/password/actions/workflows/ci.yml/badge.svg)](https://github.com/guizeira/password/actions/workflows/ci.yml)
[![Security](https://github.com/guizeira/password/actions/workflows/security.yml/badge.svg)](https://github.com/guizeira/password/actions/workflows/security.yml)

</div>

## Why

Every "online password generator" asks you to trust that it isn't logging what it hands you. This one doesn't need your trust: the page is **static HTML**, there is **no backend**, and the password is built in your browser with the operating system's cryptographic RNG.

Open the page, close your tab — nothing is recorded, anywhere.

## Features

- **6 to 64 characters** with a live entropy meter (weak → excellent)
- **Toggles** for lowercase, uppercase, digits and symbols — with at least one guaranteed per set
- **No-ambiguous mode** removes `0 O 1 l I | \` ' "` for passwords you have to read out loud
- **One-click copy** via `navigator.clipboard` with a fallback for older browsers
- **Mobile-first layout**: passwords wrap across lines (no horizontal scroll), the copy button is full-width under the field with a green "Copied!" confirmation
- **Light and dark themes**, saved per browser
- **No JS dependencies**, no analytics, no fonts from a third party
- **CSP enforced**: `script-src 'self'`, `style-src 'self'` — nothing loads from outside the server

## How it works

```
your browser                        this server
─────────────                       ───────────
crypto.getRandomValues()  ─────X    nothing to log
build password                      static HTML
show entropy bits                   static CSS/JS
clipboard.writeText()               no backend
```

The server only serves five static files behind nginx. No form submissions, no fetches, no database.

## Run it yourself

```bash
docker compose up -d
```

Requires the external network `prod_app_network` (created by `vps-edge`) and a `.env` next to the compose file with `DOMAIN` set.

Or just open `index.html` locally — it works without any server.

## Project layout

```
password/
├── index.html
├── static/
│   ├── style.v3.css      # Design system shared with the suite
│   ├── theme.js          # Light/dark toggle
│   ├── generator.v3.js   # Build + entropy + copy, zero deps
│   └── fonts/            # Plus Jakarta Sans + JetBrains Mono (subsetted)
├── Dockerfile
├── nginx.conf
└── docker-compose.yml
```

## Part of the suite

Shares the design system with [Pastebin](https://paste.gfonseca.site), [Security Dashboard](https://security.gfonseca.site), [Hook](https://hook.gfonseca.site) and [Tunnel](https://tunnel.gfonseca.site) — all listed at [apps.gfonseca.site](https://apps.gfonseca.site).

## License

[MIT](LICENSE).

---

Made by [Guilherme Fonseca](https://gfonseca.site).
