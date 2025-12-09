// backend/routes/chineseRoutes.js
const express = require("express");
const router = express.Router();
const ChineseOrder = require("../models/ChineseOrder");

// POST /api/chinese/order
router.post("/order", async (req, res) => {
  try {
    const {
      userId,
      clientName,
      phoneCountry,
      phoneNumber,
      waCountry,
      waNumber,
      clientType,
      clientTypeOther,
      saveClient,
      serviceType,
      importCard,
      marketplace,
      marketplaceOther,
      products,
      aggregation,
      shipMode,
      totalWeight,
      packaging,
      packagingOther,
      isFragile,
      fragilePacking,
      hasHazmat,
      hazmatType,
      filesCount,
      recvCountry,
      recvPort,
      recvAddress,
      howFound,
      referralName,
      referralPhone,
      additionalNotes,
    } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "مستخدم غير معروف (userId مفقود)" });
    }

    if (!clientName || !marketplace || !products || !products.length) {
      return res.status(400).json({ message: "بعض الحقول الأساسية ناقصة" });
    }

    const phone = (phoneCountry || "") + " " + (phoneNumber || "");
    const whatsapp = (waCountry || "") + " " + (waNumber || "");

    const doc = await ChineseOrder.create({
      userId,
      clientName,
      phoneCountry,
      phoneNumber,
      phone,
      waCountry,
      waNumber,
      whatsapp,
      clientType,
      clientTypeOther,
      saveClient: !!saveClient,
      serviceType,
      importCard,
      marketplace,
      marketplaceOther,
      products,
      aggregation,
      shipMode,
      totalWeight,
      packaging,
      packagingOther,
      isFragile,
      fragilePacking,
      hasHazmat,
      hazmatType,
      filesCount: filesCount || 0,
      recvCountry,
      recvPort,
      recvAddress,
      howFound,
      referralName,
      referralPhone,
      additionalNotes,
    });

    res.json({
      message: "تم إرسال طلب المتاجر الصينية بنجاح",
      orderId: doc._id,
    });
  } catch (err) {
    console.error("Chinese order error:", err);
    res.status(500).json({ message: "خطأ في السيرفر أثناء حفظ طلب المتاجر الصينية" });
  }
});

// (اختياري) كل طلبات يوزر معين
router.get("/my-orders/:userId", async (req, res) => {
  try {
    const orders = await ChineseOrder.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

module.exports = router;
