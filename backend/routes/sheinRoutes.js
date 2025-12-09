// backend/routes/sheinRoutes.js
const express = require("express");
const router = express.Router();
const SheinOrder = require("../models/SheinOrder");

// POST /api/shein/order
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
      orderNumber,
      marketplace,
      marketplaceOther,
      products,
      shipMode,
      hasHazmat,
      hazmatType,
      isFragile,
      packaging,
      packagingOther,
      filesCount,
      recvCountry,
      recvCity,
      recvAddress,
      receiverName,
      receiverPhone,
      howFound,
      referralName,
      referralPhone,
      additionalNotes,
    } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "مستخدم غير معروف (userId مفقود)" });
    }

    if (!clientName || !orderNumber || !marketplace || !products || !products.length) {
      return res.status(400).json({ message: "بعض الحقول الأساسية ناقصة" });
    }

    const phone = (phoneCountry || "") + " " + (phoneNumber || "");
    const whatsapp = (waCountry || "") + " " + (waNumber || "");

    const doc = await SheinOrder.create({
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
      orderNumber,
      marketplace,
      marketplaceOther,
      products,
      shipMode,
      hasHazmat,
      hazmatType,
      isFragile,
      packaging,
      packagingOther,
      filesCount: filesCount || 0,
      recvCountry,
      recvCity,
      recvAddress,
      receiverName,
      receiverPhone,
      howFound,
      referralName,
      referralPhone,
      additionalNotes,
    });

    res.json({
      message: "تم إرسال طلب شي إن بنجاح",
      orderId: doc._id,
    });
  } catch (err) {
    console.error("Shein order error:", err);
    res.status(500).json({ message: "خطأ في السيرفر أثناء حفظ طلب شي إن" });
  }
});

// (اختياري) GET /api/shein/my-orders/:userId
router.get("/my-orders/:userId", async (req, res) => {
  try {
    const orders = await SheinOrder.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

module.exports = router;
