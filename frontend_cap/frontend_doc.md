# Capstone Frontend Documentation

## What Is This Project?

This is the **React frontend** for the Surf Product Dashboard — a web UI that lets you view, add, and edit surf products (like surfboards and wetsuits) stored in a PostgreSQL database. It communicates with the Flask backend over HTTP using the browser's built-in `fetch` API.

The app is deployed and live at:
**https://capstone-maddie.pathway4.click**

---

## Tech Stack

| Tool | What It Does |
|---|---|
| **React 18** | JavaScript library for building the UI with components |
| **Vite** | Fast build tool and local development server |
| **@vitejs/plugin-react-swc** | Compiles React/JSX using SWC (faster than Babel) |
| **@n8n/chat** | Embeds an AI chat assistant widget in the bottom corner |
| **Plain CSS** | All styling — no CSS framework, just custom classes |

---

## Project File Structure

```
frontend_cap/
├── index.html                  # App entry point — loads the React app into <div id="root">
├── vite.config.js              # Vite configuration — registers the React plugin
├── package.json                # Project metadata and dependency list
├── eslint.config.js            # Linting rules
├── public/
│   └── vite.svg                # Favicon (custom surfboard SVG)
└── src/
    ├── main.jsx                # Mounts the React app to the DOM
    ├── App.jsx                 # Root component — sets up chat widget, renders Dashboard
    ├── App.css                 # All app styles — Hawaii/surf theme
    ├── index.css               # Global body/reset styles
    ├── assets/
    │   └── react.svg           # Surfboard SVG asset (replaces default React logo)
    ├── pages/
    │   └── Dashboard.jsx       # Main page — manages all state and data fetching
    ├── components/
    │   ├── ProductForm.jsx     # Reusable form for adding and editing products
    │   ├── ProductTable.jsx    # Table that displays all products with Edit buttons
    │   └── EditModal.jsx       # Modal overlay that wraps ProductForm for editing
    └── services/
        └── product.js          # All API calls to the Flask backend
```

---

## How the App Starts

1. The browser loads `index.html`
2. `index.html` loads `src/main.jsx` via a `<script>` tag
3. `main.jsx` mounts the `<App />` component into `<div id="root">`
4. `App.jsx` initializes the n8n chat widget and renders `<Dashboard />`
5. `Dashboard.jsx` immediately fetches all products from the backend on load

---

## The Backend Connection (`src/services/product.js`)

This file is the only place in the app that talks to the backend. All three functions use the browser's `fetch` API and are `async` — meaning they return Promises that the components `await`.

```js
const BASE_URL = 'https://capstone-maddie.pathway4.click';
```

> **Important:** `BASE_URL` points to the AWS-deployed Flask backend. This is the live production URL — not localhost. CORS has been enabled on the backend to allow requests from the frontend origin.

### Functions

| Function | Method | Endpoint | What It Does |
|---|---|---|---|
| `getProducts()` | GET | `/get_products` | Fetches all products from the database |
| `addProduct(product)` | POST | `/add_product` | Sends `{ name, price, quantity }` to create a new product |
| `updateProduct(id, product)` | PUT | `/update_product/<id>` | Sends `{ name, price, quantity }` to update a product by ID |

All three functions throw an `Error` if the response is not OK, which gets caught and displayed in the UI.

---

## Pages

### `Dashboard.jsx` — `src/pages/Dashboard.jsx`

The only page in the app. It owns all the state and passes data and handlers down to child components.

**State:**

| State Variable | Type | Purpose |
|---|---|---|
| `products` | Array | The list of products fetched from the backend |
| `loadingProducts` | Boolean | Shows a loading message while fetching |
| `fetchError` | String / null | Shows an error message if the fetch fails |
| `editingProduct` | Object / null | The product currently being edited — triggers the modal when set |

**Key behaviors:**
- `fetchProducts()` is wrapped in `useCallback` so it can be safely listed as a `useEffect` dependency without causing infinite re-renders
- After every add or update, `fetchProducts()` is called again to refresh the table with the latest data from the database
- The `EditModal` only renders when `editingProduct` is not null

---

## Components

### `ProductForm.jsx` — `src/components/ProductForm.jsx`

A reusable form used in two places:
1. On the Dashboard to **add** a new product
2. Inside the `EditModal` to **edit** an existing product

**Props:**

| Prop | Type | Required | Description |
|---|---|---|---|
| `onSubmit` | Function | Yes | Called with `{ name, price, quantity }` when the form is submitted |
| `initialData` | Object | No | If provided, pre-fills the form fields for editing |
| `onCancel` | Function | No | If provided, shows a Cancel button (used in edit mode) |

**Behavior:**
- Detects edit vs. add mode by checking if `initialData` is not null
- Converts `price` to a `float` and `quantity` to an `int` before calling `onSubmit` — matching the data types the backend expects
- Clears the form after a successful add (but not after an edit)
- Shows an inline error message if the API call fails

---

### `ProductTable.jsx` — `src/components/ProductTable.jsx`

Displays all products in a table. Each row has an **Edit** button that triggers the modal.

