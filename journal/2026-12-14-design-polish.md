# 2026-12-14: Design polish from the Satr design-skills review

## Goal
Make the demo site look less template-made and more finished, using the rules of the three
design skills in Satr's guide (Impeccable, Taste, Emil Kowalski's skills), which Ali shared.

## Done
- Removed the fade-in on every section. A capture of the page without scrolling showed the
  sections as empty bands (link previews, print, fast scrolling). The walk-map route stays the
  one moving moment.
- Star divider only above the welcome; no longer above every heading.
- Facilities: the heading beside a two-column list with hairlines (was six identical icon cards).
- Offers: thin brass border all round (was a line on the top edge only); ivory background so
  sections alternate again.
- Guest ratings: one line under the rooms (was a full section with an empty dashed box).
- Buttons shrink to 97% while pressed (`press` utility); the date calendar grows from its field
  (`pop-in`); prices and calendar digits use tabular numbers.
- Floating contact button: solid green with a white rim (was a thin ring on the green hero).
- Phone tap targets: header logo, language switch, Menu and footer links are now 44 px tall
  (8 were smaller).
- Welcome text: "A calm ... built around the rhythm of prayer" became plain facts, EN and AR.
- Docs: design-system (page order, motion, details), CUSTOMISE.
- Later the same day: the last two room photos (Family Suite: king bed; Quad Room: TV and
  wardrobes), so every room card has a photo. The drawn walk map (location section and footer)
  is replaced by a simple location logo (`LocationMark`), as Ali asked; the map component,
  its strings and its scroll animation are removed.

## Decisions
- Stats strip kept (Ali did not ask to change it; he requested it in the earlier spec).
- Room photos used as supplied (no colour changes beyond the earlier fix on the accessible room).

## Open
- The Haram View Double card shows the Haram, not the room; a photo of the room with its window
  would match the other three.

## Next
- Ali reviews the live demo.
