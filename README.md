# ShortlistOps landing page

One-page Next.js + Tailwind marketing site for ShortlistOps.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000

## Configure links

Edit `lib/config.ts`:
- `CALENDLY_URL` sets the primary CTA booking URL.
- `PILOT_PDF_URL` sets the secondary CTA link.

## Replace the pilot PDF

- Replace `public/pilot-outline.pdf` with your final file.
- Keep the filename the same, or update `PILOT_PDF_URL` in `lib/config.ts`.

## Deploy to Vercel

1. Push repository to GitHub.
2. In Vercel, import the repo.
3. Framework preset should auto-detect as **Next.js**.
4. Build command: `npm run build` (default).
5. Output: `.next` (default).
6. Deploy.

## Contact form

The form submits to `/api/contact` and performs basic payload validation before logging payloads to the server console. Valid requests return `{ ok: true }`; invalid payloads return HTTP 400. For production, replace console logging with your email/CRM pipeline.
