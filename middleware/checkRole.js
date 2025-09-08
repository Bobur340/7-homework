
function checkRole(roles) {
  return function (req, res, next) {
    if (!req.user) {
      return res.status(401).json({ message: "Foydalanuvchi topilmadi" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Sizda ruxsat yo‘q" });
    }

    next();
  };
}

module.exports = checkRole;
