const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  await prisma.inquiry.deleteMany();
  await prisma.order.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash("password123", 10);
  const adminPassword = await bcrypt.hash("admin123", 10);

  const admin = await prisma.user.create({
    data: { name: "Admin", email: "admin@sitemart.com", password: adminPassword, role: "ADMIN" },
  });

  const alice = await prisma.user.create({
    data: { name: "Alice Johnson", email: "alice@example.com", password: hashedPassword },
  });
  const bob = await prisma.user.create({
    data: { name: "Bob Smith", email: "bob@example.com", password: hashedPassword },
  });
  const charlie = await prisma.user.create({
    data: { name: "Charlie Lee", email: "charlie@example.com", password: hashedPassword },
  });

  console.log("✅ Created users");

  await prisma.listing.createMany({
    data: [
      {
        title: "Modern E-Commerce Storefront",
        description: "A fully responsive e-commerce template built with React and Tailwind CSS. Includes product grid, cart, checkout flow, and admin dashboard.",
        price: 49.99, category: "E-commerce", status: "APPROVED",
        imageUrl: "https://res.cloudinary.com/demo/image/upload/v1/samples/ecommerce/accessories-bag.jpg",
        demoUrl: "https://demo.example.com/ecommerce",
        downloadUrl: "https://drive.google.com/drive/folders/ecommerce-src",
        sellerId: alice.id,
      },
      {
        title: "Minimal Developer Portfolio",
        description: "A clean, minimal portfolio template for developers. Features animated hero, projects grid, skills showcase, and contact form. Dark mode included.",
        price: 19.99, category: "Portfolio", status: "APPROVED",
        imageUrl: "https://res.cloudinary.com/demo/image/upload/v1/samples/people/smiling-man.jpg",
        demoUrl: "https://demo.example.com/portfolio",
        downloadUrl: "https://drive.google.com/drive/folders/portfolio-src",
        sellerId: alice.id,
      },
      {
        title: "Tech Blog & CMS Starter",
        description: "A blog platform with MDX, syntax highlighting, tag filtering, newsletter signup, and SEO optimization.",
        price: 34.99, category: "Blog", status: "APPROVED",
        imageUrl: "https://res.cloudinary.com/demo/image/upload/v1/samples/landscapes/nature-mountains.jpg",
        demoUrl: "https://demo.example.com/blog",
        downloadUrl: "https://drive.google.com/drive/folders/blog-src",
        sellerId: bob.id,
      },
      {
        title: "SaaS Landing Page Kit",
        description: "High-converting SaaS landing page with hero, features, pricing table, testimonials, and CTA sections. 3 color theme variants included.",
        price: 29.99, category: "Landing Page", status: "APPROVED",
        imageUrl: "https://res.cloudinary.com/demo/image/upload/v1/samples/landscapes/beach-boat.jpg",
        demoUrl: "https://demo.example.com/saas",
        downloadUrl: "https://drive.google.com/drive/folders/saas-src",
        sellerId: bob.id,
      },
      {
        title: "Restaurant & Food Ordering UI",
        description: "Beautiful restaurant website with menu display, online ordering, table booking, and gallery. Light and dark themes.",
        price: 39.99, category: "E-commerce", status: "PENDING",
        imageUrl: "https://res.cloudinary.com/demo/image/upload/v1/samples/food/fish-vegetables.jpg",
        demoUrl: "https://demo.example.com/restaurant",
        downloadUrl: "https://drive.google.com/drive/folders/restaurant-src",
        sellerId: charlie.id,
      },
      {
        title: "Agency & Creative Studio",
        description: "Bold agency template with scroll animations, project showcases, team section, and service pages.",
        price: 44.99, category: "Portfolio", status: "PENDING",
        imageUrl: "https://res.cloudinary.com/demo/image/upload/v1/samples/landscapes/architecture-signs.jpg",
        demoUrl: "https://demo.example.com/agency",
        downloadUrl: "https://drive.google.com/drive/folders/agency-src",
        sellerId: charlie.id,
      },
    ],
  });

  console.log("✅ Created listings (4 approved, 2 pending)");
  console.log("\n🎉 Seeding complete!");
  console.log("\n📋 Credentials:");
  console.log("   ADMIN → admin@sitemart.com / admin123");
  console.log("   User  → alice@example.com    / password123");
}

main()
  .catch((e) => { console.error("❌ Seed failed:", e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
