import { NavLink } from "react-router"
import { useCartStore } from "../stores/useCartStore"

function Navbar() {
  const items = useCartStore((state) => state.items)
  const cartCount = items.length

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-medium ${isActive ? "text-blue-700 border-b-2 border-blue-700 pb-1" : "text-gray-600 hover:text-blue-700"}`

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `font-bold text-xl ${isActive ? "text-blue-700 border-b-2 border-blue-700" : "text-gray-700 hover:text-blue-700"}`
            }
          >
            My Product✨
          </NavLink>

          <div className="flex items-center gap-6">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/categories" className={linkClass}>
              Categories
            </NavLink>
            <NavLink to="/cart" className={({ isActive }) => `relative ${linkClass({ isActive })}`}>
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-6 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
