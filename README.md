# Paradise Nursery (`e-plantShopping`)

A React and Redux Toolkit shopping cart application for **Paradise Nursery**, where users can browse indoor plants by category, add items to a global shopping cart, adjust quantities, and view real-time subtotals and cart totals.

## Live Demo

- **GitHub Pages:** [https://aishakhanjadoon.github.io/e-plantShopping/](https://aishakhanjadoon.github.io/e-plantShopping/)

## Features

- **Categorized Plant Catalog:** Browse plants organized into five categories:
  - Air Purifying Plants
  - Aromatic Fragrant Plants
  - Insect Repellent Plants
  - Medicinal Plants
  - Low Maintenance Plants
- **Add to Cart State:** Clicking **Add to Cart** dispatches the item to the Redux store, disables the button, and updates its label to **Added to Cart**.
- **Live Cart Badge:** The navbar cart icon displays the total quantity of items currently in the cart.
- **Shopping Cart Management:**
  - Increment (`+`) and decrement (`-`) item quantities in real time (decrementing from `1` removes the item).
  - Delete individual plant items from the cart.
  - Automatic calculation of per-item subtotals and the overall cart total.
  - **Continue Shopping** button to return to the product listing.
  - **Checkout** button placeholder alert for future functionality.

## Tech Stack

- **Frontend:** React, Vite
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`), React Redux (`react-redux`)
- **Styling:** CSS
- **Deployment:** GitHub Pages (`gh-pages`)

## Project Structure

```text
e-plantShopping/
├── public/
├── src/
│   ├── App.jsx
│   ├── CartItem.css
│   ├── CartItem.jsx
│   ├── CartSlice.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── ProductList.css
│   ├── ProductList.jsx
│   └── store.js
├── index.html
├── package.json
└── vite.config.js
