// src/components/layout/AuthLayout.jsx
import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-page">
      <div className="auth-overlay"></div>

      <div className="auth-container">
        <div className="auth-card">

          {/* عنوان مرحال جو */}
          <div className="text-center mb-6">
            <h1 className="text-5xl font-extrabold tracking-wide text-white drop-shadow-lg">
              مرحال جو
            </h1>
          </div>

          {/* العنوان القديم */}
          <div className="auth-header">
            <h2>منصة الوسيط للشحن</h2>
            <p>سجّل الدخول لإدارة طلباتك وعروض الشحن بسهولة</p>
          </div>

          <div className="auth-content">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
