// backend/routes/adminRoutes.js
const express = require("express");
const router = express.Router();

const Partner = require("../models/Partner");
const Customer = require("../models/Customer");
const InternationalShipment = require("../models/InternationalShipment");
const LocalShipment = require("../models/LocalShipment");
const SheinOrder = require("../models/SheinOrder");
const ChineseOrder = require("../models/ChineseOrder");

// بيانات الأدمن الثابتة
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin";

// توكن بسيط (في الحقيقة استخدم JWT)
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "mirhal-admin-token";

// ====== Middleware للتأكد إن اللي داخل أدمن ======
function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || "";
  const [type, token] = auth.split(" ");

  if (type !== "Bearer" || token !== ADMIN_TOKEN) {
    return res.status(401).json({ message: "غير مصرح" });
  }

  next();
}

// ============================
// 1) Login الأدمن
// POST /api/admin/login
// ============================
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    return res.json({
      message: "تم تسجيل الدخول كأدمن",
      token: ADMIN_TOKEN,
    });
  }

  return res.status(401).json({ message: "بيانات الدخول غير صحيحة" });
});

// ============================
// 2) طلبات تقديم الشركات (Partner Requests)
// ============================

// GET /api/admin/partner-requests?status=pending|approved|rejected
router.get("/partner-requests", requireAdmin, async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    const requests = await Partner.find(filter).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error("Admin partner-requests error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// GET /api/admin/partner-requests/:id
router.get("/partner-requests/:id", requireAdmin, async (req, res) => {
  try {
    const reqDoc = await Partner.findById(req.params.id);
    if (!reqDoc) return res.status(404).json({ message: "الطلب غير موجود" });
    res.json(reqDoc);
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// PATCH /api/admin/partner-requests/:id/status
router.patch("/partner-requests/:id/status", requireAdmin, async (req, res) => {
  try {
    const { status } = req.body; // "approved" أو "rejected"

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "حالة غير صحيحة" });
    }

    const doc = await Partner.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!doc) return res.status(404).json({ message: "الطلب غير موجود" });

    res.json({ message: "تم تحديث حالة الطلب", request: doc });
  } catch (err) {
    console.error("Update partner status error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// ============================
// 3) إنشاء حساب شركة بعد القبول
// ============================

// POST /api/admin/partners/create
// body: { partnerRequestId, accountUsername, accountPassword }
router.post("/partners/create", requireAdmin, async (req, res) => {
  try {
    const { partnerRequestId, accountUsername, accountPassword } = req.body;

    if (!partnerRequestId || !accountUsername || !accountPassword) {
      return res.status(400).json({ message: "جميع الحقول مطلوبة" });
    }

    const partnerReq = await Partner.findById(partnerRequestId);
    if (!partnerReq) {
      return res.status(404).json({ message: "طلب الشراكة غير موجود" });
    }

    partnerReq.accountUsername = accountUsername;
    partnerReq.accountPassword = accountPassword; // في الحقيقي: bcrypt.hash
    partnerReq.status = "approved";

    await partnerReq.save();

    res.json({
      message: "تم إنشاء حساب الشريك وربطه بالطلب",
      partner: partnerReq,
    });
  } catch (err) {
    console.error("Create partner account error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// GET /api/admin/partners (الشركات المسجلة)
router.get("/partners", requireAdmin, async (req, res) => {
  try {
    const partners = await Partner.find({ status: "approved" }).sort({
      createdAt: -1,
    });
    res.json(partners);
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// ============================
// 4) المستخدمون المسجلون
// ============================

// GET /api/admin/customers
router.get("/customers", requireAdmin, async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// GET /api/admin/customers/:id (بيانات + كل الطلبات)
router.get("/customers/:id", requireAdmin, async (req, res) => {
  try {
    const customerId = req.params.id;

    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: "المستخدم غير موجود" });
    }

    const [international, local, shein, chinese] = await Promise.all([
      InternationalShipment.find({ userId: customerId }).sort({ createdAt: -1 }),
      LocalShipment.find({ userId: customerId }).sort({ createdAt: -1 }),
      SheinOrder.find({ userId: customerId }).sort({ createdAt: -1 }),
      ChineseOrder.find({ userId: customerId }).sort({ createdAt: -1 }),
    ]);

    res.json({
      customer,
      orders: {
        international,
        local,
        shein,
        chinese,
      },
    });
  } catch (err) {
    console.error("Admin get customer details error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// ============================
// 5) كل الطلبات (اختياري)
// GET /api/admin/orders/all
// ============================
router.get("/orders/all", requireAdmin, async (req, res) => {
  try {
    const [international, local, shein, chinese] = await Promise.all([
      InternationalShipment.find().sort({ createdAt: -1 }),
      LocalShipment.find().sort({ createdAt: -1 }),
      SheinOrder.find().sort({ createdAt: -1 }),
      ChineseOrder.find().sort({ createdAt: -1 }),
    ]);

    const mapped = [
      ...international.map((o) => ({
        _id: o._id,
        type: "international",
        createdAt: o.createdAt,
        status: o.status || "pending",
        userId: o.userId,
        mainTitle: "شحن دولي",
      })),
      ...local.map((o) => ({
        _id: o._id,
        type: "local",
        createdAt: o.createdAt,
        status: o.status || "pending",
        userId: o.userId,
        mainTitle: "شحن محلي",
      })),
      ...shein.map((o) => ({
        _id: o._id,
        type: "shein",
        createdAt: o.createdAt,
        status: o.status || "pending",
        userId: o.userId,
        mainTitle: "طلب شي إن",
      })),
      ...chinese.map((o) => ({
        _id: o._id,
        type: "chinese",
        createdAt: o.createdAt,
        status: o.status || "pending",
        userId: o.userId,
        mainTitle: "متاجر صينية",
      })),
    ];

    // ترتيب حسب التاريخ نزولاً
    mapped.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(mapped);
  } catch (err) {
    console.error("Admin all orders error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

module.exports = router;
