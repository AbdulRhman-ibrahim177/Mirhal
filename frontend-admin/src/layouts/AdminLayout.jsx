import { Link, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-[#0A0F1D] text-white">

      {/* ========== Sidebar ========== */}
      <aside className="w-64 bg-[#111827] p-6 border-r border-[#1F2A44]">
        <h2 className="text-2xl font-bold text-blue-400 mb-8 text-center">
          Admin Panel
        </h2>

        <nav className="flex flex-col gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-left p-3 rounded hover:bg-[#1A2336] transition"
          >
            🏠 الصفحة الرئيسية
          </button>

          <button
            onClick={() => navigate("/partners/pending")}
            className="text-left p-3 rounded hover:bg-[#1A2336] transition"
          >
            ⏳ طلبات قيد الانتظار
          </button>

          <button
            onClick={() => navigate("/partners/approved")}
            className="text-left p-3 rounded hover:bg-[#1A2336] transition"
          >
            ✅ الشركات المقبولة
          </button>

          <button
            onClick={() => navigate("/partners/rejected")}
            className="text-left p-3 rounded hover:bg-[#1A2336] transition"
          >
            ❌ الشركات المرفوضة
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("admin_auth");
              navigate("/");
            }}
            className="text-left mt-10 p-3 rounded bg-red-600 hover:bg-red-700 transition"
          >
            تسجيل الخروج
          </button>
        </nav>
      </aside>

      {/* ========== Main Content ========== */}
      <main className="flex-1 p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
