import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore the visual journey of Raahi Zeera — events, products, and brand moments.",
};

const GALLERY_ITEMS = [
  { id: 1, title: "Product Launch Event", category: "Events", color: "from-[#1B5E20] to-[#2E7D32]", emoji: "🎉" },
  { id: 2, title: "Chilled & Fresh", category: "Product", color: "from-[#0D47A1] to-[#1565C0]", emoji: "🧊" },
  { id: 3, title: "Farm Sourcing", category: "Ingredients", color: "from-[#5D4037] to-[#795548]", emoji: "🌾" },
  { id: 4, title: "Premium Packaging", category: "Product", color: "from-[#2E7D32] to-[#388E3C]", emoji: "✨" },
  { id: 5, title: "Festival Season", category: "Events", color: "from-[#F57F17] to-[#F9A825]", emoji: "🎊" },
  { id: 6, title: "Factory Floor", category: "Manufacturing", color: "from-[#37474F] to-[#546E7A]", emoji: "🏭" },
  { id: 7, title: "Summer Vibes", category: "Marketing", color: "from-[#E65100] to-[#F4511E]", emoji: "☀️" },
  { id: 8, title: "Street Activation", category: "Events", color: "from-[#6A1B9A] to-[#7B1FA2]", emoji: "🛒" },
  { id: 9, title: "Lemon Harvest", category: "Ingredients", color: "from-[#558B2F] to-[#689F38]", emoji: "🍋" },
];

const CATEGORIES = ["All", "Events", "Product", "Ingredients", "Manufacturing", "Marketing"];

export default function GalleryPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-20 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {[200, 400, 600].map((s, i) => (
            <div key={i} className="absolute rounded-full border border-white" style={{ width: s, height: s, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
          ))}
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">Visual Journey</p>
          <h1 className="text-5xl sm:text-6xl font-black mb-6">Our Gallery</h1>
          <p className="text-green-100 text-lg">Moments, memories and the making of India's favourite zeera drink</p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="bg-white border-b border-gray-100 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 py-4 overflow-x-auto">
          {CATEGORIES.map(cat => (
            <button key={cat} className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold transition-all ${cat === "All" ? "bg-[#1B5E20] text-white" : "bg-[#F1F8E9] text-[#1B5E20] hover:bg-[#C8E6C9]"}`}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {GALLERY_ITEMS.map((item, i) => (
              <div key={item.id} className={`break-inside-avoid rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer ${i % 3 === 1 ? "h-72" : "h-56"}`}>
                <div className={`w-full h-full bg-gradient-to-br ${item.color} flex flex-col items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  <span className="text-7xl mb-3 group-hover:scale-125 transition-transform duration-300">{item.emoji}</span>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-bold">{item.title}</p>
                    <p className="text-white/70 text-xs">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