**Props:**

| Prop | Type | Required | Description |
|---|---|---|---|
| `products` | Array | Yes | The list of product objects to display |
| `onEdit` | Function | Yes | Called with the full product object when Edit is clicked |

**Behavior:**
- If `products` is empty, renders a friendly empty state message instead of an empty table
- Formats `price` to always show two decimal places (e.g. `$50.00`)
- Horizontally scrollable on small screens via `.table-wrapper`

---

### `EditModal.jsx` — `src/components/EditModal.jsx`

A modal overlay that wraps `ProductForm` for editing. It renders on top of the page with a semi-transparent backdrop.

**Props:**

| Prop | Type | Required | Description |
|---|---|---|---|
| `product` | Object | Yes | The product to edit — passed as `initialData` to `ProductForm` |
| `onSubmit` | Function | Yes | Called when the edit form is submitted |
| `onClose` | Function | Yes | Called when the × button or Cancel is clicked |

**Accessibility:** Uses `role="dialog"`, `aria-modal="true"`, and `aria-label` for screen reader support.

---

## Root Component (`App.jsx`)

`App.jsx` does two things:

1. **Initializes the n8n chat widget** inside a `useEffect` on mount. The widget connects to an n8n automation webhook and appears as a chat window in the corner of the page.
2. **Renders `<Dashboard />`** as the only page.

The chat webhook URL is:
`https://automations.pathway4.click/webhook/9ea2760f-9cc9-443d-91c0-676e65236b87/chat`

---

## Styling

All styles live in `src/App.css`. There is no CSS framework — everything is custom.

### Design Theme

The app uses a **Hawaii / surf theme** — warm sandy creams, ocean teal accents, and a fixed Hawaii ocean background photo.

### Color Palette

| Role | Color | Usage |
|---|---|---|
| Background (fallback) | `#f5f0e8` | Sandy cream — shown if image fails to load |
| Background image | Unsplash photo `1505118380757` | Fixed Hawaii ocean scene |
| Card background | `rgba(255, 253, 248, 0.88)` | Frosted off-white — lets background show through |
| Primary accent | `#2a8a7a` | Ocean teal — buttons, focus rings, edit button |
| Heading color | `#1a4a5a` | Deep ocean blue — card headings |
| Page title | `#ffffff` with text-shadow | White — readable over the photo |
| Label text | `#5a5040` | Warm brown |
| Muted / empty state | `#9a8f7a` | Warm gray-tan |
| Error | `#b94040` | Muted red |

### Key CSS Classes

| Class | What It Styles |
|---|---|
| `.dashboard` | Centered max-width container with padding |
| `.dashboard-header` | Page title area with bottom border |
| `.dashboard-main` | Vertical flex column with gap between cards |
| `.section-card` | Frosted glass card with blur and border |
| `.product-form` | The add/edit form layout |
| `.form-group` | Label + input pair |
| `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-edit` | Button variants |
| `.product-table` | The inventory table |
| `.modal-overlay` | Full-screen fixed backdrop |
| `.modal-content` | The modal card (frosted glass) |

---

## How a User Action Flows Through the App

### Adding a Product

```
User fills out ProductForm and clicks "Add Product"
        ↓
ProductForm calls onSubmit({ name, price, quantity })
        ↓
Dashboard.handleAdd() calls addProduct() from product.js
        ↓
fetch POST → https://capstone-maddie.pathway4.click/add_product
        ↓
Flask inserts the row into PostgreSQL
        ↓
Flask returns { "message": "Product created!" } — 201
        ↓
Dashboard calls fetchProducts() to refresh the table
        ↓
fetch GET → https://capstone-maddie.pathway4.click/get_products
        ↓
Table re-renders with the new product
```

### Editing a Product

```
User clicks "Edit" on a table row
        ↓
Dashboard sets editingProduct = that product object
        ↓
EditModal renders with ProductForm pre-filled
        ↓
User changes fields and clicks "Update Product"
        ↓
Dashboard.handleUpdate() calls updateProduct(id, data) from product.js
        ↓
fetch PUT → https://capstone-maddie.pathway4.click/update_product/<id>
        ↓
Flask updates the row in PostgreSQL
        ↓
Dashboard sets editingProduct = null (closes modal)
        ↓
Dashboard calls fetchProducts() to refresh the table
```

---

## Running the Project Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm run dev
```

Vite will start a local server, typically at `http://localhost:5173`.

> The app will still talk to the live AWS backend at `https://capstone-maddie.pathway4.click` even when running locally, because `BASE_URL` in `product.js` is hardcoded to the production URL.

### 3. Build for production
```bash
npm run build
```

Output goes to the `dist/` folder, ready to deploy.

### 4. Preview the production build locally
```bash
npm run preview
```

---

## Deployment

The backend is deployed on AWS at `https://capstone-maddie.pathway4.click`. CORS is enabled on the Flask backend to allow the frontend to make cross-origin requests to that domain.

If you ever change the backend URL, update this one line in `src/services/product.js`:

```js
const BASE_URL = 'https://capstone-maddie.pathway4.click';
```
