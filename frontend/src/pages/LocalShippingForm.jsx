import React, { useEffect, useState } from "react";

const AREAS_DATA = {
  cairo: ["وسط البلد", "مصر الجديدة", "النزهة", "مدينة نصر", "الزمالك", "المعادي", "حلوان"],
  giza: ["الدقي", "المهندسين", "الهرم", "فيصل", "6 أكتوبر", "الشيخ زايد", "العجوزة"],
  alexandria: ["وسط الإسكندرية", "سيدي جابر", "سموحة", "جليم", "المنتزه", "العجمي", "الدخيلة"],
  qalyubia: ["بنها", "شبين القناطر", "القناطر الخيرية", "كفر شكر", "طوخ"],
  gharbia: ["طنطا", "المحلة الكبرى", "كفر الزيات", "زفتى", "السنطة"],
};

const TOTAL_STEPS = 7;

const LocalShippingForm = () => {
  const userId = localStorage.getItem("userId");

  const [step, setStep] = useState(1);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [globalError, setGlobalError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [form, setForm] = useState({
    // بيانات العميل
    clientName: "",
    clientType: "individual",
    otherClientType: "",
    clientPhone: "",
    clientWhatsapp: "",

    // نوع الشحنة
    cargoType: "",
    furniturePieces: "",
    furnitureType: "",
    fruitsType: "",
    needsCooling: "no",
    coolingTemp: "",
    otherCargoType: "",

    // التحميل
    pickupGovernorate: "",
    pickupArea: "",
    pickupAddress: "",
    pickupDate: "",
    pickupTime: "",

    // التسليم
    deliveryGovernorate: "",
    deliveryArea: "",
    deliveryAddress: "",
    deliveryDate: "",
    deliveryTime: "",

    // متطلبات خاصة
    specialRequirements: [], // ["workers", "insurance", ...]
    packagingDetails: "",
    otherRequirements: "",

    // الدفع
    paymentMethod: "",

    // إضافي
    howDidYouKnow: "",
    referralName: "",
    referralPhone: "",
    additionalNotes: "",
  });

  // تحميل مسودة لو موجودة
  useEffect(() => {
    const draft = localStorage.getItem("mirhal_local_draft_react");
    if (draft) {
      try {
        setForm(JSON.parse(draft));
      } catch {
        // ignore
      }
    }
  }, []);

  // Helpers لتحديث الحقول
  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleSpecialRequirement = (value) => {
    setForm((prev) => {
      const exists = prev.specialRequirements.includes(value);
      return {
        ...prev,
        specialRequirements: exists
          ? prev.specialRequirements.filter((v) => v !== value)
          : [...prev.specialRequirements, value],
      };
    });
  };

  const loadAreas = (type, governorate) => {
    const areas = AREAS_DATA[governorate] || [];
    if (type === "pickup") {
      setForm((prev) => ({
        ...prev,
        pickupGovernorate: governorate,
        pickupArea: "",
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        deliveryGovernorate: governorate,
        deliveryArea: "",
      }));
    }
    return areas;
  };

  // Validation حسب كل Step (نفس منطق الـ HTML الأصلي تقريبًا)
  const validateStep = (s) => {
    // reset message
    setGlobalError("");
    switch (s) {
      case 1: {
        if (!form.clientName || !form.clientPhone || !form.clientWhatsapp) {
          setGlobalError("يرجى إكمال جميع بيانات العميل (الاسم، الهاتف، الواتساب)");
          return false;
        }
        return true;
      }
      case 2: {
        if (!form.cargoType) {
          setGlobalError("يرجى اختيار نوع الشحنة");
          return false;
        }
        return true;
      }
      case 3: {
        const {
          pickupGovernorate,
          pickupArea,
          pickupAddress,
          pickupDate,
          pickupTime,
        } = form;
        if (
          !pickupGovernorate ||
          !pickupArea ||
          !pickupAddress ||
          !pickupDate ||
          !pickupTime
        ) {
          setGlobalError("يرجى إكمال جميع بيانات التحميل");
          return false;
        }
        return true;
      }
      case 4: {
        const {
          deliveryGovernorate,
          deliveryArea,
          deliveryAddress,
          deliveryDate,
          deliveryTime,
        } = form;
        if (
          !deliveryGovernorate ||
          !deliveryArea ||
          !deliveryAddress ||
          !deliveryDate ||
          !deliveryTime
        ) {
          setGlobalError("يرجى إكمال جميع بيانات التسليم");
          return false;
        }
        return true;
      }
      case 6: {
        if (!form.paymentMethod) {
          setGlobalError("يرجى اختيار طريقة الدفع");
          return false;
        }
        return true;
      }
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
      setGlobalError("");
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((s) => s - 1);
      setGlobalError("");
    }
  };

  const handleSaveDraft = () => {
    localStorage.setItem("mirhal_local_draft_react", JSON.stringify(form));
    setSuccessMsg("تم حفظ المسودة بنجاح");
    setTimeout(() => setSuccessMsg(""), 2000);
  };

  const handleClear = () => {
    if (!window.confirm("هل أنت متأكد من مسح جميع البيانات؟")) return;
    setForm({
      clientName: "",
      clientType: "individual",
      otherClientType: "",
      clientPhone: "",
      clientWhatsapp: "",
      cargoType: "",
      furniturePieces: "",
      furnitureType: "",
      fruitsType: "",
      needsCooling: "no",
      coolingTemp: "",
      otherCargoType: "",
      pickupGovernorate: "",
      pickupArea: "",
      pickupAddress: "",
      pickupDate: "",
      pickupTime: "",
      deliveryGovernorate: "",
      deliveryArea: "",
      deliveryAddress: "",
      deliveryDate: "",
      deliveryTime: "",
      specialRequirements: [],
      packagingDetails: "",
      otherRequirements: "",
      paymentMethod: "",
      howDidYouKnow: "",
      referralName: "",
      referralPhone: "",
      additionalNotes: "",
    });
    localStorage.removeItem("mirhal_local_draft_react");
    setStep(1);
    setSuccessMsg("تم مسح النموذج");
    setTimeout(() => setSuccessMsg(""), 2000);
  };

  const handleSubmit = async () => {
    if (!userId) {
      setGlobalError("لم يتم العثور على المستخدم. يرجى تسجيل الدخول أولاً.");
      return;
    }

    // آخر Step (7) مش عليه فاليديشن إضافي في النسخة الأصلية
    setLoadingSubmit(true);
    setGlobalError("");
    setSuccessMsg("");

    try {
      const res = await fetch("/api/shipping/local/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...form }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "حدث خطأ أثناء إرسال الطلب");
      }

      setSuccessMsg(data.message || "تم إرسال طلب الشحن المحلي بنجاح");
      localStorage.removeItem("mirhal_local_draft_react");
      // رجّعه لأول خطوة بعد شوية
      setTimeout(() => {
        setStep(1);
        setSuccessMsg("");
      }, 2000);
    } catch (err) {
      setGlobalError(err.message);
    } finally {
      setLoadingSubmit(false);
    }
  };

  const progress = (step / TOTAL_STEPS) * 100;

  const pickupAreas = AREAS_DATA[form.pickupGovernorate] || [];
  const deliveryAreas = AREAS_DATA[form.deliveryGovernorate] || [];

  return (
    <div className="min-h-screen bg-white text-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* عنوان */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-blue-700">
            نموذج الشحن المحلي
          </h2>
          <p className="text-gray-600">
            يرجى تعبئة جميع البيانات المطلوبة لإرسال طلب الشحن
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4 px-2 md:px-4 text-xs md:text-sm">
            {[
              "بيانات العميل",
              "نوع الشحنة",
              "التحميل",
              "التسليم",
              "متطلبات خاصة",
              "الدفع",
              "إنهاء",
            ].map((label, idx) => {
              const num = idx + 1;
              const active = num <= step;
              return (
                <div
                  key={num}
                  className={`flex flex-col items-center step-indicator ${
                    active ? "completed" : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mb-1 ${
                      active
                        ? "bg-blue-600 text-white"
                        : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {num}
                  </div>
                  <span className="text-[10px] md:text-xs text-gray-700">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* رسائل عامة */}
        {globalError && (
          <div className="mb-4 bg-red-100 text-red-700 px-4 py-2 rounded-lg text-sm">
            {globalError}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm">
            {successMsg}
          </div>
        )}

        {/* الفورم */}
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          {/* STEP 1 – بيانات العميل */}
          {step === 1 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold mb-6">بيانات العميل</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={form.clientName}
                    onChange={(e) =>
                      updateField("clientName", e.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    هل العميل
                  </label>
                  <select
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={form.clientType}
                    onChange={(e) =>
                      updateField("clientType", e.target.value)
                    }
                  >
                    <option value="individual">فرد</option>
                    <option value="trader">تاجر</option>
                    <option value="company">شركة</option>
                    <option value="factory">مصنع</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                {form.clientType === "other" && (
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      نوع العميل الآخر
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.otherClientType}
                      onChange={(e) =>
                        updateField("otherClientType", e.target.value)
                      }
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={form.clientPhone}
                    onChange={(e) =>
                      updateField("clientPhone", e.target.value)
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    رقم الواتساب
                  </label>
                  <input
                    type="tel"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={form.clientWhatsapp}
                    onChange={(e) =>
                      updateField("clientWhatsapp", e.target.value)
                    }
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 – نوع الشحنة */}
          {step === 2 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold mb-6">نوع الشحنة</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    اختيار نوع الشحنة
                  </label>
                  <select
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={form.cargoType}
                    onChange={(e) => updateField("cargoType", e.target.value)}
                  >
                    <option value="">اختر نوع الشحنة</option>
                    <option value="furniture">أثاث</option>
                    <option value="fruits_vegetables">فواكه وخضار</option>
                    <option value="chemicals">مواد كيميائية</option>
                    <option value="electronics">أجهزة كهربائية</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                {/* أثاث */}
                {form.cargoType === "furniture" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        عدد القطع
                      </label>
                      <input
                        type="number"
                        min="1"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={form.furniturePieces}
                        onChange={(e) =>
                          updateField("furniturePieces", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        نوع الأثاث
                      </label>
                      <input
                        type="text"
                        placeholder="مثال: غرفة نوم، صالون، مكتب"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={form.furnitureType}
                        onChange={(e) =>
                          updateField("furnitureType", e.target.value)
                        }
                      />
                    </div>
                  </div>
                )}

                {/* فواكه وخضار */}
                {form.cargoType === "fruits_vegetables" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        نوع الفاكهة أو الخضار
                      </label>
                      <input
                        type="text"
                        placeholder="مثال: تفاح، طماطم، موز"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={form.fruitsType}
                        onChange={(e) =>
                          updateField("fruitsType", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        هل تحتاج تبريد؟
                      </label>
                      <select
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={form.needsCooling}
                        onChange={(e) =>
                          updateField("needsCooling", e.target.value)
                        }
                      >
                        <option value="no">لا</option>
                        <option value="yes">نعم</option>
                      </select>
                    </div>
                    {form.needsCooling === "yes" && (
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          درجة التبريد
                        </label>
                        <select
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={form.coolingTemp}
                          onChange={(e) =>
                            updateField("coolingTemp", e.target.value)
                          }
                        >
                          <option value="">اختر درجة التبريد</option>
                          <option value="unknown">لا أعلم</option>
                          <option value="0-5">0-5 درجة مئوية</option>
                          <option value="-5-0">-5-0 درجة مئوية</option>
                          <option value="-18">-18 درجة مئوية (تجميد)</option>
                        </select>
                      </div>
                    )}
                  </div>
                )}

                {/* أخرى */}
                {form.cargoType === "other" && (
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      نوع الشحنة الأخرى
                    </label>
                    <input
                      type="text"
                      placeholder="اذكر نوع الشحنة"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.otherCargoType}
                      onChange={(e) =>
                        updateField("otherCargoType", e.target.value)
                      }
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 3 – بيانات التحميل */}
          {step === 3 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold mb-6">تحميل الشحنة</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      المحافظة
                    </label>
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.pickupGovernorate}
                      onChange={(e) =>
                        loadAreas("pickup", e.target.value) &&
                        updateField("pickupGovernorate", e.target.value)
                      }
                    >
                      <option value="">اختر المحافظة</option>
                      <option value="cairo">القاهرة</option>
                      <option value="giza">الجيزة</option>
                      <option value="alexandria">الإسكندرية</option>
                      <option value="qalyubia">القليوبية</option>
                      <option value="gharbia">الغربية</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      المنطقة
                    </label>
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.pickupArea}
                      onChange={(e) =>
                        updateField("pickupArea", e.target.value)
                      }
                    >
                      <option value="">اختر المنطقة</option>
                      {pickupAreas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    العنوان التفصيلي
                  </label>
                  <textarea
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="الشارع، رقم المبنى، أي تفاصيل إضافية"
                    value={form.pickupAddress}
                    onChange={(e) =>
                      updateField("pickupAddress", e.target.value)
                    }
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      تاريخ التحميل المطلوب
                    </label>
                    <input
                      type="date"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.pickupDate}
                      onChange={(e) =>
                        updateField("pickupDate", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      وقت التحميل المطلوب
                    </label>
                    <input
                      type="time"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.pickupTime}
                      onChange={(e) =>
                        updateField("pickupTime", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 – بيانات التسليم */}
          {step === 4 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold mb-6">تسليم الشحنة</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      المحافظة
                    </label>
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.deliveryGovernorate}
                      onChange={(e) =>
                        loadAreas("delivery", e.target.value) &&
                        updateField("deliveryGovernorate", e.target.value)
                      }
                    >
                      <option value="">اختر المحافظة</option>
                      <option value="cairo">القاهرة</option>
                      <option value="giza">الجيزة</option>
                      <option value="alexandria">الإسكندرية</option>
                      <option value="qalyubia">القليوبية</option>
                      <option value="gharbia">الغربية</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      المنطقة
                    </label>
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.deliveryArea}
                      onChange={(e) =>
                        updateField("deliveryArea", e.target.value)
                      }
                    >
                      <option value="">اختر المنطقة</option>
                      {deliveryAreas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    العنوان التفصيلي
                  </label>
                  <textarea
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="الشارع، رقم المبنى، أي تفاصيل إضافية"
                    value={form.deliveryAddress}
                    onChange={(e) =>
                      updateField("deliveryAddress", e.target.value)
                    }
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      تاريخ التسليم المطلوب
                    </label>
                    <input
                      type="date"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.deliveryDate}
                      onChange={(e) =>
                        updateField("deliveryDate", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      وقت التسليم المطلوب
                    </label>
                    <input
                      type="time"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={form.deliveryTime}
                      onChange={(e) =>
                        updateField("deliveryTime", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5 – متطلبات خاصة */}
          {step === 5 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold mb-6">متطلبات خاصة</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600"
                      checked={form.specialRequirements.includes("workers")}
                      onChange={() => toggleSpecialRequirement("workers")}
                    />
                    <span>عمال نقل ورفع</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600"
                      checked={form.specialRequirements.includes("insurance")}
                      onChange={() => toggleSpecialRequirement("insurance")}
                    />
                    <span>تأمين على البضاعة</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600"
                      checked={form.specialRequirements.includes("express")}
                      onChange={() => toggleSpecialRequirement("express")}
                    />
                    <span>نقل سريع (نفس اليوم)</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600"
                      checked={form.specialRequirements.includes("packaging")}
                      onChange={() => toggleSpecialRequirement("packaging")}
                    />
                    <span>تغليف خاص</span>
                  </label>
                </div>

                {form.specialRequirements.includes("packaging") && (
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      اذكر نوع التغليف المطلوب
                    </label>
                    <textarea
                      rows={3}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="مثال: تغليف مقاوم للماء، تغليف هش، كراتين مقوية"
                      value={form.packagingDetails}
                      onChange={(e) =>
                        updateField("packagingDetails", e.target.value)
                      }
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2">
                    احتياجات أخرى
                  </label>
                  <textarea
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="أي متطلبات إضافية..."
                    value={form.otherRequirements}
                    onChange={(e) =>
                      updateField("otherRequirements", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 6 – الدفع */}
          {step === 6 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold mb-6">طريقة الدفع</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    className="w-4 h-4 text-blue-600"
                    checked={form.paymentMethod === "bank_transfer"}
                    onChange={() =>
                      updateField("paymentMethod", "bank_transfer")
                    }
                  />
                  <div className="flex items-center gap-3">
                    <i className="fas fa-university text-blue-600 text-xl" />
                    <span>تحويل بنكي</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    className="w-4 h-4 text-blue-600"
                    checked={form.paymentMethod === "instapay"}
                    onChange={() =>
                      updateField("paymentMethod", "instapay")
                    }
                  />
                  <div className="flex items-center gap-3">
                    <i className="fas fa-mobile-alt text-green-600 text-xl" />
                    <span>إنستاباي</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    className="w-4 h-4 text-blue-600"
                    checked={form.paymentMethod === "cash_on_delivery"}
                    onChange={() =>
                      updateField("paymentMethod", "cash_on_delivery")
                    }
                  />
                  <div className="flex items-center gap-3">
                    <i className="fas fa-money-bill text-orange-600 text-xl" />
                    <span>كاش عند الاستلام</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    className="w-4 h-4 text-blue-600"
                    checked={form.paymentMethod === "e_wallet"}
                    onChange={() =>
                      updateField("paymentMethod", "e_wallet")
                    }
                  />
                  <div className="flex items-center gap-3">
                    <i className="fas fa-wallet text-purple-600 text-xl" />
                    <span>محفظة إلكترونية</span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* STEP 7 – إنهاء / معلومات إضافية */}
          {step === 7 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-semibold mb-6">معلومات إضافية</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    كيف علمت بخدماتنا؟
                  </label>
                  <select
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={form.howDidYouKnow}
                    onChange={(e) =>
                      updateField("howDidYouKnow", e.target.value)
                    }
                  >
                    <option value="">اختر الطريقة</option>
                    <option value="website">موقع الشركة</option>
                    <option value="previous_client">عميل سابق</option>
                    <option value="social_media">سوشيال ميديا</option>
                  </select>
                </div>

                {form.howDidYouKnow === "previous_client" && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        اسم العميل السابق
                      </label>
                      <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={form.referralName}
                        onChange={(e) =>
                          updateField("referralName", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        رقم العميل السابق
                      </label>
                      <input
                        type="tel"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={form.referralPhone}
                        onChange={(e) =>
                          updateField("referralPhone", e.target.value)
                        }
                      />
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-700">
                      <i className="fas fa-gift mr-2" />
                      العميل السابق سيتكافأ بكاش باك في حالة إتمام الشحنة
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2">
                    ملاحظات إضافية
                  </label>
                  <textarea
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="أي ملاحظات أو تفاصيل إضافية..."
                    value={form.additionalNotes}
                    onChange={(e) =>
                      updateField("additionalNotes", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* أزرار التنقل */}
          <div className="flex justify-between items-center pt-6">
            <button
              type="button"
              onClick={handlePrev}
              className={`px-6 py-3 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition ${
                step === 1 ? "invisible" : ""
              }`}
            >
              السابق
            </button>

            <div className="flex gap-3 ml-auto">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
              >
                حفظ
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                مسح
              </button>

              {step < TOTAL_STEPS && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  التالي
                </button>
              )}

              {step === TOTAL_STEPS && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loadingSubmit}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-60"
                >
                  {loadingSubmit ? "جاري الإرسال..." : "إرسال الطلب"}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LocalShippingForm;
