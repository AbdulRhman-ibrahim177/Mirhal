const express = require("express");
const bcrypt = require("bcrypt");
const Customer = require("../models/Customer");

const router = express.Router();

// POST /api/customer/register
router.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, phone, email, password, country } = req.body;

    if (!firstName || !lastName || !phone || !email || !password || !country) {
      return res.status(400).json({ message: "جميع الحقول مطلوبة" });
    }

    const existing = await Customer.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "هذا البريد مستخدم بالفعل" });
    }

    const hash = await bcrypt.hash(password, 10);

    const customer = await Customer.create({
      firstName,
      lastName,
      phone,
      email,
      password: hash,
      country,
    });

    res.json({
      message: "تم إنشاء الحساب بنجاح",
      user: { id: customer._id, firstName, lastName, email },
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// POST /api/customer/login
router.post("/login", async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) {
      return res.status(400).json({ message: "البريد/الهاتف وكلمة المرور مطلوبة" });
    }

    const customer = await Customer.findOne({
      $or: [{ email: emailOrPhone }, { phone: emailOrPhone }],
    });

    if (!customer) {
      return res.status(404).json({ message: "المستخدم غير موجود" });
    }

    const ok = await bcrypt.compare(password, customer.password);
    if (!ok) {
      return res.status(401).json({ message: "كلمة المرور غير صحيحة" });
    }

    res.json({
      message: "تم تسجيل الدخول بنجاح",
      user: {
        id: customer._id,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});
router.get("/profile/:id", async (req, res) => {
  try {
    const user = await Customer.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "المستخدم غير موجود" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

router.put("/change-email", async (req, res) => {
  try {
    const { userId, newEmail, password } = req.body;

    const user = await Customer.findById(userId);
    if (!user) return res.status(404).json({ message: "المستخدم غير موجود" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "كلمة المرور غير صحيحة" });

    user.email = newEmail;
    await user.save();

    res.json({ message: "تم تغيير البريد الإلكتروني بنجاح" });
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

router.put("/change-password", async (req, res) => {
  try {
    const { userId, oldPassword, newPassword } = req.body;

    const user = await Customer.findById(userId);
    if (!user) return res.status(404).json({ message: "المستخدم غير موجود" });

    const ok = await bcrypt.compare(oldPassword, user.password);
    if (!ok) return res.status(400).json({ message: "كلمة المرور القديمة غير صحيحة" });

    const hash = await bcrypt.hash(newPassword, 10);
    user.password = hash;
    await user.save();

    res.json({ message: "تم تغيير كلمة المرور بنجاح" });
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

router.put("/change-country", async (req, res) => {
  try {
    const { userId, country } = req.body;

    const user = await Customer.findById(userId);
    if (!user) return res.status(404).json({ message: "المستخدم غير موجود" });

    user.country = country;
    await user.save();

    res.json({ message: "تم تغيير البلد بنجاح" });
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});

// PUT /api/customer/change-phone
router.put("/change-phone", async (req, res) => {
  try {
    const { userId, newPhone, password } = req.body;

    const user = await Customer.findById(userId);
    if (!user) return res.status(404).json({ message: "المستخدم غير موجود" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "كلمة المرور غير صحيحة" });

    user.phone = newPhone;
    await user.save();

    res.json({ message: "تم تغيير رقم الهاتف بنجاح" });
  } catch (err) {
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
});


module.exports = router;
