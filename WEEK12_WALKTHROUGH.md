# Week 11 → Week 12 Migration Walkthrough

## Overview
This document explains the architectural changes from Week 11 (single-page, useState + prop drilling) to Week 12 (multi-page, React Router + Zustand).

---

## 1. File Structure Comparison

### Week 11 (Before)
```
src/
├── App.tsx           # Everything: state, handlers, routing logic, UI
├── components/
│   ├── ProductCard.tsx
│   ├── Cart.tsx
│   ├── CartItemRow.tsx
│   └── CartSummary.tsx
└── types.ts
```

### Week 12 (After)
```
src/
├── App.tsx                    # Only: <RouterProvider router={router} />
├── router.tsx                 # Route definitions
├── layouts/
│   └── MainLayout.tsx         # Shared layout (Navbar + Outlet)
├── stores/
│   └── useCartStore.ts        # Zustand store (global cart state)
├── data/
│   └── products.ts            # Mock data extracted from App
├── pages/                     # Route-level components
│   ├── HomePage.tsx
│   ├── CartPage.tsx
│   ├── AboutPage.tsx
│   ├── ProductDetailPage.tsx
│   └── NotFoundPage.tsx
├── components/                # Presentational only
│   ├── Navbar.tsx
│   ├── ProductCard.tsx
│   ├── Cart.tsx
│   ├── CartItemRow.tsx
│   └── CartSummary.tsx
└── types.ts
```

---

## 2. State Management: useState → Zustand

### Week 11: Local State + Prop Drilling
```tsx
// App.tsx
const [cart, setCart] = useState<CartItem[]>([])

const handleAddToCart = (product: Product) => {
  setCart((prev) => {
    const exists = prev.some((item) => item.id === product.id)
    if (exists) {
      return prev.map((item) =>
        item.id === product.id ? { ...item, amount: item.amount + 1 } : item
      )
    }
    return [...prev, { ...product, amount: 1 }]
  })
}

const handleChangeAmount = (id: number, amount: number) => { ... }
const handleRemoveFromCart = (id: number) => { ... }
const handleCheckout = () => { ... }

// Passed down through 3+ levels:
// App → Cart → CartItemRow
<Cart
  items={cart}
  onChangeAmount={handleChangeAmount}
  onRemove={handleRemoveFromCart}
  onCheckout={handleCheckout}
/>
```

**Problems:**
- Props passed through components that don't use them (Cart → CartItemRow)
- Adding a new component needing cart = more prop drilling
- State reset on page refresh (no persistence)

### Week 12: Global Store (Zustand)
```tsx
// stores/useCartStore.ts
import { create } from "zustand"
import { persist } from "zustand/middleware"

interface CartState {
  cart: CartItem[]
  addToCart: (product: Product) => void
  changeAmount: (id: number, amount: number) => void
  removeFromCart: (id: number) => void
  clearCart: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cart: [],
      addToCart: (product) =>
        set((state) => {
          const exists = state.cart.some((item) => item.id === product.id)
          if (exists) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, amount: item.amount + 1 } : item
              ),
            }
          }
          return { cart: [...state.cart, { ...product, amount: 1 }] }
        }),
      changeAmount: (id, amount) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === id ? { ...item, amount: Math.max(1, Math.floor(amount)) } : item
          ),
        })),
      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),
      clearCart: () => set({ cart: [] }),
    }),
    { name: "cart-storage" } // ← persists to localStorage
  )
)
```

**Usage in any component:**
```tsx
// Read cart
const cart = useCartStore((state) => state.cart)

// Read specific actions
const addToCart = useCartStore((state) => state.addToCart)
const changeAmount = useCartStore((state) => state.changeAmount)

// Use directly — no props needed!
<button onClick={() => addToCart(product)}>Buy Now</button>
```

**Benefits:**
- Any component accesses cart/actions directly
- Persists to `localStorage` automatically (survives refresh)
- No prop drilling — components stay clean
- Type-safe with TypeScript

---

## 3. Routing: Single Page → React Router

