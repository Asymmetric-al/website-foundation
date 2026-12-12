# Design guidance

The design takes its scale from a mountain panorama. An orange accent ties the trekker’s jacket to the main action, map pins and wayfinding. Dark slate anchors navigation and search. Use locally bundled DM Sans for facts, labels and most headings. Use Newsreader italic for the second line of a feature, a place name or an editorial question. Keep measurements and controls upright. Place key facts in the same order on the feature, cards and route pages.

## Implementation

The semantic Tailwind tokens in [site.css](<../apps/web/src/app/(site)/site.css>) govern surfaces, text, actions, borders and focus. Preserve a functional reading order as the visual layout adapts. Start with semantic HTML for reading and navigation.

Use the `ui-sdk-nova` shadcn base for application-owned interactive primitives. Open the installed UI SDK documentation index and the relevant component page before composing components. Preserve the UI SDK CSS layer ahead of Tailwind and use its popup lifecycle, naming and focus behavior. The shared UI SDK toast region reports shortlist changes. Keep the toggle state and the saved page usable after it disappears. Confirm registry licenses, dependencies and primitive assumptions before importing. Document any isolated Base UI fallback with its compatibility evidence.

Keep application layout and content rendered on the server. Use client boundaries for interactive controls. Contrast, keyboard access, zoom, text wrapping, pointer targets and reduced motion are design checks. Evaluate overlays at narrow widths and at zoom. Load a brand font or imagery after provenance, licensing and a design purpose are established.

## How travellers choose

