const mongoose = require("mongoose");

const LocalShipmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "offer", "approved", , "cancelled"],
      default: "pending",
    },
    

    // بيانات العميل
    clientName: String,
    clientType: String, // فرد / تاجر / شركة / مصنع / أخرى
    otherClientType: String,
    clientPhone: String,
    clientWhatsapp: String,

    // نوع الشحنة
    cargoType: String, // أثاث / فواكه وخضار / كيميائيات / أجهزة / أخرى
    furniturePieces: String,
    furnitureType: String,
    fruitsType: String,
    needsCooling: String, // yes / no
    coolingTemp: String,
    otherCargoType: String,

    // بيانات التحميل
    pickupGovernorate: String,
    pickupArea: String,
    pickupAddress: String,
    pickupDate: String,
    pickupTime: String,

    // بيانات التسليم
    deliveryGovernorate: String,
    deliveryArea: String,
    deliveryAddress: String,
    deliveryDate: String,
    deliveryTime: String,

    // متطلبات خاصة
    specialRequirements: [String], // workers / insurance / express / packaging
    packagingDetails: String,
    otherRequirements: String,

    // الدفع
    paymentMethod: String, // bank_transfer / instapay / cash_on_delivery / e_wallet

    // معلومات إضافية
    howDidYouKnow: String,
    referralName: String,
    referralPhone: String,
    additionalNotes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("LocalShipment", LocalShipmentSchema);
