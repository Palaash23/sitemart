const express = require("express");
const { body } = require("express-validator");
const {
  getListings,
  getListingById,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
} = require("../controllers/listings.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const { upload } = require("../lib/cloudinary");

const router = express.Router();

// GET /api/listings          — public, filterable
router.get("/", getListings);

// GET /api/listings/mine     — auth required (must come BEFORE /:id)
router.get("/mine", authenticate, getMyListings);

// GET /api/listings/:id      — public
router.get("/:id", getListingById);

// POST /api/listings         — auth required, multipart image upload
router.post(
  "/",
  authenticate,
  upload.single("image"), // Cloudinary multer middleware
  [
    body("title").trim().notEmpty().withMessage("Title is required."),
    body("description")
      .trim()
      .isLength({ min: 20 })
      .withMessage("Description must be at least 20 characters."),
    body("price")
      .isFloat({ min: 0.01 })
      .withMessage("Price must be a positive number."),
    body("category").trim().notEmpty().withMessage("Category is required."),
    body("demoUrl").isURL().withMessage("Demo URL must be a valid URL."),
    body("downloadUrl").isURL().withMessage("Download URL must be a valid URL."),
  ],
  validate,
  createListing
);

// PUT /api/listings/:id      — auth required
router.put("/:id", authenticate, upload.single("image"), updateListing);

// DELETE /api/listings/:id   — auth required
router.delete("/:id", authenticate, deleteListing);

module.exports = router;
