import type { Metadata } from "next";
export const metadata: Metadata = { title: "Shipping Policy" };
export default function ShippingPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-16"><div className="max-w-3xl mx-auto px-4 text-center"><h1 className="text-4xl font-black">Shipping Policy</h1></div></section>
      <section className="py-16 bg-white"><div className="max-w-3xl mx-auto px-4">
        {[{h:"Order Fulfilment",b:"Raahi Zeera products are distributed through our authorized distributor and retailer network. Direct-to-consumer shipping is not currently available for individual bottles."},
        {h:"Business Orders",b:"For bulk/wholesale orders (distributors and retailers), shipping is arranged through our logistics partners. Delivery timelines are 3–7 business days depending on location after order confirmation."},
        {h:"Delivery Areas",b:"We currently deliver across 28 states in India. For remote areas, additional delivery time of 2–3 days may apply. Check with your regional distributor for specific coverage."},
        {h:"Shipping Costs",b:"Shipping costs for business orders are calculated based on order volume, weight, and destination. Free shipping is available for orders above minimum threshold quantities as communicated by your account manager."},
        {h:"Damaged in Transit",b:"If goods arrive damaged, report within 24 hours with photographs to logistics@raahizeera.com. We will arrange replacement or credit note subject to verification."}
        ].map(s=>(
          <div key={s.h} className="mb-8"><h2 className="text-xl font-black text-[#1B5E20] mb-3">{s.h}</h2><p className="text-[#555] leading-relaxed">{s.b}</p></div>
        ))}
      </div></section>
    </div>
  );
}
