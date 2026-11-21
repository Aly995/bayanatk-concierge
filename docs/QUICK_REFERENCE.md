# Quick reference

## Links (demo)

| What | Link |
|------|------|
| Hotel website | https://demo.bayanatk.com/site/demo-madinah/en (Arabic: `/ar`) |
| Guest chat | https://demo.bayanatk.com/h/demo-madinah |
| Staff inbox | https://demo.bayanatk.com/dashboard/demo-madinah?key=STAFF_ACCESS_KEY |
| Privacy notice | https://demo.bayanatk.com/h/demo-madinah/privacy |

For another hotel, replace `demo-madinah` with its slug.

## Commands

| Command | Use it to |
|---------|-----------|
| `npm run dev` | Run the app on your computer (demo mode, no keys needed) |
| `npm test` / `npm run typecheck` / `npm run build` | Check everything before a push |
| `npm run images:optimize` | Turn photos in `public/images/originals/` into web sizes |
| `npm run seed:site` | Write `supabase/seed_site.sql` from the demo content |
| `npm run site:check -- <file>-site.json` | Check a real hotel's content and write its SQL |
| `npm run cf:preview` | Try the Cloudflare build locally |

Push to `main` on GitHub to deploy. Run content SQL in the Supabase SQL editor.

## Where is what

| To change | Open |
|-----------|------|
| AI facts | Supabase `knowledge_items` (demo replies: `src/lib/ai/mock.ts`) |
| AI behaviour rules | `src/lib/ai/prompt.ts` |
| Demo website content | `src/data/demo-site.ts` |
| Demo photos | `src/data/demo-images.ts`, files in `public/images/` |
| Content fields | `src/lib/site/schema.ts` |
| Colours, fonts, spacing defaults | `src/app/globals.css` |
| Website wording | `src/lib/site/strings.ts` |
| Chat wording and suggested questions | `src/components/GuestChat.tsx`, `src/lib/chat/chips.ts` |
| Staff inbox | `src/components/StaffInbox.tsx`, `src/components/inbox/` |
| Settings and secrets | Cloudflare: Worker, Settings, Variables and Secrets |
| New hotel | `workspaces/hotel-onboarding/` |

Full guide: [CUSTOMISE.md](CUSTOMISE.md). Design detail: `references/design-system.md`.
Deploy setup: [DEPLOY.md](DEPLOY.md). Pilot checklist: [PILOT.md](PILOT.md).
