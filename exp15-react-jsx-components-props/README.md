# Experiment 15: Developing React Applications using JSX, Components and Props

## Aim
To develop a basic React application using JSX, reusable functional components, and props to pass data from a parent component to child components.

## Contents

| Folder | What it is |
|--------|------------|
| [`lab-program/`](lab-program) | The lab manual program: an `App` component that renders two `StudentCard` components through props. |
| [`demo-studenthub/`](demo-studenthub) | The manual's **Demo Application using React.js**: a StudentHub dashboard with reusable student cards, live search, course/semester filters, summary statistics and a profile modal. |

```
lab-program/src/            demo-studenthub/src/
├── App.jsx                 ├── App.jsx
├── App.css                 ├── App.css
└── main.jsx                ├── index.css
                            └── main.jsx
```

## How to run

```bash
cd lab-program          # or: cd demo-studenthub
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Expected output
- **lab-program:** The page shows the heading "MCA Student Directory" and two student cards, each with a name, course and semester.
- **demo-studenthub:** The page shows a sidebar, a welcome banner, four stat cards (total, MCA, BCA, unique skills) and a grid of six students. Searching or filtering updates the grid and the "Showing X of Y" count. "View Profile" opens a modal, and "+ Add Demo Student" opens a form for entering student details; saving adds the student and updates the stats. The Academic Records page lists students and opens their records, while Settings updates the academic year shown in the header.

## Concepts used
JSX expressions `{}`, functional components, props (including object and callback props), `key` in lists, `useState`, and conditional rendering with `&&`.

## Notes
- The manual imports `App.css` in the lab program but does not give its contents. `lab-program/src/App.css` contains minimal card styles so the import resolves.
- The demo's emoji icons were lost when the PDF was converted to text. They were restored from the PDF pages: 👋 🎓 👥 💻 📚 🚀 🔎.
