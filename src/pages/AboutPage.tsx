interface TeamMember {
  name: string
  nickname: string
  studentId: string
  role: string
  photo: string
}

/** ข้อมูลสมาชิกกลุ่ม (3 คน ตามเงื่อนไข Final Project) — แก้ไขได้โดยตรงที่อาเรย์ `team` นี้ */
const team: TeamMember[] = [
  {
    name: "ธารรฎา มะลิอ่อง",
    nickname: "น้ำฝน",
    studentId: "1680705587",
    role: "พัฒนาโครงสร้างหลักของเว็บไซต์ (Layout & Routing), ระบบเชื่อมต่อ API และหน้ารายการสินค้า (Home)",
    photo: "/Thanrada.jpg",
  },
  {
    name: "ธนิก พิสิษฐ์ชลกาญจน์",
    nickname: "ซัน",
    studentId: "1680706684",
    role: "พัฒนาระบบจัดการหมวดหมู่สินค้า (Categories), หน้ารายละเอียดสินค้า (Product Detail) และสถานะการโหลด/ข้อผิดพลาด",
    photo: "/tanick.jpg",
  },
  {
    name: "กิตติกร น่วมเจิม",
    nickname: "พี",
    studentId: "1680702261",
    role: "พัฒนาระบบจัดการตะกร้าสินค้า (Cart State ด้วย Zustand), หน้าตะกร้าสินค้า และหน้าข้อมูลทีมผู้พัฒนา (About Us)",
    photo: "/kittikone.jpg",
  },
]

function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
      <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100 shrink-0 border">
        <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
      </div>

      <div className="text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
          <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
        </div>
        <p className="text-gray-600">ชื่อเล่น: {member.nickname}</p>
        <p className="text-gray-600">รหัสนักศึกษา: {member.studentId}</p>
        <p className="text-gray-600">หน้าที่ในโปรเจกต์: {member.role}</p>
      </div>
    </div>
  )
}

/** หน้า About — ข้อมูลผู้พัฒนาทุกคนในกลุ่ม + ที่มาของข้อมูล (API Attribution) */
function AboutPage() {
  return (
    <div className="max-w-3xl mx-4 sm:mx-auto mt-6 mb-10 rounded-3xl bg-white p-6 shadow-md">
      <h2 className="text-2xl font-bold text-gray-600 mb-6 text-center">About Us</h2>

      <div className="space-y-6">
        {team.map((member) => (
          <TeamMemberCard key={member.studentId} member={member} />
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-gray-50 p-4 text-sm text-gray-600">
        <h4 className="font-bold text-gray-700 mb-1">ที่มาของข้อมูล (API Attribution)</h4>
        <p>
          ข้อมูลสินค้าทั้งหมดในเว็บไซต์นี้ดึงมาจาก{" "}
          <a
            href="https://fakestoreapi.com/docs"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline font-bold"
          >
            Fake Store API
          </a>{" "}
          ซึ่งเป็น Public REST API สำหรับใช้ทดสอบ/ฝึกพัฒนาเว็บไซต์อีคอมเมิร์ซ (ไม่มีค่าใช้จ่าย)
        </p>
      </div>
    </div>
  )
}

export default AboutPage
