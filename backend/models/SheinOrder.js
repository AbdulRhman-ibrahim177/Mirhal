// backend/models/SheinOrder.js
const mongoose = require("mongoose");

const ColorSchema = new mongoose.Schema(
  {
    name: String,
    qty: Number,
  },
  { _id: false }
);

const SizeSchema = new mongoose.Schema(
  {
    name: String,
    qty: Number,
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    link: { type: String, required: true },
    qty: { type: Number, required: true },
    name: { type: String },
    hasColors: { type: String, enum: ["yes", "no"], default: "no" },
    colors: [ColorSchema],
    hasSizes: { type: String, enum: ["yes", "no"], default: "no" },
    sizes: [SizeSchema],
    note: { type: String },
  },
  { _id: false }
);

const SheinOrderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "offer", "approved"],
      default: "pending",
    },

    // Step 1 - العميل
    clientName: { type: String, required: true },
    phoneCountry: String,
    phoneNumber: String,
    phone: String, // كـ نص كامل +20 010...
    waCountry: String,
    waNumber: String,
    whatsapp: String,
    clientType: String,
    clientTypeOther: String,
    saveClient: { type: Boolean, default: false },

    // Step 2 - نوع الخدمة + بطاقة استيراد
    serviceType: String, // شحن فقط / تخليص فقط / شحن+تخليص
    importCard: String, // have / need / ""

    // Step 3 - بيانات شي إن + المنتجات
    orderNumber: { type: String, required: true },
    marketplace: { type: String, required: true }, // Shein / Other
    marketplaceOther: String,
    products: {
      type: [ProductSchema],
      validate: (v) => Array.isArray(v) && v.length > 0,
    },

    // Step 4 + 5 - طريقة الشحن + تفاصيل البضاعة
    shipMode: String, // جوي / بحري / بري / غير_محدد
    hasHazmat: String, // نعم / لا
    hazmatType: String,
    isFragile: String, // نعم / لا
    packaging: String, // النهائي بعد other
    packagingOther: String,
    filesCount: { type: Number, default: 0 },

    // Step 6 - جهة الوصول
    recvCountry: String,
    recvCity: String,
    recvAddress: String,
    receiverName: String,
    receiverPhone: String,

    // Step 7 - النهاية
    howFound: String, // website / referral / social
    referralName: String,
    referralPhone: String,
    additionalNotes: String,

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SheinOrder", SheinOrderSchema);
