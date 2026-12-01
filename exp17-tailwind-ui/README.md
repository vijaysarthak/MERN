# Experiment 17: Responsive UI Components using Tailwind CSS in React

## Aim
To build a responsive React interface using Tailwind CSS utility classes, reusable components, responsive breakpoints, and accessible interaction states.

## Project structure
```
exp17-tailwind-ui/
├── vite.config.js            # react() + tailwindcss() Vite plugins
└── src/
    ├── components/
    │   ├── StatCard.jsx      # reusable statistic card
    │   └── ProjectTable.jsx  # table with status badges, horizontal scroll on mobile
    ├── App.jsx               # CampusBoard dashboard with collapsible mobile nav
    ├── index.css             # @import "tailwindcss";
    └── main.jsx
```

## Setup used (Tailwind CSS v4 + Vite plugin)
```bash
npm install tailwindcss @tailwindcss/vite   # already listed in package.json
```
`vite.config.js` registers the `tailwindcss()` plugin, and `src/index.css` contains `@import "tailwindcss";`.

## How to run
```bash
npm install
npm run dev
```

## Verification
- **Mobile width:** Navigation collapses behind a **Menu** button, and the stat cards are in one column.
- **Tablet (`sm:`):** The stat cards are in two columns.
- **Desktop (`xl:`):** The stat cards are in four columns inside a centred `max-w-7xl` container.
- The project table scrolls horizontally on narrow screens.
- Hover and keyboard-focus outlines are visible, and the Menu button updates `aria-expanded`.

## Note
The PDF line-wrapped some class names (for example `text-cyan-` / `400` and `hover:bg-` / `cyan-800`). They are joined back here (`text-cyan-400`, `hover:bg-cyan-800`) so Tailwind generates the styles.
