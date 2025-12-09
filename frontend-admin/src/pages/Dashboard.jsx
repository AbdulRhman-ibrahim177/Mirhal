import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0A0F1D] text-white px-6 py-10">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-400 drop-shadow-lg">
        لوحة تحكم الإدارة
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">

        <div
          onClick={() => navigate("/partners/pending")}
          className="bg-[#111827] p-8 rounded-xl border border-[#1F2A44] shadow-lg cursor-pointer transition hover:bg-[#162235] hover:-translate-y-1"
        >
          <div className="text-5xl mb-4">⏳</div>
          <h2 className="text-2xl font-semibold mb-2">طلبات قيد الانتظار</h2>
          <p className="text-gray-300">عرض ومراجعة الطلبات الجديدة</p>
        </div>

        <div
          onClick={() => navigate("/partners/approved")}
          className="bg-[#111827] p-8 rounded-xl border border-[#1F2A44] shadow-lg cursor-pointer transition hover:bg-[#162235] hover:-translate-y-1"
        >
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-semibold mb-2">الشركات المقبولة</h2>
          <p className="text-gray-300">إدارة الشركات المفعلّة</p>
        </div>

        <div
          onClick={() => navigate("/partners/rejected")}
          className="bg-[#111827] p-8 rounded-xl border border-[#1F2A44] shadow-lg cursor-pointer transition hover:bg-[#162235] hover:-translate-y-1"
        >
          <div className="text-5xl mb-4">❌</div>
          <h2 className="text-2xl font-semibold mb-2">الشركات المرفوضة</h2>
          <p className="text-gray-300">مراجعة الطلبات المرفوضة</p>
        </div>

      </div>
    </div>
  );
}
