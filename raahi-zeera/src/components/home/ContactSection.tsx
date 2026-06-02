"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { submitContactForm } from "@/actions";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", subject: "", message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await submitContactForm(formData);
    setStatus(result.success ? "success" : "error");
    if (result.success) setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-3">Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20]">Contact Us</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="bg-[#F1F8E9] rounded-3xl p-8"
          >
            {status === "success" ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-black text-[#1B5E20] mb-2">Message Sent!</h3>
                <p className="text-[#555]">We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 px-6 py-2 bg-[#4CAF50] text-white rounded-full font-semibold"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { field: "name", label: "Full Name", type: "text" },
                    { field: "phone", label: "Phone", type: "tel" },
                  ].map(({ field, label, type }) => (
                    <div key={field}>
                      <label className="block text-xs font-bold text-[#1B5E20] mb-1">{label}</label>
                      <input
                        type={type}
                        value={formData[field as keyof typeof formData]}
                        onChange={e => setFormData(p => ({ ...p, [field]: e.target.value }))}
                        className="w-full bg-white border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] transition-colors"
                        required={field === "name"}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B5E20] mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    className="w-full bg-white border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B5E20] mb-1">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={e => setFormData(p => ({ ...p, subject: e.target.value }))}
                    className="w-full bg-white border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B5E20] mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                    className="w-full bg-white border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-3 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-bold rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {status === "loading" ? "Sending..." : (<><Send className="w-4 h-4" /> Send Message</>)}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {[
              { Icon: MapPin, title: "Our Office", content: "Raahi Zeera Beverages Pvt. Ltd.\nNew Delhi, India 110001" },
              { Icon: Phone, title: "Call Us", content: "+91 98765 43210\n+91 11 2345 6789" },
              { Icon: Mail, title: "Email Us", content: "hello@raahizeera.com\nsupport@raahizeera.com" },
            ].map(({ Icon, title, content }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="flex gap-4 p-5 bg-[#F1F8E9] rounded-2xl hover:bg-[#E8F5E9] transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#4CAF50] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1B5E20] mb-1">{title}</h3>
                  <p className="text-[#555] text-sm whitespace-pre-line">{content}</p>
                </div>
              </motion.div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-2xl bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] h-48 flex items-center justify-center border border-green-200">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-[#4CAF50] mx-auto mb-2" />
                <p className="text-[#2E7D32] text-sm font-semibold">New Delhi, India</p>
                <p className="text-xs text-[#888]">Google Maps integration ready</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
