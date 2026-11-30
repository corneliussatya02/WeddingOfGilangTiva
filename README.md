# The Wedding of Gilang & Tiva

Static single-page digital wedding invitation converted from Canva with personalized guest links (`?to=Guest+Name`), WhatsApp RSVP, 1-tap bank account & address copy, and a built-in guest list link generator.

No build step or framework is required. Serve the folder over any local HTTP server (do not open `index.html` directly via `file://`, because browsers block local module scripts and iframes on `file://`).

## Project Files

- `index.html` — Main wedding invitation page (supports `?to=Guest+Name`, `?tamu=`, or `?guest=`).
- `share.html` — Guest list link generator for creating personalized links and WhatsApp messages.
- `rsvp-widget.html` — Embedded RSVP form (opens WhatsApp with the guest's response).
- `_assets/` — Self-hosted Canva illustrations, WebP/MP4 animations, fonts, CSS, and JS runtime.

## Run Locally

Pick any one of these options from inside the project folder:

### Option 1: Python 3 (Recommended — built into macOS & Linux)

```bash
python3 -m http.server 8088 --bind 127.0.0.1
```

On Windows:

```powershell
py -m http.server 8088 --bind 127.0.0.1
```

### Option 2: Node.js (`npx`)

```bash
npx serve -l 8088 .
```

### Option 3: VS Code Live Server

1. Open this folder in VS Code.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`).
3. Right-click `index.html` → **Open with Live Server**.

### Local Preview URLs

- Invitation with sample guest: `http://127.0.0.1:8088/?to=Budi+Santoso`
- Guest link generator: `http://127.0.0.1:8088/share.html`

## Share Temporarily from Local (Cloudflare Tunnel)

While your local server is running on port `8088`, expose it with a temporary public HTTPS link:

```bash
cloudflared tunnel --url http://127.0.0.1:8088
```

Copy the generated `https://<random>.trycloudflare.com` URL and append `/?to=Nama+Tamu` (or `/share.html`).

## Deploy Permanently (Free on Cloudflare Pages)

### Direct Upload (No CLI needed)

1. Open Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**.
2. Drag and drop this project folder.
3. Click **Deploy site**.

### CLI (`wrangler`)

```bash
npx wrangler pages deploy . --project-name gilangtiva
```

## Before Sending to Guests

1. **Set RSVP WhatsApp number:** Open `rsvp-widget.html` and set `RSVP_WA_NUMBER` (international format without `+`, e.g. `'6281234567890'`).
2. **Generate guest links:** Open `/share.html` on your hosted URL, paste your guest list (one per line, optional `, 0812...` phone number), and send directly via WhatsApp.
