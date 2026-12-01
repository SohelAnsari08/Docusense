const express = require("express");
const router = express.Router();

// import the auth controllers
const {
    sendOTP,
    signUp,
    login,
    logOut,
    getCurrentUser
} = require("../controllers/authControllers");

const auth = require("../middleware/auth");

//Routes for signUp
router.post("/send-otp",sendOTP)
router.post("/singup", signUp);
router.get("/login",login);
router.get("/logout",logOut);
router.get("/get-user",auth, getCurrentUser);

module.exports = router;