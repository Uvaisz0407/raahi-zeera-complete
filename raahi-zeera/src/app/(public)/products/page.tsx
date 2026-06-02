import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore Raahi Zeera's range of premium jeera-based carbonated soft drinks.",
};

const PRODUCTS = [
  { name: "Raahi Zeera Original 250ml", desc: "Classic jeera taste in perfect single-serve size", price: "₹20", volume: "250ml", sku: "RZ-250" },
  { name: "Raahi Zeera Original 500ml", desc: "Best seller — perfect for on-the-go refreshment", price: "₹35", volume: "500ml", sku: "RZ-500", featured: true },
  { name: "Raahi Zeera Lemon 500ml", desc: "Extra lemony twist on our classic jeera formula", price: "₹38", volume: "500ml", sku: "RZ-L500" },
  { name: "Raahi Zeera 1 Litre", desc: "Share the refreshment with family and friends", price: "₹60", volume: "1L", sku: "RZ-1L" },
  { name: "Raahi Zeera Family Pack 2L", desc: "The ultimate family size for celebrations", price: "₹99", volume: "2L", sku: "RZ-2L" },
  { name: "Raahi Zeera Mint 500ml", desc: "Refreshing mint-jeera blend for ultimate cooling", price: "₹40", volume: "500ml", sku: "RZ-M500" },
];

function BottleSVG() {
  return (
    <svg viewBox="0 0 100 250" className="w-24 h-auto mx-auto drop-shadow-lg" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="0" width="20" height="10" rx="3" fill="#1B5E20" />
      <rect x="38" y="8" width="24" height="7" rx="2" fill="#2E7D32" />
      <path d="M38,15 C38,15 34,22 32,32 L68,32 C66,22 62,15 62,15 Z" fill="url(#pbg)" />
      <path d="M32,32 C27,37 22,45 21,55 L79,55 C78,45 73,37 68,32 Z" fill="url(#pbg)" />
      <rect x="21" y="55" width="58" height="155" rx="1" fill="url(#pbg)" />
      <rect x="24" y="70" width="52" height="105" rx="2" fill="white" opacity="0.9" />
      <text x="50" y="120" fontFamily="serif" fontWeight="900" fontSize="26" fill="#1B5E20" textAnchor="middle">R</text>
      <text x="50" y="137" fontFamily="sans-serif" fontWeight="700" fontSize="7" fill="#1B5E20" textAnchor="middle">Raahi Zeera</text>
      <path d="M27,65 Q30,110 29,205" stroke="white" strokeWidth="2" opacity="0.2" fill="none" strokeLinecap="round" />
      <defs>
        <linearGradient id="pbg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A5D6A7" />
          <stop offset="50%" stopColor="#E8F5E9" />
          <stop offset="100%" stopColor="#81C784" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function ProductsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">Our Range</p>
          <h1 className="text-5xl sm:text-6xl font-black mb-6">Our Products</h1>
          <p className="text-green-100 text-lg">Premium jeera beverages for every occasion</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map(p => (
              <div key={p.sku} className={`relative rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow ${p.featured ? "ring-2 ring-[#4CAF50]" : ""}`}>
                {p.featured && (
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-[#4CAF50] text-white text-xs font-black rounded-full">⭐ Best Seller</div>
                )}
                <div className="bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] py-10">
                  <BottleSVG />
                </div>
                <div className="p-6 bg-white">
                  <p className="text-xs text-[#888] font-semibold mb-1">SKU: {p.sku}</p>
                  <h3 className="font-black text-[#1B5E20] text-xl mb-2">{p.name}</h3>
                  <p className="text-[#666] text-sm mb-4">{p.desc}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-black text-[#1B5E20]">{p.price}</span>
                      <span className="text-xs text-[#888] ml-1">{p.volume}</span>
                    </div>
                    <button className="px-4 py-2 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white text-sm font-bold rounded-full hover:scale-105 transition-transform">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients */}
      <section className="py-20 bg-[#F1F8E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black text-[#1B5E20] mb-12">What's Inside?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { icon: "🌰", name: "Premium Jeera", desc: "Sourced from Rajasthan farms" },
              { icon: "🍋", name: "Natural Lemon", desc: "Fresh lemon concentrate" },
              { icon: "🌿", name: "Mint Extract", desc: "Pure peppermint essence" },
              { icon: "💧", name: "Mineral Water", desc: "Purified & carbonated" },
            ].map(ing => (
              <div key={ing.name} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-4xl mb-3">{ing.icon}</div>
                <h3 className="font-black text-[#1B5E20] mb-1">{ing.name}</h3>
                <p className="text-xs text-[#888]">{ing.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
