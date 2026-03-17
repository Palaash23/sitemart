const express = require("express");
const { createOrder, getMyOrders } = require("../controllers/orders.controller");
const { authenticate } = require("../middleware/auth.middleware");

const router = express.Router();

// POST /api/orders   — simulate purchase
router.post("/", authenticate, createOrder);

// GET /api/orders    — purchase history with download links
router.get("/", authenticate, getMyOrders);

module.exports = router;
