import React from "react";
import { useNavigate } from "react-router-dom";

import logo from "../assets/imgs/mirhal logo.png";
import internationalImg from "../assets/imgs/international shipping.jpg";
import localImg from "../assets/imgs/local shipping.jpg";
import chineseImg from "../assets/imgs/chinease stores.jpg";
import sheinImg from "../assets/imgs/shein.jpg";

const HomePage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };

  const cards = [
    {
      title: "شحن دولي",
      img: internationalImg,
      path: "/shipping/international",
    },
    {
      title: "شحن محلي",
      img: localImg,
      path: "/shipping/local",
    },
    {
      title: "شحن منتجات صينية",
      img: chineseImg,
      path: "/shipping/chinese",
    },
    {
      title: "شحن Shein",
      img: sheinImg,
      path: "/shipping/shein",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* Navbar */}
      <nav className="w-full bg-white shadow-sm py-4 px-6 flex justify-between items-center">
        {/* Logo + Name */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Mirhal Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-2xl font-bold text-blue-600">مرحال جو</h1>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          {/* زرار طلباتي */}
          <button
            onClick={() => navigate("/my-orders")}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            طلباتي
          </button>

          {/* زرار إعدادات */}
          <button
            onClick={() => navigate("/settings")}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            الإعدادات
          </button>

          {/* زرار تواصل */}
          <button
            onClick={() => window.open("https://wa.me/201234567890", "_blank")}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            تواصل
          </button>

          {/* زرار تسجيل الخروج */}
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            تسجيل الخروج
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-grow container mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-8 text-blue-700 text-center">
          خدمات الشحن المتاحة
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {cards.map((c, i) => (
            <div
              key={i}
              className="rounded-2xl shadow-lg bg-white border hover:shadow-xl transition overflow-hidden cursor-pointer"
              onClick={() => navigate(c.path)}
            >
              <img
                src={c.img}
                alt={c.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-5 text-center">
                <h3 className="text-xl font-semibold text-gray-800">
                  {c.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="py-4 bg-gray-100 text-center text-gray-600 text-sm mt-8">
        © 2025 مرحال جو — جميع الحقوق محفوظة
      </footer>
    </div>
  );
};

export default HomePage;
