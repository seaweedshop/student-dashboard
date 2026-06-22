const express = require("express");
const router = express.Router();
const verifyToken =
  require("../middleware/authMiddleware");

const {
  registerUser,
  loginUser,
  getCurrentUser,
  getProfile,
  getAssignments,
  getTodayTimetable,
  //getAttendance
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", verifyToken, getCurrentUser);
router.get("/assignments", verifyToken, getAssignments);
router.get("/today-timetable", verifyToken, getTodayTimetable);
router.get("/profile", verifyToken, getProfile);
//router.get("/attendance", verifyToken, getAttendance);
module.exports = router;