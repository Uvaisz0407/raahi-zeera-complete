"use server";

import { prisma } from "@/lib/prisma";
import {
  contactSchema,
  distributorApplicationSchema,
  retailerApplicationSchema,
  careerApplicationSchema,
  newsletterSchema,
} from "@/lib/validations";
import {
  sendContactNotification,
  sendDistributorNotification,
  sendRetailerNotification,
  sendCareerNotification,
} from "@/lib/email";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/lib/validations";

export async function submitContactForm(formData: unknown) {
  const parsed = contactSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: "Invalid form data" };
  }

  try {
    await prisma.contactLead.create({ data: parsed.data });
    await sendContactNotification(parsed.data);
    return { success: true, message: "Message sent successfully!" };
  } catch {
    return { success: false, error: "Failed to send message" };
  }
}

export async function submitDistributorApplication(formData: unknown) {
  const parsed = distributorApplicationSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: "Invalid form data" };
  }

  try {
    await prisma.distributorLead.create({ data: parsed.data });
    await sendDistributorNotification(parsed.data);
    return { success: true, message: "Application submitted successfully!" };
  } catch {
    return { success: false, error: "Failed to submit application" };
  }
}

export async function submitRetailerApplication(formData: unknown) {
  const parsed = retailerApplicationSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: "Invalid form data" };
  }

  try {
    await prisma.retailLead.create({ data: parsed.data });
    await sendRetailerNotification(parsed.data);
    return { success: true, message: "Application submitted successfully!" };
  } catch {
    return { success: false, error: "Failed to submit application" };
  }
}

export async function submitCareerApplication(formData: unknown) {
  const parsed = careerApplicationSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: "Invalid form data" };
  }

  try {
    await prisma.careerApplication.create({ data: parsed.data });
    await sendCareerNotification(parsed.data);
    return { success: true, message: "Application submitted!" };
  } catch {
    return { success: false, error: "Failed to submit application" };
  }
}

export async function subscribeNewsletter(formData: unknown) {
  const parsed = newsletterSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: "Invalid email" };
  }

  try {
    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.data.email },
      update: { isActive: true },
      create: { email: parsed.data.email },
    });
    return { success: true, message: "Subscribed successfully!" };
  } catch {
    return { success: false, error: "Failed to subscribe" };
  }
}

export async function registerUser(formData: unknown) {
  const parsed = registerSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  try {
    const existing = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });

    if (existing) {
      return { success: false, error: "Email already registered" };
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 12);

    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        password: hashedPassword,
        role: (parsed.data.role as "DISTRIBUTOR" | "RETAILER" | "USER") || "USER",
      },
    });

    if (user.role === "DISTRIBUTOR") {
      await prisma.distributor.create({
        data: {
          userId: user.id,
          companyName: parsed.data.name,
          phone: "",
        },
      });
    } else if (user.role === "RETAILER") {
      await prisma.retailer.create({
        data: {
          userId: user.id,
          shopName: parsed.data.name,
          phone: "",
        },
      });
    }

    return { success: true, message: "Account created successfully!" };
  } catch {
    return { success: false, error: "Registration failed" };
  }
}

export async function getProducts(featured?: boolean) {
  return prisma.product.findMany({
    where: {
      isActive: true,
      ...(featured ? { isFeatured: true } : {}),
    },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getBlogs(limit?: number) {
  return prisma.blog.findMany({
    where: { isPublished: true },
    include: { category: true },
    orderBy: { publishedAt: "desc" },
    ...(limit ? { take: limit } : {}),
  });
}

export async function getTestimonials() {
  return prisma.testimonial.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getGallery() {
  return prisma.gallery.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
}

export async function getFAQs() {
  return prisma.fAQ.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
}

export async function getCareers() {
  return prisma.career.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });
}
