const { Router } = require("express");
const checkRole = require("../middleware/checkRole");
const authMiddleware = require("../middleware/auth");

const router = Router();


router.get("/authors", (req, res) => {
  res.json({ message: "Authorlar ro‘yxati" });
});


router.post("/authors", checkRole(["admin"]), (req, res) => {
  res.json({ message: "Yangi author qo‘shildi" });
});


router.put("/authors/:id", checkRole(["admin"]), (req, res) => {
  res.json({ message: `Author ${req.params.id} yangilandi` });
});


router.delete("/authors/:id", checkRole(["admin"]), (req, res) => {
  res.json({ message: `Author ${req.params.id} o‘chirildi` });
});

module.exports = router;
