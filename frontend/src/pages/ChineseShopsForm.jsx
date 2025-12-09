// src/pages/ChineseShopsForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const portsData = {
  egypt: ["الإسكندرية - ميناء الإسكندرية", "بورسعيد - ميناء بورسعيد", "دمياط - ميناء دمياط"],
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
  usa: ["لوس أنجلوس", "نيويورك", "شيكاغو"],
};

const initialProduct = () => ({
  link: "",
  name: "",
  qty: 1,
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

  marketplace: "",
  marketplaceOther: "",
  products: [initialProduct()],

  aggregation: "",
  shipMode: "",
  totalWeight: "",
  packaging: "",
  packagingOther: "",
  isFragile: "",
  fragilePacking: "",
  hasHazmat: "",
  hazmatType: "",
  filesCount: 0,

  recvCountry: "",
  recvPort: "",
  recvAddress: "",

  howFound: "",
  referralName: "",
  referralPhone: "",
  additionalNotes: "",
};

const ChineseShopsForm = () => {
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

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const goNext = () => setStep((s) => Math.min(8, s + 1));
  const goPrev = () => setStep((s) => Math.max(1, s - 1));

  // ======= Products logic =======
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
      p.colors = [...(p.colors || []), { name: "", qty: "" }];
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
      p.sizes = [...(p.sizes || []), { name: "", qty: "" }];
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

  // ======= Receiving port options =======
  const getRecvOptions = () => {
    const { recvCountry, shipMode } = form;
    if (!recvCountry) return [];
    if (shipMode === "بحري") return portsData[recvCountry] || [];
    if (shipMode === "جوي") return airportsData[recvCountry] || [];
    return areasData[recvCountry] || [];
  };

  const handleFilesChange = (e) => {
    const count = e.target.files ? e.target.files.length : 0;
    handleChange("filesCount", count);
  };

  // ======= Submit =======
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const payload = {
        ...form,
        userId,
      };

      const res = await fetch("/api/chinese/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "حدث خطأ أثناء إرسال الطلب");
      }

      setSuccess(data.message || "تم إرسال طلب المتاجر الصينية بنجاح");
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
          طلب شحن من المتاجر الصينية
        </h1>
        <p className="text-sm text-gray-600 text-right mb-4">
          املأ البيانات التالية لطلب شحن من متاجر مثل Alibaba / Taobao / 1688.
        </p>

        <div className="flex justify-between items-center mb-2 text-sm">
          <span className="text-gray-500">الخطوة {step} من 8</span>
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

        {/* STEP 1 – بيانات العميل */}
        {step === 1 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">1 — بيانات العميل</h2>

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
                    <option value="+86">+86</option>
                    <option value="+1">+1</option>
                  </select>
                  <input
                    type="tel"
                    className="flex-1 p-3 border rounded-lg"
                    placeholder="رقم الموبايل"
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
                  كود الدولة + رقم الواتساب
                </label>
                <div className="flex gap-2">
                  <select
                    className="p-3 border rounded-lg w-28"
                    value={form.waCountry}
                    onChange={(e) => handleChange("waCountry", e.target.value)}
                  >
                    <option value="+20">+20</option>
                    <option value="+86">+86</option>
                    <option value="+1">+1</option>
                  </select>
                  <input
                    type="tel"
                    className="flex-1 p-3 border rounded-lg"
                    placeholder="رقم الواتساب"
                    value={form.waNumber}
                    onChange={(e) =>
                      handleChange("waNumber", e.target.value)
                    }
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
                  <option value="مصنع">مصنع</option>
                  <option value="other">أخرى</option>
                </select>
                {form.clientType === "other" && (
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

              <div className="flex items-center gap-2 md:col-span-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={form.saveClient}
                  onChange={(e) =>
                    handleChange("saveClient", e.target.checked)
                  }
                />
                <span className="text-sm">
                  حفظ بيانات العميل لاستخدامها لاحقاً
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 – نوع الخدمة */}
        {step === 2 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">2 — نوع الخدمة</h2>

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
                    توصيل لميناء الوصول بدون تخليص جمركي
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
                    تخليص شحنة موجودة بالميناء دون شحن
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

        {/* STEP 3 – المنتجات + المتجر */}
        {step === 3 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">
              3 — تفاصيل المنتجات والمتجر
            </h2>

            <div className="mb-3">
              <label className="block text-sm mb-1">الموقع</label>
              <select
                className="p-3 border rounded-lg w-full"
                value={form.marketplace}
                onChange={(e) => handleChange("marketplace", e.target.value)}
                required
              >
                <option value="">اختر الموقع</option>
                <option value="Alibaba">Alibaba</option>
                <option value="Taobao">Taobao</option>
                <option value="1688">1688</option>
                <option value="other">آخر</option>
              </select>
              {form.marketplace === "other" && (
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
                        اسم المنتج
                      </label>
                      <input
                        type="text"
                        className="w-full p-3 border rounded-lg"
                        placeholder="مثال: جاكيت رجالي"
                        value={p.name}
                        onChange={(e) =>
                          updateProduct(index, "name", e.target.value)
                        }
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        الكمية المطلوبة (إجمالي)
                      </label>
                      <input
                        type="number"
                        className="w-full p-3 border rounded-lg"
                        min={1}
                        value={p.qty}
                        onChange={(e) =>
                          updateProduct(
                            index,
                            "qty",
                            Number(e.target.value) || 1
                          )
                        }
                        required
                      />
                    </div>
                  </div>

                  {/* Colors */}
                  <div className="mt-3">
                    <label className="block text-sm mb-1">
                      هل يحتاج هذا المنتج لتحديد لون؟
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
                            عند إضافة أكثر من لون، أدخل كمية لكل لون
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
                                  Number(e.target.value) || 1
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
                      هل يحتاج هذا المنتج لتحديد مقاس؟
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
                                  Number(e.target.value) || 1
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
                      placeholder="مثال: لون أسود فقط، توصيل سريع"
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

        {/* STEP 4 – خيار التجميع */}
        {step === 4 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">4 — خيار التجميع</h2>
            <div className="space-y-3">
              <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="aggregation"
                  className="mt-1"
                  checked={form.aggregation === "group"}
                  onChange={() => handleChange("aggregation", "group")}
                />
                <div>
                  <div className="font-medium">تجميع الكل في شحنة واحدة</div>
                  <div className="text-xs text-gray-500">أوفر — أبطأ</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="aggregation"
                  className="mt-1"
                  checked={form.aggregation === "separate"}
                  onChange={() => handleChange("aggregation", "separate")}
                />
                <div>
                  <div className="font-medium">كل طلبية منفصلة</div>
                  <div className="text-xs text-gray-500">أسرع — أغلى</div>
                </div>
              </label>
            </div>
          </div>
        )}

        {/* STEP 5 – طريقة الشحن */}
        {step === 5 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">5 — طريقة الشحن</h2>
            <div className="space-y-3">
              {["جوي", "بحري", "بري", "غير_محدد"].map((mode) => (
                <label
                  key={mode}
                  className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer"
                >
                  <input
                    type="radio"
                    name="shipMode"
                    className="ml-2"
                    checked={form.shipMode === mode}
                    onChange={() => handleChange("shipMode", mode)}
                  />
                  <span>{mode === "غير_محدد" ? "لست متأكد" : mode}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* STEP 6 – تفاصيل الشحنة */}
        {step === 6 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">
              6 — تفاصيل الشحنة
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">
                  الوزن الكلي للشحنة (كجم)
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full p-3 border rounded-lg"
                  placeholder="مثال: 12.5"
                  value={form.totalWeight}
                  onChange={(e) =>
                    handleChange("totalWeight", Number(e.target.value) || "")
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">طريقة التغليف</label>
                <select
                  className="w-full p-3 border rounded-lg"
                  value={form.packaging}
                  onChange={(e) => handleChange("packaging", e.target.value)}
                >
                  <option value="">اختر</option>
                  <option value="كراتين">كراتين</option>
                  <option value="باليت">باليِت</option>
                  <option value="براميل">براميل</option>
                  <option value="أكياس">أكياس</option>
                  <option value="other">أخرى</option>
                </select>
                {form.packaging === "other" && (
                  <input
                    type="text"
                    className="mt-2 p-3 border rounded-lg w-full"
                    placeholder="اذكر نوع التغليف"
                    value={form.packagingOther}
                    onChange={(e) =>
                      handleChange("packagingOther", e.target.value)
                    }
                  />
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
                      اذكر طريقة التغليف المطلوبة
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 border rounded-lg"
                      placeholder="مثال: تغليف بالفقاعات / كراتين مضاعفة"
                      value={form.fragilePacking}
                      onChange={(e) =>
                        handleChange("fragilePacking", e.target.value)
                      }
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm mb-1">
                  هل تحتوي الشحنة على مواد خطرة؟ (بطاريات - سوائل - أخرى)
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
                      اذكر نوع المواد الخطرة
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

              <div className="md:col-span-2">
                <label className="block text-sm mb-1">
                  رفع ملفات (فاتورة / صور / كتالوج) — اختياري
                </label>
                <input
                  type="file"
                  multiple
                  className="w-full"
                  onChange={handleFilesChange}
                />
                <p className="text-xs text-gray-500 mt-1">
                  عدد الملفات المحددة: {form.filesCount}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 7 – الاستلام */}
        {step === 7 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">
              7 — بيانات الاستلام
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">الدولة</label>
                <select
                  className="p-3 border rounded-lg w-full"
                  value={form.recvCountry}
                  onChange={(e) => handleChange("recvCountry", e.target.value)}
                  required
                >
                  <option value="">اختر الدولة</option>
                  <option value="egypt">مصر</option>
                  <option value="china">الصين</option>
                  <option value="usa">الولايات المتحدة</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-1">
                  الميناء / المطار / المدينة
                </label>
                <select
                  className="p-3 border rounded-lg w-full"
                  value={form.recvPort}
                  onChange={(e) => handleChange("recvPort", e.target.value)}
                  required
                >
                  <option value="">اختر</option>
                  {getRecvOptions().map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {form.serviceType !== "تخليص فقط" && (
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
              )}
            </div>
          </div>
        )}

        {/* STEP 8 – النهاية */}
        {step === 8 && (
          <div className="space-y-4 text-right">
            <h2 className="text-lg font-semibold mb-2">8 — إنهاء الطلب</h2>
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
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm mb-1">ملاحظات إضافية</label>
                <textarea
                  className="w-full p-3 border rounded-lg"
                  rows={5}
                  placeholder="هل لديك أي ملاحظات إضافية؟"
                  value={form.additionalNotes}
                  onChange={(e) =>
                    handleChange("additionalNotes", e.target.value)
                  }
                />
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-2">
              راجع بياناتك جيداً قبل الإرسال. سنقوم بالتواصل معك لتأكيد التفاصيل.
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

          {step < 8 ? (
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

export default ChineseShopsForm;
