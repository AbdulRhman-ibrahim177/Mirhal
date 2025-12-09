// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth pages
import AuthLayout from "./components/layout/AuthLayout";
import LoginForm from "./components/auth/LoginForm";
import RoleButtons from "./components/auth/RoleButtons";
import CustomerRegister from "./pages/CustomerRegister";

// Home Page
import HomePage from "./pages/HomePage";
import Settings from "./pages/Settings";
import InternationalShippingForm from "./pages/InternationalShippingForm";
import LocalShippingForm from "./pages/LocalShippingForm";
import SheinForm from "./pages/SheinForm";
import ChineseShopsForm from "./pages/ChineseShopsForm";
import MyOrders from "./pages/MyOrders";
import ViewOrder from "./pages/ViewOrder";







function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* صفحة تسجيل الدخول */}
        <Route
          path="/"
          element={
            <AuthLayout>
              <LoginForm />
              <RoleButtons />
            </AuthLayout>
          }
        />

        {/* صفحة إنشاء حساب */}
        <Route
          path="/register/customer"
          element={
            <AuthLayout>
              <CustomerRegister />
            </AuthLayout>
          }
        />
        {/* صفحة الـ Home */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/shipping/international" element={<InternationalShippingForm />} />
        <Route path="/shipping/local" element={<LocalShippingForm />} />
        <Route path="/shipping/shein" element={<SheinForm />} />
        <Route path="/shipping/chinese" element={<ChineseShopsForm />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/order/view/:type/:id" element={<ViewOrder />} />



      </Routes>
    </BrowserRouter>
  );
}

export default App;
