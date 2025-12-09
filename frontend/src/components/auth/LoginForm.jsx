import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    emailOrPhone: "",
    password: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      setLoading(true);

      const res = await fetch("/api/customer/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "خطأ في تسجيل الدخول");
      }

      // ⭐ أهم خطوة في المشروع كله
      localStorage.setItem("userId", data.user.id);

      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label className="form-label">
        البريد الإلكتروني أو رقم الجوال
        <input
          type="text"
          name="emailOrPhone"
          className="form-input"
          placeholder="example@mail.com أو 05xxxxxxxx"
          value={form.emailOrPhone}
          onChange={handleChange}
        />
      </label>

      <label className="form-label">
        كلمة المرور
        <input
          type="password"
          name="password"
          className="form-input"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
        />
      </label>

      {error && (
        <div className="mt-1 text-sm text-red-400 bg-red-900/30 px-3 py-2 rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="btn btn-primary full-width"
        disabled={loading}
      >
        {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
      </button>
    </form>
  );
};

export default LoginForm;
