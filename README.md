# Paradise Nursery Shopping Application (e-plantShopping)

## Project Overview
**Paradise Nursery** is a React and Redux Toolkit e-commerce web application built for an online houseplant shop. Users can explore curated categories of houseplants, add plants to a shopping cart with live item-count updates, and manage quantities or remove items on the dedicated Shopping Cart page.

## Key Features
- **Landing Page:** Full-bleed greenhouse background, Paradise Nursery brand overview (AboutUs), and a **Get Started** call-to-action button.
- **Categorized Product Catalog:** Three plant categories (*Air Purifying Plants*, *Aromatic Fragrant Plants*, and *Low Maintenance Plants*) with six unique houseplants per category (18 unique plants total), each displaying a thumbnail, name, description, price, and an **Add to Cart** button that disables once added.
- **Persistent Navigation Bar:** Available on both the Product Listing and Shopping Cart views with links to **Home**, **Plants**, and **Cart** (with a dynamic item counter).
- **Redux-Powered Shopping Cart:** Real-time calculation of item subtotals and total cart cost, quantity increment/decrement controls, item removal, **Continue Shopping**, and **Checkout (Coming Soon)**.

## Tech Stack
- React 18
- Redux Toolkit & React-Redux
- Vite
- CSS3

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```