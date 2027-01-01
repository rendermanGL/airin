# Riotters.com technical breakdown

Inspection date: 1 January 2027.  
Target: [https://riotters.com](https://riotters.com) and every URL listed in `https://riotters.com/sitemap.xml`.

This note separates **confirmed** findings (present in HTML, CSS, JS bundles, response headers, or network requests) from **inferred** findings (likely from behaviour or naming, but not proven in source). Headless Chrome in this environment reported `(hover: none)` and not `(pointer: fine)`, so Lenis and the custom cursor did not activate during automated browsing. Those systems are still confirmed from the production bundles.

## Site map covered

Confirmed from `sitemap.xml`, `llms.txt`, and fetched HTML:

| Path | Role |
| --- | --- |
| `/` | Home: hero, client reel, selected work, stats, testimonials, five capabilities, studio principles, lab strip |
| `/work` | Case-study index |
| `/work/sedai`, `/bizee`, `/knock-audio`, `/rtt-01`, `/norton-money`, `/lunacy-audio`, `/sparrowbid`, `/partnerup`, `/4th-moment`, `/receptionos`, `/eyebou` | Case studies |
| `/capabilities` | Five capability chapters |
| `/studio` | Team, awards, principles |
| `/lab` plus `/lab/aevion`, `/valessa`, `/smartcity`, `/cryptolink`, `/lighthouse`, `/aniwall`, `/opalize`, `/codefus`, `/bubblegum` | Internal experiments, opened as drawers over the lab index |
| `/music-tech` | Music-software practice page |
| `/contact` | Contact, voice-memo brief, Calendly |
| `/privacy-policy`, `/cookies-policy` | Legal |

Shared chrome on every page: fixed 12-column header, `SOUND: ON/OFF` switch, Contact CTA, cookie banner, custom cursor node, intro wrapper.

## Stack

**Confirmed**

- Hosted on **Vercel** (`server: Vercel`, `x-vercel-cache`, `x-matched-path`).
- **Next.js App Router** (`/_next/static/immutable/chunks/…`, `x-nextjs-prerender: 1`, RSC `vary` headers, Turbopack chunk).
- **React** client components (minified React compiler runtime in the chunks).
- **Payload CMS** strings appear in several chunks; marketing copy also lists Payload CMS. Admin is disallowed in `robots.txt` (`Disallow: /admin`).
- Media lives on `media.riotters.dev` (AVIF/JPEG via `/_next/image`, MP4 case and lab reels). Extra media hosts allowed by CSP: Vercel Blob and Cloudinary.
- Analytics and ads: Google Tag Manager / Analytics, Google Ads, FullContact, LinkedIn Insight. Booking: Calendly.
- Strict CSP, HSTS, `llms.txt` / `llms-full.txt` for agents.

**Inferred**

- The public site is a custom Next front end over Payload, not Webflow, even though capability copy mentions Webflow as a client deliverable.

## Typography and layout

**Confirmed**

- Three self-hosted families, preloaded as woff2:
  - `helveticaText` (400/500) for body
  - `helveticaMicro` (500) for labels, nav, meta
  - `helveticaDisplay` (400/500) for large headlines
- Fallback faces are Arial with `size-adjust` metrics to limit layout shift.
- Utility CSS is Tailwind-like (`--spacing`, `lg:grid-cols-12`, `font-micro`, `text-label`).
- Layout is a tight 12-column grid, 8px page gutters, hairline rules, uppercase micro labels, lots of whitespace, black type on white.
- Accent is a single cyan used on primary buttons (`CONTACT US`, `BOOK A DISCOVERY CALL`).
- `color-scheme: only light`.
- `prefers-reduced-motion: reduce` forces near-zero transition/animation durations and disables several clip/scroll effects.

## Loading and intro sequence

**Confirmed**

- Initial HTML ships `data-intro="pending"`. After client boot the attribute becomes `revealed` (observed at runtime).
- Intro uses clip-path wipes (`data-reveal-wipe`), letter fades (`data-letter-fade`), hero lift (`data-hero-lift`), art reveal/swell (`data-art-reveal`, `data-art-swell`).
- `<noscript>` CSS forces those elements visible if JS never runs.
- A timed intro hold exists (`data-intro-hold`). One client chunk waits up to ~2s on desktop fine-pointer sessions before finishing intro work; reduced-motion or native-scroll sessions skip that delay.
- Logo in the header is a Lottie/Rive-style animation (`/assets/Logo-Morph.json`, `loadAnimation`).

## Smooth scrolling

**Confirmed**

- The site ships **Lenis 1.3.26**. The constructor is visible in the bundle (`window.lenisVersion = "1.3.26"`).
- Instantiated options:

```js
{
  autoRaf: false,
  duration: 1,
  easing: (e) => Math.min(1, 1.001 - 2 ** (-10 * e)),
  orientation: "vertical",
  gestureOrientation: "vertical",
  smoothWheel: true,
  wheelMultiplier: 0.65,
  touchMultiplier: 2,
  syncTouch: false
}
```

- Lenis is **not** given its own `requestAnimationFrame` loop. A React effect adds `lenis.raf` to the **GSAP ticker** and sets `gsap.ticker.lagSmoothing(0)` so scroll and animation stay in lockstep.
- Lenis is destroyed when this media query matches:

```text
(max-width: 1024px), (hover: none), (any-pointer: coarse)
```

  That is the site’s “native scroll” mode. CSS variants named `native-scroll:*` also flip layout (sticky studio panels become static, some canvases hide).
- Nested drawers and cookie panels set `data-lenis-prevent` so inner overflow stays native.
- A custom scrollbar component is present and only meaningful when Lenis is active.
- GSAP **ScrollTrigger** drives pinned/progress scenes (hero lens pass, capability chapters, studio track). GSAP **Observer** is also bundled. **MorphSVG** 3.15.0 is present for logo/path morphs.

**Inferred**

- The heavy, slightly slowed wheel (`wheelMultiplier: 0.65`) plus 1s exponential ease is the “expensive” inertial feel. Native trackpad momentum is replaced rather than layered (`syncTouch: false`).

## Mouse, cursor, and hover

**Confirmed**

- Native cursor is replaced only when `(pointer: fine)` matches and a reduced-motion helper is false. Touch pointer events hide the custom cursor.
- The cursor is a **fixed DOM node**, not WebGL:
  - white fill, `mix-blend-difference`
  - `data-cursor-mode` values observed in code: `hidden`, `rest`, `hover`, `pause`, `fade`
  - sizes: rest `8px`, hover `16px`, pause `80px`
- Follow is lerped on the GSAP ticker with exponential smoothing:
  - time constant `30ms` normally, `60ms` in hover mode
  - formula equivalent to `current += (target - current) * (1 - 2^(-dt/tau))`
- Hover targeting:
  - links, buttons, and ARIA widgets → `hover` (or `fade` for short arrow buttons)
  - `[data-pause-cursor='on']` surfaces (home reel, some sliders) → `pause` plus a glyph
  - glyphs from `data-cursor-glyph`: `pause`, `play`, `expand`, `collapse`
  - inputs, textareas, iframes hide the custom cursor so text editing stays native
- `html[data-cursor=on]` is set after the first non-touch pointer move.
- Work tiles (`data-case-tile`) prefetch hover AVIF sequences (`/_next/image?.../hover/...-01.avif` through `-09.avif`) on pointer/scroll.
- Capability rows on desktop fine pointers use `data-card-slot` hover switching, gated to `(min-width: 64rem) and (hover: hover) and (pointer: fine)`.
- Magnetic/parallax pointer followers exist on some art (ticker-lerped transforms).

**Inferred**

- Difference blending is why the cursor stays visible on both white pages and dark photography without a second colour.

## Page transitions

**Confirmed**

- Client navigation uses the **View Transitions API** (`document.startViewTransition`, `::view-transition` rules) via React/Next view-transition support.
- Case studies and lab items behave like overlay/detail views (`CLOSE` control, lab drawer with `data-lab-drawer` on `<html>`).
- Lab URLs such as `/lab/aevion` still render the lab index underneath a drawer.

**Inferred**

- The “no full reload” feel is App Router client navigation plus view transitions, not Barba.js. No Barba runtime was found.

## WebGL, canvas, and motion graphics

**Confirmed**

- Marketing-site bundles do **not** contain `THREE`, `WebGLRenderer`, or shader source. Mentions of “Three.js” and “WebGL” in HTML are capability/lab **copy**, not the runtime of riotters.com itself.
- Runtime canvases:
  - Home hero: full-viewport canvas (`data-field-wraps`) drawing a 2D line/flow field that resolves from noise toward a readable mark. Mobile screenshot shows the same field as a line vortex.
  - Footer on every inspected page: wide, short canvas (~1414×115) with a line-field “RIOTTERS” wordmark.
  - `/capabilities`: extra square canvases for chapter art.
  - `/studio`: pixelated canvas plus other canvases; one studio canvas is `native-scroll:hidden`.
  - `/music-tech`: waveform-style canvas.
- Canvas code uses `getContext("2d")`, not WebGL, for these marketing fields. A 1×1 2D canvas is used to sample CSS colours.
- WebGL2 is feature-detected in a couple of chunks before enabling richer art.
- Case studies and lab cards are mostly **video** (home HTML alone contains 32 `<video>` tags) plus AVIF posters.
- Rive runtimes appear in several chunks (interactive vectors, likely lab/music/hero accents).
- Lab detail copy describes real WebGL experiments (Aevion point clouds, Lighthouse, Aniwall, Opalize). Those experiences are presented on riotters.com mainly as video inside the lab drawer. The live WebGL apps are **inferred** to live off this marketing shell or behind the drawer media, because the lab detail HTML did not include a WebGL canvas.

## Sound

**Confirmed**

- Global switch: `[data-sound-toggle]`, `role="switch"`, label `Sound: ON/OFF`. Preference stored in `localStorage` as `on`/`off`. First visit defaults to off until the user opts in or the toggle path enables it. Runtime screenshots showed `SOUND: OFF`.
- UI click sound:
  - idle-preloads `/click.webm` (falls back to `/click.wav`)
  - Web Audio `AudioContext` + `decodeAudioData`
  - master gain `0.5011872336272722` (about −6 dB)
  - unlock/resume on `pointerdown`
  - plays on trusted `click`
- `click.wav` is PCM 24-bit stereo 44.1 kHz, ~1.16 s. `click.webm` is ~7.8 KB.
- A separate haptics helper can synthesize a 4 ms band-passed noise click (`bandpass` 4 kHz, Q 8) and call `navigator.vibrate` on supporting devices. On the marketing site its debug audio path is not the main click.
- Home reel has Pause / Unmute / Expand. Unmute is video audio, separate from the UI click bus.

**Not confirmed**

- No scroll-linked tick or ratchet sound was found in the downloaded chunks. Scroll sound on riotters, if a visitor hears one, was not identifiable in source. The click asset is tied to click events.

## Responsive and mobile

**Confirmed**

- Breakpoint language is Tailwind `lg` (1024px) plus a few custom widths (`105rem`).
- Below 1024px, or on coarse/hoverless pointers, Lenis is off and native scrolling is used.
- Header collapses to logo + `MENU`.
- Custom cursor requires a fine pointer.
- Touch multiplier exists on the Lenis config, but Lenis itself is destroyed in the native-scroll media query, so phones do not get inertial JS scrolling.
- CSS scroll-snap (`html[data-snap-zone]`) is enabled only when motion is allowed and the viewport is `max-width: 1024px`, `hover: none`, or `any-pointer: coarse`.
- Hero art and some canvases change crop/height with `svh` and `lg:` rules.

## Performance tricks

**Confirmed**

- Next image optimizer with AVIF sources and responsive `srcset`.
- Font preloads for the three woff2 files actually used above the fold.
- Click sound fetched on idle (`requestIdleCallback`, 3s timeout).
- GSAP and ScrollTrigger are dynamically imported (`import()` of numbered chunks) rather than all loaded on first paint.
- Videos are used instead of live WebGL for most case/lab visuals.
- `will-change-transform` on the fixed header.
- IntersectionObserver / ResizeObserver used to start and stop tickers when a canvas or meter is off-screen.
- Intro animations are CSS-driven (`clip-path`, custom properties) so they can run without a large JS timeline.
- CSP and static prerender (`x-nextjs-prerender: 1`) keep the first HTML cacheable (`x-vercel-cache: HIT` on the homepage during inspection).

## What to copy for Airin’s site

The riotters feel Jeffrey asked for comes from four interaction systems, not from cloning the agency layout:

1. **Inertial scrolling** — Lenis, GSAP-synced raf, native scroll on touch/small screens.
2. **Lerped pointer** — custom cursor follows with exponential smoothing.
3. **Hover shape change** — riotters changes cursor size/mode/glyph from data attributes on specific surfaces. Airin’s version should do the same on capability, portfolio, and case-study tiles.
4. **Sound** — riotters uses a short click sample, a visible mute switch, and autoplay-safe unlock. Airin’s prototype adds the requested **scroll ticks that thin out as scrolling slows**, which riotters source did not show.

Airin’s existing HUD / light visual design should stay. The prototype should add these behaviours on top, with Three.js used for the cursor layer as requested, even though riotters itself draws the cursor in DOM and uses Canvas 2D for its line fields.
