import type { Metadata } from "next";
import DistributorForm from "@/components/forms/DistributorForm";

export const metadata: Metadata = {
  title: "Become a Distributor",
  description: "Join Raahi Zeera's distributor network. Exclusive territory rights, premium margins, and full marketing support.",
};

const BENEFITS = [
  { icon: "🗺️", title: "Exclusive Territory", desc: "Get exclusive rights to distribute in your region with no competition from other Raahi distributors." },
  { icon: "💰", title: "Attractive Margins", desc: "Earn up to 25% margins on every case sold, with additional incentives for high performers." },
  { icon: "📦", title: "Marketing Support", desc: "Full suite of marketing materials, digital assets, and co-branded promotional support." },
  { icon: "🎓", title: "Training Program", desc: "Comprehensive onboarding, sales training, and ongoing business development support." },
  { icon: "📈", title: "High Growth Brand", desc: "Be part of India's fastest-growing premium beverages segment with built-in demand." },
  { icon: "🤝", title: "Dedicated Manager", desc: "A dedicated account manager available to help you grow your business every step." },
];

const STEPS = [
  { step: "01", title: "Apply Online", desc: "Fill out the distributor application form with your business details." },
  { step: "02", title: "Review & Call", desc: "Our team reviews your application and schedules a discovery call." },
  { step: "03", title: "Territory Allocation", desc: "We map and confirm your exclusive distribution territory." },
  { step: "04", title: "Onboarding", desc: "Sign agreements, complete training, and receive your first stock." },
];

export default function DistributorsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#388E3C] text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[300, 500, 700].map((s, i) => (
            <div key={i} className="absolute rounded-full border border-white" style={{ width: s, height: s, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
          ))}
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">Business Opportunity</p>
          <h1 className="text-5xl sm:text-6xl font-black mb-6">Become a Distributor</h1>
          <p className="text-green-100 text-xl leading-relaxed mb-8">
            Partner with India's most exciting beverage brand. Build a profitable business with Raahi Zeera's proven distribution model.
          </p>
          <div className="flex justify-center gap-8">
            {[{ v: "500+", l: "Distributors" }, { v: "28", l: "States" }, { v: "25%", l: "Avg Margin" }].map(s => (
              <div key={s.l} className="text-center">
                <p className="text-3xl font-black">{s.v}</p>
                <p className="text-green-200 text-sm">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-[#1B5E20]">Why Distribute Raahi Zeera?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map(b => (
              <div key={b.title} className="p-6 bg-[#F1F8E9] rounded-2xl hover:bg-[#E8F5E9] transition-colors border border-green-100">
                <div className="text-4xl mb-4">{b.icon}</div>
                <h3 className="font-black text-[#1B5E20] text-lg mb-2">{b.title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-[#F1F8E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-[#1B5E20]">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="absolute top-8 left-[12%] right-[12%] h-0.5 bg-[#C8E6C9] hidden lg:block" />
            {STEPS.map(s => (
              <div key={s.step} className="relative text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                  <span className="text-white font-black text-lg">{s.step}</span>
                </div>
                <h3 className="font-black text-[#1B5E20] mb-2">{s.title}</h3>
                <p className="text-[#666] text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-[#1B5E20]">Apply Now</h2>
            <p className="text-[#666] mt-3">Fill out the form and our team will get back to you within 48 hours</p>
          </div>
          <DistributorForm />
        </div>
      </section>
    </div>
  );
}
