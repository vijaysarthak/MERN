# Experiment 18: React-Based Food Delivery Website Application

## Aim
To develop a responsive food delivery website in React that displays menu items, supports category filtering and search, manages a shopping cart, and calculates an order total.

## Project structure
```
exp18-food-delivery/
└── src/
    ├── data/menu.js            # menu data source
    ├── components/
    │   ├── MenuCard.jsx        # dish card with "Add to cart"
    │   └── Cart.jsx            # cart rows, quantity controls, bill
    ├── App.jsx                 # search, category filter, cart state, checkout form
    ├── App.css
    └── main.jsx
```

## How to run
```bash
npm install
npm run dev
```

## Verification
- Food cards show the category, rating, estimated time and price.
- Search and the category buttons filter the menu.
- Adding the same dish again increases its quantity instead of creating a duplicate row.
- Reducing a quantity to zero removes the item, and the subtotal and total update immediately.
- Delivery costs ₹40 below a ₹499 subtotal and is free at or above ₹499.
- Checkout rejects a missing name or address or an empty cart, and confirms a valid demo order.
- After a page refresh, the cart is restored from `localStorage` (key: `food-cart`).

## Concepts used
`useState` (including lazy initialisation from `localStorage`), `useEffect` to persist the cart, `useMemo`, the array methods `filter`/`map`/`reduce`, derived state (subtotal and total are calculated, not stored), and form validation.
