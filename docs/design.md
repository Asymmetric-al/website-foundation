# Design guidance

The app demonstrates a responsive editorial layout and an interactive publishing guide. Its colors, system fonts and text are development choices. The organization’s visual identity and creative direction require an authorized brief.

## Implementation

The semantic Tailwind tokens in [site.css](<../apps/web/src/app/(site)/site.css>) govern surfaces, text, actions, borders and focus. The light palette and typographic scale are sufficient to exercise contrast and reflow. Preserve a functional reading order as the visual layout adapts. Start with semantic HTML for reading and navigation.

Use the `ui-sdk-nova` shadcn base for application-owned interactive primitives. Open the installed UI SDK documentation index and the relevant component page before composing components. Preserve the UI SDK CSS layer ahead of Tailwind and use its popup lifecycle, naming and focus behavior. Use the supported UI SDK notification primitive for future notifications. Confirm registry licenses, dependencies and primitive assumptions before importing. Document any isolated Base UI fallback with its compatibility evidence.

Keep application layout and content rendered on the server. Use client boundaries for interactive controls. Contrast, keyboard access, zoom, text wrapping, pointer targets and reduced motion are design checks. Evaluate overlays at narrow widths and at zoom. Load a brand font or imagery after provenance, licensing and a design purpose are established.

The [local icon](<../apps/web/src/app/(site)/icon.png>) and [generated share image](<../apps/web/src/app/(site)/social-image/route.tsx>) are project-authored demonstration assets. Replace them with approved exports when the organization supplies its marks and sharing guidelines.

## Creative inputs still needed

Confirm the organization's approved marks and variants, colors, typefaces, imagery, motion constraints, voice and protected text. Provide editable templates and export rights where relevant. Record governing material in the [knowledge bundle](../knowledge/index.md) and update this guide with the resulting implementation decisions.
