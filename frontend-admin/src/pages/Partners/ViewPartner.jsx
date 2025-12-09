import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ViewPartner() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [partner, setPartner] = useState(null);

  // دالة ظبط مسار الملفات
  const fileURL = (path) => {
    if (!path) return null;

    // مثال path: "uploads/partners/123-file.png"
    const clean = path.replace(/\\/g, "/"); // تنظيف الويندوز
    return `/` + clean; // المسار النهائي: /uploads/partners/123-file.png
  };

  useEffect(() => {
    const load = async () => {
      try {
        const statuses = ["pending", "approved", "rejected"];
        let found = null;

        for (const status of statuses) {
          const res = await axios.get(`/api/partner/by-status/${status}`);
          const match = res.data.find((obj) => obj._id === id);
          if (match) {
            found = match;
            break;
          }
        }

        setPartner(found);
      } catch (err) {
        console.error("Error loading partner", err);
      }
    };

    load();
  }, [id]);

  if (!partner)
    return <p className="text-gray-300 p-4 text-lg">جار التحميل...</p>;

  const approve = async () => {
    await axios.put(`/api/partner/approve/${id}`);
    navigate("/partners/pending");
  };

  const reject = async () => {
    await axios.put(`/api/partner/reject/${id}`);
    navigate("/partners/pending");
  };

  return (
    <div className="text-white">

      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600"
        >
          ← رجوع
        </button>

        <h1 className="text-3xl font-bold text-blue-400">
          {partner.companyName || "شركة بدون اسم"}
        </h1>
      </div>

      <div className="space-y-8">

        {/* Basic Info */}
        <Section title="البيانات الأساسية">
          <Info label="اسم الشركة" value={partner.companyName} />
          <Info label="اسم الممثل" value={partner.representativeName} />
          <Info label="العنوان" value={partner.headquarterAddress} />
          <Info label="النشاط الرئيسي" value={partner.mainActivity} />
          <Info label="نشاط آخر" value={partner.otherActivity} />
        </Section>

        {/* Contact */}
        <Section title="بيانات التواصل">
          <Info
            label="الهاتف"
            value={`${partner.phoneCode || ""} ${partner.phoneNumber || ""}`}
          />
          <Info
            label="واتساب"
            value={`${partner.whatsappCode || ""} ${partner.whatsappNumber || ""}`}
          />
        </Section>

        {/* Services */}
        <Section title="الخدمات">
          <Info label="المحافظات" value={partner.governorates} />
          <Info
            label="طرق الشحن الدولي"
            value={partner.shippingMethods?.join(" - ") || ""}
          />
          <Info label="الموقع الصيني" value={partner.siteName} />
          <Info
            label="طرق الشحن الصيني"
            value={partner.chineseMethods?.join(" - ") || ""}
          />
        </Section>

        {/* Documents */}
        <Section title="المستندات">

          {partner.commercialRegisterFilePath && (
            <FileLink
              label="السجل التجاري"
              href={fileURL(partner.commercialRegisterFilePath)}
            />
          )}

          {partner.taxCardFilePath && (
            <FileLink
              label="البطاقة الضريبية"
              href={fileURL(partner.taxCardFilePath)}
            />
          )}

          {partner.businessLicenseFilePath && (
            <FileLink
              label="الرخصة التجارية"
              href={fileURL(partner.businessLicenseFilePath)}
            />
          )}

          {partner.additionalDocsPaths?.map((f, i) => (
            <FileLink
              key={i}
              label={`ملف إضافي ${i + 1}`}
              href={fileURL(f)}
            />
          ))}

          {(!partner.additionalDocsPaths ||
            partner.additionalDocsPaths.length === 0) && (
            <p className="text-gray-400">لا توجد مستندات إضافية</p>
          )}
        </Section>

        {/* Notes */}
        <Section title="ملاحظات إضافية">
          <p className="text-gray-300">{partner.additionalNotes || "لا يوجد"}</p>
        </Section>

        {/* Accept/Reject */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={approve}
            className="bg-green-600 px-6 py-3 rounded-lg hover:bg-green-700"
          >
            قبول
          </button>

          <button
            onClick={reject}
            className="bg-red-600 px-6 py-3 rounded-lg hover:bg-red-700"
          >
            رفض
          </button>
        </div>
      </div>
    </div>
  );
}

/* COMPONENTS */

function Section({ title, children }) {
  return (
    <div className="bg-[#111827] p-6 rounded-xl border border-[#1F2A44]">
      <h2 className="text-xl font-semibold mb-4 text-blue-300">{title}</h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    value && (
      <p>
        <strong className="text-blue-400">{label}:</strong>{" "}
        <span className="text-gray-300">{value}</span>
      </p>
    )
  );
}

function FileLink({ label, href }) {
  return (
    href && (
      <p>
        <a
          className="text-blue-400 underline hover:text-blue-300"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {label}
        </a>
      </p>
    )
  );
}
