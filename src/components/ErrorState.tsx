interface ErrorStateProps {
  message?: string
  onRetry: () => void
}

/** สถานะ isError กลางที่ใช้ซ้ำได้ทุกหน้าที่เรียก API — มีปุ่ม "ลองใหม่อีกครั้ง" (Retry) เสมอ */
function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
      <span className="text-5xl" aria-hidden="true">
        ⚠️
      </span>
      <p className="text-lg font-bold text-gray-600">โหลดข้อมูลไม่สำเร็จ</p>
      <p className="text-sm text-gray-400 max-w-xs">
        {message ?? "เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง"}
      </p>
      <button className="btn btn-primary mt-2" onClick={onRetry}>
        ลองใหม่อีกครั้ง
      </button>
    </div>
  )
}

export default ErrorState
