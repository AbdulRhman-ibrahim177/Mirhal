import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminLayout from "./layouts/AdminLayout";

import Pending from "./pages/Partners/Tabs/Pending";
import Approved from "./pages/Partners/Tabs/Approved";
import Rejected from "./pages/Partners/Tabs/Rejected";
import ViewPartner from "./pages/Partners/ViewPartner";

function ProtectedRoute({ children }) {
  const isAuth = localStorage.getItem("admin_auth");
  return isAuth ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <HashRouter>
      <Routes>

        {/* login */}
        <Route path="/" element={<Login />} />

        {/* كل صفحات الادمن تحت AdminLayout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >

          {/* Dashboard */}
          <Route path="dashboard" element={<Dashboard />} />

          {/* Partners */}
          <Route path="partners/pending" element={<Pending />} />
          <Route path="partners/approved" element={<Approved />} />
          <Route path="partners/rejected" element={<Rejected />} />
          <Route path="partners/view/:id" element={<ViewPartner />} />

        </Route>

      </Routes>
    </HashRouter>
  );
}
