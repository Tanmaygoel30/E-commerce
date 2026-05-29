const express = require("express");
const { signup, login, logout } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/login", login);
router.post("/signup", signup);
router.get("/logout", logout);

module.exports = router;