import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Rejected() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("/api/partner/by-status/rejected");
        setData(res.data);
      } catch (err) {
        console.error("Error fetching rejected:", err);
      }
    };

    load();
  }, []);

  return (
    <div>
      <h2 style={{ color: "#1A3E6B" }}>الشركات المرفوضة</h2>

      {data.map((p) => (
        <div
          key={p._id}
          style={card}
          onClick={() => navigate(`/partners/view/${p._id}`)}
        >
          <h3 className="text-xl font-bold">
            {p.companyName || "اسم غير متوفر"}
          </h3>

          <p className="text-gray-300">
            النشاط: {p.mainActivity || "غير محدد"}
          </p>

          <p className="text-gray-300">
            العنوان: {p.headquarterAddress || "لا يوجد عنوان"}
          </p>
        </div>
      ))}
    </div>
  );
}

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  marginTop: "15px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  cursor: "pointer",
};
