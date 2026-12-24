---
name: sk8 studio cover
description: a maker's sketchbook cover for sk8 studio, drawn in natural dyes with a pixel skate ride on the front page.
colors:
  hemp-cream: "#ede4d0"
  walnut-ink: "#2a221d"
  madder-clay: "#a4472f"
  onion-ember: "#c46a2c"
  dandelion-gold: "#d8a93f"
  avocado-blush: "#dda7a0"
  yarrow-moss: "#6f7843"
  indigo-dusk: "#2f4a6b"
  moss-stub: "#5f673a"
  ember-stub: "#d07c43"
typography:
  display:
    fontFamily: "Rubik Bubbles, Patrick Hand, cursive"
    fontSize: "clamp(3.4rem, 13vw, 8rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "normal"
  headline:
    fontFamily: "Rubik Bubbles, Patrick Hand, cursive"
    fontSize: "clamp(2.4rem, 7vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "normal"
  title:
    fontFamily: "Patrick Hand, Comic Sans MS, cursive"
    fontSize: "1.5em"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "normal"
  body:
    fontFamily: "Patrick Hand, Comic Sans MS, cursive"
    fontSize: "clamp(1.2rem, 1.05rem + 0.5vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Silkscreen, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  wobble: "255px 18px 225px 18px / 18px 225px 18px 255px"
  wobble-2: "18px 225px 18px 255px / 255px 18px 225px 18px"
  rink: "14px 22px 12px 26px / 24px 12px 22px 14px"
  field: "10px 14px 9px 15px / 14px 9px 15px 10px"
  bin: "26px 26px 14px 22px / 26px 26px 24px 12px"
  pill: "999px"
  focus: "6px"
  tab: "10px 14px 0 0 / 9px 12px 0 0"
spacing:
  xs: "0.4rem"
  sm: "0.6rem"
  md: "1rem"
  lg: "1.5rem"
  edge: "clamp(16px, 5vw, 48px)"
  wide: "1080px"
components:
  button-primary:
    backgroundColor: "{colors.walnut-ink}"
    textColor: "{colors.hemp-cream}"
    rounded: "{rounded.wobble}"
    padding: "0.5rem 1.4rem 0.6rem"
  button-primary-hover:
    textColor: "{colors.dandelion-gold}"
  button-light:
    backgroundColor: "{colors.dandelion-gold}"
    textColor: "{colors.walnut-ink}"
    rounded: "{rounded.wobble}"
    padding: "0.5rem 1.4rem 0.6rem"
  button-light-hover:
    backgroundColor: "{colors.hemp-cream}"
    textColor: "{colors.walnut-ink}"
  plaque:
    backgroundColor: "{colors.walnut-ink}"
    textColor: "{colors.hemp-cream}"
    rounded: "{rounded.wobble}"
    padding: "1.1rem 0.9rem 1.4rem"
  ticket:
    backgroundColor: "{colors.hemp-cream}"
    textColor: "{colors.walnut-ink}"
    rounded: "{rounded.field}"
    padding: "1.2rem 1.3rem 1.4rem"
  ticket-stub-moss:
    backgroundColor: "{colors.moss-stub}"
    textColor: "{colors.hemp-cream}"
    padding: "1rem 0.9rem"
  ticket-stub-ember:
    backgroundColor: "{colors.ember-stub}"
    textColor: "{colors.walnut-ink}"
    padding: "1rem 0.9rem"
  tag-chip:
    backgroundColor: "{colors.dandelion-gold}"
    textColor: "{colors.walnut-ink}"
    rounded: "{rounded.wobble-2}"
    padding: "0.05em 0.25em 0.1em 0.5em"
  chip-selected:
    backgroundColor: "{colors.walnut-ink}"
    textColor: "{colors.hemp-cream}"
    rounded: "{rounded.wobble}"
    padding: "0.35rem 0.9rem"
  dial-step:
    backgroundColor: "{colors.dandelion-gold}"
    textColor: "{colors.walnut-ink}"
    rounded: "50%"
    size: "44px"
  channel-card:
    backgroundColor: "{colors.avocado-blush}"
    textColor: "{colors.walnut-ink}"
    rounded: "{rounded.rink}"
    padding: "1.3rem 1.4rem 1.5rem"
  on-air-pill:
    backgroundColor: "{colors.dandelion-gold}"
    textColor: "{colors.walnut-ink}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.8rem 0.3rem 0.6rem"
  links-tab:
    backgroundColor: "{colors.walnut-ink}"
    textColor: "{colors.hemp-cream}"
    rounded: "{rounded.tab}"
    padding: "0.3rem 1.1rem 0.15rem"
  pick-button:
    backgroundColor: "{colors.hemp-cream}"
    textColor: "{colors.walnut-ink}"
    rounded: "{rounded.wobble}"
    padding: "0.35rem 1.1rem 0.45rem"
    height: "52px"
  sleeve:
    backgroundColor: "{colors.madder-clay}"
    textColor: "{colors.hemp-cream}"
    rounded: "{rounded.rink}"
    padding: "1.1rem 1.1rem 1rem"
  sleeve-disc:
    backgroundColor: "{colors.walnut-ink}"
    rounded: "50%"
    size: "3rem"
  why-note:
    backgroundColor: "{colors.walnut-ink}"
    textColor: "{colors.hemp-cream}"
    rounded: "{rounded.wobble}"
    padding: "1rem 1.2rem 1.2rem"
  note-text:
    backgroundColor: "{colors.avocado-blush}"
    textColor: "{colors.walnut-ink}"
    rounded: "{rounded.wobble}"
    padding: "0.7rem 1rem 0.8rem"
  field-input:
    backgroundColor: "{colors.hemp-cream}"
    textColor: "{colors.walnut-ink}"
    rounded: "{rounded.field}"
    padding: "0.7rem 1rem"
    height: "52px"
  night-band:
    backgroundColor: "{colors.indigo-dusk}"
    textColor: "{colors.hemp-cream}"
  nav-bar-top:
    backgroundColor: "{colors.hemp-cream}"
    textColor: "{colors.walnut-ink}"
    height: "44px"
  nav-bar-phone:
    backgroundColor: "{colors.walnut-ink}"
    textColor: "{colors.hemp-cream}"
