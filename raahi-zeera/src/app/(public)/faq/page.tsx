import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Raahi Zeera — products, distributorship, and more.",
};

const FAQS = [
  { q: "What is Raahi Zeera?", a: "Raahi Zeera is a premium jeera-based carbonated soft drink made from authentic cumin seeds, natural lemon extract, mint, and mineral water. It's a modern take on India's beloved traditional zeera soda.", cat: "Product" },
  { q: "Is Raahi Zeera natural and healthy?", a: "Yes! Raahi Zeera is made from natural ingredients with no artificial colors, no artificial preservatives, and no high-fructose corn syrup. Jeera (cumin) has been used in Ayurvedic medicine for its digestive benefits for centuries.", cat: "Product" },
  { q: "Where can I buy Raahi Zeera?", a: "Raahi Zeera is available at premium retail stores, supermarkets, and quick-service restaurants across India. Use our store locator on the website to find the nearest outlet.", cat: "Purchase" },
  { q: "What sizes does Raahi Zeera come in?", a: "Raahi Zeera is available in 250ml, 500ml, 1 Litre, and 2 Litre PET bottles to suit every occasion.", cat: "Product" },
  { q: "How do I become a distributor?", a: "Fill out the distributor application form on our Distributors page. Our team will review your application and get back to you within 48 hours to discuss territory and terms.", cat: "Business" },
  { q: "What is the minimum order for retail stocking?", a: "Minimum retail order is 1 case (24 bottles of 500ml). We work with distributors in your area to ensure smooth supply and credit terms.", cat: "Business" },
  { q: "Does Raahi Zeera have caffeine?", a: "No, Raahi Zeera is completely caffeine-free. It's a great alternative to colas and energy drinks for those looking to reduce caffeine intake.", cat: "Product" },
  { q: "How should Raahi Zeera be stored?", a: "Store in a cool, dry place away from direct sunlight. Best served chilled at 4–6°C. Once opened, consume within the day.", cat: "Product" },
  { q: "What is the shelf life of Raahi Zeera?", a: "Raahi Zeera has a shelf life of 9 months from the date of manufacture when stored properly. Check the expiry date printed on the bottle.", cat: "Product" },
  { q: "How do I track my distributor application status?", a: "After submitting the application, you will receive an acknowledgement email. Log in to your distributor portal account to check application status and updates.", cat: "Business" },
];

const CATS = ["All", "Product", "Purchase", "Business"];

export default function FAQPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">Help Center</p>
          <h1 className="text-5xl font-black mb-6">Frequently Asked Questions</h1>
          <p className="text-green-100 text-lg">Everything you need to know about Raahi Zeera</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATS.map(c => (
              <button key={c} className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${c === "All" ? "bg-[#1B5E20] text-white" : "bg-[#F1F8E9] text-[#1B5E20] hover:bg-[#C8E6C9]"}`}>{c}</button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <details key={i} className="group border border-green-100 rounded-2xl overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-[#F1F8E9] transition-colors list-none">
                  <div className="flex items-start gap-3">
                    <span className="px-2 py-0.5 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold rounded-full mt-0.5 flex-shrink-0">{faq.cat}</span>
                    <h3 className="font-bold text-[#1B5E20] pr-4">{faq.q}</h3>
                  </div>
                  <span className="text-[#4CAF50] font-black text-xl flex-shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-5 pt-2">
                  <p className="text-[#555] text-sm leading-relaxed pl-14">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 bg-[#F1F8E9] rounded-3xl p-8 text-center">
            <h3 className="text-xl font-black text-[#1B5E20] mb-3">Still have questions?</h3>
            <p className="text-[#666] mb-5">Our support team is here to help Monday–Saturday, 10AM–6PM IST</p>
            <a href="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-bold rounded-full hover:scale-105 transition-transform">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
