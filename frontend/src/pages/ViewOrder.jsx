import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const typeLabels = {
  international: "شحن دولي",
  local: "شحن محلي",
  shein: "طلب شي إن",
  chinese: "متاجر صينية",
};

// ترجمة مفاتيح الداتا
const fieldLabels = {
  clientName: "اسم العميل",
  phoneCountry: "كود الدولة",
  phoneNumber: "رقم الهاتف",
  waCountry: "كود واتساب",
  waNumber: "رقم واتساب",
  whatsapp: "رقم واتساب كامل",
  clientType: "نوع العميل",
  clientTypeOther: "نوع العميل (أخرى)",
  saveClient: "حفظ بيانات العميل",
  operationType: "نوع العملية",
  cargoMode: "نوع الشحنة",
  serviceType: "نوع الخدمة",
  pickupCountry: "بلد التحميل",
  pickupPort: "ميناء / مطار التحميل",
  routeType: "طريقة الشحن",
  pickupFromAddress: "عنوان التحميل",
  deliveryCountry: "بلد التسليم",
  deliveryPort: "ميناء / مطار التسليم",
  deliveryToAddress: "عنوان التسليم",
  goodsDescription: "وصف البضاعة",
  hasLiquids: "هل يوجد سوائل؟",
  liquidType: "نوع السائل",
  hasHazmat: "هل توجد مواد خطرة؟",
  hazmatType: "نوع المادة الخطرة",
  hasBatteries: "هل توجد بطاريات؟",
  batteryType: "نوع البطارية",
  isFragile: "قابلة للكسر؟",
  fragilePacking: "طريقة تغليف الهشّ",
  hasDocuments: "هل توجد مستندات؟",
  docType: "نوع المستند",
  totalWeight: "الوزن الكلي",
  piecesCount: "عدد القطع",
  packagingType: "نوع التغليف",
  packagingOther: "تغليف آخر",
  preferredLine: "الخط الملاحي المفضّل",
  preferredLineOther: "اسم خط ملاحي آخر",
  clearanceLocation: "مكان التخليص",
  hasImportCard: "بطاقة استيراد",
  needImportBroker: "احتياج وسيط استيراد",
  shipmentPurpose: "هدف الشحنة",
  shipmentPurposeOther: "هدف آخر",
  invoiceValue: "قيمة الفاتورة",
  invoiceCurrency: "عملة الفاتورة",
  hsCode: "كود HS",
  docInvoice: "فاتورة تجارية",
  docPacking: "بيان تعبئة",
  docCO: "شهادة منشأ",
  docHealth: "شهادة صحية",
  otherClearanceDocType: "مستند تخليص آخر",
  howFound: "كيف عرفت بنا؟",
  referralName: "اسم المحوِّل",
  referralPhone: "رقم المحوِّل",
  additionalNotes: "ملاحظات إضافية",
  orderNumber: "رقم الطلب (شي إن)",
  marketplace: "المتجر",
  marketplaceOther: "متجر آخر",
  products: "المنتجات المطلوبة",
  aggregation: "طريقة التجميع",
  shipMode: "طريقة الشحن",
  packaging: "التغليف",
  recvCountry: "بلد الوصول",
  recvPort: "ميناء الوصول",
  recvAddress: "عنوان الوصول",
  receiverName: "اسم المستلم",
  receiverPhone: "هاتف المستلم",
  createdAt: "تاريخ الإنشاء",
};

const ViewOrder = () => {
  const { type, id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/orders/get/${type}/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setOrder(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [type, id]);

  if (loading) return <p className="p-6">جاري تحميل البيانات...</p>;
  if (!order) return <p className="p-6 text-red-600">الطلب غير موجود</p>;

  // إزالة قيم النظام من العرض
  const hiddenKeys = ["_id", "__v", "userId", "updatedAt"];

  const entries = Object.entries(order).filter(
    ([key]) => !hiddenKeys.includes(key)
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        عرض — {typeLabels[type]}
      </h1>

      <div className="bg-white border rounded-xl shadow p-6 space-y-6">

        {entries.map(([key, value]) => (
          <div key={key} className="border-b pb-4">
            <h2 className="text-lg font-bold text-blue-600 mb-1">
              {fieldLabels[key] || key}
            </h2>

            <div className="text-gray-800 whitespace-pre-wrap">
              {/* Array (products مثلاً) */}
              {Array.isArray(value)
                ? value.length === 0
                  ? "—"
                  : value.map((item, i) => (
                      <div key={i} className="bg-gray-100 p-2 rounded my-1">
                        {Object.entries(item).map(([k, v]) => (
                          <div key={k}>
                            <strong>{fieldLabels[k] || k}:</strong>{" "}
                            {typeof v === "object"
                              ? JSON.stringify(v)
                              : v?.toString()}
                          </div>
                        ))}
                      </div>
                    ))
                : typeof value === "object"
                ? JSON.stringify(value, null, 2)
                : value?.toString() || "—"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewOrder;
