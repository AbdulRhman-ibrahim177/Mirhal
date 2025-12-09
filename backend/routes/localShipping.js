const express = require("express");
const router = express.Router();
const LocalShipment = require("../models/LocalShipment");

// POST /api/shipping/local/create
router.post("/create", async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "المستخدم غير معروف" });
    }

    const shipment = await LocalShipment.create(req.body);

    res.json({
      message: "تم إرسال طلب الشحن المحلي بنجاح",
      shipment,
    });
  } catch (err) {
    console.error("Local shipping error:", err);
    res.status(500).json({ message: "خطأ في السيرفر أثناء حفظ الشحنة" });
  }
});

module.exports = router;