---

# Design System: sk8 studio cover

Scope: every page built on `cover.css`: the home page with its long road (`index.html`, plus `entrance.css`), the crate under `collections/` (boards and the application form), the radio under `radio/`, the play page under `play/` (plus `play.css`), the 404, and the nav they share (play, radio, crate). The older JS-built pages (`archive/`, `gallery/`, `terrasse/`, `forest/`, and the root `index.css`, `script.js`, `helper.js`) keep a legacy look and are out of scope. The studio and gallery design system in the repository root does not cover this site; the brand guide wins over the repo's old look.

## Overview

**Creative North Star: "The Dyer's Sketchbook"**

A maker's notebook, not an app. Every colour is a natural dye, every frame is drawn with a thick walnut-ink line, and nothing is quite straight: corners are wobbly cut paper, and plaques, tickets and buttons lean when you touch them. The front page is a toy first. A 16-pixel skater called bushsk8r rides a long road through the four stages of the loop (compost, analyse, edit, open source) to the studio's door, and the page's job is to let a visitor play before it asks anything of them: the two ways in sit above the road from the start, so no visitor has to ride to get in.

The system is flat and warm. Depth comes from line weight, overlap and dashed versus solid strokes, never from shadow. Type is hand lettering: a bubbly display face for titles, a handwritten body, and a pixel face for furniture and labels. The fonts are self-hosted placeholders until the handwriting font exists, so the pairing is provisional while the roles are not. Copy is lowercase and plain, in the voice of a note tucked into a sketchbook.

The one place the notebook goes dark is the night band, where the application form sits on indigo dusk. Everything else lives on hemp cream.

**Key Characteristics:**
- Thick walnut-ink line (3px) around every drawn thing, dashed (3px) as the section divider.
- Wobbly cut-paper corners from one two-radius recipe, mirrored for variety.
- Things lean, never lift: plaques rotate -1deg on hover, buttons -2deg, a game ticket lifts 4px and tips 1deg.
- Natural-dye palette on hemp cream, ink never pure black.
- Hand, bubble and pixel lettering, all lowercase in voice.
- No shadows, no gradients; light is the clock inside the ride.

## Colors

A palette of eight natural dyes on warm hemp paper, with walnut ink for every line and word.

