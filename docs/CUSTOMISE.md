# Customising Bayanatk Concierge

Most changes are content, not code. Edit the hotel's facts or website content, load it into
Supabase, and the live site changes straight away. Code changes (wording, layout, default
colours, fonts) go live a few minutes after you push to GitHub.

Staff (inbox, requests, bookings, report) have their own bilingual guide: the shareable
document "Bayanatk Concierge Staff Guide / دليل الموظفين". One-page cheat sheet:
[QUICK_REFERENCE.md](QUICK_REFERENCE.md).

## How a change reaches the live site

| You change | Where | Goes live when |
|------------|-------|----------------|
| A fact the AI answers from | Supabase table `knowledge_items` | You save the row |
| Website content (rooms, prices, offers, FAQ, colours, which photo) | Demo: `src/data/demo-site.ts`, `src/data/demo-images.ts`. Real hotel: its `<slug>-site.json` | You run the generated SQL in the Supabase SQL editor |
| Photo files | `public/images/` (WebP, made by `npm run images:optimize`) | You commit and push |
| Wording, layout, fonts, default colours | `src/` | You commit and push to `main` (Cloudflare rebuilds) |
| Settings and secrets | Cloudflare: Worker, Settings, Variables and Secrets | You save there |

Before every push: `npm test`, `npm run typecheck`, `npm run build`. They catch most mistakes
before Cloudflare does.

## 1. Change photos

1. Put the original in `public/images/originals/` with a lowercase name using hyphens, for
   example `room-quad.jpg`. Originals are not committed to git (size and licences).
2. Run `npm run images:optimize`. It writes `room-quad-640.webp`, `-1280.webp` and
   `-1920.webp` in `public/images/`.
3. Point the content at it:
   - Demo hotel: in `src/data/demo-images.ts`, replace `null` with
     `photo("room-quad", { en: "...", ar: "..." })`.
   - Real hotel: set `"photo": { "src": "/images/room-quad", "alt": { "en": "...", "ar": "..." } }`
     on the room (or `heroPhoto` for the hero, or `photo` on a facility).
4. If the subject is off-centre, add a focus point in percent from the left and top, for
   example `{ "x": 100, "y": 50 }` keeps the right edge in view. The hero and rooms are
   cropped to portrait arches, so wide photos need this.
5. Load the content (section 3) and commit the WebP files.

Rules:
- Alt text in both languages describes what the photo shows, not what you want it to say.
- Only photos the hotel owns or has a licence for. Never a watermarked stock preview, and
  never crop a watermark out.
- Facilities show as a two-column list until every facility has a photo; then they switch to
  photo rows.

## 2. Change what the AI knows

The AI answers only from the hotel's facts. A question the facts don't answer goes to staff.

**Where the facts live:** Supabase, Table Editor, `knowledge_items`. Each row is one topic for
one hotel (`hotel_id`), with up to 2000 characters of `content`.

**How to write a fact:**
- One topic per row: `breakfast`, `airport`, `late-checkout`, `wifi`, `parking`...
- Plain English with exact numbers: prices in SAR, times in 24-hour format, conditions and
  how far ahead to book. The AI translates for the guest.
- Good: "Airport transfer costs SAR 120 per car (up to 4 guests). Free for direct stays of
  3 nights or more. Book at least 3 hours ahead."
- Bad: "We offer great airport transfers at good prices."

**Test it:** ask the question in the guest chat, in Arabic and English.

**Demo mode:** while no `ANTHROPIC_API_KEY` is set, replies come from the offline assistant.
For the demo hotel it uses fixed answers in `src/lib/ai/mock.ts` (object `T`, five languages),
so a changed fact must be changed there too. Other hotels get their facts back in English.
With the key set, the real AI reads `knowledge_items` directly.

**Behaviour rules** (how the AI answers, when it passes to staff) are in
`src/lib/ai/prompt.ts`. Change rules there; never put prices or times in the rules.

## 3. Change website content

| What | Field |
|------|-------|
| Hotel name | Supabase table `hotels` (`name`, `name_ar`), not the site content |
| Colours | `brand`: `surface` (about 60% of the page), `primary` (30%), `accent` (10%, buttons only), `ink` (text) |
| Hero headline, welcome text | `tagline`, `intro`, `welcomeTitle` |
| Ticks under the headline | `perks` (1 to 6, things the hotel controls) |
| Walk time, gate, address, map pin, airport and train distance | `location` |
| Rooms | `rooms`: `name`, `description`, `sizeSqm`, `maxGuests`, `beds`, `view` (`haram`, `city`, `courtyard`), `fromPrice` (SAR per night before tax), `features`, `accessible`, `photo` |
| Offers | `offers`: `title`, `description`, `validity`, `includes` |
| Facilities | `facilities`: `icon`, `title`, `text`, `photo` |
| Questions, policies | `faqs`, `policies` (`checkIn`, `checkOut` as `HH:MM`, `cancellation`, `children`) |
| Phone, WhatsApp, email | `contact` |
| Guest ratings | `ratings`: real scores only, with `source`, `score`, `outOf`, `count`, `url`. Shown as one line under the rooms. Empty = nothing shown for real hotels |
| Tourism licence | `licence` |

