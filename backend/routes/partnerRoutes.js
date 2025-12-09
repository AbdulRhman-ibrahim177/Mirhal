const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Partner = require("../models/Partner");

const router = express.Router();

// تأكد إن فولدر الرفع موجود
const uploadDir = path.join(__dirname, "..", "uploads", "partners");
fs.mkdirSync(uploadDir, { recursive: true });

// إعداد multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ===============================
//         REGISTER PARTNER
// ===============================
router.post(
  "/register",
  upload.fields([
    { name: "commercialRegisterFile", maxCount: 1 },
    { name: "taxCardFile", maxCount: 1 },
    { name: "businessLicenseFile", maxCount: 1 },
    { name: "additionalDocsFile", maxCount: 10 },
  ]),
  async (req, res) => {
    try {
      const body = req.body;
      const files = req.files || {};

      const commercialRegisterFilePath = files.commercialRegisterFile?.[0]?.path || null;
      const taxCardFilePath = files.taxCardFile?.[0]?.path || null;
      const businessLicenseFilePath = files.businessLicenseFile?.[0]?.path || null;
      const additionalDocsPaths =
        (files.additionalDocsFile || []).map((f) => f.path) || [];

      const partner = await Partner.create({
        companyName: body.companyName,
        representativeName: body.representativeName,
        phoneCode: body.phoneCode,
        phoneNumber: body.phoneNumber,
        whatsappCode: body.whatsappCode,
        whatsappNumber: body.whatsappNumber,
        headquarterAddress: body.headquarterAddress,
        mainActivity: body.mainActivity,
        otherActivity: body.otherActivity,

        governorates: body.governorates,
        shippingMethods: body.shippingMethods ? body.shippingMethods.split(",") : [],
        siteName: body.siteName,
        chineseMethods: body.chineseMethods ? body.chineseMethods.split(",") : [],

        commercialRegisterNumber: body.commercialRegisterNumber,
        taxCardNumber: body.taxCardNumber,
        commercialRegisterFilePath,
        taxCardFilePath,
        businessLicenseFilePath,
        additionalDocsPaths,

        additionalNotes: body.additionalNotes,
      });

      res.json({
        message: "تم استلام طلب الشريك بنجاح",
        id: partner._id,
      });
    } catch (err) {
      console.error("Partner register error:", err);
      res.status(500).json({ message: "خطأ في السيرفر" });
    }
  }
);

// ===============================
//        GET BY STATUS
// ===============================
router.get("/by-status/:status", async (req, res) => {
  try {
    const status = req.params.status;
    const partners = await Partner.find({ status }).sort({ createdAt: -1 });
    res.json(partners);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ message: "خطأ أثناء جلب البيانات" });
  }
});

// ===============================
//          APPROVE PARTNER
// ===============================
router.put("/approve/:id", async (req, res) => {
  try {
    const partner = await Partner.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    res.json({ message: "تمت الموافقة بنجاح", partner });
  } catch (err) {
    console.error("Approve error:", err);
    res.status(500).json({ message: "خطأ أثناء الموافقة" });
  }
});

// ===============================
//          REJECT PARTNER
// ===============================
router.put("/reject/:id", async (req, res) => {
  try {
    const partner = await Partner.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    res.json({ message: "تم الرفض بنجاح", partner });
  } catch (err) {
    console.error("Reject error:", err);
    res.status(500).json({ message: "خطأ أثناء الرفض" });
  }
});

module.exports = router;
