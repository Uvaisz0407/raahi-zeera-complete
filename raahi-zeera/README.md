# 🌿 Raahi Zeera — Premium FMCG Website

> **Taste The Refreshing Tradition**  
> Premium Jeera-Based Carbonated Soft Drink

A complete production-ready FMCG business platform built with Next.js 16, TypeScript, Prisma, and Framer Motion.

---

## ✨ Features

### Public Website
- 🏠 **Homepage** — Hero with floating bottle animation, 12 sections
- 📦 **Products** — Full product catalog with SKUs and pricing
- 🖼️ **Gallery** — Masonry image gallery with category filters
- 📝 **Blog** — Articles with full post detail pages
- 💼 **Careers** — Job listings with application forms
- 🤝 **Distributors** — Distributor program + application form
- 🏪 **Retailers** — Retailer program + registration
- 📞 **Contact** — Form + contact information
- ❓ **FAQ** — Accordion FAQ with categories
- 📄 **Policy Pages** — Privacy, Terms, Shipping, Refund

### Business Platform
- 🔐 **Authentication** — JWT sessions, role-based access
- 👑 **Admin Dashboard** — Full CMS for all content
- 🚚 **Distributor Portal** — Territory management, downloads
- 🏪 **Retailer Portal** — Order inquiries, support

### Technical
- 🎨 **Animations** — Framer Motion throughout
- 📱 **Responsive** — Mobile-first design
- 🔍 **SEO** — Sitemap, robots.txt, Open Graph, JSON-LD
- 📧 **Email** — Resend integration for all notifications
- ☁️ **Storage** — Cloudinary for image uploads
- 🗺️ **Maps** — Google Maps ready

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Generate Prisma client (after DB setup)
npx prisma generate

# Push DB schema
npx prisma db push

# Seed database
npx prisma db seed

# Start development
npm run dev
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full production deployment guide.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login, Register, Forgot Password
│   ├── (public)/        # All public pages
│   ├── admin/           # Admin dashboard
│   ├── distributor/     # Distributor portal
│   ├── retailer/        # Retailer portal
│   └── api/             # API routes
├── components/
│   ├── home/            # Homepage sections
│   ├── layout/          # Navbar, Footer
│   └── forms/           # Form components
├── lib/                 # Utilities, auth, DB, email
└── actions/             # Server Actions
prisma/
├── schema.prisma        # Complete data model
└── seed.ts              # Database seed
```

---

## 🎨 Design

Inspired by premium Indian FMCG brands. Green (#1B5E20) primary palette reflecting the natural, authentic positioning of Raahi Zeera.

---

Built with ❤️ for Raahi Zeera Beverages Pvt. Ltd.
