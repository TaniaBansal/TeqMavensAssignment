# NextCar Dashboard — Frontend Assignment (React.js)

A recreation of the "NextCar — Engineered for Passion" performance dashboard,
built as a plain **React.js** app (Vite) with Tailwind CSS, full light/dark
theme support, and mobile responsiveness.

## 🚀 How to run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the app
http://localhost:5173
```

Build for production:

```bash
npm run build
npm run preview
```

Requires Node.js 18+ (tested on Node 20/22).

## 🧱 Tech stack

- **React 18** (plain React.js, no framework/SSR)
- **Vite** — dev server + build tool
- **Tailwind CSS 3** — utility-first styling, `class`-based dark mode
- **lucide-react** — icon set used for the toolbar and nav icons
- Google Fonts loaded via `<link>` in `index.html` (Playfair Display for the
  display headline, Inter for body/UI text) — no extra font package needed

No backend, database, or external API is used — this is a static UI build.

## 📁 Project structure

```
index.html                Vite entry HTML, loads Google Fonts
src/
  main.jsx                 React root
  App.jsx                   Assembles the dashboard screen + theme provider
  index.css                  Tailwind entry + custom ring/arc utilities
  components/
    ThemeProvider.jsx        Light/dark context, persists choice to localStorage
    ThemeToggle.jsx          Sun/moon pill control in the top bar
    TopBar.jsx               Logo, back button, download/share/confirm actions
    LeftNav.jsx              Dashboard / Home / Settings vertical nav + dashed arc
    RightNav.jsx             Messages / Reports / Sync vertical nav + dashed arc
    Hero.jsx                 Headline, stat columns, and the car portrait frame
    StatBlock.jsx            Single stat (value + label), used 6x in the hero
    CarPortrait.jsx          Custom inline SVG illustration inside the circular frame
    LapTimeline.jsx          Bottom wave path with 5 interactive lap markers
```

## 🎨 Design decisions & assumptions

- **Car photo → custom SVG illustration.** The source design shows a
  photographic car image inside the circular frame. Since no image asset was
  provided, I built a lightweight original SVG (`CarPortrait.jsx`) matching
  the composition (front 3/4 car silhouette over a street backdrop) instead of
  using a stock or scraped photo. **Swap this for the real photography asset**
  by replacing the contents of `CarPortrait.jsx` with an `<img>` tag pointing
  at the actual design file once it's available — the circular mask and
  sizing already match.
- **Fonts.** The headline in the reference uses a bold italic serif
  treatment. I paired **Playfair Display** (display/headline) with **Inter**
  (body/UI), loaded via Google Fonts `<link>` tags in `index.html`.
- **Theme toggle.** Implemented with React context + `localStorage`, no extra
  dependency needed. Defaults to dark mode on first visit, matching the
  reference design; the user's choice persists across reloads.
- **Responsiveness.**
  - `≥ sm` (small tablets and up): the two vertical side navs, the two stat
    columns flanking the car, and the full-width lap wave are all shown as in
    the reference.
  - `< sm` (phones): side navs are hidden to avoid crowding a narrow
    viewport, the six stats collapse into a 2-column grid under the car
    image, and the lap timeline becomes a horizontally scrollable strip so
    all 5 laps stay legible.
- **Interactivity.** The left nav items and the lap markers are clickable and
  swap the "active" state (color, label, weight) — this demonstrates real
  component state rather than a static image recreation.
- **Colors.** Sampled a single racing red (`#e8262c`) as the brand accent and
  near-black (`#0a0a0b` / `#050505`) surfaces for dark mode; light mode
  mirrors the same structure on white/gray surfaces with the same red accent.

## ⚠️ Known trade-offs (given the 1–2 day scope)

- On mobile, the two decorative side navs (with their dashed arcs) are hidden
  rather than reflowed into a bottom tab bar — reflowing them well would need
  a dedicated mobile-only nav pattern not specified in the brief.
- The car image is a placeholder illustration, not the final photography —
  see the note above on where to swap it in.
- No automated tests were added, given the assignment's UI-fidelity focus and
  short timeline.

## ✅ Requirements checklist

- [x] React.js
- [x] Tailwind CSS
- [x] Close visual match to the provided design
- [x] Mobile responsive (tested down to ~360px width)
- [x] Light + dark theme toggle
- [x] Componentized, readable structure
