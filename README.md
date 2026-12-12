# KachraKhata UI

Frontend for KachraKhata: pickups, client billing, worker salary and SWM Rules 2026 compliance for waste collection businesses.

## Layout

| Folder | What it holds |
| --- | --- |
| `landing/` | Early-access landing page (one static `index.html`, English with a Hindi switch) |
| `assets/brand/` | Logo files: mark, light and dark wordmarks, 1080px Instagram PNG |
| `scripts/leads-sheet.gs` | Google Apps Script that saves form sign-ups to the leads sheet |
| `apps/` | Reserved for the future web app (and microfrontends, if used) |

The backend and API will live in a separate repository.

## Landing page settings

At the top of the script in `landing/index.html`:

- `whatsapp`: number that sign-ups are sent to on WhatsApp
- `endpoint`: Google Apps Script web app URL; when set, each sign-up is also saved to the leads sheet

## Hosting

The repository is private. To publish the landing page with GitHub Pages, set Pages' source to **GitHub Actions** and run the **Deploy landing page** workflow. GitHub Pages on a free plan needs the repository to be public.
