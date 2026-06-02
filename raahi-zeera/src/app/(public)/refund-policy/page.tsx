import type { Metadata } from "next";
export const metadata: Metadata = { title: "Refund Policy" };
export default function RefundPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-16"><div className="max-w-3xl mx-auto px-4 text-center"><h1 className="text-4xl font-black">Refund Policy</h1></div></section>
      <section className="py-16 bg-white"><div className="max-w-3xl mx-auto px-4">
        {[{h:"Eligibility for Refunds",b:"Refunds are applicable for: (1) products that are damaged upon delivery, (2) products with manufacturing defects, (3) incorrect products delivered vs. what was ordered."},
        {h:"Non-Refundable Items",b:"Products that have been consumed, opened, or whose seals are broken are not eligible for refunds. Products damaged due to improper storage after delivery are not covered."},
        {h:"Refund Process",b:"To initiate a refund, contact support@raahizeera.com within 48 hours of delivery with order details and photographic evidence of the issue. Our team will respond within 2 business days."},
        {h:"Refund Timeline",b:"Approved refunds are processed within 7–10 business days. For business accounts, credit notes may be issued against future orders as an alternative to cash refunds."},
        {h:"Replacement Policy",b:"In most cases, we prefer to replace damaged or defective goods rather than issue a cash refund, subject to stock availability. The replacement will be delivered in the next scheduled delivery cycle."}
        ].map(s=>(
          <div key={s.h} className="mb-8"><h2 className="text-xl font-black text-[#1B5E20] mb-3">{s.h}</h2><p className="text-[#555] leading-relaxed">{s.b}</p></div>
        ))}
      </div></section>
    </div>
  );
}