- Show region, activity and duration in the homepage finder. Keep selections visible in the results and the URL, with an explicit reset and an alternative custom enquiry for empty results. Visitors can also search for a known route by name. Tour research highlights duration, maps, meeting points and pricing. The operator needs to confirm group-specific details, so use a quote enquiry and a place search on Maps. [Baymard tours research](https://baymard.com/research-articles/travel-site-ux-best-practices)
- Show the route’s character before asking for contact information. The itinerary highlights are an overview, with a clear path to request a dated plan. Displaying the trip length separately from the route narrative follows a pattern seen in specialist trekking notes. [World Expeditions Manaslu notes](https://worldexpeditions.com/approved-trip-notes/MCR/WEX_Manaslu-Circuit---Base-Camp-Trek_MCR_42_No-Price_en_GB.pdf)
- Keep the carousel manually controlled. Name the controls, announce each change and expose a keyboard path to every trip. Keep the menu operable with Enter and Escape, return focus when dismissed, and render validation feedback near the field. Check reflow down to 320 CSS pixels and respect reduced motion. [WAI carousel guidance](https://www.w3.org/WAI/tutorials/carousels/), [disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/), [form feedback](https://www.w3.org/WAI/tutorials/forms/notifications/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Assets

The new [wordmark](../apps/web/src/components/site-navigation.tsx) and [icon](<../apps/web/src/app/(site)/icon.png>) are design proposals. [WebP landscapes and the mobile AVIF crop](../apps/web/public/images) are generated illustrations of the regions. Keep provenance in the [asset record](../knowledge/organization/brand-and-assets.md). No image-production statement belongs in the site footer. Never use them as route maps, evidence of current conditions or images of employees. The [knowledge bundle](../knowledge/index.md) tracks editorial authority and outstanding rights.

## Region and editorial work

Give travellers two entry points. The finder serves a known constraint. A darker strip of five landscape crops leads to place-specific writing and a question for the team. Keep image labels on the shaded edge. Use the same question in the planner. Distinguish the route grade from the elevation of a named point. On article pages, pair one landscape with a descriptive alternative and one published reading suggestion. Keep foreground and background inversion instantaneous between the hero and interior navigation to maintain contrast.

Use the [communication kit](../collateral/README.md) for mark variants, examples and export sizes. Retain the production credits on the separate social artwork.

## Comparing routes

Keep length, the named feature’s elevation and grade in the same order on trip pages and the shortlist. Use the [feature register](elevations.md) to distinguish an objective from the maximum reached. Align numeric columns with tabular figures. On a phone keep each landscape and title together and place the three values beneath them. The compact detail crop lets travellers see the first action earlier. Return focus to an adjacent route after removal or to the finder link when the list empties.

Write each prompt as a question a visitor can edit. Name the place and a concrete choice such as allowing a day at Kyanjin. Avoid implying a service is included or a departure confirmed. Keep the group brief usable offline and keep itinerary answers out of shared URLs.

## Full directory and enquiry flows

Use grouped activity links above long lists. In Highlights, up to three landscape cards introduce each group before the aligned rows. Eight or fewer results keep the image grid. List shows every result in rows, ordered by duration within each activity. Carry the filters between views and preserve the layout on search. Reserve the white surface and underline for editable search. All labels should fit at 320px and card facts align even with two-line titles.

Let the UI SDK carousel announce slide changes once. No auto-play. Hover movement requires a fine pointer and full motion preference. Keep card zoom at 240ms. The five regional landscape links expand into reserved space on focus or fine-pointer hover. Use the slower 390ms transition only with a fine pointer and full motion. At smaller widths use native scroll snap. Keep the other seven places directly linked. Keyboard focus and reduced motion retain clear colour and outline feedback. The editorial article layout pairs a short opening with one image, a readable column and related destinations. The eight new generated WebP illustrations are atmospheric. People in the walking scene do not represent named guides.

## Field guide interactions

The [field guide styles](<../apps/web/src/app/(site)/field-guide.css>) extend the site tokens. The [contours](../apps/web/public/contours.svg) are original decorative lines, with no geographic meaning. Reserve them for open space in the regional strip, catalogue and footer. [Library access notes](skills-and-tools.md#design-library-access) record which sources were available.

| Before | After | Why |
| --- | --- | --- |
| The opening counter gave a position without a destination. The next section repeated trips. | Four named UI SDK carousel tabs show available scenes. Three different trips follow as selectable prints. | A visitor can go straight to a climb or discover a different valley. [Gallery 2](https://pro.reactbits.dev/docs/blocks/gallery/gallery-2) informed the filmstrip. |
| Destination links had equal visual weight throughout. | Pair the desktop menu with one illustrated suggestion. Expand a landscape within a fixed-height strip on the homepage. | A place can lead the search without hiding the direct links. See [Navigation 16](https://pro.reactbits.dev/docs/blocks/navigation/navigation-16), [Accordion Gallery](https://reactbits.dev/components/accordion-gallery) and [Gallery 4](https://pro.reactbits.dev/docs/blocks/gallery/gallery-4). |
| The same grid served both browsing and comparison. | Offer a shareable list with aligned facts and a desktop image on focus or hover. | A route stays in place as the visitor compares its neighbours. The [Hover Preview](https://pro.reactbits.dev/docs/components/hover-preview) idea fits inside the row without following the cursor. |
| A traveller had to scroll to find quote details and could only see a crop of each scene. | Jump to route notes, preparation, costs or nearby options. Open the landscape in a labelled dialog and return focus on dismissal. | Keep reading position and avoid covering a detail with an overlay that the visitor never requested. See [UI Kit image popup](https://shadcnuikit.com/components/image-popup). |
| The planner explained the handoff in prose. | Mark Details and Review & send separately. Retain the editable question and copy option. | The traveller can see what comes next and choose whether to open their email app. |

Use the installed shadcn UI SDK wrappers for focus, selected state, announcements and dismissal. Keep one source of truth for the filmstrip in the SDK’s `aria-selected` state. The site implements these patterns locally. Avoid cursor-only content, autoplay, scroll interception and GPU-heavy effects over trip information.

## Comparing journeys

| Before | After | Why |
| --- | --- | --- |
| Three more cards directly followed the finder. | Choose high passes, glacial lakes or expeditions. An illustrated print turns once and swaps the landscape, route facts and enquiry path together. | [Timeline 3](https://pro.reactbits.dev/docs/blocks/timeline/timeline-3), [How It Works 11](https://pro.reactbits.dev/docs/blocks/how-it-works/how-it-works-11) and [Stack](https://reactbits.dev/components/stack) suggested a selection with visual depth. The traveller controls it with SDK tabs. There is no timer or drag requirement. |
| Finding a named trip from another guide meant returning to the catalogue. | Search the header for trips, aliases, regions and editorial guides. Search results are links with inline images. | Combine [grouping](https://pro.reactbits.dev/docs/app-ui/command-menu/command-menu-1) with [inline previews](https://pro.reactbits.dev/docs/app-ui/command-menu/command-menu-3). The installed SDK handles focus, keyboard movement and selection. The full directory remains available. |
| Region introductions used the same split as trip details. | Open a panoramic chapter, jump to its trip count or move to the next guide. Route highlights on detail pages trace a short line as you read. | Make browsing by place a distinct activity. [Timeline 1](https://pro.reactbits.dev/docs/blocks/timeline/timeline-1) informed the progress treatment. The ordered list works with motion disabled. |
| Travellers had to read across rows and ask for comparison by email. | Line up saved routes in columns with shared rows for facts, summaries and questions. Offer Compare or Undo through the toast. | [Comparison 9](https://pro.reactbits.dev/docs/blocks/comparison/comparison-9) demonstrated how to keep the images visible when comparing different features. Keep the two-route view readable on phones. |

The [Kathmandu postmark](../apps/web/public/kathmandu-stamp.svg) uses lettering along an arc, inspired by [Curved Loop](https://reactbits.dev/text-animations/curved-loop). Keep the lettering still and the postmark decorative. It is a proposed brand application without any official seal or verification meaning. The [journey styles](<../apps/web/src/app/(site)/journeys.css>) handle the print, directory, region and comparison layouts. Read [the registry notes](skills-and-tools.md#design-library-access) before adapting more patterns.

## View transitions

Use [Next.js App Router view transitions](https://nextjs.org/docs/app/guides/view-transitions) with React 19.3.1. Next 16.5.1 bundles the matching guide in `next/dist/docs/app/guides/view-transitions.md`. It requires no experimental option. The [React API](https://react.dev/reference/react/ViewTransition) handles snapshots. Do not intercept link clicks, replace browser history or manually call the browser transition API.

| Before | After | Why |
| --- | --- | --- |
| Selecting a card replaced its picture with a separate crop. | The selected directory, regional, saved or print image moves to the matching detail. The five home region panels pair with their covers. Match the selected caption separately, at its final font size, so that image cropping cannot slice through a place name. | The traveller can track the selection across the change of scale. Names follow slugs or region names, never reusable filenames. |
| Every new page cut to the next. | A detail moves 10px into place. Explicit parent links move that detail out in reverse, keeping the returning list or homepage stationary. Sibling stories dissolve in place. | The reader gets direction without reading text in motion across the screen. |
| The finder and desktop menu could reload the document. | Next Form and Link retain the app shell and ordinary URLs. Changing lists preserves search and filters. | The controls stay available, and the results change in place. Only whole rows retained in both arrangements move. Grid titles crossing row text failed recording review. |
| A second choice during a delayed navigation could also move the abandoned image toward a related card. | The directory composes a named photo into the card. Related suggestions use the same card with a plain photo and a lateral reading link. | React can batch multiple transition types. Only a genuine primary target should accept the matching image. |
| Article content waited for a secondary lookup. | Published article content can display while related reading resolves in its own Suspense boundary. The placeholder yields to the link. | Publication checks, access and real HTTP errors precede that boundary. No skeleton replaces a ready page just to animate. |
| The enquiry editor and review swapped abruptly. | The review sheet settles vertically. Returning to edit preserves the fields and focus. | An explicit change of step merits feedback. Validation, typing and clipboard status stay immediate. |

[PageTurn and SharedLandscape](../apps/web/src/components/page-turn.tsx) compose around page content and the selected image. Keep the [recipes](<../apps/web/src/app/(site)/transitions.css>) scoped to those surfaces. The header has its own stationary snapshot. Show only its incoming state so that an offscreen header cannot flash back over a scrolled section during navigation. Leave in-page anchors, phone, mail, maps, downloads and search results free of directional effects. Opening Saved trips stays immediate while the local shortlist resolves. Mobile menu links dismiss the overlay without a second layer of page motion except for the forward step into planning. Browser back and forward use native scroll and form restoration. An offscreen or unpaired image can fall back to the page transition.

Start both sides of a change together. Pages, results, reading and enquiry steps use a 180ms crossfade with no waiting period. A stagger previously left a nearly empty frame. Move the selected landscape as one clipped frame, including labels and controls, over 240ms. Keep its native blend sharp. Avoid live blur filters on resizing images. An expanded region stays open on pointer press until capture, while visible keyboard focus still controls expansion.

The home carousel uses distinct panoramic crops, so its CTA carries depth without stretching the entire background into the detail frame. The existing filmstrip, region expansion, prints, landscape dialog, shortlist controls and toast keep their own feedback. The footer’s custom trip link now uses the same forward step as the planner elsewhere. The empty shortlist and populated shortlist both return to the directory with the same back step. Avoid a second document animation for those gestures. Leave private previews, system errors, missing pages and Payload admin out of public page motion. Keyboard actions and reduced motion suppress view animations. Browsers without the API navigate normally.

### Choosing a region

Keep the five desktop landscapes at a constant size. Each frame spans three of seven tracks. Four narrow windows each reveal one track. The selected window reveals all three. Translate and clip the frames together over 250ms, crossfading the vertical and horizontal labels. Animating flex widths previously changed layout and text direction mid-gesture. Keep the compact grid and touch rail native. The return link names the region with a fragment, and [the region index](../apps/web/src/components/region-index.tsx) focuses only that panel without taking over scrolling. A visitor can continue through the choices with the keyboard.

Use [Next’s transition guidance](https://nextjs.org/docs/app/guides/view-transitions) for page boundaries, explicit return links and the stationary header. Rely on [React’s transition lifecycle](https://react.dev/reference/react/ViewTransition) for interrupted changes. Preserve the site’s tested crossfade overlap. A delayed reveal is appropriate for a caption over an already visible photograph. Delaying a whole page exposed the background. Follow [the browser performance guide](https://web.dev/articles/animations-guide) and measure actual layout and frame costs after changing motion.