Every text has `en` and `ar`. The full shape is `src/lib/site/schema.ts`.

**Demo hotel:**
1. Edit `src/data/demo-site.ts` (photos in `src/data/demo-images.ts`).
2. Run `npm run seed:site`. It writes `supabase/seed_site.sql`.
3. Commit and push, then paste `supabase/seed_site.sql` into the Supabase SQL editor and run it.

**Real hotel:**
1. Edit `<slug>-site.json` in the onboarding workspace (stage 03).
2. Run `npm run site:check -- <path>/<slug>-site.json`. It checks the content and colour
   contrast, and writes `<slug>-site.sql` next to it.
3. Run that SQL in the Supabase SQL editor.

Invalid content is refused and logged: the website shows "not found" rather than a half-broken
page. `site:check` (real hotels) and `npm test` (the demo) catch this before you load the SQL.

## 4. Colours and fonts

- **Per hotel:** `brand` in the site content (section 3). `npm run site:check` fails if text
  would be hard to read on the chosen colours.
- **Defaults for every hotel:** `src/app/globals.css` (`@theme inline`).
- **Fonts:** IBM Plex Sans Arabic for Arabic and English, as in the Nusuk app; Noto Nastaliq
  Urdu for Urdu. Set in `src/app/globals.css` (`--font-sans`, `--font-display`) and loaded in
  the two `layout.tsx` files. Load a new font from a fontsource package, never from a CDN.
- More detail, components and spacing: `references/design-system.md`.

## 5. Change interface wording

| Text | File |
|------|------|
| Website labels and buttons (both languages) | `src/lib/site/strings.ts` |
| Guest chat welcome, buttons, privacy line | `src/components/GuestChat.tsx` |
| Suggested questions in the chat (five languages) | `src/lib/chat/chips.ts` |
| Staff inbox | `src/components/StaffInbox.tsx`, `src/components/inbox/` |
| Privacy notice | `src/lib/privacy.ts` (hotel's adviser must review changes) |

Always change English and Arabic together. A test checks each suggested question is
detected as its language.

## 6. Settings

Set in Cloudflare (Worker, Settings, Variables and Secrets); locally in `.env.local`.

| Setting | What it does | Default |
|---------|--------------|---------|
| `STAFF_ACCESS_KEY` | The code at the end of the staff link. Change it to revoke a leaked link | none |
| `ANTHROPIC_API_KEY` | Turns on the real AI. Without it, offline demo replies | none |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Live data. Without them, data is lost on restart | none |
| `WHATSAPP_*` | WhatsApp channel; `WHATSAPP_HOTEL_SLUG` picks the hotel | none |
| `DATA_RETENTION_DAYS` | Chats deleted after this many days (must match the privacy notice) | 90 |
| `BOOKING_RETENTION_DAYS` | Booking requests deleted after this many days | 365 |
| `MAX_GUEST_MESSAGES_PER_DAY` | Messages per guest per day that the AI will answer | 50 |
| `RATE_LIMIT_PER_MINUTE` | Requests per visitor per minute | 20 |

Secrets (keys, tokens) are added by the owner in Cloudflare, never written in files or chat.

## 7. Add a new hotel

Follow `workspaces/hotel-onboarding/`, one stage at a time:
01 intake, 02 facts, 03 website content, 04 launch, 05 pilot report.
Before going live, go through [PILOT.md](PILOT.md). The repo is public: a real hotel's files
are committed only with its consent.

## 8. When something looks wrong

| Problem | Likely cause | Fix |
|---------|--------------|-----|
| Website change not showing | The SQL was not run in Supabase | Run the seed SQL (section 3) |
| Photo shows a drawing | `photo` still `null`, or WebP files not pushed | Check `demo-images.ts`; commit `public/images/*.webp` |
| Photo crops the subject | Off-centre photo | Add a `focus` point (section 1) |
| AI says it will check with the team | The fact is missing | Add a `knowledge_items` row |
| Demo AI ignores a new fact | Demo mode uses fixed answers | Update `src/lib/ai/mock.ts` or set the AI key |
| Site page shows 404 | Content failed the check | `npm run site:check`, fix what it lists |
| `site:check` says contrast | Text too light on a colour | Darken `primary` or `ink`, lighten `surface` |
| Build failed on Cloudflare | A test or type error | Run `npm test` and `npm run typecheck` locally |
| Staff link stopped working | `STAFF_ACCESS_KEY` changed | Send staff the new link |
