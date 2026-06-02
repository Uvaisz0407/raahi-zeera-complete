import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const PRODUCTS: Record<string, {
  name: string; desc: string; price: string; volume: string; sku: string;
  longDesc: string; ingredients: string[]; nutrition: { label: string; value: string }[];
}> = {
  "raahi-zeera-250ml": {
    name: "Raahi Zeera Original 250ml", price: "₹20", volume: "250ml", sku: "RZ-250",
    desc: "Perfect single-serve size. Classic authentic jeera taste in a convenient bottle.",
    longDesc: "The 250ml Raahi Zeera is your perfect companion for a quick, refreshing break. Crafted from premium Rajasthani cumin seeds, natural lemon concentrate, and pure mineral water, this small but mighty bottle delivers the full Raahi Zeera experience in a pocket-friendly size. Ideal for lunchboxes, office desks, or an afternoon pick-me-up.",
    ingredients: ["Carbonated Water", "Sugar", "Cumin Extract (Jeera)", "Lemon Concentrate", "Salt", "Spice Mix", "Citric Acid", "Natural Flavours"],
    nutrition: [{ label: "Energy", value: "45 kcal" }, { label: "Carbohydrates", value: "11g" }, { label: "Sugars", value: "10g" }, { label: "Sodium", value: "30mg" }, { label: "Iron", value: "2% DV" }],
  },
  "raahi-zeera-500ml": {
    name: "Raahi Zeera Original 500ml", price: "₹35", volume: "500ml", sku: "RZ-500",
    desc: "Our best seller. Perfect for on-the-go refreshment with the full jeera experience.",
    longDesc: "India's favourite size — the 500ml Raahi Zeera is the ultimate grab-and-go refreshment. Best served ice-cold, this bottle gives you the perfect amount of authentic jeera goodness to keep you refreshed through the day. It's the drink that's trusted by millions of Indians for its consistent taste and premium quality.",
    ingredients: ["Carbonated Water", "Sugar", "Cumin Extract (Jeera)", "Lemon Concentrate", "Salt", "Spice Mix", "Citric Acid", "Natural Flavours"],
    nutrition: [{ label: "Energy", value: "90 kcal" }, { label: "Carbohydrates", value: "22g" }, { label: "Sugars", value: "20g" }, { label: "Sodium", value: "60mg" }, { label: "Iron", value: "4% DV" }],
  },
  "raahi-zeera-1l": {
    name: "Raahi Zeera 1 Litre", price: "₹60", volume: "1L", sku: "RZ-1L",
    desc: "Share the refreshment. Perfect for family meals and gatherings.",
    longDesc: "The 1 Litre Raahi Zeera is made for sharing. Whether it's a family dinner, a get-together with friends, or a long road trip, this generous bottle ensures everyone gets their fill of authentic jeera refreshment. Pour it over ice for the ultimate experience.",
    ingredients: ["Carbonated Water", "Sugar", "Cumin Extract (Jeera)", "Lemon Concentrate", "Salt", "Spice Mix", "Citric Acid", "Natural Flavours"],
    nutrition: [{ label: "Energy", value: "180 kcal" }, { label: "Carbohydrates", value: "44g" }, { label: "Sugars", value: "40g" }, { label: "Sodium", value: "120mg" }, { label: "Iron", value: "8% DV" }],
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS[slug];
  if (!product) return { title: "Product Not Found" };
  return { title: product.name, description: product.desc };
}

function BottleSVG() {
  return (
    <svg viewBox="0 0 200 480" className="w-48 h-auto drop-shadow-2xl mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="82" y="0" width="36" height="20" rx="6" fill="#1B5E20" />
      <rect x="78" y="16" width="44" height="14" rx="4" fill="#2E7D32" />
      <path d="M78,30 C78,30 70,45 66,65 L134,65 C130,45 122,30 122,30 Z" fill="url(#pd1)" />
      <path d="M66,65 C55,75 45,90 42,110 L158,110 C155,90 145,75 134,65 Z" fill="url(#pd1)" />
      <rect x="42" y="110" width="116" height="290" rx="2" fill="url(#pd1)" />
      <path d="M42,400 Q100,430 158,400 L158,410 Q100,440 42,410 Z" fill="#4CAF50" />
      <rect x="46" y="120" width="108" height="275" rx="2" fill="url(#pdliq)" opacity="0.6" />
      <rect x="50" y="155" width="100" height="185" rx="4" fill="white" opacity="0.93" />
      <text x="100" y="235" fontFamily="serif" fontWeight="900" fontSize="52" fill="#1B5E20" textAnchor="middle">R</text>
      <text x="100" y="262" fontFamily="sans-serif" fontWeight="800" fontSize="14" fill="#1B5E20" textAnchor="middle">Raahi</text>
      <text x="100" y="278" fontFamily="sans-serif" fontWeight="600" fontSize="9" fill="#4CAF50" textAnchor="middle" letterSpacing="4">ZEERA</text>
      <text x="100" y="295" fontFamily="sans-serif" fontSize="7" fill="#888" textAnchor="middle">Premium Jeera Drink</text>
      <path d="M55,120 Q60,200 58,380" stroke="white" strokeWidth="4" opacity="0.2" fill="none" strokeLinecap="round" />
      <defs>
        <linearGradient id="pd1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A5D6A7" /><stop offset="50%" stopColor="#E8F5E9" /><stop offset="100%" stopColor="#81C784" />
        </linearGradient>
        <linearGradient id="pdliq" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF9C4" stopOpacity="0.9" /><stop offset="100%" stopColor="#F9A825" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS[slug];
  if (!product) notFound();

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-[#F1F8E9] py-3 border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-sm">
          <Link href="/" className="text-[#4CAF50] hover:underline">Home</Link>
          <span className="text-gray-300">/</span>
          <Link href="/products" className="text-[#4CAF50] hover:underline">Products</Link>
          <span className="text-gray-300">/</span>
          <span className="text-[#1B5E20] font-semibold">{product.name}</span>
        </div>
      </div>

      {/* Product Hero */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-72 h-72 bg-[#4CAF50]/10 rounded-full blur-3xl" />
              </div>
              <div className="relative bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] rounded-3xl py-16 px-8 flex items-center justify-center">
                <BottleSVG />
              </div>
            </div>

            {/* Info */}
            <div>
              <span className="inline-block px-4 py-1.5 bg-[#E8F5E9] text-[#1B5E20] text-xs font-bold rounded-full mb-4">SKU: {product.sku}</span>
              <h1 className="text-4xl font-black text-[#1B5E20] mb-3">{product.name}</h1>
              <div className="text-3xl font-black text-[#4CAF50] mb-4">{product.price} <span className="text-lg font-semibold text-gray-400">/ {product.volume}</span></div>
              <p className="text-[#555] text-lg leading-relaxed mb-6">{product.longDesc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {["No Artificial Colors", "No Preservatives", "Carbonated", "Authentic Jeera"].map(t => (
                  <span key={t} className="px-3 py-1 bg-[#F1F8E9] border border-green-200 text-[#2E7D32] text-xs font-semibold rounded-full">✓ {t}</span>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-3 mb-8">
                <Link href="/distributors" className="px-8 py-3.5 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-black rounded-full hover:scale-105 transition-transform shadow-lg">
                  Order via Distributor
                </Link>
                <Link href="/retailers" className="px-8 py-3.5 border-2 border-[#2E7D32] text-[#1B5E20] font-bold rounded-full hover:bg-[#2E7D32]/10 transition-all">
                  Find Near Me
                </Link>
              </div>

              {/* Meta */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                {[{ label: "Volume", value: product.volume }, { label: "SKU", value: product.sku }, { label: "Shelf Life", value: "9 Months" }].map(m => (
                  <div key={m.label}>
                    <p className="text-xs text-gray-400 mb-0.5">{m.label}</p>
                    <p className="font-bold text-[#1B5E20] text-sm">{m.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients + Nutrition */}
      <section className="py-16 bg-[#F1F8E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Ingredients */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-black text-[#1B5E20] mb-5">🌿 Ingredients</h2>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map(ing => (
                  <span key={ing} className="px-3 py-1.5 bg-[#F1F8E9] text-[#2E7D32] text-sm font-semibold rounded-xl border border-green-100">{ing}</span>
                ))}
              </div>
            </div>
            {/* Nutrition */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-black text-[#1B5E20] mb-5">📊 Nutrition Facts <span className="text-sm font-normal text-gray-400">per {product.volume}</span></h2>
              <div className="space-y-2">
                {product.nutrition.map(n => (
                  <div key={n.label} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-[#555]">{n.label}</span>
                    <span className="text-sm font-bold text-[#1B5E20]">{n.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-[#1B5E20] mb-8">Explore More</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {Object.entries(PRODUCTS).filter(([s]) => s !== slug).map(([s, p]) => (
              <Link key={s} href={`/products/${s}`} className="px-6 py-3 bg-[#F1F8E9] border border-green-100 rounded-full text-sm font-bold text-[#1B5E20] hover:bg-[#C8E6C9] transition-colors">
                {p.name}
              </Link>
            ))}
            <Link href="/products" className="px-6 py-3 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white rounded-full text-sm font-bold hover:scale-105 transition-transform">
              All Products →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
