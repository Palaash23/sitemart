const express = require("express");
const {
  createInquiry,
  getReceivedInquiries,
  getSentInquiries,
} = require("../controllers/inquiries.controller");
const { authenticate } = require("../middleware/auth.middleware");

const router = express.Router();

// POST /api/inquiries             — send an inquiry about a listing
router.post("/", authenticate, createInquiry);

// GET /api/inquiries/received     — messages received on seller's listings
router.get("/received", authenticate, getReceivedInquiries);

// GET /api/inquiries/sent         — messages the user sent as a buyer
router.get("/sent", authenticate, getSentInquiries);

module.exports = router;
