import { createBrowserRouter } from "react-router"
import MainLayout from "./layouts/MainLayout"
import HomePage from "./pages/HomePage"
import CartPage from "./pages/CartPage"
import AboutPage from "./pages/AboutPage"
import ProductDetailPage from "./pages/ProductDetailPage"
import CategoriesPage from "./pages/CategoriesPage"
import NotFoundPage from "./pages/NotFoundPage"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "product/:id", element: <ProductDetailPage /> },
      { path: "categories", element: <CategoriesPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])