### Week 11: Everything in App.tsx
```tsx
// App.tsx - all UI in one component
return (
  <div>
    <h1>My Product✨</h1>
    <ProductGrid />
    <CartSection />
  </div>
)
```

### Week 12: Declarative Routes
```tsx
// router.tsx
import { createBrowserRouter } from "react-router"
import MainLayout from "./layouts/MainLayout"
import HomePage from "./pages/HomePage"
import CartPage from "./pages/CartPage"
import AboutPage from "./pages/AboutPage"
import ProductDetailPage from "./pages/ProductDetailPage"
import NotFoundPage from "./pages/NotFoundPage"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },      // /
      { path: "cart", element: <CartPage /> },     // /cart
      { path: "about", element: <AboutPage /> },   // /about
      { path: "product/:id", element: <ProductDetailPage /> }, // /product/1
      { path: "*", element: <NotFoundPage /> },    // 404
    ],
  },
])
```

```tsx
// App.tsx - now minimal
import { RouterProvider } from "react-router"
import { router } from "./router"

function App() {
  return <RouterProvider router={router} />
}
```

### Layout Pattern (Shared UI)
```tsx
// layouts/MainLayout.tsx
import { Outlet } from "react-router"
import Navbar from "../components/Navbar"

function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pb-12">
        <Outlet />  {/* Child routes render here */}
      </main>
    </div>
  )
}
```

**Key concepts:**
| Concept | Purpose |
|---------|---------|
| `createBrowserRouter` | Defines all routes declaratively |
| `RouterProvider` | Renders the router in App |
| `MainLayout` + `Outlet` | Shared navbar; child pages swap in Outlet |
| `children` array | Nested routes under parent layout |
| `path: "*"` | Catch-all 404 (must be last) |
| `:id` in path | Dynamic segment → `useParams()` |

---

## 4. Navigation: `<a href>` → `<NavLink>` / `<Link>`

### Week 12 Navbar with Active State
```tsx
// components/Navbar.tsx
import { NavLink } from "react-router"
import { useCartStore } from "../stores/useCartStore"

function Navbar() {
  const cart = useCartStore((state) => state.cart)
  const cartCount = cart.length

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Brand link */}
          <NavLink
            to="/"
            end  {/* Exact match only */}
            className={({ isActive }) =>
              `font-bold text-xl ${isActive ? "text-blue-700 border-b-2 border-blue-700" : "text-gray-700"}`
            }
          >
            My Product✨
          </NavLink>

          <div className="flex items-center gap-6">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `font-medium ${isActive ? "text-blue-700 border-b-2 border-blue-700 pb-1" : "text-gray-600 hover:text-blue-700"}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `font-medium relative ${isActive ? "text-blue-700 border-b-2 border-blue-700 pb-1" : "text-gray-600 hover:text-blue-700"}`
              }
            >
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-6 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `font-medium ${isActive ? "text-blue-700 border-b-2 border-blue-700 pb-1" : "text-gray-600 hover:text-blue-700"}`
              }
            >
              About
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}
```

**NavLink vs Link:**
| Component | Use Case |
|-----------|----------|
| `<NavLink>` | Navigation menu — exposes `isActive` for styling |
| `<Link>` | General navigation (ProductCard → detail page) |

**Active styling pattern:**
```tsx
className={({ isActive }) => isActive ? "active-style" : "inactive-style"}
```

---

## 5. Dynamic Route: Product Detail Page

### Route Definition
```tsx
// router.tsx
{ path: "product/:id", element: <ProductDetailPage /> }
```

### Reading URL Parameter
```tsx
// pages/ProductDetailPage.tsx
import { useParams } from "react-router"
import { products } from "../data/products"

