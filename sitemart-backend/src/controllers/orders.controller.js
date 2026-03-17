const prisma = require("../lib/prisma");

/**
 * POST /api/orders
 * Auth Required — simulates a purchase.
 * Body: { listingId }
 *
 * Flow:
 *  1. Validate the listing exists.
 *  2. Prevent sellers from buying their own listing.
 *  3. Prevent duplicate purchases.
 *  4. Create an Order record.
 *  5. Return success + the private downloadUrl.
 */
const createOrder = async (req, res) => {
  const { listingId } = req.body;

  if (!listingId) {
    return res.status(400).json({ error: "listingId is required." });
  }

  // Fetch listing (include downloadUrl — needed after purchase)
  const listing = await prisma.listing.findUnique({
    where: { id: parseInt(listingId) },
  });

  if (!listing) {
    return res.status(404).json({ error: "Listing not found." });
  }

  // Sellers cannot buy their own listings
  if (listing.sellerId === req.user.id) {
    return res.status(400).json({ error: "You cannot purchase your own listing." });
  }

  // Check for duplicate purchase
  const alreadyPurchased = await prisma.order.findUnique({
    where: {
      buyerId_listingId: {
        buyerId: req.user.id,
        listingId: parseInt(listingId),
      },
    },
  });

  if (alreadyPurchased) {
    return res.status(409).json({
      error: "You have already purchased this listing.",
      downloadUrl: listing.downloadUrl,
    });
  }

  // Simulate payment delay (handled on frontend with spinner; no real delay needed here)
  const order = await prisma.order.create({
    data: {
      amount: listing.price,
      buyerId: req.user.id,
      listingId: parseInt(listingId),
    },
    include: {
      listing: {
        select: { id: true, title: true, price: true, imageUrl: true },
      },
    },
  });

  res.status(201).json({
    success: true,
    message: "Purchase successful! Here is your download link.",
    order: {
      id: order.id,
      amount: order.amount,
      orderedAt: order.orderedAt,
      listing: order.listing,
    },
    downloadUrl: listing.downloadUrl, // 🔓 Reveal private link only after purchase
  });
};

/**
 * GET /api/orders
 * Auth Required — returns the buyer's full purchase history with download links.
 */
const getMyOrders = async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { buyerId: req.user.id },
    orderBy: { orderedAt: "desc" },
    include: {
      listing: {
        select: {
          id: true,
          title: true,
          description: true,
          price: true,
          category: true,
          imageUrl: true,
          demoUrl: true,
          downloadUrl: true, // ✅ Safe — buyer already paid
          seller: { select: { id: true, name: true } },
        },
      },
    },
  });

  res.json({ orders });
};

module.exports = { createOrder, getMyOrders };
