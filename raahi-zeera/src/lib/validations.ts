import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["DISTRIBUTOR", "RETAILER", "USER"]).optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const distributorApplicationSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone number required"),
  company: z.string().min(2, "Company name is required"),
  territory: z.string().min(2, "Territory is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  experience: z.string().optional(),
  investment: z.string().optional(),
  message: z.string().optional(),
});

export const retailerApplicationSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone number required"),
  shopName: z.string().min(2, "Shop name is required"),
  shopType: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  address: z.string().optional(),
  message: z.string().optional(),
});

export const careerApplicationSchema = z.object({
  careerId: z.string(),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone number required"),
  coverLetter: z.string().optional(),
});

export const newsletterSchema = z.object({
  email: z.string().email("Invalid email"),
});

export const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().optional(),
  price: z.number().optional(),
  volume: z.string().optional(),
  sku: z.string().optional(),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  categoryId: z.string().optional(),
});

export const blogSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().min(2, "Slug is required"),
  excerpt: z.string().optional(),
  content: z.string().min(10, "Content is required"),
  tags: z.array(z.string()).optional(),
  isPublished: z.boolean().default(false),
  categoryId: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type DistributorApplicationInput = z.infer<typeof distributorApplicationSchema>;
export type RetailerApplicationInput = z.infer<typeof retailerApplicationSchema>;
export type CareerApplicationInput = z.infer<typeof careerApplicationSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
