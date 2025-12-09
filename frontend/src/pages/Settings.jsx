import React, { useEffect, useState } from "react";

const Settings = () => {
  const userId = localStorage.getItem("userId");

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [profile, setProfile] = useState(null);

  const [emailForm, setEmailForm] = useState({ newEmail: "", password: "" });
  const [passForm, setPassForm] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [phoneForm, setPhoneForm] = useState({ newPhone: "", password: "" });
  const [country, setCountry] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch Profile
  useEffect(() => {
    if (!userId) {
      setTimeout(() => {
        setError("لم يتم العثور على المستخدم. يرجى تسجيل الدخول مرة أخرى.");
        setLoadingProfile(false);
      }, 0);
      return;
    }

    fetch(`/api/customer/profile/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.message === "المستخدم غير موجود") {
          setError("لم يتم العثور على المستخدم.");
        } else {
          setProfile(data);
          setCountry(data.country || "");
        }
        setLoadingProfile(false);
      })
      .catch(() => {
        setError("تعذّر تحميل البيانات.");
        setLoadingProfile(false);
      });
  }, [userId]);

  // Reset Success & Error
  const flash = (msg, type = "success") => {
    type === "success" ? setSuccess(msg) : setError(msg);

    setTimeout(() => {
      setSuccess("");
      setError("");
    }, 2000);
  };

  // Change Email
  const changeEmail = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const res = await fetch("/api/customer/change-email", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...emailForm }),
    });

    const data = await res.json();
    if (!res.ok) return flash(data.message, "error");

    flash(data.message);
    setEmailForm({ newEmail: "", password: "" });
  };

  // Change Password
  const changePassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const res = await fetch("/api/customer/change-password", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...passForm }),
    });

    const data = await res.json();
    if (!res.ok) return flash(data.message, "error");

    flash(data.message);
    setPassForm({ oldPassword: "", newPassword: "" });
  };

  // Change Phone
  const changePhone = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const res = await fetch("/api/customer/change-phone", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...phoneForm }),
    });

    const data = await res.json();
    if (!res.ok) return flash(data.message, "error");

    flash(data.message);
    setPhoneForm({ newPhone: "", password: "" });
  };

  // Change Country
  const changeCountry = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const res = await fetch("/api/customer/change-country", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, country }),
    });

    const data = await res.json();
    if (!res.ok) return flash(data.message, "error");

    flash(data.message);
  };

  if (loadingProfile) return <p className="p-6">جاري تحميل البيانات...</p>;
  if (error)
    return <p className="p-6 text-red-600 text-lg text-center">{error}</p>;

  return (
    <div className="max-w-2xl mx-auto p-6 text-right">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">الإعدادات</h1>

      {success && (
        <p className="p-3 bg-green-200 text-green-700 rounded text-center">
          {success}
        </p>
      )}
      {error && (
        <p className="p-3 bg-red-200 text-red-700 rounded text-center">
          {error}
        </p>
      )}

      {/* بيانات الحساب */}
      <div className="p-4 bg-gray-100 rounded-lg shadow mb-6">
        <h2 className="text-xl font-bold mb-2">بيانات الحساب</h2>
        <p>
          الاسم: {profile.firstName} {profile.lastName}
        </p>
        <p>البريد: {profile.email}</p>
        <p>الهاتف: {profile.phone}</p>
        <p>البلد: {profile.country}</p>
      </div>

      {/* تغيير البريد */}
      <form
        onSubmit={changeEmail}
        className="bg-white p-4 rounded-lg shadow mb-6 border"
      >
        <h3 className="text-lg font-bold mb-3">تغيير البريد الإلكتروني</h3>
        <input
          type="email"
          className="form-input w-full"
          placeholder="البريد الجديد"
          value={emailForm.newEmail}
          onChange={(e) =>
            setEmailForm({ ...emailForm, newEmail: e.target.value })
          }
        />
        <input
          type="password"
          className="form-input mt-2 w-full"
          placeholder="كلمة المرور الحالية"
          value={emailForm.password}
          onChange={(e) =>
            setEmailForm({ ...emailForm, password: e.target.value })
          }
        />
        <button className="btn btn-primary mt-3">حفظ التغيير</button>
      </form>

      {/* تغيير رقم الهاتف */}
      <form
        onSubmit={changePhone}
        className="bg-white p-4 rounded-lg shadow mb-6 border"
      >
        <h3 className="text-lg font-bold mb-3">تغيير رقم الهاتف</h3>
        <input
          type="text"
          className="form-input w-full"
          placeholder="رقم الهاتف الجديد"
          value={phoneForm.newPhone}
          onChange={(e) =>
            setPhoneForm({ ...phoneForm, newPhone: e.target.value })
          }
        />
        <input
          type="password"
          className="form-input mt-2 w-full"
          placeholder="كلمة المرور الحالية"
          value={phoneForm.password}
          onChange={(e) =>
            setPhoneForm({ ...phoneForm, password: e.target.value })
          }
        />
        <button className="btn btn-primary mt-3">حفظ التغيير</button>
      </form>

      {/* تغيير كلمة المرور */}
      <form
        onSubmit={changePassword}
        className="bg-white p-4 rounded-lg shadow mb-6 border"
      >
        <h3 className="text-lg font-bold mb-3">تغيير كلمة المرور</h3>
        <input
          type="password"
          className="form-input w-full"
          placeholder="كلمة المرور القديمة"
          value={passForm.oldPassword}
          onChange={(e) =>
            setPassForm({ ...passForm, oldPassword: e.target.value })
          }
        />
        <input
          type="password"
          className="form-input mt-2 w-full"
          placeholder="كلمة المرور الجديدة"
          value={passForm.newPassword}
          onChange={(e) =>
            setPassForm({ ...passForm, newPassword: e.target.value })
          }
        />
        <button className="btn btn-primary mt-3">حفظ التغيير</button>
      </form>

      {/* تغيير البلد */}
      <form
        onSubmit={changeCountry}
        className="bg-white p-4 rounded-lg shadow border"
      >
        <h3 className="text-lg font-bold mb-3">تغيير البلد</h3>
        <input
          type="text"
          className="form-input w-full"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
        <button className="btn btn-primary mt-3">حفظ التغيير</button>
      </form>
    </div>
  );
};

export default Settings;
