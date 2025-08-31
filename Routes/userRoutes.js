const express = require("express");
const router = express.Router();
const userController = require("../Controller/userController");
const auth = require("../Middleware/auth"); // middleware to verify token
const { getUserDetails } = require("../Controller/userController");

// Protect this route with auth middleware
router.post("/getUserDetails", auth, getUserDetails);


// Profile Route
//router.get("/profile", auth, userController.getProfile);

module.exports = router;