### Primary
- **Madder Clay** (#a4472f): headlines, the wordmark, links on hover, board and channel titles, glosses, the tourist plaque's band, the studio's roof and the radio mast. The one voice that speaks in colour on cream.

### Secondary
- **Dandelion Gold** (#d8a93f): patches and level-up moments: the sleeve disc's label, the distance ribbon's fill, the light button and dial steps, the tower waves, the ride's flowing trail and dandelions, and accents on dark grounds (plaque names, night band, why-note).
- **Indigo Dusk** (#2f4a6b): night. The application band and the ride's night sky.

### Tertiary
- **Onion Ember** (#c46a2c): shapes only: wheels, the dusk sky, one ticket's dot, the on-air lamp and the dial's current tick. Never small text.
- **Yarrow Moss** (#6f7843): shapes only: trees, grass, shoes, dandelion stems, one ticket's dot, and the crate's bin (washed 22% into cream). Never small text.
- **Avocado Blush** (#dda7a0): soft fills: the radio card (washed 40% into cream), the fourth sleeve dye and the tracklist's note patch (washed 40%), the sunrise sky, invalid-field and status dashes on night.

- **Moss Stub** (#5f673a) and **Ember Stub** (#d07c43): the two game ticket stubs, each a shade off its dye because they carry small words. Nowhere else.

### Neutral
- **Hemp Cream** (#ede4d0): the page, stickers, game tickets, fields, midday sky, text on ink and dusk.
- **Walnut Ink** (#2a221d): all body text, every line, the phone nav bar, the plaques, the why-note, the dial strip, the ride's line colour by day.

The dyes are listed in tonal ramps in the sidecar; the frontmatter is normative for values.

### Named Rules
**The Never-Black Rule.** Ink is walnut (#2a221d), never pure black, for lines and text alike.

**The Shapes-Only Rule.** Ember and moss are shapes, never small text. They have no job as words. Where small words must sit on one (a ticket's stub), the ground shifts a shade until they reach 4.5:1.

**The Patch Rule.** Gold is for patches and level-up moments, not for general decoration. Its rarity is what makes a flowing trail or a won round feel earned.

**The Night Rule.** Dusk is night. It is used for the application band, the ride's night sky and the purist plaque's band (the gallery's door), and for nothing that is meant to be daytime.

## Typography

**Display Font:** Rubik Bubbles (with Patrick Hand, cursive)
**Body Font:** Patrick Hand (with Comic Sans MS, cursive)
**Label/Mono Font:** Silkscreen (with ui-monospace, monospace)

**Character:** Hand lettering in three registers: bubbly for titles, handwritten for talking, pixel for the furniture of the ride and the boards. All three are self-hosted and are placeholders until the handwriting font exists; swap the family, keep the roles.

### Hierarchy
- **Display** (400, clamp(3.4rem, 13vw, 8rem), 1): the page h1 in madder clay; on the radio page clamp(2.8rem, 10vw, 6rem), on the crate clamp(2.8rem, 9vw, 4.6rem), and on the home page's title row a smaller clamp(2.2rem, 9vw, 3.6rem) so the ride stays the hero.
- **Headline** (400, clamp(2.4rem, 7vw, 4rem), 1): section h2 in madder clay, gold on the night band. Balanced wrapping.
- **Title** (400, 1.5em, 1.15): h3; game ticket names clamp(1.6rem, 4vw, 2rem). Plaque names go back to bubble, in gold, at clamp(1.6rem, 6vw, 2rem). Board titles are 1.6em in clay; channel names clamp(1.8rem, 5vw, 2.6rem) in clay, with the channel's description set after the name at 0.55em ("name - description").
- **Body** (400, clamp(1.2rem, 1.05rem + 0.5vw, 1.4rem), 1.5): everything else; lead paragraphs are 1.25em at 1.35. Paragraphs max 62ch with pretty wrapping.
- **Label** (400, 0.875rem, 0.02em, lowercase): Silkscreen on ride readouts, the ribbon's stops (0.68rem), "two ways in" (0.8rem), dress-up legends, sleeve counts, track numbers, the on-air line, eyebrows and the back-to-games chip. The ride's help line returns to Patrick Hand at 1rem. The doors' heading ("two ways in") and "your road in" are Silkscreen at 0.8rem.

### Named Rules
**The Lowercase Voice Rule.** Copy is lowercase, short and plain: "a space where you are free to play." Labels are never uppercased.

**The Pixel Furniture Rule.** Silkscreen carries instruments and labels only (clock, counts, legends, numbers), never paragraphs.

## Layout

A single centred column, max 1080px (`--wide`), with a fluid side gutter of clamp(16px, 5vw, 48px) (`--edge`). Sections pad clamp(2.5rem, 8vw, 5rem) vertically and are separated by a 3px dashed ink rule, except around the ride, the game tickets and the night band. The night band runs full width with its content held to the same 1080px.

The home page is its own narrower column: 880px, widening to 1400px from 900px up, with the title and lead on one baseline row. Below them, the distance ribbon, the rink and its help bar all take the rink's exact width (a whole-number multiple of the canvas, centred), so no pixel column is ever stretched unevenly (below 520px the ribbon alone takes the full column, to keep its stage names apart). Under the title, lead and one line saying what the studio is, "two ways in" comes first: two compact plaques side by side (a two-column grid at every width, 12px gap), each hung on a 3px ink string; the ribbon and ride follow. When the road ends, the ride bar gives way to the "your road in" strip and "ride again". The page ends on one quiet contact line. The nav ends with an Instagram icon linking to @sk8.labs (drawn inline, ink, clay on hover; the nav's wavy underline has no text to mark on an icon), set apart from the text links by a 3px dashed upright line (in the phone bottom bar: a cream line, the icon blush on hover, as clay is too dark on ink). The play page's game tickets are a two-column grid, a single column from 700px down; once a game is open its section widens to 1400px from 900px up. The radio is a single stacked column: dial, then channel card, which splits into head and links side by side from 700px. Two breakpoints matter most: 700px (at and below it the nav moves to the bottom bar and grids stack) and 520px (the home ride's world grows from 60 to 90 pixels tall, plaques tighten); 900px only widens the home and play columns. The top bar is sticky, 3px ink underline, with nav links at least 44px tall; below 700px the nav becomes a bar fixed to the screen bottom. Route any new sticky offset through the 5rem scroll padding already set.

Touch targets are at least 44px (chips, nav links, summary, back-to-games chip, fields 52px). Spacing is rem-based and tight: 0.4, 0.6, 1, 1.5rem gaps do most of the work.

The crate runs sideways: a **bin** holds one row of sleeves (each min(78%, 260px) wide, 1.4rem apart) that scrolls and snaps, with 3rem of room above for a rising record. At 600px and below the tag list drops from the whole sentence instead of from its button.

Moving between pages, the page fades over in 0.2s and, from 701px up, the top bar stays put. With reduced motion, or in a browser without page transitions, the next page simply opens.

## Elevation & Depth

Flat, no shadows, no gradients. Depth is drawn: a 3px ink line, a hang (the plaques hang on 3px ink strings), and the contrast of solid versus dashed borders (a dashed item means "still in the studio, not open yet"). State is conveyed by movement, not lift: buttons rotate -2deg on hover, a plaque -1deg, a game ticket lifts 4px and tips 1deg. "Your road in" rises 8px into place once (0.35s), and not at all with reduced motion. Menus and popovers do not exist here.

### Named Rules
**The Drawn-Not-Lit Rule.** Separation comes from ink lines, overlap and dash patterns. Do not add box-shadow, blur or glow.

## Shapes

Hand-cut paper. The signature corner is the wobble: opposing long and short elliptical radii (255px 18px 225px 18px / 18px 225px 18px 255px) with a mirrored second form (`wobble-2`) so neighbours do not match. The rink and sleeves use a gentler four-value wobble (14px 22px 12px 26px / 24px 12px 22px 14px) and form fields a small one (10px 14px 9px 15px / 14px 9px 15px 10px). The on-air nav lamp, sleeve discs and dial steps are circles, and game tickets are cut on the small field wobble with a dashed tear line before their stub. Lines are 3px solid ink for containers, 2px for chips, items and media, 3px dashed for section dividers and unseen things. Focus is a 3px ink outline offset 4px (cream on the phone nav bar and night band, gold on form fields).

### Named Rules
**The Never-Square Rule.** Containers, buttons and chips carry a wobble, pill, circle or arch. Nothing hand-drawn has a plain 90-degree corner.

## Components

Hand-cut and tactile: thick walnut-ink lines, wobbly cut-paper corners, stickers a little askew.

### Buttons
- **Shape:** wobble corners (`--wobble`).
- **Primary:** walnut ink fill, hemp cream text, 1.2em, padding 0.5rem 1.4rem 0.6rem. The base recipe; no cover page shows it bare today.
- **Hover / Focus:** text turns dandelion gold and the button rotates -2deg (0.15s ease-out); focus is the 3px ink outline.
- **Light (on the night band):** dandelion gold fill, ink text; hover flips to cream fill with ink text. Used for "send it in".
- **Quiet button:** no fill, underlined, 1rem hand type at 80% ink, clay on hover, 44px tall ("skip to the end", "ride again").
- **Text button:** no fill, underlined, in pixel type ("wash the path clean", "try again").
- **Dial steps:** gold circles with a 3px ink line, 44px, ◀ ▶; they tilt -2deg on hover or focus, give a small 28deg twist when turned (by click or arrow key), and dim to half when there is nowhere to turn.
- **Throw buttons (play, rock paper scissors):** cream, 2px ink line, wobble corners (mirrored on every second one), 52px tall, an emoji then the element's name; they tilt -2deg on hover and press to ink fill with cream text. A won round is a gold patch, 2px ink line, tipped -1.5deg. Beside the words the two throws meet, and the loser stays beaten in the winner's own way: fire shrivels it, water washes it aside, rock flattens it, paper covers it, scissors cut it in two.

### Chips
- **Style:** 2px ink border, wobble corners, min 44px tall, radio-driven.
- **State:** selected is ink fill with cream text; a focus ring shows on the hidden radio's chip. Used in "gear up": the board alone on the home page (bushsk8r always wears the afro there), board and hair on the small rides.

### Tag Sentence (the crate)
On the bin's cream lip, one sentence in bubble type, clay, clamp(1.6rem, 4.4vw, 3rem): "show me boards about". Each picked tag is a gold chip (3px ink line, the mirrored wobble, Patrick Hand) with a drawn cross that takes it out; the button after it ("anything", then "+ and…") is dashed, and turns solid gold on hover or while open. Its list is a cream card with the rink wobble, one pill row per tag with a pixel count, gold on hover or focus. A change reshuffles the sleeves (0.45s, none with reduced motion). When nothing fits, a dashed cream note offers to drop each tag.

### Cards / Containers
- **Plaques (the two ways in):** the home page's doors. Compact ink cards, 3px ink line, wobble corners: a dyed band across the top (clay for tourist, dusk for purist) over a thin cream stripe, both hard stops; the name in gold bubble type, a cream line of what is behind the door, and a gold wavy-underlined way in at the foot. A ride that carried scraps pins them along the tourist plaque's foot in their own colours.
- **Game tickets (play):** one per game, two side by side (stacked below 700px). A cream ticket, 3px ink line, the field wobble: a pixel "no. N" after a dye dot (2px ink ring), the name in Patrick Hand at clamp(1.6rem, 4vw, 2rem), the pitch; then a dyed stub (moss, ember) behind a 3px dashed ink tear line, the call to play ("take the board", "throw a hand") in pixel type reading bottom to top, cream on a darker moss (#5f673a) and ink on a lighter ember (#d07c43), each a shade off its dye so the small words reach 4.5:1; the dye dot keeps the true dye. The whole ticket is the link; it lifts 4px and tips 1deg on hover, still under reduced motion. Picked, its stub tears off and falls over the game that has already opened (0.45s, none under reduced motion).
- **Sleeves (the crate):** each board is a square record sleeve in the bin's sideways row, 3px ink line, the rink wobble, dyed from its own id, so the colour never shifts as boards come and go (`dyeOf()` in `collections/slugs.js`: clay, gold, dusk, blush, cream text on clay and dusk): the title in bubble type, up to two lines of description, a pixel foot (count, curator) and an ink disc with a gold label peeking out. The whole sleeve is the link; on hover it lifts 6px and tips 1deg (still under reduced motion) and its record (`.record`, an ink disc with one groove, hidden behind the sleeve) comes up out of the crate, on keyboard focus too. Picked, the sleeve travels to its place on the board's page (0.45s, a view transition between pages; none under reduced motion or in a browser without it). The last slot is an empty dashed sleeve, "your board here", that jumps to the application form; a clay "make things too? become a purist ↓" line under the lead does the same before the boards.
- **A board's page:** a 340px column with the board's own sleeve (same dye, shrunk to its words: min 12rem, 8rem on a phone), its description and meta, and the liner notes (the arrangement: clay title, pixel act names, under a 3px dashed rule), sticky beside a **tracklist**: a pixel heading over a 3px ink rule, then one row per thing, under a small pixel line when there is something to say ("noted : december 2026", an artifact's own date, "still in the studio"), numbered A1… for the first half and B1… for the rest, between 2px dashed rules; a thing still in the studio gets a dashed outline. One column at 700px and below. Under the tracklist, the next board's name (only when there is another) and an invitation to become a purist. A board that isn't out shows a dashed "not here" sleeve, three ways on (the crate, play, the cover), then the small ride.
- **Channel card (the radio):** a blush wash (40% avocado blush into hemp cream) inside a 3px ink line with the rink wobble; it slides in from the side the dial turned towards, at most 28px, over 0.28s (none with reduced motion). The head: a gold pill "on air" (2px ink line) holding the ember lamp (a 12px circle, 2px ink line), the name in clay with the description after it, smaller, a pixel "curated by", the playlist title in hand type (hidden without a title). The links: an ink plaque tab lettered "links" in pixel type on the top edge of a cream ticket (3px ink line, the field wobble, solid 2px ink rules between cells), each cell one link at least 48px tall and 9rem wide, wavy clay underline, a ↗, a gold patch on hover. From 700px the head and the links sit side by side, split by a 2px dashed ink line, the links centred top to bottom; narrower they stack with the dashed line between. Then, across the foot, the arrangement as a `details` why-note: shut, a cream strip with a 2px dashed ink line; open, the ink card with a gold summary; each act under a 1.1rem gold pixel "act N: <name>" heading, any table in it ruled on every row and column (2px solid, the text colour) and scrolling sideways when wide.
- **Why-note (radio):** ink fill, cream text, gold headings, wobble corners; it states why a channel's playlist belongs together. On a crate board the same words are the sleeve's liner notes.
- **Items (in a tracklist):** a pixel number on the left, the words on the right, with no frame of their own; a thing still in the studio is dashed (2px, mirrored wobble). Pictures and video carry a 2px ink line and the wobble. A note's text sits on a blush patch washed 40% into cream.
- **Shadow Strategy:** none; see Elevation & Depth.

### Inputs / Fields
- **Style:** cream fill, 3px cream border so the field reads as a cream slab on the dusk band, field wobble, min 52px, hint text 0.85em, placeholder darkened to ~70% ink for contrast.
- **Focus:** 3px gold outline offset 3px.
- **Error:** the border turns blush and dashed, with a wavy blush-underlined cream message that starts with "↑". A status box uses a 2px dashed blush border; success uses a 2px dashed gold border, with the applicant's own dashed sleeve dropping in under it (their name, what they make, "waiting for a maker").
- **Honeypot:** a field off-screen, out of tab order and hidden from assistive tech.

### Navigation
Sticky top bar: cream, 3px ink underline, logo (30x40) and "sk8 studio" in bubble type in clay on the left, links on the right in 1.05rem Patrick Hand. Every page has the same three links, "play", "radio", "crate"; the current page's link wears the wavy underline. After them, past a 3px dashed upright line, an Instagram icon (26px, drawn inline in ink) links to @sk8.labs in a new tab; it has no text to underline, so hover turns it clay (blush on the phone bar). On the home page, while a channel is on air and the ride shows the studio, the *radio* link gets a small ember lamp before its plain word (the link itself is unchanged, so it never reads as the current page); the lamp blinks for 5 seconds (four stepped 1.25s beats), then stays lit, and does not blink again when the studio returns to view; with reduced motion it is lit and still from the start. At 700px and below the links leave the bar for an ink bar fixed to the screen bottom (cream links, spread evenly). Hover is a 2px wavy underline. A skip link slides in from the top.

### The Radio Dial
On `/radio/`: the two dial steps either side of an ink wobble strip holding one cream tick per on-air channel, each tick a 44px button for pointers only (it grows taller on hover); a taller ember mark slides under the current one (0.15s, still with reduced motion). Under it every station is listed by name as a wobble-cut button at least 44px tall, the current one on gold with a wavy underline; a long list scrolls inside 12rem. The arrow keys turn it too, and the address remembers the station. The channel card sits below. The dial only appears with two or more channels.

### The Ride (signature component)
Two rides share one sprite and one set of rules. Both draw at whole pixels with `image-rendering: pixelated` (crisp-edges as the fallback) inside a button with a 3px ink line and the rink wobble.
- **The long road (home, `entrance.js`):** a 160 x 60 world (160 x 90 below 520px), drawn at the largest whole-number scale that fits the column. The road runs through the four stages, each with its props (compost heaps and loose scraps; scraps pinned to posts and marked; washing lines of pages being cut down; signposts saying "almost", then "there"). A **distance ribbon** above it fills in gold behind ink stop lines, the current stage wavy-underlined in pixel type. Light follows distance: blush sunrise, cream midday, ember dusk, dusk night with stars. At the end stands the studio: a clay roof strip lettered "sk8 studio" in a 3x5 pixel alphabet, an ink wall with gold windows, the two doorways (tourist with an open crate of zines, gallery with a clay door) and four lamps that light one by one. A **radio tower** stands on the roof: a clay A-frame mast; while a channel is on air its tip blinks gold and ember and three gold rings ripple out from it. Ride in rhythm and a deer and a coyote come to meet you; scraps that lifted into your tail fly into the crate. The road strip under the ride repeats the whole road with a gold dot per dandelion.
- **The small ride (the 404, a crate board, play's forest):** a 128 x 40 endless circuit scaled to the column width.
- **Sprite:** bushsk8r is a 16 x 16 pixel figure drawn from text frames (ride A/B and three kick frames). Line is ink by day and cream at night; shoes are moss and flash gold on a steady kick; wheels are ember. Hair is a separate layer (afro, or none), and the board can be a skateboard, a banana (gold) or a loaf (clay). Dress-up chips and the ride's progress are remembered locally.
- **Light is the clock** (small ride): the sky follows how far you have ridden (900px per day): sunrise on avocado blush (to 20%), midday on hemp cream (to 60%), dusk on onion ember (to 80%), night on indigo dusk with a cream line. A 4px sun (gold at midday, clay otherwise) or a cream moon crosses the sky. Time moves only when you ride, and the current phase is printed in pixel type beside "time".
- **Dandelion traces:** ride in steady rhythm and flow reaches 0.6; dandelions (moss stem, gold head, ember at midday) are left on the path, kept at least 6px apart, off the bridge, and stored locally so they are there next lap and next visit. "wash the path clean" removes them with 8 seconds to "bring them back".
- **Flow trail:** a trail behind the skater lengthens with flow, dotted in clay (cream at night) and turning solid, two rows deep and gold at flow 0.6. Mashing stumbles; bridge posts over the creek pulse gold on the beat you keep.
- **Reduced motion:** with `prefers-reduced-motion` the sprite steps at five pictures a second instead of ten, the creek shimmer stops, a stumble recolours the line to ember instead of shaking, and smooth scroll and hover transitions turn off. On the long road the arrival cuts straight to the settled scene (lamps lit, guests in place), the tower's waves hold still, the dial's mark and the channel card's fade turn off, and the nav's on-air lamp stays lit and still.
- **Access:** the canvas is hidden from screen readers; the button reads "kick bushsk8r", and polite status lines announce stages, light changes and dandelions in words. Space and Enter kick; "skip to the end" goes straight to the arrival at the studio.

## Do's and Don'ts

### Do:
- **Do** draw every container with the 3px walnut-ink line (`--line`) and a wobble corner (`--wobble`).
- **Do** keep ink at walnut (#2a221d) and cream at hemp (#ede4d0).
- **Do** use onion ember and yarrow moss for shapes (windows, wheels, trees, stems) only.
- **Do** reserve dandelion gold for patches and level-up moments, and for accents on ink or dusk grounds.
- **Do** use indigo dusk for night: the application band, the ride's night sky and the purist plaque's band.
- **Do** write copy in lowercase, short and plain.
- **Do** keep touch targets at 44px or more and give dark grounds a cream focus ring.
- **Do** show "not open yet" as a dashed border and "open" as solid.
- **Do** honour reduced motion: slower sprite frames, still water, colour instead of shake.

### Don't:
- **Don't** use pure black (#000) anywhere; ink is never pure black.
- **Don't** set small text in onion ember or yarrow moss.
- **Don't** add box-shadows, gradients or glows; depth here is drawn.
- **Don't** use square 90-degree corners on hand-drawn elements.
- **Don't** use the pixel face for paragraphs or the bubble face for body text.
- **Don't** carry this look onto the older pages, or the studio and gallery palette onto this site; they are separate systems.
