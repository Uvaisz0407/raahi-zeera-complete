import type { Metadata } from "next";
import RetailerForm from "@/components/forms/RetailerForm";

export const metadata: Metadata = {
  title: "Become a Retailer",
  description: "Stock Raahi Zeera at your store. Premium margins, marketing support, and dedicated retail partner program.",
};

export default function RetailersPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#388E3C] text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[300, 500].map((s, i) => (<div key={i} className="absolute rounded-full border border-white" style={{ width: s, height: s, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />))}
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">Retail Partner Program</p>
          <h1 className="text-5xl sm:text-6xl font-black mb-6">Become a Retailer</h1>
          <p className="text-green-100 text-xl">Stock Raahi Zeera and watch it fly off your shelves. Premium product, premium profits.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: "🏪", title: "Easy Stocking", desc: "Minimum order quantities suited for all store sizes." },
              { icon: "💸", title: "Good Margins", desc: "Competitive retailer margins with on-time credit notes." },
              { icon: "📣", title: "POS Materials", desc: "Free standees, shelf tags, and display materials." },
              { icon: "📞", title: "Retail Support", desc: "Dedicated support line for all retailer queries." },
            ].map(b => (
              <div key={b.title} className="bg-[#F1F8E9] rounded-2xl p-6 text-center hover:bg-[#E8F5E9] transition-colors">
                <div className="text-4xl mb-3">{b.icon}</div>
                <h3 className="font-black text-[#1B5E20] mb-1">{b.title}</h3>
                <p className="text-[#666] text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-black text-[#1B5E20] text-center mb-10">Register Your Store</h2>
            <RetailerForm />
          </div>
        </div>
      </section>
    </div>
  );
}
