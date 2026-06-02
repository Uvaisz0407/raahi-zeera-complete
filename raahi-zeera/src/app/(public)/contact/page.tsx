import type { Metadata } from "next";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Raahi Zeera. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">We're Here</p>
          <h1 className="text-5xl sm:text-6xl font-black mb-6">Contact Us</h1>
          <p className="text-green-100 text-lg">Questions, partnerships, or just want to say hello — we'd love to hear from you.</p>
        </div>
      </section>
      <ContactSection />
    </div>
  );
}
