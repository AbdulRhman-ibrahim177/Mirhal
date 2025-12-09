// src/pages/SheinForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialProduct = () => ({
  link: "",
  qty: 1,
  name: "",
  hasColors: "no",
  colors: [],
  hasSizes: "no",
  sizes: [],
  note: "",
});

const initialForm = {
  clientName: "",
  phoneCountry: "+20",
  phoneNumber: "",
  waCountry: "+20",
  waNumber: "",
  clientType: "",
  clientTypeOther: "",
  saveClient: false,

  serviceType: "",
  importCard: "",

  orderNumber: "",
  marketplace: "",
  marketplaceOther: "",
  products: [initialProduct()],

  shipMode: "",
  hasHazmat: "",
  hazmatType: "",
  isFragile: "",
  packaging: "",
  packagingOther: "",
  filesCount: 0,

  recvCountry: "",
  recvCity: "",
  recvAddress: "",
  receiverName: "",
  receiverPhone: "",

  howFound: "",
  referralName: "",
  referralPhone: "",
  additionalNotes: "",
};

const SheinForm = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-6 border rounded-lg bg-white shadow text-center">
          <p className="mb-4 text-red-600">يجب تسجيل الدخول أولاً</p>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded"
            onClick={() => navigate("/")}
          >
            العودة لصفحة الدخول
          </button>
        </div>
      </div>
    );
  }

  const goNext = () => setStep((s) => Math.min(7, s + 1));
  const goPrev = () => setStep((s) => Math.max(1, s - 1));

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateProduct = (index, field, value) => {
    setForm((prev) => {
      const products = [...prev.products];
      products[index] = { ...products[index], [field]: value };
      return { ...prev, products };
    });
  };

  const addProduct = () => {
    setForm((prev) => {
      if (prev.products.length >= 10) return prev;
      return { ...prev, products: [...prev.products, initialProduct()] };
    });
  };

  const removeProduct = (index) => {
    setForm((prev) => {
      const products = prev.products.filter((_, i) => i !== index);
      return { ...prev, products: products.length ? products : [initialProduct()] };
    });
  };

  const addColor = (pIndex) => {
    setForm((prev) => {
      const products = [...prev.products];
      const p = { ...products[pIndex] };
      p.colors = [...p.colors, { name: "", qty: "" }];
      products[pIndex] = p;
      return { ...prev, products };
    });
  };

  const updateColor = (pIndex, cIndex, field, value) => {
    setForm((prev) => {
      const products = [...prev.products];
      const p = { ...products[pIndex] };
      const colors = [...(p.colors || [])];
      colors[cIndex] = { ...colors[cIndex], [field]: value };
      p.colors = colors;
      products[pIndex] = p;
      return { ...prev, products };
    });
  };

  const removeColor = (pIndex, cIndex) => {
    setForm((prev) => {
      const products = [...prev.products];
      const p = { ...products[pIndex] };
      p.colors = p.colors.filter((_, i) => i !== cIndex);
      products[pIndex] = p;
      return { ...prev, products };
    });
  };

  const addSize = (pIndex) => {
    setForm((prev) => {
      const products = [...prev.products];
      const p = { ...products[pIndex] };
      p.sizes = [...p.sizes, { name: "", qty: "" }];
      products[pIndex] = p;
      return { ...prev, products };
    });
  };

  const updateSize = (pIndex, sIndex, field, value) => {
    setForm((prev) => {
      const products = [...prev.products];
      const p = { ...products[pIndex] };
      const sizes = [...(p.sizes || [])];
      sizes[sIndex] = { ...sizes[sIndex], [field]: value };
      p.sizes = sizes;
      products[pIndex] = p;
      return { ...prev, products };
    });
  };

  const removeSize = (pIndex, sIndex) => {
    setForm((prev) => {
      const products = [...prev.products];
      const p = { ...products[pIndex] };
      p.sizes = p.sizes.filter((_, i) => i !== sIndex);
      products[pIndex] = p;
      return { ...prev, products };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const payload = {
        ...form,
        userId,
        filesCount: form.filesCount || 0,
      };

      const res = await fetch("/api/shein/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "حدث خطأ أثناء إرسال الطلب");
      }

      setSuccess(data.message || "تم إرسال طلب شي إن بنجاح");
      setForm(initialForm);

      setTimeout(() => {
        navigate("/home");
      }, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-8 px-3">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-4xl bg-white shadow rounded-2xl p-6 space-y-6"
      >
        <h1 className="text-2xl font-bold text-blue-600 mb-2 text-right">
          طلب شحن شي إن
        </h1>
        <p className="text-sm text-gray-600 text-right mb-4">
          املأ البيانات التالية بدقة لطلب شحن من شي إن.
        </p>

        <div className="flex justify-between items-center mb-2 text-sm">
          <span className="text-gray-500">الخطوة {step} من 7</span>
        </div>

        {error && (
          <div className="p-3 rounded bg-red-100 text-red-700 text-right">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 rounded bg-green-100 text-green-700 text-right">
            {success}
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">1 — بيانات عامة</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">الاسم الكامل</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg"
                  value={form.clientName}
                  onChange={(e) => handleChange("clientName", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">
                  كود الدولة + رقم الهاتف
                </label>
                <div className="flex gap-2">
                  <select
                    className="p-3 border rounded-lg w-28"
                    value={form.phoneCountry}
                    onChange={(e) =>
                      handleChange("phoneCountry", e.target.value)
                    }
                    required
                  >
                    <option value="+20">+20</option>
                    <option value="+966">+966</option>
                    <option value="+971">+971</option>
                  </select>
                  <input
                    type="tel"
                    className="flex-1 p-3 border rounded-lg"
                    placeholder="رقم الهاتف"
                    value={form.phoneNumber}
                    onChange={(e) =>
                      handleChange("phoneNumber", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1">
                  واتساب (يمكن نفس الرقم)
                </label>
                <div className="flex gap-2">
                  <select
                    className="p-3 border rounded-lg w-28"
                    value={form.waCountry}
                    onChange={(e) => handleChange("waCountry", e.target.value)}
                  >
                    <option value="+20">+20</option>
                    <option value="+966">+966</option>
                    <option value="+971">+971</option>
                  </select>
                  <input
                    type="tel"
                    className="flex-1 p-3 border rounded-lg"
                    placeholder="رقم الواتساب"
                    value={form.waNumber}
                    onChange={(e) => handleChange("waNumber", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1">نوع العميل</label>
                <select
                  className="p-3 border rounded-lg w-full"
                  value={form.clientType}
                  onChange={(e) => handleChange("clientType", e.target.value)}
                  required
                >
                  <option value="">اختر نوع العميل</option>
                  <option value="فرد">فرد</option>
                  <option value="تاجر">تاجر</option>
                  <option value="شركة">شركة</option>
                  <option value="أخرى">أخرى</option>
                </select>
                {form.clientType === "أخرى" && (
                  <input
                    type="text"
                    className="mt-2 p-3 border rounded-lg w-full"
                    placeholder="اذكر نوع العميل"
                    value={form.clientTypeOther}
                    onChange={(e) =>
                      handleChange("clientTypeOther", e.target.value)
                    }
                  />
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={form.saveClient}
                  onChange={(e) =>
                    handleChange("saveClient", e.target.checked)
                  }
                />
                <span className="text-sm">حفظ بيانات العميل (للمرات القادمة)</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">
              2 — نوع الخدمة المطلوبة
            </h2>

            <div className="space-y-3">
              <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="serviceType"
                  className="mt-1"
                  checked={form.serviceType === "شحن فقط"}
                  onChange={() => handleChange("serviceType", "شحن فقط")}
                />
                <div>
                  <div className="font-medium">شحن فقط</div>
                  <div className="text-xs text-gray-500">
                    توصيل لميناء الوصول أو مكان العميل
                  </div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="serviceType"
                  className="mt-1"
                  checked={form.serviceType === "تخليص فقط"}
                  onChange={() => handleChange("serviceType", "تخليص فقط")}
                />
                <div>
                  <div className="font-medium">تخليص جمركي فقط</div>
                  <div className="text-xs text-gray-500">
                    لو عندك شحنة قائمة بالميناء
                  </div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="serviceType"
                  className="mt-1"
                  checked={form.serviceType === "شحن+تخليص"}
                  onChange={() => handleChange("serviceType", "شحن+تخليص")}
                />
                <div>
                  <div className="font-medium">شحن + تخليص جمركي</div>
                  <div className="text-xs text-gray-500">
                    استيراد كامل حتى مكان العميل
                  </div>
                </div>
              </label>
            </div>

            {form.serviceType === "شحن+تخليص" && (
              <div className="mt-3 p-3 border rounded-lg">
                <label className="block text-sm mb-1 font-medium">
                  هل لديك بطاقة استيراد أم تحتاج وسيط؟
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="importCard"
                      checked={form.importCard === "have"}
                      onChange={() => handleChange("importCard", "have")}
                    />
                    عندي بطاقة
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="importCard"
                      checked={form.importCard === "need"}
                      onChange={() => handleChange("importCard", "need")}
                    />
                    محتاج وسيط
                  </label>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3 - طلب شي إن + المنتجات */}
        {step === 3 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">
              3 — تفاصيل الطلب من شي إن
            </h2>

            <div className="mb-3">
              <label className="block text-sm mb-1">
                رقم الطلب (Order Number)
              </label>
              <input
                type="text"
                className="w-full p-3 border rounded-lg"
                placeholder="رقم الطلب من شي إن"
                value={form.orderNumber}
                onChange={(e) => handleChange("orderNumber", e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="block text-sm mb-1">الموقع</label>
              <select
                className="p-3 border rounded-lg w-full"
                value={form.marketplace}
                onChange={(e) =>
                  handleChange("marketplace", e.target.value)
                }
                required
              >
                <option value="">اختر</option>
                <option value="Shein">Shein</option>
                <option value="Other">آخر</option>
              </select>
              {form.marketplace === "Other" && (
                <input
                  type="text"
                  className="mt-2 p-3 border rounded-lg w-full"
                  placeholder="اكتب اسم الموقع"
                  value={form.marketplaceOther}
                  onChange={(e) =>
                    handleChange("marketplaceOther", e.target.value)
                  }
                />
              )}
            </div>

            <div className="space-y-4">
              {form.products.map((p, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 space-y-3 bg-gray-50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold">
                      منتج <span>{index + 1}</span>
                    </div>
                    {index > 0 && (
                      <button
                        type="button"
                        className="px-2 py-1 bg-red-500 text-white rounded text-xs"
                        onClick={() => removeProduct(index)}
                      >
                        حذف
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm mb-1">
                        رابط المنتج (URL)
                      </label>
                      <input
                        type="url"
                        className="w-full p-3 border rounded-lg"
                        placeholder="https://"
                        value={p.link}
                        onChange={(e) =>
                          updateProduct(index, "link", e.target.value)
                        }
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-1">
                        الكمية المطلوبة
                      </label>
                      <input
                        type="number"
                        className="w-full p-3 border rounded-lg"
                        min={1}
                        value={p.qty}
                        onChange={(e) =>
                          updateProduct(index, "qty", Number(e.target.value))
                        }
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-1">
                        اسم/وصف المنتج (اختياري)
                      </label>
                      <input
                        type="text"
                        className="w-full p-3 border rounded-lg"
                        placeholder="مثال: فستان نسائي"
                        value={p.name}
                        onChange={(e) =>
                          updateProduct(index, "name", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  {/* Colors */}
                  <div className="mt-3">
                    <label className="block text-sm mb-1">
                      هل يحتاج المنتج تحديد لون؟
                    </label>
                    <select
                      className="p-3 border rounded-lg w-full"
                      value={p.hasColors}
                      onChange={(e) =>
                        updateProduct(index, "hasColors", e.target.value)
                      }
                    >
                      <option value="no">لا</option>
                      <option value="yes">نعم</option>
                    </select>

                    {p.hasColors === "yes" && (
                      <div className="mt-2">
                        <div className="flex gap-2 mb-2">
                          <button
                            type="button"
                            className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
                            onClick={() => addColor(index)}
                          >
                            + إضافة لون
                          </button>
                          <div className="text-xs text-gray-500 self-center">
                            أدخل اللون والكمية لكل لون
                          </div>
                        </div>
                        {(p.colors || []).map((c, cIndex) => (
                          <div
                            key={cIndex}
                            className="flex gap-2 mb-2 items-center"
                          >
                            <input
                              type="text"
                              className="flex-1 p-2 border rounded"
                              placeholder="اللون (مثال: أسود)"
                              value={c.name}
                              onChange={(e) =>
                                updateColor(index, cIndex, "name", e.target.value)
                              }
                            />
                            <input
                              type="number"
                              className="w-24 p-2 border rounded"
                              placeholder="الكمية"
                              min={1}
                              value={c.qty}
                              onChange={(e) =>
                                updateColor(
                                  index,
                                  cIndex,
                                  "qty",
                                  Number(e.target.value)
                                )
                              }
                            />
                            <button
                              type="button"
                              className="px-2 py-1 bg-red-500 text-white rounded text-xs"
                              onClick={() => removeColor(index, cIndex)}
                            >
                              حذف
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Sizes */}
                  <div className="mt-3">
                    <label className="block text-sm mb-1">
                      هل يحتاج المنتج تحديد مقاس؟
                    </label>
                    <select
                      className="p-3 border rounded-lg w-full"
                      value={p.hasSizes}
                      onChange={(e) =>
                        updateProduct(index, "hasSizes", e.target.value)
                      }
                    >
                      <option value="no">لا</option>
                      <option value="yes">نعم</option>
                    </select>

                    {p.hasSizes === "yes" && (
                      <div className="mt-2">
                        <div className="flex gap-2 mb-2">
                          <button
                            type="button"
                            className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
                            onClick={() => addSize(index)}
                          >
                            + إضافة مقاس
                          </button>
                          <div className="text-xs text-gray-500 self-center">
                            أدخل المقاس وكمية كل مقاس
                          </div>
                        </div>
                        {(p.sizes || []).map((s, sIndex) => (
                          <div
                            key={sIndex}
                            className="flex gap-2 mb-2 items-center"
                          >
                            <input
                              type="text"
                              className="flex-1 p-2 border rounded"
                              placeholder="المقاس (مثال: L)"
                              value={s.name}
                              onChange={(e) =>
                                updateSize(index, sIndex, "name", e.target.value)
                              }
                            />
                            <input
                              type="number"
                              className="w-24 p-2 border rounded"
                              placeholder="الكمية"
                              min={1}
                              value={s.qty}
                              onChange={(e) =>
                                updateSize(
                                  index,
                                  sIndex,
                                  "qty",
                                  Number(e.target.value)
                                )
                              }
                            />
                            <button
                              type="button"
                              className="px-2 py-1 bg-red-500 text-white rounded text-xs"
                              onClick={() => removeSize(index, sIndex)}
                            >
                              حذف
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-3">
                    <label className="block text-sm mb-1">
                      ملاحظات عن المنتج (اختياري)
                    </label>
                    <textarea
                      className="w-full p-3 border rounded-lg"
                      placeholder="مثال: اسود فقط، توصيل سريع"
                      value={p.note}
                      onChange={(e) =>
                        updateProduct(index, "note", e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}

              <div className="flex gap-2 items-center">
                <button
                  type="button"
                  className="px-3 py-2 bg-blue-500 text-white rounded-lg text-sm"
                  onClick={addProduct}
                >
                  + إضافة منتج جديد
                </button>
                <div className="text-xs text-gray-500">
                  الحد الأقصى 10 منتجات — المنتج الأول إجباري
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 + 5 */}
        {step === 4 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">
              4 — طريقة الشحن المفضلة
            </h2>
            <div className="space-y-3">
              {["جوي", "بحري", "بري", "غير_محدد"].map((mode) => (
                <label
                  key={mode}
                  className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer"
                >
                  <input
                    type="radio"
                    name="shipMode"
                    checked={form.shipMode === mode}
                    onChange={() => handleChange("shipMode", mode)}
                  />
                  {mode === "جوي" && (
                    <span>جوي (أسرع — أغلى)</span>
                  )}
                  {mode === "بحري" && (
                    <span>بحري (أرخص — أبطأ)</span>
                  )}
                  {mode === "بري" && (
                    <span>بري (متاح لبعض الدول)</span>
                  )}
                  {mode === "غير_محدد" && <span>لست متأكد</span>}
                </label>
              ))}
            </div>

            <h2 className="text-lg font-semibold mt-6 mb-2">
              5 — تفاصيل المنتجات
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">
                  هل تحتوي على سوائل أو مواد خطرة؟
                </label>
                <select
                  className="p-3 border rounded-lg w-full"
                  value={form.hasHazmat}
                  onChange={(e) => handleChange("hasHazmat", e.target.value)}
                >
                  <option value="">اختر</option>
                  <option value="نعم">نعم</option>
                  <option value="لا">لا</option>
                </select>
                {form.hasHazmat === "نعم" && (
                  <div className="mt-2">
                    <label className="block text-sm mb-1">
                      اذكر نوع المواد (بطاريات — عطور — سوائل)
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 border rounded-lg"
                      value={form.hazmatType}
                      onChange={(e) =>
                        handleChange("hazmatType", e.target.value)
                      }
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm mb-1">
                  هل المنتجات قابلة للكسر؟
                </label>
                <select
                  className="p-3 border rounded-lg w-full"
                  value={form.isFragile}
                  onChange={(e) => handleChange("isFragile", e.target.value)}
                >
                  <option value="">اختر</option>
                  <option value="نعم">نعم</option>
                  <option value="لا">لا</option>
                </select>

                {form.isFragile === "نعم" && (
                  <div className="mt-2">
                    <label className="block text-sm mb-1">
                      نوع التغليف
                    </label>
                    <select
                      className="w-full p-3 border rounded-lg"
                      value={form.packaging}
                      onChange={(e) =>
                        handleChange("packaging", e.target.value)
                      }
                    >
                      <option value="">اختر</option>
                      <option value="كراتين">كراتين</option>
                      <option value="أكياس">أكياس</option>
                      <option value="بلاستيك">بلاستيك</option>
                      <option value="لا_أعلم">لا أعلم</option>
                      <option value="other">أخرى</option>
                    </select>
                    {form.packaging === "other" && (
                      <input
                        type="text"
                        className="mt-2 p-3 border rounded-lg w-full"
                        placeholder="اذكر طريقة التغليف"
                        value={form.packagingOther}
                        onChange={(e) =>
                          handleChange("packagingOther", e.target.value)
                        }
                      />
                    )}
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1">
                  عدد الملفات المرفقة (مثال: فواتير، صور) — اختياري
                </label>
                <input
                  type="number"
                  min={0}
                  className="w-full p-3 border rounded-lg"
                  value={form.filesCount}
                  onChange={(e) =>
                    handleChange("filesCount", Number(e.target.value))
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 6 */}
        {step === 5 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">
              6 — بيانات جهة الاستلام
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">البلد</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg"
                  value={form.recvCountry}
                  onChange={(e) =>
                    handleChange("recvCountry", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="block text-sm mb-1">المدينة</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg"
                  value={form.recvCity}
                  onChange={(e) => handleChange("recvCity", e.target.value)}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1">
                  عنوان الاستلام بالتفصيل
                </label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg"
                  value={form.recvAddress}
                  onChange={(e) =>
                    handleChange("recvAddress", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="block text-sm mb-1">اسم المستلم</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg"
                  value={form.receiverName}
                  onChange={(e) =>
                    handleChange("receiverName", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="block text-sm mb-1">رقم المستلم</label>
                <input
                  type="tel"
                  className="w-full p-3 border rounded-lg"
                  value={form.receiverPhone}
                  onChange={(e) =>
                    handleChange("receiverPhone", e.target.value)
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 7 */}
        {step === 6 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">7 — النهاية</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">
                  كيف علمت بخدماتنا؟
                </label>
                <select
                  className="p-3 border rounded-lg w-full"
                  value={form.howFound}
                  onChange={(e) => handleChange("howFound", e.target.value)}
                >
                  <option value="">اختر</option>
                  <option value="website">موقع الشركة</option>
                  <option value="referral">عميل سابق</option>
                  <option value="social">سوشيال ميديا</option>
                </select>

                {form.howFound === "referral" && (
                  <div className="mt-2">
                    <label className="block text-sm mb-1">
                      اسم العميل السابق
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 border rounded-lg mb-2"
                      value={form.referralName}
                      onChange={(e) =>
                        handleChange("referralName", e.target.value)
                      }
                    />
                    <label className="block text-sm mb-1">
                      رقم العميل السابق
                    </label>
                    <input
                      type="tel"
                      className="w-full p-3 border rounded-lg"
                      value={form.referralPhone}
                      onChange={(e) =>
                        handleChange("referralPhone", e.target.value)
                      }
                    />
                    <p className="text-xs text-green-600 mt-2">
                      ملاحظة: العميل السابق سيحصل على كاش باك عند إتمام الشحنة.
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm mb-1">
                  ملاحظات إضافية
                </label>
                <textarea
                  className="w-full p-3 border rounded-lg"
                  rows={5}
                  placeholder="هل لديك أي ملاحظة؟"
                  value={form.additionalNotes}
                  onChange={(e) =>
                    handleChange("additionalNotes", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="text-sm text-gray-500 mt-2">
              راجع بياناتك قبل الإرسال. سنوافيك برد خلال 24 ساعة عمل.
            </div>
          </div>
        )}

        {/* آخر خطوة = submit فعليًا */}
        {step === 7 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">تأكيد الإرسال</h2>
            <p className="text-sm text-gray-600">
              من فضلك تأكد أن جميع البيانات صحيحة. عند الضغط على زر "إرسال
              الطلب" سيتم حفظ طلبك في النظام.
            </p>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between pt-4 border-t mt-4">
          <button
            type="button"
            onClick={goPrev}
            disabled={step === 1}
            className="px-4 py-2 rounded border text-sm disabled:opacity-40"
          >
            السابق
          </button>

          {step < 7 ? (
            <button
              type="button"
              onClick={goNext}
              className="px-4 py-2 bg-blue-500 text-white rounded text-sm"
            >
              التالي
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-green-600 text-white rounded text-sm"
            >
              {submitting ? "جاري الإرسال..." : "إرسال الطلب"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default SheinForm;
