# Raahi Zeera — Deployment Guide

## Prerequisites
- Node.js 20+
- PostgreSQL database (Neon recommended)
- Cloudinary account
- Resend account
- Vercel account

---

## 1. Clone & Install

```bash
git clone <your-repo>
cd raahi-zeera
npm install
```

---

## 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in all values:

```bash
cp .env.example .env.local
```

### Required Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `AUTH_SECRET` | Random 32+ char string (run `openssl rand -base64 32`) |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Same as CLOUDINARY_CLOUD_NAME |
| `RESEND_API_KEY` | Resend API key |
| `RESEND_FROM_EMAIL` | Verified sender email |
| `ADMIN_EMAIL` | Email to receive admin notifications |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Google Maps API key |
| `NEXT_PUBLIC_APP_URL` | Your production URL |

---

## 3. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed with initial data
npx prisma db seed
```

Default admin credentials after seed:
- Email: `admin@raahizeera.com`  
- Password: `Admin@123456`  
**⚠️ Change this immediately after first login!**

---

## 4. Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 5. Deploy to Vercel

### Via Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

### Via Vercel Dashboard
1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add all environment variables
4. Deploy

### Vercel Settings
- Framework Preset: **Next.js**
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install && npx prisma generate`

---

## 6. Neon PostgreSQL Setup

1. Create account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string to `DATABASE_URL`
4. Run `npx prisma db push` to create tables

---

## 7. Cloudinary Setup

1. Create account at [cloudinary.com](https://cloudinary.com)
2. Go to Dashboard → API Keys
3. Copy Cloud Name, API Key, API Secret to env vars

---

## 8. Resend Email Setup

1. Create account at [resend.com](https://resend.com)
2. Verify your domain
3. Create API key
4. Add to `RESEND_API_KEY`

---

## 9. Post-Deploy Checklist

- [ ] Change admin password
- [ ] Add products via Admin Dashboard
- [ ] Upload gallery images
- [ ] Add testimonials
- [ ] Create blog posts
- [ ] Configure Google Maps API key
- [ ] Set up custom domain
- [ ] Enable Vercel Analytics

---

## Admin Routes

| URL | Description |
|-----|-------------|
| `/admin` | Dashboard |
| `/admin/products` | Product management |
| `/admin/blogs` | Blog management |
| `/admin/gallery` | Gallery management |
| `/admin/testimonials` | Testimonials |
| `/admin/leads` | All business leads |
| `/admin/users` | User management |
| `/distributor` | Distributor portal |
| `/retailer` | Retailer portal |

---

## Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, TypeScript, Tailwind CSS |
| Animations | Framer Motion |
| Forms | React Hook Form + Zod |
| Database | PostgreSQL (Neon) |
| ORM | Prisma |
| Auth | NextAuth v5 (JWT) |
| Storage | Cloudinary |
| Email | Resend |
| Deployment | Vercel |
| SEO | Next.js Metadata API, Sitemap, robots.txt |

