# Design guidance

The design takes its scale from a mountain panorama. An orange accent ties the trekker’s jacket to the main action, map pins and wayfinding. Dark slate anchors navigation and search. Use the locally bundled variable DM Sans for readable labels and closely spaced display titles. Place key facts in the same order on the feature, cards and route pages.

## Implementation

The semantic Tailwind tokens in [site.css](<../apps/web/src/app/(site)/site.css>) govern surfaces, text, actions, borders and focus. Preserve a functional reading order as the visual layout adapts. Start with semantic HTML for reading and navigation.

Use the `ui-sdk-nova` shadcn base for application-owned interactive primitives. Open the installed UI SDK documentation index and the relevant component page before composing components. Preserve the UI SDK CSS layer ahead of Tailwind and use its popup lifecycle, naming and focus behavior. Use the supported UI SDK notification primitive for future notifications. Confirm registry licenses, dependencies and primitive assumptions before importing. Document any isolated Base UI fallback with its compatibility evidence.

Keep application layout and content rendered on the server. Use client boundaries for interactive controls. Contrast, keyboard access, zoom, text wrapping, pointer targets and reduced motion are design checks. Evaluate overlays at narrow widths and at zoom. Load a brand font or imagery after provenance, licensing and a design purpose are established.

## How travellers choose

- Show region, activity and duration in the homepage finder. Keep selections visible in the results and the URL, with an explicit reset and an alternative custom enquiry for empty results. Visitors can also search for a known route by name. Tour research highlights duration, maps, meeting points and pricing. The operator needs to confirm group-specific details, so use a quote enquiry and a place search on Maps. [Baymard tours research](https://baymard.com/research-articles/travel-site-ux-best-practices)
- Show the route’s character before asking for contact information. The itinerary highlights are an overview, with a clear path to request a dated plan. Displaying the trip length separately from the route narrative follows a pattern seen in specialist trekking notes. [World Expeditions Manaslu notes](https://worldexpeditions.com/approved-trip-notes/MCR/WEX_Manaslu-Circuit---Base-Camp-Trek_MCR_42_No-Price_en_GB.pdf)
- Keep the carousel manually controlled. Name the controls, announce each change and expose a keyboard path to every trip. Keep the menu operable with Enter and Escape, return focus when dismissed, and render validation feedback near the field. Check reflow down to 320 CSS pixels and respect reduced motion. [WAI carousel guidance](https://www.w3.org/WAI/tutorials/carousels/), [disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/), [form feedback](https://www.w3.org/WAI/tutorials/forms/notifications/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Assets

The new [wordmark](../apps/web/src/components/site-navigation.tsx) and [icon](<../apps/web/src/app/(site)/icon.png>) are design proposals. [WebP landscapes and the mobile AVIF crop](../apps/web/public/images) are generated illustrations of the regions. Keep provenance in the [asset record](../knowledge/organization/brand-and-assets.md). No image-production statement belongs in the site footer. Never use them as route maps, evidence of current conditions or images of employees. The [knowledge bundle](../knowledge/index.md) tracks editorial authority and outstanding rights.

## Region and editorial work

Give travellers two entry points. The finder serves a known constraint. A darker strip of five landscape crops leads to place-specific writing and a question for the team. Keep image labels on the shaded edge. Use the same question in the planner. Distinguish the route grade from the highest point. On article pages, pair one landscape with a descriptive alternative and one published reading suggestion. Keep foreground and background inversion instantaneous between the hero and interior navigation to maintain contrast.

Use the [communication kit](../collateral/README.md) for mark variants, examples and export sizes. Retain the production credits on the separate social artwork.

## Comparing routes

Use the same labelled length, high point and grade on a trip and in the shortlist. Align numeric columns with tabular figures. On a phone keep each landscape and title together and place the three values beneath them. The compact detail crop lets travellers see the first action earlier. Return focus to an adjacent route after removal or to the finder link when the list empties.

Write each prompt as a question a visitor can edit. Name the place and a concrete choice such as allowing a day at Kyanjin. Avoid implying a service is included or a departure confirmed. Keep the group brief usable offline and keep itinerary answers out of shared URLs.

## Full directory and enquiry flows

Use grouped activity links above long lists. Three landscape cards introduce each large group, then aligned rows keep the remaining routes scannable. Order by duration within a group. Smaller results keep the image grid. Reserve the white surface and underline for editable search. All labels should fit at 320px and card facts align even with two-line titles.

Keep the UI SDK carousel as the single live region. No auto-play. Hover movement requires a fine pointer and full motion preference. Keep image transitions to 240ms with the same ease-out curve. Keyboard focus and reduced motion retain clear colour and outline feedback. The editorial article layout pairs a short opening with one image, a readable column and related destinations. The eight new generated WebP illustrations are atmospheric. People in the walking scene do not represent named guides.
