// backend/models/ChineseOrder.js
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
    name: { type: String, required: true },
    qty: { type: Number, required: true },
    hasColors: { type: String, enum: ["yes", "no"], default: "no" },
    colors: [ColorSchema],
    hasSizes: { type: String, enum: ["yes", "no"], default: "no" },
    sizes: [SizeSchema],
    note: String,
  },
  { _id: false }
);

const ChineseOrderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    // بيانات العميل
    clientName: { type: String, required: true },
    phoneCountry: String,
    phoneNumber: String,
    phone: String,
    waCountry: String,
    waNumber: String,
    whatsapp: String,
    clientType: String, // فرد/تاجر/شركة/مصنع/أخرى
    clientTypeOther: String,
    saveClient: { type: Boolean, default: false },

    // نوع الخدمة
    serviceType: String, // شحن فقط / تخليص فقط / شحن+تخليص
    importCard: String, // have / need

    // المتاجر + المنتجات
    marketplace: String, // Alibaba / Taobao / 1688 / other
    marketplaceOther: String,
    products: {
      type: [ProductSchema],
      validate: (v) => Array.isArray(v) && v.length > 0,
    },
    status: {
      type: String,
      enum: ["pending", "offer", "approved"],
      default: "pending",
    },

    // التجميع + الشحن
    aggregation: String, // group / separate
    shipMode: String, // جوي / بحري / بري / غير_محدد

    // تفاصيل الشحنة
    totalWeight: Number,
    packaging: String,
    packagingOther: String,
    isFragile: String, // نعم / لا
    fragilePacking: String,
    hasHazmat: String, // نعم / لا
    hazmatType: String,
    filesCount: { type: Number, default: 0 },

    // الاستلام
    recvCountry: String, // egypt / china / usa
    recvPort: String, // ميناء/مطار/مدينة
    recvAddress: String,

    // النهاية
    howFound: String, // website / referral / social
    referralName: String,
    referralPhone: String,
    additionalNotes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("ChineseOrder", ChineseOrderSchema);
