# MyStore - E-commerce Assignment

Hi! This is my submission for the frontend interview assignment. It's a simple e-commerce application where you can browse products, view details, and manage a shopping cart.

## Tech Stack
I built this using:
- **React** (with TypeScript)
- **Tailwind CSS** for styling (I really like how fast it is to build layouts)
- **Framer Motion** for some smooth animations
- **Vite** for the build tool

## Features
- **Home Page**: Fetches products from the Fake Store API. You can filter by category and sort by price.
- **Product Details**: Click on any product to see more info.
- **Shopping Cart**: You can add items to the cart, and the count updates in the header. I also added a badge so you can easily see how many items you have.
- **Persistence**: The cart is saved to `localStorage` so you don't lose your items if you refresh the page.

## How to Run

1. Install the dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the link shown in the terminal (usually `http://localhost:5173`).

4. Run E2E tests:
   ```bash
   npm run test:e2e
   ```

## Some Notes on My Code
- I decided to use **Context API** for the global state (the cart) because Redux felt like overkill for a project of this size.
- **Axios** is used for API calls instead of the native `fetch` API for better error handling and interceptor support if needed.
- I kept the component structure pretty flat to keep things simple.
- For the animations, I used `framer-motion` to give it a nice "app-like" feel when pages load or when filtering products.
- I used `lucide-react` for the icons because they look clean and are easy to use.

Let me know if you have any questions!