function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()  // id is string from URL
  const productId = Number(id)                // Convert to number
  const product = products.find((item) => item.id === productId)

  if (!product) {
    return (
      <div className="text-center">
        <h2>ไม่พบสินค้า</h2>
        <Link to="/">กลับหน้าแรก</Link>
      </div>
    )
  }

  return (
    <div>
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>฿{product.price.toLocaleString()}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  )
}
```

### Linking from ProductCard
```tsx
// components/ProductCard.tsx
import { Link } from "react-router"

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <img src={product.image} alt={product.name} />
      <p>{product.name}</p>
      <button onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        addToCart(product)
      }}>Buy Now</button>
    </Link>
  )
}
```

**Key points:**
- `:id` in route → `useParams()` returns `{ id: string }`
- Always convert with `Number(id)` since products use numeric IDs
- Check `if (!product)` → show friendly 404, not crash
- `Link` wraps whole card; `Buy Now` button stops propagation

---

## 6. 404 Page (Catch-all Route)

```tsx
// router.tsx (last in children array)
{ path: "*", element: <NotFoundPage /> }
```

```tsx
// pages/NotFoundPage.tsx
import { Link } from "react-router"

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-300">404</h1>
        <h2 className="text-2xl font-bold text-gray-600">Page Not Found</h2>
        <p className="text-gray-500">หน้าที่คุณค้นหาไม่มีอยู่</p>
        <Link to="/" className="btn btn-primary">กลับหน้าแรก</Link>
      </div>
    </div>
  )
}
```

---

## 7. Deployment: SPA Rewrite Config

### Problem
Vite builds to `dist/index.html` only. Direct access to `/cart` or refresh on `/product/1` → 404 from hosting server.

### Solution: Rewrite all paths to `index.html`

**Vercel (`vercel.json` at project root):**
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

**Netlify (`public/_redirects`):**
```
/* /index.html 200
```

**How it works:**
```
Browser requests /cart
       ↓
Server checks for dist/cart (not found)
       ↓
Rewrite rule matches → serves dist/index.html (200 OK)
       ↓
React loads → Router reads URL → Shows CartPage
```

---

## 8. Component Refactoring Summary

| Component | Week 11 | Week 12 |
|-----------|---------|---------|
| **App.tsx** | State + handlers + UI | Only `<RouterProvider />` |
| **ProductCard** | Receives `onBuy` prop | Reads `addToCart` from store; wraps in `<Link>` |
| **Cart** | Receives `items`, 3 callbacks | Reads `cart`, `clearCart` from store |
| **CartItemRow** | Receives `item`, `onChangeAmount`, `onRemove` | Receives only `item`; reads actions from store |
| **CartSummary** | Receives `items` prop | Reads `cart` from store; computes totals |
| **Navbar** | Didn't exist | New: `NavLink` menu, reads `cart.length` from store |

---

## 9. Key Takeaways

1. **Separation of concerns**: Routes, layout, pages, components, store, data — each in own file
2. **Zustand eliminates prop drilling**: Global state accessible anywhere via hook
3. **Persist middleware**: `localStorage` sync automatic — no extra code
4. **React Router v6**: Declarative, nested routes, `Outlet` for layouts
5. **NavLink + isActive**: Built-in active state styling
6. **Dynamic routes**: `:param` + `useParams()` + type conversion
7. **404 handling**: Wildcard `*` route at end of children
8. **SPA deploy**: Rewrite config required for client-side routing

---

## 10. Commands Reference

```bash
# Install dependencies
npm install react-router zustand

# Development
npm run dev

# Build (runs tsc + vite build)
npm run build

# Lint
npm run lint

# Preview production build locally
npm run preview
```

---

## 11. Common Pitfalls

| Issue | Cause | Fix |
|-------|-------|-----|
| Home link active on all pages | Missing `end` on `/` route | Add `end` prop to `NavLink to="/"` |
| 404 on refresh `/cart` | No SPA rewrite config | Add `vercel.json` or `public/_redirects` |
| `id` mismatch in detail page | URL param is string, data is number | Use `Number(id)` before `find()` |
| Cart resets on refresh | Missing persist middleware | Add `persist(..., { name: 'cart-storage' })` |
| TypeScript error on `CartSummary` | Passing `items` prop that doesn't exist | Remove prop; read from store inside |
| Images not loading | Wrong path in `products.ts` | Use `/photoX.jpg` (served from `public/`) |

---

*End of walkthrough. This migration demonstrates modern React patterns: routing, global state, and SPA deployment.*