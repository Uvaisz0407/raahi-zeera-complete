import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Raahi Zeera — India's premium jeera-based carbonated soft drink brand.",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[300, 500, 700].map((s, i) => (
            <div key={i} className="absolute rounded-full border border-white" style={{ width: s, height: s, top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
          ))}
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">Our Story</p>
          <h1 className="text-5xl sm:text-6xl font-black mb-6">About Raahi Zeera</h1>
          <p className="text-green-100 text-lg leading-relaxed">
            Born from a love for authentic Indian flavors and a vision to bring traditional taste into modern beverages.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#4CAF50] font-bold tracking-widest uppercase text-sm mb-3">Our Mission</p>
              <h2 className="text-4xl font-black text-[#1B5E20] mb-6">Bringing Tradition to Every Sip</h2>
              <p className="text-[#555] leading-relaxed mb-4">
                Raahi Zeera was founded with a singular mission: to preserve and celebrate India's rich heritage of jeera-based beverages while making them accessible to the modern consumer in a premium, carbonated format.
              </p>
              <p className="text-[#555] leading-relaxed mb-4">
                We source the finest cumin seeds from the farms of Rajasthan, combine them with natural lemon and mint extracts, and blend them with pristine mineral water to create a drink that is both refreshing and deeply rooted in Indian tradition.
              </p>
              <p className="text-[#555] leading-relaxed">
                Every bottle of Raahi Zeera is a tribute to the street vendors of India who have been serving jeera soda for generations, now elevated to a national brand with consistent quality and premium packaging.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] rounded-3xl p-10 text-center">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { v: "2023", l: "Founded" },
                  { v: "28+", l: "States" },
                  { v: "500+", l: "Distributors" },
                  { v: "10K+", l: "Retailers" },
                ].map(s => (
                  <div key={s.l} className="bg-white rounded-2xl p-6 shadow-sm">
                    <p className="text-4xl font-black text-[#1B5E20]">{s.v}</p>
                    <p className="text-[#666] text-sm mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F1F8E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-[#1B5E20]">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🌿", title: "Authenticity", desc: "True to traditional Indian recipes" },
              { icon: "⭐", title: "Quality", desc: "Premium ingredients, no compromises" },
              { icon: "🌱", title: "Sustainability", desc: "Eco-friendly practices throughout" },
              { icon: "🤝", title: "Community", desc: "Supporting local farmers & partners" },
            ].map(v => (
              <div key={v.title} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-black text-[#1B5E20] text-lg mb-2">{v.title}</h3>
                <p className="text-[#666] text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-[#1B5E20]">Leadership Team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { name: "Arjun Sharma", role: "Founder & CEO", bg: "from-[#1B5E20] to-[#2E7D32]" },
              { name: "Priya Patel", role: "Co-Founder & COO", bg: "from-[#4CAF50] to-[#66BB6A]" },
              { name: "Vikram Singh", role: "Head of Sales", bg: "from-[#2E7D32] to-[#388E3C]" },
            ].map(m => (
              <div key={m.name} className="text-center">
                <div className={`w-28 h-28 rounded-full bg-gradient-to-br ${m.bg} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <span className="text-white font-black text-2xl">{m.name.split(" ").map(n => n[0]).join("")}</span>
                </div>
                <h3 className="font-black text-[#1B5E20] text-lg">{m.name}</h3>
                <p className="text-[#666] text-sm">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
