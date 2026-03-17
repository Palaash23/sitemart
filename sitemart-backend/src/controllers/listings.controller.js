const prisma = require("../lib/prisma");
const { uploadToCloudinary } = require("../lib/cloudinary");

// Public fields (no downloadUrl, no PENDING/REJECTED listings)
const PUBLIC_SELECT = {
  id: true, title: true, description: true, price: true,
  category: true, imageUrl: true, demoUrl: true, status: true, createdAt: true,
  seller: { select: { id: true, name: true } },
};

/** GET /api/listings — public, only APPROVED */
const getListings = async (req, res) => {
  const { category, minPrice, maxPrice, page = 1, limit = 12 } = req.query;
  const where = { status: "APPROVED" };

  if (category) where.category = { equals: category, mode: "insensitive" };
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = parseFloat(minPrice);
    if (maxPrice) where.price.lte = parseFloat(maxPrice);
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [listings, total] = await prisma.$transaction([
    prisma.listing.findMany({ where, skip, take: parseInt(limit), orderBy: { createdAt: "desc" }, select: PUBLIC_SELECT }),
    prisma.listing.count({ where }),
  ]);

  res.json({ listings, pagination: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) } });
};

/** GET /api/listings/:id — public, only APPROVED */
const getListingById = async (req, res) => {
  const listing = await prisma.listing.findFirst({
    where: { id: parseInt(req.params.id), status: "APPROVED" },
    select: { ...PUBLIC_SELECT, seller: { select: { id: true, name: true, email: true } }, _count: { select: { orders: true } } },
  });
  if (!listing) return res.status(404).json({ error: "Listing not found." });
  res.json({ listing });
};

/** GET /api/listings/mine — seller sees all their listings + status */
const getMyListings = async (req, res) => {
  const listings = await prisma.listing.findMany({
    where: { sellerId: req.user.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { orders: true, inquiries: true } } },
  });
  res.json({ listings });
};

/** POST /api/listings — creates as PENDING */
const createListing = async (req, res) => {
  const { title, description, price, category, demoUrl, downloadUrl } = req.body;
  if (!req.file) return res.status(400).json({ error: "A screenshot image is required." });

  const imageUrl = await uploadToCloudinary(req.file.buffer);

  const listing = await prisma.listing.create({
    data: { title, description, price: parseFloat(price), category, imageUrl, demoUrl, downloadUrl, sellerId: req.user.id, status: "PENDING" },
    select: { ...PUBLIC_SELECT, status: true },
  });

  res.status(201).json({ message: "Listing submitted for review. It will appear once approved by an admin.", listing });
};

/** PUT /api/listings/:id */
const updateListing = async (req, res) => {
  const { id } = req.params;
  const existing = await prisma.listing.findUnique({ where: { id: parseInt(id) } });
  if (!existing) return res.status(404).json({ error: "Listing not found." });
  if (existing.sellerId !== req.user.id) return res.status(403).json({ error: "You can only edit your own listings." });

  const updateData = {};
  const fields = ["title", "description", "category", "demoUrl", "downloadUrl"];
  fields.forEach((f) => { if (req.body[f]) updateData[f] = req.body[f]; });
  if (req.body.price) updateData.price = parseFloat(req.body.price);
  if (req.file) updateData.imageUrl = await uploadToCloudinary(req.file.buffer);

  // Re-submit for review if editing a rejected listing
  if (existing.status === "REJECTED") {
    updateData.status = "PENDING";
    updateData.rejectedReason = null;
  }

  const listing = await prisma.listing.update({ where: { id: parseInt(id) }, data: updateData });
  res.json({ message: "Listing updated.", listing });
};

/** DELETE /api/listings/:id */
const deleteListing = async (req, res) => {
  const { id } = req.params;
  const existing = await prisma.listing.findUnique({ where: { id: parseInt(id) } });
  if (!existing) return res.status(404).json({ error: "Listing not found." });
  if (existing.sellerId !== req.user.id) return res.status(403).json({ error: "You can only delete your own listings." });
  await prisma.listing.delete({ where: { id: parseInt(id) } });
  res.json({ message: "Listing deleted successfully." });
};

module.exports = { getListings, getListingById, getMyListings, createListing, updateListing, deleteListing };
