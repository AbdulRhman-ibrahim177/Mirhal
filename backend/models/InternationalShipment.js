const mongoose = require("mongoose");

const InternationalShipmentSchema = new mongoose.Schema(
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

    // STEP 1 — العميل
    clientName: String,
    phoneCountry: String,
    phoneNumber: String,
    waCountry: String,
    waNumber: String,
    clientType: String,
    clientTypeOther: String,
    saveClientData: Boolean,

    // STEP 2 — العملية
    operationType: String,
    cargoMode: String,
    serviceType: String,

    // STEP 3 — التحميل
    pickupCountry: String,
    pickupPort: String,
    routeType: String,
    pickupFromAddress: String,

    // STEP 4 — التسليم
    deliveryCountry: String,
    deliveryPort: String,
    deliveryToAddress: String,

    // STEP 5 — البضاعة
    goodsDescription: String,
    hasLiquids: String,
    liquidType: String,
    hasHazmat: String,
    hazmatType: String,
    hasBatteries: String,
    batteryType: String,
    isFragile: String,
    fragilePacking: String,
    hasDocuments: String,
    docType: String,
    totalWeight: String,
    piecesCount: String,
    packagingType: String,
    packagingOther: String,
    preferredLine: String,
    preferredLineOther: String,

    // STEP 6 — التخليص الجمركي
    clearanceLocation: String,
    hasImportCard: String,
    needImportBroker: String,
    shipmentPurpose: String,
    shipmentPurposeOther: String,
    invoiceValue: String,
    invoiceCurrency: String,
    hsCode: String,
    docInvoice: Boolean,
    docPacking: Boolean,
    docCO: Boolean,
    docHealth: Boolean,
    otherClearanceDocType: String,

    // STEP 7 — إضافي
    howFound: String,
    referralName: String,
    referralPhone: String,
    additionalNotes: String,
  },

  { timestamps: true }
);

module.exports = mongoose.model(
  "InternationalShipment",
  InternationalShipmentSchema
);
