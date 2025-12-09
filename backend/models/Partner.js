const mongoose = require("mongoose");

const PartnerSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    representativeName: { type: String, required: true },

    phoneCode: String,
    phoneNumber: String,
    whatsappCode: String,
    whatsappNumber: String,

    headquarterAddress: { type: String, required: true },

    mainActivity: { type: String, required: true },
    otherActivity: String,

    // خدمات
    governorates: String, // شحن محلي
    shippingMethods: [String], // شحن دولي land/air/sea
    siteName: String, // مواقع صينية
    chineseMethods: [String], // land/air/sea

    // مستندات
    commercialRegisterNumber: String,
    taxCardNumber: String,
    commercialRegisterFilePath: String,
    taxCardFilePath: String,
    businessLicenseFilePath: String,
    additionalDocsPaths: [String],

    additionalNotes: String,

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    // بيانات حساب الشركة بعد الموافقة
    accountUsername: { type: String },
    accountPassword: { type: String }, // في الحقيقي يفضل هاش، بس حالياً نص عادي
  },
  { timestamps: true }
);

module.exports = mongoose.model("Partner", PartnerSchema);
