import { Link } from "react-router-dom";

export default function PartnersPage() {
  return (
    <div>
      <h1 style={{ color: "#1A3E6B" }}>الشركات المتقدمة</h1>

      <div style={{ marginTop: "30px", display: "flex", gap: "20px" }}>
        <Link to="/partners/pending" style={tabStyle}>قيد الانتظار</Link>
        <Link to="/partners/approved" style={tabStyle}>تم القبول</Link>
        <Link to="/partners/rejected" style={tabStyle}>تم الرفض</Link>
      </div>
    </div>
  );
}

const tabStyle = {
  padding: "12px 20px",
  background: "#1A3E6B",
  color: "white",
  borderRadius: "8px",
  textDecoration: "none",
};
