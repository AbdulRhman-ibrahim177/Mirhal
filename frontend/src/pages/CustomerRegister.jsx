// src/pages/CustomerRegister.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialState = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  password: "",
  country: "",
};

const CustomerRegister = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    try {
      setLoading(true);

      const res = await fetch("/api/customer/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "حدث خطأ أثناء التسجيل");
      }

      // رسالة نجاح
      setMessage(data.message || "تم إنشاء الحساب بنجاح");

      // إعادة تعيين فورم
      setForm(initialState);

      // ⬅️ التحويل لصفحة تسجيل الدخول بعد ثانية
      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-content">
      <h2 className="text-xl font-semibold mb-4 text-slate-100">
        إنشاء حساب كعميل
      </h2>
      <p className="text-sm text-slate-300 mb-4">
        ادخل بياناتك لإنشاء حساب جديد وإدارة طلبات الشحن.
      </p>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <label className="form-label">
            الاسم الأول
            <input
              type="text"
              name="firstName"
              className="form-input"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </label>

          <label className="form-label">
            اسم العائلة
            <input
              type="text"
              name="lastName"
              className="form-input"
              value={form.lastName}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <label className="form-label">
          رقم الجوال
          <input
            type="tel"
            name="phone"
            className="form-input"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="01xxxxxxxxx"
          />
        </label>

        <label className="form-label">
          البريد الإلكتروني
          <input
            type="email"
            name="email"
            className="form-input"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="example@mail.com"
          />
        </label>

        <label className="form-label">
          كلمة المرور
          <input
            type="password"
            name="password"
            className="form-input"
            value={form.password}
            onChange={handleChange}
            required
            placeholder="••••••••"
          />
        </label>

        <label className="form-label">
          البلد
          <input
            type="text"
            name="country"
            className="form-input"
            value={form.country}
            onChange={handleChange}
            required
            placeholder="مثال: مصر، السعودية..."
          />
        </label>

        {error && (
          <div className="mt-2 text-sm text-red-400 bg-red-900/30 px-3 py-2 rounded-lg">
            {error}
          </div>
        )}

        {message && (
          <div className="mt-2 text-sm text-emerald-300 bg-emerald-900/30 px-3 py-2 rounded-lg">
            {message}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary full-width"
          disabled={loading}
        >
          {loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
        </button>
      </form>
    </div>
  );
};

export default CustomerRegister;
