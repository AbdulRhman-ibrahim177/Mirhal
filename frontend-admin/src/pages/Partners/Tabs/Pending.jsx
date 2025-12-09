import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Pending() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const res = await axios.get("/api/partner/by-status/pending");
      setData(res.data);
    };
    load();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-400 mb-8">
        طلبات قيد الانتظار
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.map((p) => (
          <div
            key={p._id}
            onClick={() => navigate(`/partners/view/${p._id}`)}
            className="bg-[#111827] p-6 rounded-xl border border-[#1F2A44] cursor-pointer hover:bg-[#162235] transition"
          >
            <h2 className="text-xl font-semibold">{p.companyName}</h2>
            <p className="text-gray-300 mt-2">النشاط: {p.mainActivity}</p>
            <p className="text-gray-300">العنوان: {p.headquarterAddress}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
