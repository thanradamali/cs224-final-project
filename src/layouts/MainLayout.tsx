import { Outlet } from "react-router"
import Navbar from "../components/Navbar"

function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pb-12">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout