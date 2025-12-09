// src/components/auth/RoleButtons.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const RoleButtons = () => {
  const navigate = useNavigate();

  const handleCustomerRegister = () => {
    navigate("/register/customer");
  };

  const handleCompanyRegister = () => {
    // لسه ثابت على صفحة HTML بتاعة الشريك
    window.location.href = "/company-register.html";
  };

  return (
    <div className="roles-container">
      <p className="roles-text">ليس لديك حساب؟</p>
      <div className="roles-buttons">
        <button
          type="button"
          className="btn btn-outline full-width"
          onClick={handleCustomerRegister}
        >
          إنشاء حساب كعميل
        </button>
        <button
          type="button"
          className="btn btn-ghost full-width"
          onClick={handleCompanyRegister}
        >
          انضم كشركة
        </button>
      </div>
    </div>
  );
};

export default RoleButtons;
