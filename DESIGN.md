---
name: bagasraja Portfolio
description: A source-derived design system for a live public repository index.
colors:
  primary: "#f2b544"
  enamel: "#0b2730"
  enamel-deep: "#071d24"
  enamel-raised: "#123540"
  enamel-line: "#31515a"
  bone: "#e7e3d5"
  bone-dim: "#b6c0bb"
  bone-muted: "#91a49f"
  state-green: "#76bda7"
  state-red: "#e67a67"
typography:
  display:
    fontFamily: '"Barlow Semi Condensed", "Arial Narrow", sans-serif'
    fontSize: "clamp(64px, 8.1vw, 108px)"
    fontWeight: 600
    lineHeight: 0.82
    letterSpacing: "-0.035em"
  title:
    fontFamily: '"Barlow Semi Condensed", "Arial Narrow", sans-serif'
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.005em"
  body:
    fontFamily: '"Public Sans", Arial, sans-serif'
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: '"Public Sans", Arial, sans-serif'
    fontSize: "10px"
    fontWeight: 700
    letterSpacing: "0.14em"
rounded:
  status-dot: "50%"
  loading-cell: "1px"
components:
  repository-row:
    backgroundColor: "{colors.enamel-deep}"
    textColor: "{colors.bone}"
    height: "67px"
    padding: "0 22px"
  search-field:
    backgroundColor: "{colors.enamel-deep}"
    textColor: "{colors.bone}"
    height: "40px"
    padding: "0 10px"
  repository-tag:
    textColor: "{colors.bone-muted}"
    padding: "1px 5px"
---

# Design System: bagasraja Portfolio

## Overview

**Creative North Star: "The Platform Index"**

This is a source-derived record of the implemented portfolio system, based on the requested CSS, page and layout source, app icon, public assets, PRODUCT.md, and the surface brief. It is not visually verified: no browser rendering or screenshot review was performed, and the requested desktop/mobile review captures were absent. The page makes the public repository index itself the portfolio; the dense, fixed-column board and direct source links put verified repository data ahead of generic project-card presentation.

Deep petrol surfaces, bone lettering, and restrained amber emphasis establish the board language. Barlow Semi Condensed carries display and repository names; Public Sans handles reading, controls, and small operational labels. Green and red are status colors. Source states and responsive behavior remain explicit, but no unobserved visual behavior is implied here.

**Key Characteristics:**
- Board-like repository rows with fixed metadata columns and direct GitHub destinations.
- Dark layered enamel surfaces, fine rules, bone text, and amber interaction emphasis.
- Condensed display type paired with a neutral sans-serif for reading and controls.

## Colors

A dark petrol-and-bone foundation uses amber for active or actionable emphasis, with green and red reserved for status communication.

### Primary
- **Signal Amber** (`colors.primary`): Active navigation, links, focus outlines, key display emphasis, and selected markers.

### Secondary
- **Status Green** (`colors.state-green`): Confirmed live/ready state and language markers.

### Tertiary
- **Status Red** (`colors.state-red`): Offline or failed source state.

### Neutral
- **Deep Enamel** (`colors.enamel-deep`): Page surround, repository board, and search surface.
- **Enamel** (`colors.enamel`): Main page ground and icon background.
- **Raised Enamel** (`colors.enamel-raised`): Board heading and hovered repository rows.
- **Enamel Line** (`colors.enamel-line`): Dividers and control borders.
- **Bone** (`colors.bone`): Primary text and the app-icon bars.
- **Dim Bone** (`colors.bone-dim`): Supporting copy and secondary labels.
- **Muted Bone** (`colors.bone-muted`): Tertiary metadata, placeholders, and quiet labels.

### Named Rules
**The Useful Amber Rule.** Keep amber tied to active, actionable, focused, or selectively emphasized content; the source also uses it for the ampersand in the display heading. Do not turn it into a broad surface fill.

## Typography

**Display Font:** Barlow Semi Condensed (with Arial Narrow, sans-serif fallbacks)

**Body Font:** Public Sans (with Arial, sans-serif fallbacks)

**Label/Mono Font:** Public Sans; no separate monospace family is defined.

**Character:** The display face is compact and assertive, while Public Sans keeps descriptions and controls legible at smaller sizes. The code uses uppercase, widely tracked labels for board metadata rather than a third type family.

### Hierarchy
- **Display** (600, responsive clamp from 64px to 108px, line-height 0.82): Main “Developer & builder” heading; a mobile-specific clamp is used at the narrow breakpoint.
- **Headline** (600, 22px, line-height 1): Board heading; repository and message headings use the same display family at approximately 19–21px.
- **Title** (600, 25px, line-height normal): Profile name plaque; related condensed headings vary by component.
- **Body** (400, 15px, line-height 1.55): Base reading text. Supporting intro copy uses 13–14px and a 1.6 line-height.
- **Label** (700, usually 8–10px, letter spacing about 0.08–0.14em, often uppercase): Board columns, status text, tags, and footer metadata.

