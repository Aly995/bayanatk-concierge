# Design System (hotel websites and guest chat)

How hotel websites and the guest chat look. Code: `src/components/site/` (sections) and
`src/components/site/ui/` (reusable parts). Tokens: `src/app/globals.css`. Colours per hotel:
`hotel_sites.content.brand`, applied by `src/lib/site/brand-style.ts`.

## Where the tokens live

| What | Where | Tailwind classes |
|------|-------|------------------|
| Hotel colours (4 per hotel) | `brand` in the hotel's site content; defaults in `globals.css` `@theme inline` | `bg-hotel-surface`, `bg-hotel-paper`, `bg-hotel`, `bg-hotel-deep`, `text-hotel-on-primary`, `bg-hotel-accent`, `text-hotel-ink` |
| Fonts | `globals.css` `@theme` (`--font-sans`, `--font-arabic`, `--font-urdu`, `--font-display`) | `font-sans`, `font-display` |
| Section spacing | `--spacing-section` (7rem), `--spacing-section-sm` (4.5rem) | `py-section`, `py-section-sm` |
| Corners | `--radius-card` (1rem), `--radius-control` (0.625rem), `--radius-arch` | `rounded-card`, `rounded-control`, `rounded-t-arch` |
| Shadows | `--shadow-card`, `--shadow-float` | `shadow-card`, `shadow-float` |
| Heading tracking | `--tracking-display` | `tracking-display` |

Change a token once in `globals.css` and every hotel follows. Change a hotel's colours in its
`brand` (then `npm run site:check` and `npm run seed:site`).

## Colour: 60-30-10

| Share | Role | Token | Used for |
|-------|------|-------|----------|
| about 60% | Surface (ivory) | `brand.surface` | Page background; sections alternate surface and white paper |
| about 30% | Main colour (deep green) | `brand.primary` | Header, hero, headings, groups band, footer (`hotel-deep`), buttons |
| about 10% | Accent (brass) | `brand.accent` | Main call to action, the welcome divider, check marks, small rules only |
| text | Ink | `brand.ink` | Body text, text on accent buttons |

Rules:
- White text on the main colour and ink text on the accent must reach 4.5:1
  (`npm run site:check`, `tests/website.test.ts`).
- Accent never carries white text and is never a large background.
- Demo hotel: surface `#f7f3ec`, main `#0b5d45`, accent `#c9a45c`, ink `#12211e`.

## Type

One typeface, as in the Nusuk app and nusuk.sa (Ministry of Hajj and Umrah): **IBM Plex Sans
Arabic**, self-hosted (fontsource, Open Font License). It has matching Latin letters, so Arabic
and English pages share one voice. No other font loads, so no browser fallback font shows.

| Use | Font | Weight |
|-----|------|--------|
| Section headings, room names, logo (`font-display`) | IBM Plex Sans Arabic | SemiBold 600 |
| Hero headline | IBM Plex Sans Arabic | Medium 500 (large size) |
| Body and interface (`font-sans`) | IBM Plex Sans Arabic | Regular 400, buttons 600 |
| Urdu text (`lang="ur"`) | Noto Nastaliq Urdu | 400 (Urdu readers expect Nastaliq) |

`font-display` stays a separate token so a hotel brand can give headings another face later.
Arabic headings are never letter-spaced (`--tracking-display` is 0 for `:lang(ar)`). Body 17px,
lines under about 75 characters. Nusuk's own display face ("Saud Hajj") is private and not used.

## Components (`src/components/site/ui/`)

| Component | What it does |
|-----------|--------------|
| `ArchImageCard` | Arch-framed photo (or drawing) with a brass inner line; gentle zoom and pattern on hover |
| `StatItem` | Icon, big value, short label (key facts strip) |
| `SectionDivider` | Brass lines with an eight-point star. Used once, above the welcome heading: the same ornament on every heading reads as a template |
| `GeometricPattern` | Eight-point-star lattice as an SVG background; `color`, `opacity`, `size` props |
| `FloatingContactButton` | One round button: WhatsApp and the AI assistant (chat in a panel). On phones it appears after a short scroll so it does not cover the booking bar |
| `DateRangePicker` | Check-in and check-out in one calendar, nights count, Hijri dates (Umm al-Qura), keyboard and right-to-left support |
| `SelectField` | Styled native select (adults, children) |
| `LocationMark` | Simple location logo: a pin in a circle (green with a brass ring on light sections, faint with a brass pin in the footer) |
| `HotelMark` | Arch-and-star mark for the assistant avatar until a hotel has a logo |
| `Icon` | Lucide line icons by meaning (`breakfast`, `walk`, `send`...); start/end chevrons flip in Arabic |
| `WhatsAppIcon` | Official WhatsApp glyph (Simple Icons, CC0) |

