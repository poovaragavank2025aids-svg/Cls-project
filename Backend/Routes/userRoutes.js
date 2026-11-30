const express = require("express")
const router = express.Router();

const {registerUser} = require("../controller/usercontroller")
const {registerUser,loginUser} = require("../controller/usercontroller")

router.post("/register",registerUser);
router.post("login",loginUser)

module.exports = router;