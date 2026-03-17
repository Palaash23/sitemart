const prisma = require("../lib/prisma");

const LISTING_SELECT = {
  id: true, title: true, description: true, price: true,
  category: true, imageUrl: true, demoUrl: true, status: true,
  rejectedReason: true, createdAt: true,
  seller: { select: { id: true, name: true, email: true } },
  _count: { select: { orders: true } },
};

/** GET /api/admin/listings?status=PENDING */
const getListings = async (req, res) => {
  const { status } = req.query;
  const where = status ? { status } : {};
  const listings = await prisma.listing.findMany({
    where,
    orderBy: { createdAt: "desc" },
    select: LISTING_SELECT,
  });
  res.json({ listings });
};

/** GET /api/admin/stats */
const getStats = async (req, res) => {
  const [totalUsers, totalListings, pendingCount, approvedCount, rejectedCount, totalOrders] =
    await prisma.$transaction([
      prisma.user.count(),
      prisma.listing.count(),
      prisma.listing.count({ where: { status: "PENDING" } }),
      prisma.listing.count({ where: { status: "APPROVED" } }),
      prisma.listing.count({ where: { status: "REJECTED" } }),
      prisma.order.count(),
    ]);

  res.json({ totalUsers, totalListings, pendingCount, approvedCount, rejectedCount, totalOrders });
};

/** PATCH /api/admin/listings/:id/approve */
const approveListing = async (req, res) => {
  const listing = await prisma.listing.update({
    where: { id: parseInt(req.params.id) },
    data: { status: "APPROVED", rejectedReason: null },
    select: LISTING_SELECT,
  });
  res.json({ message: "Listing approved.", listing });
};

/** PATCH /api/admin/listings/:id/reject */
const rejectListing = async (req, res) => {
  const { reason } = req.body;
  const listing = await prisma.listing.update({
    where: { id: parseInt(req.params.id) },
    data: { status: "REJECTED", rejectedReason: reason || "Did not meet marketplace guidelines." },
    select: LISTING_SELECT,
  });
  res.json({ message: "Listing rejected.", listing });
};

module.exports = { getListings, getStats, approveListing, rejectListing };
