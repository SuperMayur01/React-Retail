# React Retail Store

A small e-commerce demo built with React, React Router, and React Query. It includes a product catalog, product detail pages, a shopping cart, checkout flow, and a simple authentication guard for protected routes.

## Getting Started

These instructions will get you a copy of the project running on your local machine for development and testing purposes.

### Prerequisites

- Node.js 18+ (or latest stable LTS)
- npm (included with Node.js)

### Installation

1. Clone the repository:

```bash
git clone <repo-url>
cd react-retail
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser at:

```
http://localhost:5173
```

## Testing

This project uses [Vitest](https://vitest.dev/) for unit and integration tests.

Run the full test suite:

```bash
npm test
```

Run tests once (CI-style):

```bash
npm test -- --run
```

### Break Down Tests

- **`CartReducer.test.ts`** – Unit tests for the cart reducer logic (add/remove/update items, clear cart, etc.).
- **`formatCurrency.test.ts`** – Unit tests for the currency formatting utility.
- **`CheckoutIntegration.test.tsx`** – Integration tests that simulate user interaction on the checkout page (form validation, submission flow, and error handling).

## Project Features

- **Product catalog** with a grid view and detail pages
- **React Query** for data fetching, caching, and state handling
- **Cart state management** via context with add/update/remove behavior
- **Checkout flow** with form validation, API mutation simulation, and confirmation redirect
- **Protected routes**: checkout and order confirmation require login
- **Persistent auth state** via `localStorage`
- **Responsive UI** with Tailwind CSS styles

## Built With

* [React](https://reactjs.org/) – UI library
* [Vite](https://vitejs.dev/) – Build tool and dev server
* [React Router](https://reactrouter.com/) – Routing
* [React Query](https://tanstack.com/query) – Data fetching/caching
* [Tailwind CSS](https://tailwindcss.com/) – Utility-first styling
* [Vitest](https://vitest.dev/) – Test runner
* [Testing Library](https://testing-library.com/) – UI testing utilities

## License

This project is licensed under the MIT License.
