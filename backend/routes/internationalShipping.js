// routes/internationalShipping.js

const express = require("express");
const router = express.Router();
const InternationalShipment = require("../models/InternationalShipment");

// POST /api/shipping/international/create
router.post("/create", async (req, res) => {
  try {
    const { userId, ...rest } = req.body;

    if (!userId) {
      return res
        .status(400)
        .json({ message: "المستخدم غير معروف. يرجى تسجيل الدخول مرة أخرى." });
    }

    const shipment = await InternationalShipment.create({
      userId,
      ...rest,
    });

    return res.json({
      message: "تم إرسال طلب الشحن الدولي بنجاح",
      shipment,
    });
  } catch (err) {
    console.log("International Shipping Error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

module.exports = router;
