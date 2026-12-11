# AGENTS.md: coworking website template (Next.js)

Website for a coworking space or members' workspace, with day passes and memberships. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion, before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the interactive parts use:
  - `components/sections/Nav.tsx`: the menu button, close button and `.nav__overlay` (`data-open`, and `data-hidden` on the header)
  - `components/ui/VisitForm.tsx`: the `name` and `email` fields, `.visit__status`, `data-sent` and `data-missing`
  - `components/ui/OpeningSection.tsx`: the `#opening` section and its `data-offscreen` mark
- Selectors the scene scripts use: `.opening__stage` `.opening__well` `.m-well__band` `.opening__figure` (opening), `.day__list` `.day__row` (day), `.rules__row` (rules).
- `style={{ '--len': '7' }}` = characters in that display line, spaces included: `Isoline` is 7.
- The colour fields, posters, dial, rules well and contour map are SVG and CSS, not images: the three depth colours (orange, blue, violet) come from the colour variables in `styles/tokens.css`, so recolour them there.
- Person photos are printed with multiply onto the fields: use photos on a white or very light ground, or the background will show as a box.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #eceeef (page background), `--color-2` #14171b (text, buttons, print clips, footer), `--color-3` #4a5059 (secondary text), `--color-4` #fbfcfc (members and plans grounds, prints, badges), `--color-5` #d3d6d9 (grey gradient ground behind the three hanging posters), `--color-6` #93d9e4 (aqua rim of blue fields, hover rings), `--color-7` #155386 (deep blue Flow fields, second hero screen, event rows), `--color-8` #f6d88c (pale yellow rim of orange fields), `--color-9` #e2580e (orange core of Shallow fields), `--color-10` #cdbef2 (lilac rim of Deep fields), `--color-11` #8b3887 (plum core of Deep fields, fading to lilac); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a day (nav) and Book a day pass (opening): now `#plans`; owner's target: your booking or day-pass URL (or keep `#plans`).
- Plan buttons (Book a day, Become a member, Ask about a carrel): now `#visit`; owner's target: the booking, checkout or membership sign-up URL of each plan.
- Save a seat on each evening talk: now `#visit`; owner's target: the RSVP or ticket URL of each event.
- The form in `components/ui/VisitForm.tsx` (fields `name`, `email`, `day`, `project`, `level`) sends nothing: it only checks the name and email in `submit()`. Post `new FormData(form)` to the owner's service (Formspree or similar) there, or delete the form.
- The name Isoline (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (13, Unsplash: opening 1, depths 3, rooms 4, members 4, evenings 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Address "14 Wren Yard, Leeds LS2 7EW" (visit, the map label, footer) and the company name "Isoline Workrooms Ltd." (footer): invented, the postcode may be real.
- Phone +44 113 000 0000 and email hello@isoline.example (visit, footer "Email us").
- Opening hours: weekdays 7:30 to 21:00, residents every day (visit, footer), and the whole daily schedule 7:30, 9:00, 10:30, 13:30, 15:00, 18:30, 21:00 with booths held for three hours (the day).
- Prices in euros although the address is in the UK: Day pass €24 a day, Member €190 a month, Resident €340 a month, and what each includes: levels, roof lunch, bookable a week ahead, two booth blocks a week, Thursday evenings, own carrel, a key seven days, a locker (plans).
- Capacity and building: three floors, a roof open "from spring to the first frost", forty seats at two oak tables, twenty-two carrels and six sealed booths, lockers on the landing (rooms, depths, rules), "two hundred members" (members).
- People and quotes: Ines Varga, Maren Holt, Teodor Lund, Arun Desai with jobs, quotes and details ("Booth four", "two winters", "At eighty-one", "leave at four") (members, evenings, made); also Pell Okafor and Lise Brandt (made).
- Works listed as finished in the building: The Salt Year, Small Hours (eight tracks), Where the Fox Sleeps, Tidewater Grotesk (four weights), The Collected Letters of R. Anand, Soil Memory (made).
- Events: talks on 16 Oct, 23 Oct, 30 Oct and 6 Nov, Thursdays at 18:30, twenty-minute talks, with titles, speakers and places (evenings, and "on Thursdays" in the day).
- Service promises: a tour "in fifteen minutes" and "We will write within a day" (the sent message in `components/ui/VisitForm.tsx`).
- Copyright year 2026 (footer).

## Known limits
- Without JavaScript the menu button cannot open the overlay, and the top bar links are hidden below 1000 px wide; only Depths, Rooms, Plans and Visit stay reachable, in the opening and the footer. The day, Rules and Members have no other link: add them to the footer if the page must work without scripts.
- Without scroll-driven animation support (Firefox today) the scroll motion is off and each section shows its finished layout, while the opening still unfolds on load and its bands keep breathing; with reduced motion on, the page is complete and still. In both cases the dial in the day keeps one set of colours and no schedule row is marked as the current one.
- The three posters in depths and the three plans are timed one by one in the motion CSS through `:nth-of-type` rules, as are the nine bar rows of the rules well and the bands of each colour field, and the three rules sit at the well's three depths: keep three posters, rules and plans, or a new one gets no motion or place of its own until its rules are added.
- The map in visit is a drawing, not a real map: add a link to your map service if visitors need directions.
- Faces that overlap the middle of a colour field take its tint (photos are printed with multiply).

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Isoline left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #eceeef, `primary` #14171b, `secondary` #4a5059, `paper` #fbfcfc, `neutral` #d3d6d9, `flow-rim` #93d9e4, `tertiary` #155386, `shallow-rim` #f6d88c, `shallow-core` #e2580e, `deep-rim` #cdbef2, `deep-core` #8b3887. Fonts: `font-funnel-display`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - badges and tags: `.m-badge`, `.m-badge-2`, `.m-badge-3` (inside: `.m-badge__swatch`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