Date logic lives in `src/lib/site/dates.ts` (tested in `tests/dates.test.ts`).

## Home page order

1. Demo banner (demo hotel only), header on the main colour
2. Hero: headline, gate, book-direct perks, the hero photo (or drawing) in an arched window,
   the booking bar, then the key facts strip hanging over the hero's bottom edge
3. Rooms: arched cards with 3 to 4 amenity icons, "From SAR ___ / night" and Request this
   room; under them, one line of guest ratings (real ratings from `ratings`; the demo shows a
   labelled one-line placeholder; real hotels without ratings show nothing; never invent scores)
4. The walk to the Haram: address, train and airport, Google Maps link, the location mark
5. Welcome (pattern watermark, the page's one star divider)
6. Facilities: the heading beside a two-column list with hairlines, or alternating photo rows
   once every facility has a photo
7. Offers (thin brass border all round), then the Umrah groups band
8. Questions with policies beside them
9. Footer (`hotel-deep`): name and address, contact with WhatsApp, Google Maps link with a small pin, language
    switch. No payment-method logos.

## Photos

Drawings stand in until a hotel has photos. To add photos:

1. Put originals in `public/images/originals/` (for example `dar-al-noor-hero.jpg`).
2. Run `npm run images:optimize`: writes `public/images/<name>-640.webp`, `-1280.webp`,
   `-1920.webp`.
3. Point the content at `/images/<name>` (the demo uses `src/data/demo-images.ts`; real
   hotels set `heroPhoto` / `photo` in their site content). HTTPS URLs work too.
4. Give alt text in both languages. If the subject is off-centre, add a focus point
   (`focus: { x, y }`, percent from left and top) so the arch and card crops keep it in view.
5. Only licensed photos: never a watermarked stock preview. Originals stay out of git
   (`public/images/originals/` is ignored); only the WebP sizes are committed.

`SitePhoto` serves the right size with `srcset`; the hero loads first, others lazily.

## Guest chat (`/h/<slug>`, `src/components/GuestChat.tsx`)

- Uses the hotel's colours (the page sets the brand variables) and display font.
- Hotel mark avatar; a welcome message in English and Arabic above starter chips in five
  languages (each chip has `lang`, so Urdu uses Nastaliq).
- Typing indicator while a reply is on its way; follow-up chips in the guest's language
  after an answer, but not when the assistant is waiting for an answer (`src/lib/chat/chips.ts`).
- Send is an icon button; disabled state is a pale tint of the main colour.

Sections alternate surface and white backgrounds, and sections have different layouts
(cards for rooms, text beside the location mark, centred welcome, list for facilities): a page where every
section has the same shape reads as a template.

## Motion

One authored moment, not effects everywhere. Sections never fade in: every section is
visible from the first paint, including in link previews, print and fast scrolling.
- The hero drawing's route draws itself once (only while a hotel has no hero photo).
- Room images zoom slightly on hover (devices with a mouse); the chat's typing dots rise in turn.

Feedback on an action, quick and from where it starts (`src/app/globals.css`):
- `press`: buttons shrink to 97% while pressed (160 ms, ease-out). Add it to every new button.
- `pop-in`: popovers such as the date calendar grow from the field that opened them (180 ms).
Under reduced motion the press does not move and the calendar only fades.

## Details

- Prices, dates and counts use `tabular-nums`, so digits line up.
- Every link and button is at least 44 px tall on phones (`min-h-11`), footer links included.
- The floating contact button is solid green with a white rim, so it shows on green and light
  sections alike.

## Reusing the design for another hotel

1. Follow `workspaces/hotel-onboarding/` to collect facts, colours and photos.
2. Write the hotel's site content (brand, rooms, facilities, offers, ratings if the hotel
   has real ones) and run `npm run site:check` (schema, unique ids, colour contrast).
3. Add photos as above, then `npm run seed:site` and run the SQL in Supabase.
The components read everything from the content and tokens; no component holds hotel facts.
