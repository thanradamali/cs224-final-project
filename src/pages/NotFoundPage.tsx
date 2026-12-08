import { Link } from "react-router"

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-600 mb-4">Page Not Found</h2>
        <p className="text-gray-500 mb-8">หน้าที่คุณค้นหาไม่มีอยู่</p>
        <Link to="/" className="btn btn-primary">
          กลับหน้าแรก
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage