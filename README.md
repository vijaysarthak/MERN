# MERN Full Stack Lab (CSA4604): Experiments 15–19

**Student:** Himanshu Kumar Singh · MCA02 · 20252MCA0021
**Programme:** MCA Final Year, Presidency University (School of Information Science), Academic Year 2026–27

Source code for MERN Full Stack Lab experiments 15 to 19. Each experiment is a separate, runnable project in its own folder.

| Exp | Title | Folder | Stack |
|-----|-------|--------|-------|
| 15 | Developing React Applications using JSX, Components and Props | [`exp15-react-jsx-components-props`](exp15-react-jsx-components-props) | React + Vite |
| 16 | React State Management, Event Handling and Component Communication | [`exp16-state-events`](exp16-state-events) | React + Vite (`useState`, `useReducer`) |
| 17 | Responsive UI Components using Tailwind CSS in React | [`exp17-tailwind-ui`](exp17-tailwind-ui) | React + Vite + Tailwind CSS v4 |
| 18 | React-Based Food Delivery Website Application | [`exp18-food-delivery`](exp18-food-delivery) | React + Vite + `localStorage` |
| 19 | MERN Stack To-Do App with CRUD and User Authentication | [`exp19-mern-todo`](exp19-mern-todo) | MongoDB, Express, React, Node, JWT, bcrypt |

## Repository structure

```
mern-fullstack-lab/
├── exp15-react-jsx-components-props/
│   ├── lab-program/          # Program from the lab manual (StudentCard + props)
│   └── demo-studenthub/      # "Demo Application using React.js" (StudentHub)
├── exp16-state-events/
├── exp17-tailwind-ui/
├── exp18-food-delivery/
└── exp19-mern-todo/
    ├── server/               # Express + Mongoose REST API
    └── client/               # React front-end
```

## Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8) and npm
- MongoDB Community Server or a MongoDB Atlas cluster (Experiment 19 only)

## Running any React experiment

```bash
cd exp16-state-events        # or any other experiment folder
npm install
npm run dev                  # open the URL shown (usually http://localhost:5173)
```

### Run all projects from the repository root

```bash
npm run install:all
npm run build:all
npm run dev:15              # StudentHub
npm run dev:16              # State and events
npm run dev:17              # Tailwind dashboard
npm run dev:18              # Food delivery
npm run dev:19-api          # MERN API on port 5000
npm run dev:19              # MERN React client
```

Experiment 19 needs the API server and the client running together. See [`exp19-mern-todo/README.md`](exp19-mern-todo/README.md).

## Notes

- `node_modules/`, `dist/` and `.env` files are git-ignored. Run `npm install` after cloning.
- Experiment 19 has `server/.env.example`. Copy it to `server/.env` and set your own `JWT_SECRET` before running.
- The code follows the lab manual. Any change needed to make it run is listed in that experiment's README.
