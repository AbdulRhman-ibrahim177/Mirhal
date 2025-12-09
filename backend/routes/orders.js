// backend/routes/orders.js

const express = require("express");
const router = express.Router();

const International = require("../models/InternationalShipment");
const Local = require("../models/LocalShipment");
const Shein = require("../models/SheinOrder");
const Chinese = require("../models/ChineseOrder");

// ===============================
//   GET — كل الطلبات للعميل
// ===============================
router.get("/all/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const [international, local, shein, chinese] = await Promise.all([
      International.find({ userId }),
      Local.find({ userId }),
      Shein.find({ userId }),
      Chinese.find({ userId }),
    ]);

    // توحيد شكل الطلبات
    const normalize = (arr, type) =>
      arr.map((item) => ({
        _id: item._id,
        type,
        status: item.status || "pending",
        createdAt: item.createdAt,
        data: item,
      }));

    const allOrders = [
      ...normalize(international, "international"),
      ...normalize(local, "local"),
      ...normalize(shein, "shein"),
      ...normalize(chinese, "chinese"),
    ];

    // ترتيب حسب الأحدث
    allOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(allOrders);
  } catch (err) {
    console.error("Orders Error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// ===============================
//   DELETE — حذف أي طلب
// ===============================
router.delete("/delete/:type/:id", async (req, res) => {
  try {
    const { type, id } = req.params;

    const models = {
      international: International,
      local: Local,
      shein: Shein,
      chinese: Chinese,
    };

    const Model = models[type];
    if (!Model) {
      return res.status(400).json({ message: "نوع الطلب غير معروف" });
    }

    await Model.findByIdAndDelete(id);

    res.json({ message: "تم حذف الطلب بنجاح" });
  } catch (err) {
    console.error("Delete order error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// GET — احضار طلب معين حسب النوع
router.get("/get/:type/:id", async (req, res) => {
  try {
    const { type, id } = req.params;

    const models = {
      international: International,
      local: Local,
      shein: Shein,
      chinese: Chinese,
    };

    const Model = models[type];
    if (!Model) return res.status(400).json({ message: "نوع الطلب غير معروف" });

    const order = await Model.findById(id);
    if (!order) return res.status(404).json({ message: "الطلب غير موجود" });

    res.json(order);
  } catch (err) {
    console.error("Get Order Error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});


module.exports = router;
