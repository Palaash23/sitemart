const prisma = require("../lib/prisma");

/**
 * POST /api/inquiries
 * Auth Required — buyer sends a message about a listing.
 * Body: { listingId, message }
 */
const createInquiry = async (req, res) => {
  const { listingId, message } = req.body;

  if (!listingId || !message) {
    return res.status(400).json({ error: "listingId and message are required." });
  }

  if (message.trim().length < 10) {
    return res.status(400).json({ error: "Message must be at least 10 characters." });
  }

  // Verify listing exists
  const listing = await prisma.listing.findUnique({
    where: { id: parseInt(listingId) },
  });

  if (!listing) {
    return res.status(404).json({ error: "Listing not found." });
  }

  // Optional: prevent sellers from messaging themselves
  if (listing.sellerId === req.user.id) {
    return res.status(400).json({ error: "You cannot send an inquiry on your own listing." });
  }

  const inquiry = await prisma.inquiry.create({
    data: {
      message: message.trim(),
      buyerId: req.user.id,
      listingId: parseInt(listingId),
    },
    include: {
      buyer: { select: { id: true, name: true, email: true } },
      listing: { select: { id: true, title: true } },
    },
  });

  res.status(201).json({
    message: "Inquiry sent successfully.",
    inquiry,
  });
};

/**
 * GET /api/inquiries/received
 * Auth Required — returns all inquiries sent to the logged-in user's listings.
 */
const getReceivedInquiries = async (req, res) => {
  const inquiries = await prisma.inquiry.findMany({
    where: {
      listing: { sellerId: req.user.id },
    },
    orderBy: { sentAt: "desc" },
    include: {
      buyer: { select: { id: true, name: true, email: true } },
      listing: { select: { id: true, title: true } },
    },
  });

  res.json({ inquiries });
};

/**
 * GET /api/inquiries/sent
 * Auth Required — returns all inquiries the logged-in user has sent.
 */
const getSentInquiries = async (req, res) => {
  const inquiries = await prisma.inquiry.findMany({
    where: { buyerId: req.user.id },
    orderBy: { sentAt: "desc" },
    include: {
      listing: {
        select: {
          id: true,
          title: true,
          seller: { select: { id: true, name: true } },
        },
      },
    },
  });

  res.json({ inquiries });
};

module.exports = { createInquiry, getReceivedInquiries, getSentInquiries };