### Named Rules
**The Two-Face Rule.** Use Barlow Semi Condensed for display-led names and section headings; use Public Sans for reading text, form controls, and operational labels.

## Layout

The page uses a centered shell capped at 72rem. Its horizontal gutters are 40px per side at wide sizes, 24px through the medium layout, and 16px at the narrow layout. The masthead is a compact top register; the introduction sits above a wide framed repository board, followed by search and filter controls. At desktop widths the board uses fixed metadata columns around a flexible repository-name column. At 900px and below, the column proportions and gaps tighten. At 620px and below, the introduction stacks, language metadata is hidden, and the rows retain index, name, updated date, and source affordance. The source defines additional top spacing from 1500px upward.

Spacing is component-specific rather than a named global scale: observed repeated values include 8–22px control/row gaps and padding, with larger 42–77px section offsets. Preserve the compact row rhythm and the measured shell/board behavior rather than assuming an unobserved spacing token set. The breakpoints in source are 620px, 900px, and 1500px.

### Named Rules
**The Board-First Rule.** On this repository-index surface, keep the repository board as the primary evidence area and keep each repository destination direct. This describes the implemented portfolio surface, not a product-wide ban on other layouts.

## Elevation & Depth

Depth comes mainly from tonal enamel layers, thin borders, and dense board structure. The framed board also carries one soft, broad shadow (`0 18px 50px rgb(0 0 0 / 15%)`); it is not a hard offset shadow. Raised enamel distinguishes the board heading and hovered rows, while line colors define table and control boundaries.

### Shadow Vocabulary
- **Board ambient** (`box-shadow: 0 18px 50px rgb(0 0 0 / 15%)`): Used on the repository board frame.

## Shapes

The interface is predominantly square-edged: board and input frames use thin borders without a general corner radius. The loading-cell placeholder has a 1px corner, and status/language markers are circular. The icon is a square field with horizontal bone bars and one amber block. Do not promote the avatar asset into the visual identity: the page source does not reference it.

## Components

The system favors framed index structures and text-led actions over conventional rounded cards or filled buttons. The snippets and variants are source-derived; where a decorative glyph or eyebrow appears in the page, it is called out below rather than promoted as a reusable component rule.

### Chips
- **Style:** Fork/archive tags are compact, transparent labels with a thin enamel-line border, muted bone text, and minimal horizontal/vertical padding.
- **State:** They communicate repository metadata, not selectable filters.

### Cards / Containers
- **Corner Style:** Square-edged framed board.
- **Background:** Deep enamel body with a raised-enamel heading band.
- **Shadow Strategy:** One soft ambient board shadow; see Elevation & Depth.
- **Border:** Fine outer frame and row/divider rules.
- **Internal Padding:** Board header and footer use 22px horizontal padding at wide sizes, tightening at narrower breakpoints.

### Inputs / Fields
- **Style:** Search uses a deep-enamel fill, thin enamel-line border, and square frame. Language selection stays visually light against the page.
- **Focus:** Global links and fields receive a 2px amber focus outline with 4px offset; the search wrapper also shifts its border to amber while focused within.
- **Disabled:** The language selector is muted and uses a not-allowed cursor when there are no available languages.

### Navigation
- **Style:** A narrow masthead distributes the wordmark and links across one register. Links use small Public Sans text; the current destination has an amber bottom rule. The profile destination is amber. On narrow screens the current-navigation label is hidden, while the GitHub profile link remains.

### Repository Board
A framed, fixed-column index displays each source name, optional description, language when present, update date, and direct source action. Loading, ready, empty, rate-limit, and unavailable states have distinct status text and matching lamp colors. Rows use a raised-enamel hover state and a short arrival animation; reduced-motion preferences shorten animations and transitions.

### Actions
The page has no standalone filled button style. The “Clear filters” button is rendered in the same text-action treatment as the message links; preserve that behavior rather than inventing a primary button variant.

## Do's and Don'ts

### Do:
- **Do** keep source/profile routes obvious and direct, consistent with the verified-source product constraint.
- **Do** use the two shipped font families in their observed display and reading roles.
- **Do** preserve the board's column hierarchy and responsive changes when extending the repository index.
- **Do** retain visible focus treatment and honor the source's reduced-motion override.

### Don't:
- **Don't** invent biography, role history, project claims, testimonials, or contact details; PRODUCT.md says these are unverified.
- **Don't** treat the current `.intro-stamp` eyebrow or text `↗` arrows as reusable design-system components. They are present in the page source but are not canonized here.
- **Don't** describe this as visually verified or as a completed finish review; rendered browser evidence and the requested desktop/mobile captures were not available for this documentation pass.
