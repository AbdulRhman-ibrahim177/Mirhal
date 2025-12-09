import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

// بيانات الموانئ والمطارات والمدن
const portsData = {
  egypt: [
    "الإسكندرية - ميناء الإسكندرية",
    "بورسعيد - ميناء بورسعيد",
    "دمياط - ميناء دمياط",
  ],
  china: ["ميناء نينغبو", "ميناء شنغهاي", "ميناء شنتشن"],
  usa: ["ميناء لوس أنجلوس", "ميناء نيويورك", "ميناء هيوستن"],
};

const airportsData = {
  egypt: ["مطار القاهرة", "مطار برج العرب", "مطار الغردقة"],
  china: ["مطار بكين", "مطار شنغهاي", "مطار قوانغتشو"],
  usa: ["LAX - لوس أنجلوس", "JFK - نيويورك", "ORD - شيكاغو"],
};

const areasData = {
  egypt: ["القاهرة", "الجيزة", "الإسكندرية"],
  china: ["شنغهاي", "بكين", "شنتشن"],
  usa: ["نيويورك", "لوس أنجلوس", "هيوستن"],
};

const totalSteps = 7;

const InternationalShippingForm = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const [form, setForm] = useState({
    // STEP 1 – العميل
    clientName: "",
    phoneCountry: "",
    phoneNumber: "",
    waCountry: "",
    waNumber: "",
    clientType: "",
    clientTypeOther: "",
    saveClientData: false,

    // STEP 2 – العملية
    operationType: "",
    cargoMode: "",
    serviceType: "",

    // STEP 3 – التحميل
    pickupCountry: "",
    pickupPort: "",
    routeType: "",
    pickupFromAddress: "",

    // STEP 4 – التسليم
    deliveryCountry: "",
    deliveryPort: "",
    deliveryToAddress: "",

    // STEP 5 – البضاعة
    goodsDescription: "",
    hasLiquids: "",
    liquidType: "",
    hasHazmat: "",
    hazmatType: "",
    hasBatteries: "",
    batteryType: "",
    isFragile: "",
    fragilePacking: "",
    hasDocuments: "",
    docType: "",
    totalWeight: "",
    piecesCount: "",
    packagingType: "",
    packagingOther: "",
    preferredLine: "",
    preferredLineOther: "",

    // STEP 6 – التخليص
    clearanceLocation: "",
    hasImportCard: "لا",
    needImportBroker: "لا",
    shipmentPurpose: "",
    shipmentPurposeOther: "",
    invoiceValue: "",
    invoiceCurrency: "USD",
    hsCode: "",
    docInvoice: false,
    docPacking: false,
    docCO: false,
    docHealth: false,
    otherClearanceDocType: "",

    // STEP 7 – إضافي
    howFound: "",
    referralName: "",
    referralPhone: "",
    additionalNotes: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const progressPercent = useMemo(
    () => (currentStep / totalSteps) * 100,
    [currentStep]
  );

  const pickupOptions = useMemo(() => {
    if (!form.pickupCountry) return [];
    if (form.cargoMode === "بحري") return portsData[form.pickupCountry] || [];
    if (form.cargoMode === "جوي") return airportsData[form.pickupCountry] || [];
    return areasData[form.pickupCountry] || [];
  }, [form.pickupCountry, form.cargoMode]);

  const deliveryOptions = useMemo(() => {
    if (!form.deliveryCountry) return [];
    if (form.cargoMode === "بحري") return portsData[form.deliveryCountry] || [];
    if (form.cargoMode === "جوي")
      return airportsData[form.deliveryCountry] || [];
    return areasData[form.deliveryCountry] || [];
  }, [form.deliveryCountry, form.cargoMode]);

  const showClientTypeOther = form.clientType === "other";
  const showPickupFrom =
    form.routeType === "door-door" || form.routeType === "door-port";
  const showDeliveryTo =
    form.routeType === "door-door" || form.routeType === "port-door";

  const showLiquidDetails = form.hasLiquids === "نعم";
  const showHazmatDetails = form.hasHazmat === "نعم";
  const showBatteryDetails = form.hasBatteries === "نعم";
  const showFragileDetails = form.isFragile === "نعم";
  const showDocumentsDetails = form.hasDocuments === "نعم";
  const showPackagingOther = form.packagingType === "أخرى";
  const showPreferredLineOther = form.preferredLine === "أخرى";
  const showShipmentPurposeOther = form.shipmentPurpose === "other";
  const showClearanceImportBlock =
    form.clearanceLocation === "import" || form.clearanceLocation === "both";
  const showNeedImportBroker =
    showClearanceImportBlock && form.hasImportCard === "نعم";
  const showReferralBlock = form.howFound === "referral";

  const isClearanceOnly = form.serviceType === "تخليص فقط";
  const isShippingOnly = form.serviceType === "شحن فقط";

  // ====================  Validation ====================
  const validateStep = (step) => {
    if (step === 1) {
      if (!form.clientName.trim()) {
        alert("من فضلك أدخل الاسم الكامل");
        return false;
      }
      if (!form.phoneCountry) {
        alert("اختر كود الدولة للهاتف");
        return false;
      }
      if (!form.phoneNumber.trim()) {
        alert("من فضلك أدخل رقم الهاتف");
        return false;
      }
      if (!form.waCountry) {
        alert("اختر كود الدولة للواتساب");
        return false;
      }
      if (!form.waNumber.trim()) {
        alert("من فضلك أدخل رقم الواتساب");
        return false;
      }
      if (!form.clientType) {
        alert("اختر نوع العميل");
        return false;
      }
      if (form.clientType === "other" && !form.clientTypeOther.trim()) {
        alert("اذكر نوع العميل");
        return false;
      }
    }

    if (step === 2) {
      if (!form.operationType) {
        alert("اختر نوع العملية");
        return false;
      }
      if (!form.cargoMode) {
        alert("اختر نوع الشحنة");
        return false;
      }
      if (!form.serviceType) {
        alert("اختر نوع الخدمة");
        return false;
      }
    }

    if (step === 3 && !isClearanceOnly) {
      if (!form.pickupCountry) {
        alert("اختر بلد التحميل");
        return false;
      }
      if (!form.pickupPort) {
        alert("اختر الميناء/المطار/المعبر");
        return false;
      }
      if (!form.routeType) {
        alert("اختر طريقة الشحن");
        return false;
      }
      if (showPickupFrom && !form.pickupFromAddress.trim()) {
        alert("من فضلك أدخل عنوان التحميل (من)");
        return false;
      }
    }

    if (step === 4 && !isClearanceOnly) {
      if (!form.deliveryCountry) {
        alert("اختر بلد التسليم");
        return false;
      }
      if (!form.deliveryPort) {
        alert("اختر الميناء/المطار/المدينة");
        return false;
      }
      if (showDeliveryTo && !form.deliveryToAddress.trim()) {
        alert("من فضلك أدخل عنوان التسليم (إلى)");
        return false;
      }
    }

    // هنا كانت المشكلة (!isNaN) – اتشالت
    if (step === 5 && !isClearanceOnly) {
      if (!form.totalWeight) {
        alert("الرجاء إدخال الوزن الكلي للشحنة (كجم)");
        return false;
      }
      if (form.hasLiquids === "نعم" && !form.liquidType.trim()) {
        alert("اذكر نوع السائل");
        return false;
      }
      if (form.hasHazmat === "نعم" && !form.hazmatType.trim()) {
        alert("اذكر نوع المادة الخطرة");
        return false;
      }
      if (form.hasBatteries === "نعم" && !form.batteryType.trim()) {
        alert("حدد نوع البطاريات");
        return false;
      }
    }

    if (step === 6 && !isShippingOnly) {
      if (!form.clearanceLocation) {
        alert("اختر مكان التخليص");
        return false;
      }
    }

    return true;
  };

  const goNext = () => {
    if (!validateStep(currentStep)) return;

    if (isClearanceOnly) {
      if (currentStep === 1) return setCurrentStep(2);
      if (currentStep === 2) return setCurrentStep(6);
      if (currentStep === 6) return setCurrentStep(7);
    }

    if (isShippingOnly) {
      if (currentStep === 5) return setCurrentStep(7);
    }

    if (currentStep < totalSteps) {
      setCurrentStep((s) => s + 1);
    }
  };

  const goPrev = () => {
    if (isClearanceOnly) {
      if (currentStep === 7) return setCurrentStep(6);
      if (currentStep === 6) return setCurrentStep(2);
      if (currentStep === 2) return setCurrentStep(1);
    }

    if (isShippingOnly) {
      if (currentStep === 7) return setCurrentStep(5);
    }

    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("برجاء تسجيل الدخول مرة أخرى قبل إرسال طلب الشحن.");
      navigate("/");
      return;
    }

    try {
      const res = await fetch("/api/shipping/international/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...form }),
      });

      const data = await res.json();
      console.log(data);

      if (!res.ok) {
        alert(data.message || "خطأ في السيرفر أثناء حفظ طلب الشحن الدولي");
        return;
      }

      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء الاتصال بالسيرفر");
    }
  };

  // مسح كامل مع تأكيد
  const clearFormWithConfirm = () => {
    if (!window.confirm("هل أنت متأكد أنك تريد مسح جميع الحقول؟")) return;

    setForm((prev) => ({
      ...Object.fromEntries(Object.keys(prev).map((k) => [k, ""])),
      hasImportCard: "لا",
      needImportBroker: "لا",
      invoiceCurrency: "USD",
    }));
    setCurrentStep(1);
  };

  // مسح بدون أي تأكيد — نستخدمه بعد إرسال الطلب
  const clearForm = () => {
    setForm((prev) => ({
      ...Object.fromEntries(Object.keys(prev).map((k) => [k, ""])),
      hasImportCard: "لا",
      needImportBroker: "لا",
      invoiceCurrency: "USD",
    }));
    setCurrentStep(1);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow rounded-lg p-6">
          {/* الهيدر */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white bg-[#5D5CDE]">
              <i className="fas fa-route" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#5D5CDE]">
                نموذج شحن دولي عام — مرحال جو
              </h1>
              <p className="text-sm text-gray-500">
                أكمل بيانات الشحنة بدقة — سنوافيك برد خلال 24 ساعة عمل
              </p>
            </div>
          </div>

          {/* البروجريس */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-center mb-2">
              <div className="w-1/7">1. العميل</div>
              <div className="w-1/7">2. العملية</div>
              <div className="w-1/7">3. التحميل</div>
              <div className="w-1/7">4. التسليم</div>
              <div className="w-1/7">5. البضاعة</div>
              <div className="w-1/7">6. التخليص</div>
              <div className="w-1/7">7. النهاية</div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="h-2 rounded-full bg-[#5D5CDE] transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* ================== STEP 1 ================== */}
            {currentStep === 1 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  1 — بيانات العميل
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">الاسم الكامل</label>
                    <input
                      type="text"
                      name="clientName"
                      className="w-full p-3 border rounded-lg"
                      placeholder="أدخل الاسم الكامل"
                      value={form.clientName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      كود الدولة + رقم الهاتف
                    </label>
                    <div className="flex gap-2">
                      <select
                        name="phoneCountry"
                        className="p-3 border rounded-lg w-28"
                        value={form.phoneCountry}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          اختر الكود
                        </option>
                        <option value="+20">+20</option>
                        <option value="+86">+86</option>
                        <option value="+1">+1</option>
                      </select>
                      <input
                        type="tel"
                        name="phoneNumber"
                        className="flex-1 p-3 border rounded-lg"
                        placeholder="010xxxxxxxx"
                        value={form.phoneNumber}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      كود الدولة + رقم الواتساب
                    </label>
                    <div className="flex gap-2">
                      <select
                        name="waCountry"
                        className="p-3 border rounded-lg w-28"
                        value={form.waCountry}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          اختر الكود
                        </option>
                        <option value="+20">+20</option>
                        <option value="+86">+86</option>
                        <option value="+1">+1</option>
                      </select>
                      <input
                        type="tel"
                        name="waNumber"
                        className="flex-1 p-3 border rounded-lg"
                        placeholder="010xxxxxxxx"
                        value={form.waNumber}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">نوع العميل</label>
                    <select
                      name="clientType"
                      className="p-3 border rounded-lg w-full"
                      value={form.clientType}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        اختر نوع العميل
                      </option>
                      <option value="فرد">فرد</option>
                      <option value="تاجر">تاجر</option>
                      <option value="شركة">شركة</option>
                      <option value="مصنع">مصنع</option>
                      <option value="other">أخرى</option>
                    </select>
                    {showClientTypeOther && (
                      <input
                        type="text"
                        name="clientTypeOther"
                        className="mt-2 p-3 border rounded-lg w-full"
                        placeholder="اذكر نوع العميل (أخرى)"
                        value={form.clientTypeOther}
                        onChange={handleChange}
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-2 md:col-span-2">
                    <input
                      id="saveClientData"
                      type="checkbox"
                      name="saveClientData"
                      className="w-4 h-4"
                      checked={form.saveClientData}
                      onChange={handleChange}
                    />
                    <label htmlFor="saveClientData" className="text-sm">
                      حفظ بيانات العميل (للمرات القادمة)
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* ================== STEP 2 ================== */}
            {currentStep === 2 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  2 — تفاصيل العملية
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">نوع العملية</label>
                    <select
                      name="operationType"
                      className="p-3 border rounded-lg w-full"
                      value={form.operationType}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        اختر نوع العملية
                      </option>
                      <option value="صادر">صادر</option>
                      <option value="وارد">وارد</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">نوع الشحنة</label>
                    <select
                      name="cargoMode"
                      className="p-3 border rounded-lg w-full"
                      value={form.cargoMode}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        اختر نوع الشحنة
                      </option>
                      <option value="بري">بري</option>
                      <option value="جوي">جوي</option>
                      <option value="بحري">بحري</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm mb-1">نوع الخدمة</label>
                    <select
                      name="serviceType"
                      className="p-3 border rounded-lg w-full"
                      value={form.serviceType}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        اختر نوع الخدمة
                      </option>
                      <option value="شحن فقط">شحن فقط</option>
                      <option value="تخليص فقط">تخليص فقط</option>
                      <option value="شحن+تخليص">شحن + تخليص جمركي</option>
                    </select>
                    <p className="text-xs text-gray-500 mt-1">
                      {form.serviceType === "شحن فقط"
                        ? "شحن البضاعة دون تخليص جمركي."
                        : form.serviceType === "تخليص فقط"
                        ? "تخليص جمركي فقط — لن يُطلب منك بيانات التحميل/التسليم."
                        : "شحن + تخليص: شحن دولي متكامل مع خدمات التخليص."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ================== STEP 3 ================== */}
            {currentStep === 3 && !isClearanceOnly && (
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  3 — بيانات التحميل (Pickup)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">بلد التحميل</label>
                    <select
                      name="pickupCountry"
                      className="p-3 border rounded-lg w-full"
                      value={form.pickupCountry}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        اختر بلد التحميل
                      </option>
                      <option value="egypt">مصر</option>
                      <option value="china">الصين</option>
                      <option value="usa">الولايات المتحدة</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      مطار/ميناء/معبر (حسب نوع الشحنة)
                    </label>
                    <select
                      name="pickupPort"
                      className="p-3 border rounded-lg w-full"
                      value={form.pickupPort}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        اختر الميناء/المطار/المعبر
                      </option>
                      {pickupOptions.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm mb-1">
                      طريقة الشحن (حدد)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <label className="p-3 border rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="routeType"
                          value="door-door"
                          className="ml-2"
                          checked={form.routeType === "door-door"}
                          onChange={handleChange}
                        />{" "}
                        من الباب إلى الباب
                        <div className="text-xs text-gray-500 mt-1">
                          استلام من باب المرسل → تسليم لباب المستلم
                        </div>
                      </label>
                      <label className="p-3 border rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="routeType"
                          value="door-port"
                          className="ml-2"
                          checked={form.routeType === "door-port"}
                          onChange={handleChange}
                        />{" "}
                        من الباب إلى الميناء/المطار
                        <div className="text-xs text-gray-500 mt-1">
                          استلام من باب المرسل → تسليم لميناء/مطار الوصول
                        </div>
                      </label>
                      <label className="p-3 border rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="routeType"
                          value="port-port"
                          className="ml-2"
                          checked={form.routeType === "port-port"}
                          onChange={handleChange}
                        />{" "}
                        من الميناء/المطار إلى الميناء/المطار
                        <div className="text-xs text-gray-500 mt-1">
                          نقل بين موانئ/مطارات فقط
                        </div>
                      </label>
                      <label className="p-3 border rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="routeType"
                          value="port-door"
                          className="ml-2"
                          checked={form.routeType === "port-door"}
                          onChange={handleChange}
                        />{" "}
                        من الميناء/المطار إلى الباب
                        <div className="text-xs text-gray-500 mt-1">
                          استلام من ميناء/مطار الشحن → تسليم لباب المستلم
                        </div>
                      </label>
                    </div>
                  </div>

                  {showPickupFrom && (
                    <div className="md:col-span-2">
                      <label className="block text-sm mb-1">
                        عنوان التحميل — من (أين ستُحمّل البضاعة)
                      </label>
                      <textarea
                        name="pickupFromAddress"
                        className="w-full p-3 border rounded-lg"
                        rows={2}
                        placeholder="مثال: شارع، عمارة، تفاصيل..."
                        value={form.pickupFromAddress}
                        onChange={handleChange}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ================== STEP 4 ================== */}
            {currentStep === 4 && !isClearanceOnly && (
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  4 — بيانات التسليم (Delivery)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">بلد التسليم</label>
                    <select
                      name="deliveryCountry"
                      className="p-3 border rounded-lg w-full"
                      value={form.deliveryCountry}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        اختر بلد التسليم
                      </option>
                      <option value="egypt">مصر</option>
                      <option value="china">الصين</option>
                      <option value="usa">الولايات المتحدة</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      مطار/ميناء/مدينة (حسب نوع الشحنة)
                    </label>
                    <select
                      name="deliveryPort"
                      className="p-3 border rounded-lg w-full"
                      value={form.deliveryPort}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        اختر الميناء/المطار/المدينة
                      </option>
                      {deliveryOptions.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  {showDeliveryTo && (
                    <div className="md:col-span-2">
                      <label className="block text-sm mb-1">
                        عنوان التسليم — إلى (أين ستُسلم البضاعة)
                      </label>
                      <textarea
                        name="deliveryToAddress"
                        className="w-full p-3 border rounded-lg"
                        rows={2}
                        placeholder="مثال: شارع، عمارة، تفاصيل..."
                        value={form.deliveryToAddress}
                        onChange={handleChange}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ================== STEP 5 ================== */}
            {currentStep === 5 && !isClearanceOnly && (
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  5 — تفاصيل البضاعة
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">وصف البضاعة</label>
                    <textarea
                      name="goodsDescription"
                      className="w-full p-3 border rounded-lg"
                      rows={3}
                      placeholder="مثال: ملابس - أجهزة كهربائية - فواكه ..."
                      value={form.goodsDescription}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-1">
                        هل تحتوي الشحنة على سوائل؟
                      </label>
                      <select
                        name="hasLiquids"
                        className="p-3 border rounded-lg w-full"
                        value={form.hasLiquids}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          -- اختر --
                        </option>
                        <option value="نعم">نعم</option>
                        <option value="لا">لا</option>
                      </select>
                      {showLiquidDetails && (
                        <div className="mt-2 space-y-2">
                          <label className="block text-sm mb-1">
                            ما نوع السائل؟
                          </label>
                          <input
                            type="text"
                            name="liquidType"
                            className="w-full p-3 border rounded-lg"
                            placeholder="مثال: زيوت، سوائل تنظيف..."
                            value={form.liquidType}
                            onChange={handleChange}
                          />
                          <label className="block text-sm mt-2">
                            رفع ملف MSDS (إن وجد)
                          </label>
                          <input type="file" className="w-full mt-1" />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        هل تحتوي على مواد خطرة/قابلة للاشتعال؟
                      </label>
                      <select
                        name="hasHazmat"
                        className="p-3 border rounded-lg w-full"
                        value={form.hasHazmat}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          -- اختر --
                        </option>
                        <option value="نعم">نعم</option>
                        <option value="لا">لا</option>
                      </select>
                      {showHazmatDetails && (
                        <div className="mt-2 space-y-2">
                          <label className="block text-sm mb-1">
                            اذكر نوع المادة الخطرة (بطاريات - كيماويات - غازات
                            ...)
                          </label>
                          <input
                            type="text"
                            name="hazmatType"
                            className="w-full p-3 border rounded-lg"
                            value={form.hazmatType}
                            onChange={handleChange}
                          />
                          <label className="block text-sm mt-2">
                            رفع ملف متعلق (إن وجد)
                          </label>
                          <input type="file" className="w-full mt-1" />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        هل تحتوي على بطاريات؟
                      </label>
                      <select
                        name="hasBatteries"
                        className="p-3 border rounded-lg w-full"
                        value={form.hasBatteries}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          -- اختر --
                        </option>
                        <option value="نعم">نعم</option>
                        <option value="لا">لا</option>
                      </select>
                      {showBatteryDetails && (
                        <div className="mt-2">
                          <label className="block text-sm mb-1">
                            نوع البطاريات (ليثيوم / أخرى)
                          </label>
                          <input
                            type="text"
                            name="batteryType"
                            className="w-full p-3 border rounded-lg"
                            value={form.batteryType}
                            onChange={handleChange}
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        هل الشحنة قابلة للكسر أو التلف؟
                      </label>
                      <select
                        name="isFragile"
                        className="p-3 border rounded-lg w-full"
                        value={form.isFragile}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          -- اختر --
                        </option>
                        <option value="نعم">نعم</option>
                        <option value="لا">لا</option>
                      </select>
                      {showFragileDetails && (
                        <div className="mt-2">
                          <label className="block text-sm mb-1">
                            اذكر طريقة التغليف المطلوبة
                          </label>
                          <input
                            type="text"
                            name="fragilePacking"
                            className="w-full p-3 border rounded-lg"
                            placeholder="مثال: تغليف بالدعامات/فقاعات/كراتين مزدوجة"
                            value={form.fragilePacking}
                            onChange={handleChange}
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        هل لديك مستندات خاصة بالبضاعة؟
                      </label>
                      <select
                        name="hasDocuments"
                        className="p-3 border rounded-lg w-full"
                        value={form.hasDocuments}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          -- اختر --
                        </option>
                        <option value="نعم">نعم</option>
                        <option value="لا">لا</option>
                      </select>
                      {showDocumentsDetails && (
                        <div className="mt-2 space-y-2">
                          <label className="block text-sm mb-1">
                            اذكر نوع المستند
                          </label>
                          <input
                            type="text"
                            name="docType"
                            className="w-full p-3 border rounded-lg"
                            value={form.docType}
                            onChange={handleChange}
                          />
                          <label className="block text-sm mt-2">
                            رفع الملف
                          </label>
                          <input type="file" className="w-full mt-1" />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        الوزن الكلي للشحنة (كجم)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        name="totalWeight"
                        className="w-full p-3 border rounded-lg"
                        placeholder="مثال: 12.5"
                        value={form.totalWeight}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        عدد القطع / الكراتين (اختياري)
                      </label>
                      <input
                        type="number"
                        name="piecesCount"
                        className="w-full p-3 border rounded-lg"
                        placeholder="مثال: 10"
                        value={form.piecesCount}
                        onChange={handleChange}
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-1">نوع التغليف</label>
                      <select
                        name="packagingType"
                        className="p-3 border rounded-lg w-full"
                        value={form.packagingType}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          -- اختر نوع التغليف --
                        </option>
                        <option value="كراتين">كراتين</option>
                        <option value="بالي̈ت">باليت</option>
                        <option value="براميل">براميل</option>
                        <option value="أكياس">أكياس</option>
                        <option value="أخرى">أخرى</option>
                      </select>
                      {showPackagingOther && (
                        <div className="mt-2">
                          <input
                            type="text"
                            name="packagingOther"
                            className="w-full p-3 border rounded-lg"
                            placeholder="اذكر نوع التغليف"
                            value={form.packagingOther}
                            onChange={handleChange}
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        خط ملاحي مفضل (اختياري)
                      </label>
                      <select
                        name="preferredLine"
                        className="p-3 border rounded-lg w-full"
                        value={form.preferredLine}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          اختر (إن وُجد)
                        </option>
                        <option value="Maersk">Maersk</option>
                        <option value="MSC">MSC</option>
                        <option value="CMA CGM">CMA CGM</option>
                        <option value="أخرى">أخرى</option>
                      </select>
                      {showPreferredLineOther && (
                        <div className="mt-2">
                          <input
                            type="text"
                            name="preferredLineOther"
                            className="w-full p-3 border rounded-lg"
                            placeholder="اكتب اسم الخط الملاحي"
                            value={form.preferredLineOther}
                            onChange={handleChange}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================== STEP 6 ================== */}
            {currentStep === 6 && !isShippingOnly && (
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  6 — التخليص الجمركي
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">
                      التخليص مطلوب في
                    </label>
                    <select
                      name="clearanceLocation"
                      className="p-3 border rounded-lg w-full"
                      value={form.clearanceLocation}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        اختر مكان التخليص
                      </option>
                      <option value="export">بلد التصدير فقط</option>
                      <option value="import">بلد الاستيراد فقط</option>
                      <option value="both">بلد التصدير + بلد الاستيراد</option>
                    </select>
                  </div>

                  {showClearanceImportBlock && (
                    <div>
                      <label className="block text-sm mb-1">
                        هل لديك بطاقة استيراد؟
                      </label>
                      <select
                        name="hasImportCard"
                        className="p-3 border rounded-lg w-full"
                        value={form.hasImportCard}
                        onChange={handleChange}
                      >
                        <option value="لا">لا</option>
                        <option value="نعم">نعم</option>
                      </select>
                      {showNeedImportBroker && (
                        <div className="mt-2">
                          <label className="block text-sm mb-1">
                            هل تحتاج وسيط للاستيراد؟
                          </label>
                          <select
                            name="needImportBroker"
                            className="p-3 border rounded-lg w-full"
                            value={form.needImportBroker}
                            onChange={handleChange}
                          >
                            <option value="لا">لا</option>
                            <option value="نعم">نعم</option>
                          </select>
                        </div>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm mb-1">
                      الغرض من الشحنة
                    </label>
                    <select
                      name="shipmentPurpose"
                      className="p-3 border rounded-lg w-full"
                      value={form.shipmentPurpose}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        اختر الغرض
                      </option>
                      <option value="commercial">استيراد تجاري</option>
                      <option value="personal">استيراد شخصي</option>
                      <option value="reexport">إعادة تصدير</option>
                      <option value="sample">هدايا / Sample</option>
                      <option value="other">أخرى</option>
                    </select>
                    {showShipmentPurposeOther && (
                      <div className="mt-2">
                        <input
                          type="text"
                          name="shipmentPurposeOther"
                          className="w-full p-3 border rounded-lg"
                          placeholder="اذكر الغرض إن كانت أخرى"
                          value={form.shipmentPurposeOther}
                          onChange={handleChange}
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      القيمة الجمركية (اختياري)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        step="0.01"
                        name="invoiceValue"
                        className="flex-1 p-3 border rounded-lg"
                        placeholder="مثال: 1234.56"
                        value={form.invoiceValue}
                        onChange={handleChange}
                      />
                      <select
                        name="invoiceCurrency"
                        className="p-3 border rounded-lg w-28"
                        value={form.invoiceCurrency}
                        onChange={handleChange}
                      >
                        <option value="USD">USD</option>
                        <option value="EGP">EGP</option>
                        <option value="CNY">CNY</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      الكود الجمركي (HS) (اختياري)
                    </label>
                    <input
                      type="text"
                      name="hsCode"
                      className="w-full p-3 border rounded-lg"
                      value={form.hsCode}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm mb-1">
                      المستندات المتاحة مع الشحنة (اختياري)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer">
                        <input
                          type="checkbox"
                          name="docInvoice"
                          checked={form.docInvoice}
                          onChange={handleChange}
                        />
                        فاتورة تجارية (Commercial Invoice)
                      </label>
                      <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer">
                        <input
                          type="checkbox"
                          name="docPacking"
                          checked={form.docPacking}
                          onChange={handleChange}
                        />
                        بيان التعبئة (Packing List)
                      </label>
                      <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer">
                        <input
                          type="checkbox"
                          name="docCO"
                          checked={form.docCO}
                          onChange={handleChange}
                        />
                        شهادة منشأ (Certificate of Origin)
                      </label>
                      <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer">
                        <input
                          type="checkbox"
                          name="docHealth"
                          checked={form.docHealth}
                          onChange={handleChange}
                        />
                        شهادة صحية / زراعية
                      </label>
                    </div>

                    <div className="mt-3">
                      <label className="block text-sm mb-1">
                        أخرى (اذكر + رفع)
                      </label>
                      <input
                        type="text"
                        name="otherClearanceDocType"
                        className="w-full p-3 border rounded-lg mb-2"
                        placeholder="اذكر نوع المستند"
                        value={form.otherClearanceDocType}
                        onChange={handleChange}
                      />
                      <input type="file" className="w-full" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================== STEP 7 ================== */}
            {currentStep === 7 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  7 — معلومات إضافية وإنهاء الطلب
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">
                      كيف علمت بخدماتنا؟
                    </label>
                    <select
                      name="howFound"
                      className="p-3 border rounded-lg w-full"
                      value={form.howFound}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        -- اختر --
                      </option>
                      <option value="website">موقع الشركة</option>
                      <option value="referral">عميل سابق</option>
                      <option value="social">سوشيال ميديا</option>
                    </select>
                    {showReferralBlock && (
                      <div className="mt-2 space-y-2">
                        <label className="block text-sm mb-1">
                          اسم العميل السابق
                        </label>
                        <input
                          type="text"
                          name="referralName"
                          className="w-full p-3 border rounded-lg mb-2"
                          placeholder="اسم العميل السابق"
                          value={form.referralName}
                          onChange={handleChange}
                        />
                        <label className="block text-sm mb-1">
                          رقم العميل السابق
                        </label>
                        <input
                          type="tel"
                          name="referralPhone"
                          className="w-full p-3 border rounded-lg"
                          placeholder="رقم العميل السابق"
                          value={form.referralPhone}
                          onChange={handleChange}
                        />
                        <p className="text-xs text-green-600 mt-2">
                          ملاحظة: العميل السابق سيحصل على كاش باك عند إتمام
                          الشحنة.
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm mb-1">ملاحظات إضافية</label>
                    <textarea
                      name="additionalNotes"
                      className="w-full p-3 border rounded-lg"
                      rows={5}
                      placeholder="اكتب أي ملاحظات أو تعليمات خاصة..."
                      value={form.additionalNotes}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <div className="text-sm text-gray-500 mb-3">
                      راجع بياناتك قبل الإرسال. سيتم التواصل خلال 24 ساعة عمل.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* أزرار التنقّل */}
            <div className="flex items-center justify-between pt-6 border-t mt-6">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  goPrev();
                }}
                className={`px-5 py-2 bg-gray-200 text-gray-700 rounded-lg ${
                  currentStep === 1 ? "invisible" : ""
                }`}
              >
                السابق
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("سيتم تفعيل الحفظ في الإصدار القادم");
                  }}
                >
                  حفظ
                </button>

                <button
                  type="button"
                  className="px-4 py-2 bg-red-500 text-white rounded-lg"
                  onClick={clearFormWithConfirm} // ← هنا
                >
                  مسح
                </button>

                {currentStep < totalSteps && (
                  <button
                    type="button"
                    className="px-5 py-2 bg-[#5D5CDE] text-white rounded-lg"
                    onClick={(e) => {
                      e.preventDefault();
                      goNext();
                    }}
                  >
                    التالي
                  </button>
                )}

                {currentStep === totalSteps && (
                  <button
                    type="submit"
                    className="px-5 py-2 bg-green-600 text-white rounded-lg"
                  >
                    إرسال
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
        F{/* Success Modal */}
        {showSuccess && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto flex items-center justify-center text-green-600 mb-4">
                <i className="fas fa-check" />
              </div>
              <h3 className="font-semibold text-lg mb-2">تم إرسال الطلب</h3>
              <p className="text-sm text-gray-600 mb-4">
                شكراً لاستخدامك مرحال جو. سنوافيكم بالرد خلال 24 ساعة عمل.
              </p>
              <button
                className="px-4 py-2 bg-[#5D5CDE] text-white rounded-lg"
                onClick={() => {
                  setShowSuccess(false);
                  clearForm(); // ← نسخة بدون confirm
                }}
              >
                موافق
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InternationalShippingForm;
