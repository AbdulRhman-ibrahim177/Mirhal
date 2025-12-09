import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyOrders = () => {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [tab, setTab] = useState("all"); // all, pending, offers, accepted

  useEffect(() => {
    if (!userId) return;

    fetch(`/api/orders/all/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setFiltered(data); // default view
      });
  }, [userId]);

  const filterOrders = (key) => {
    setTab(key);

    switch (key) {
      case "pending":
        return setFiltered(orders.filter((o) => o.status === "pending"));

      case "offers":
        return setFiltered(orders.filter((o) => o.status === "offer"));

      case "accepted":
        return setFiltered(orders.filter((o) => o.status === "accepted"));

      default:
        return setFiltered(orders);
    }
  };

  const deleteOrder = async (id, type) => {
    if (!window.confirm("هل تريد حذف هذا الطلب؟")) return;

    const res = await fetch(`/api/orders/delete/${type}/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    alert(data.message);

    // حذف من الواجهة
    setOrders((prev) => prev.filter((o) => o._id !== id));
    setFiltered((prev) => prev.filter((o) => o._id !== id));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">طلباتي</h1>

      {/* Tabs */}
      <div className="flex gap-3 mb-6 border-b pb-3">
        <button
          onClick={() => filterOrders("pending")}
          className={`px-4 py-2 rounded-lg ${
            tab === "pending" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          قيد الانتظار
        </button>

        <button
          onClick={() => filterOrders("offers")}
          className={`px-4 py-2 rounded-lg ${
            tab === "offers" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          العروض المقدمة
        </button>

        <button
          onClick={() => filterOrders("accepted")}
          className={`px-4 py-2 rounded-lg ${
            tab === "accepted" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          عروض تمت الموافقة عليها
        </button>

        <button
          onClick={() => filterOrders("all")}
          className={`px-4 py-2 rounded-lg ${
            tab === "all" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          كل الطلبات
        </button>
      </div>

      {/* Orders List */}
      {filtered.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">لا توجد طلبات.</p>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => (
            <div
              key={order._id}
              className="p-4 border rounded-xl shadow bg-white flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  طلب — {order.type === "international" && "شحن دولي"}
                  {order.type === "local" && "شحن محلي"}
                  {order.type === "shein" && "طلب شي إن"}
                  {order.type === "chinese" && "متاجر صينية"}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  الحالة:{" "}
                  <span className="font-semibold">
                    {order.status === "pending" && "قيد الانتظار"}
                    {order.status === "offer" && "عرض مقدم"}
                    {order.status === "accepted" && "تمت الموافقة"}
                  </span>
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  التاريخ: {new Date(order.createdAt).toLocaleString("ar-EG")}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() =>
                    navigate(`/order/view/${order.type}/${order._id}`)
                  }
                  className="px-4 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
                >
                  عرض
                </button>

                <button
                  onClick={() => deleteOrder(order._id, order.type)}
                  className="px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
