# Experiment 16: React State Management, Event Handling and Component Communication

## Aim
To develop an interactive React application using state, event handlers, controlled components, and parent–child communication patterns.

## Project structure
```
exp16-state-events/
└── src/
    ├── components/
    │   ├── TaskForm.jsx      # controlled input + select, submit handler, validation
    │   ├── TaskList.jsx      # renders tasks, calls onToggle / onDelete callbacks
    │   └── TaskSummary.jsx   # derived counts (total / pending / completed)
    ├── App.jsx               # useReducer for tasks, useState for filter, useMemo
    ├── App.css
    └── main.jsx
```

## How to run
```bash
npm install
npm run dev
```

## Verification
- The page shows a Task Manager with two initial tasks.
- Adding a valid task updates the list and the total count without a page reload.
- An empty or whitespace-only title does not create a task.
- Ticking a checkbox toggles completion, and the Completed and Pending filters show the correct tasks.
- Deleting a task removes it and updates the summary counters.

## Concepts used
`useState`, `useReducer` (add / toggle / delete actions), `useMemo`, controlled inputs, `onSubmit`/`onChange`/`onClick` events, callback props (child → parent), lifting state up to share it between sibling components, and immutable updates.
