import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Admin user
  const hashedPassword = await bcrypt.hash("Admin@123456", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@raahizeera.com" },
    update: {},
    create: {
      name: "Raahi Admin",
      email: "admin@raahizeera.com",
      password: hashedPassword,
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });

  await prisma.admin.upsert({
    where: { userId: admin.id },
    update: {},
    create: { userId: admin.id, permissions: ["all"] },
  });

  // Product category
  const category = await prisma.category.upsert({
    where: { slug: "original" },
    update: {},
    create: { name: "Original", slug: "original", description: "Classic Raahi Zeera beverages" },
  });

  // Products
  const productData = [
    { name: "Raahi Zeera Original 250ml", slug: "raahi-zeera-250ml", description: "Perfect single-serve size. Classic jeera taste.", price: 20, volume: "250ml", sku: "RZ-250", isFeatured: false },
    { name: "Raahi Zeera Original 500ml", slug: "raahi-zeera-500ml", description: "Best seller. Perfect on-the-go refreshment.", price: 35, volume: "500ml", sku: "RZ-500", isFeatured: true },
    { name: "Raahi Zeera Lemon 500ml", slug: "raahi-zeera-lemon-500ml", description: "Extra lemony twist on classic jeera.", price: 38, volume: "500ml", sku: "RZ-L500", isFeatured: false },
    { name: "Raahi Zeera 1 Litre", slug: "raahi-zeera-1l", description: "Share the refreshment with family.", price: 60, volume: "1L", sku: "RZ-1L", isFeatured: false },
    { name: "Raahi Zeera Family Pack 2L", slug: "raahi-zeera-2l", description: "Ultimate family size for celebrations.", price: 99, volume: "2L", sku: "RZ-2L", isFeatured: false },
  ];

  for (const p of productData) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, isActive: true, categoryId: category.id },
    });
  }

  // Testimonials
  const testimonialData = [
    { name: "Rajesh Kumar", role: "Distributor, Delhi", content: "Partnering with Raahi Zeera has been the best business decision. Incredible demand and always supportive team.", rating: 5, isFeatured: true },
    { name: "Priya Sharma", role: "Retailer, Mumbai", content: "My customers absolutely love Raahi Zeera! It flies off the shelves every week.", rating: 5, isFeatured: true },
    { name: "Amit Patel", role: "Consumer, Ahmedabad", content: "Finally a premium jeera drink that tastes like grandma's homemade zeera water — but better!", rating: 5, isFeatured: false },
    { name: "Sunita Verma", role: "Distributor, Jaipur", content: "The margins are excellent and the brand is growing rapidly. Very proud to be a Raahi Zeera distributor.", rating: 5, isFeatured: true },
  ];

  for (const t of testimonialData) {
    await prisma.testimonial.create({ data: { ...t, isActive: true } }).catch(() => {});
  }

  // FAQs
  const faqData = [
    { question: "What is Raahi Zeera?", answer: "Raahi Zeera is a premium jeera-based carbonated soft drink made from authentic cumin seeds, natural lemon, mint, and mineral water.", category: "Product", order: 1 },
    { question: "Is Raahi Zeera natural?", answer: "Yes! No artificial colors, no artificial preservatives. Made with natural ingredients.", category: "Product", order: 2 },
    { question: "How do I become a distributor?", answer: "Fill out the application on our Distributors page. Our team will respond within 48 hours.", category: "Business", order: 3 },
    { question: "Where can I buy Raahi Zeera?", answer: "Available at premium retail stores and supermarkets across India. Use our store locator to find the nearest outlet.", category: "Purchase", order: 4 },
  ];

  for (const f of faqData) {
    await prisma.fAQ.create({ data: { ...f, isActive: true } }).catch(() => {});
  }

  // Blog categories
  const blogCats = ["Health", "Brand Story", "Lifestyle", "Partner Stories", "Trends"];
  for (const name of blogCats) {
    await prisma.blogCategory.upsert({
      where: { slug: name.toLowerCase().replace(" ", "-") },
      update: {},
      create: { name, slug: name.toLowerCase().replace(" ", "-") },
    });
  }

  // Sample careers
  const careerData = [
    { title: "Regional Sales Manager", department: "Sales", location: "Delhi / Mumbai", type: "Full-time", description: "Lead sales strategy and distributor network expansion.", requirements: ["5+ years FMCG experience", "Team leadership skills"] },
    { title: "Brand Marketing Executive", department: "Marketing", location: "New Delhi", type: "Full-time", description: "Drive brand campaigns and social media presence.", requirements: ["3+ years marketing experience", "Digital marketing skills"] },
  ];

  for (const c of careerData) {
    await prisma.career.create({ data: { ...c, isActive: true } }).catch(() => {});
  }

  console.log("✅ Seed complete!");
  console.log("Admin: admin@raahizeera.com / Admin@123456");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
