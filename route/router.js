const express = require("express");
const { signup } = require("../controller/controler"); 
const login = require("../controller/login");
const createTrip = require("../controller/plan");
const auth = require("../middleWare/authmiddleWare");
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/plan", auth, createTrip);

module.exports = router;