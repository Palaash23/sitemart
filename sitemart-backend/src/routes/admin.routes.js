const express = require("express");
const { getListings, getStats, approveListing, rejectListing } = require("../controllers/admin.controller");
const { requireAdmin } = require("../middleware/admin.middleware");

const router = express.Router();

// All admin routes require ADMIN role
router.use(requireAdmin);

router.get("/stats", getStats);
router.get("/listings", getListings);
router.patch("/listings/:id/approve", approveListing);
router.patch("/listings/:id/reject", rejectListing);

module.exports = router;
