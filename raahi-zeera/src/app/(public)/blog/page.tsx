import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Discover stories, recipes, and insights from the Raahi Zeera team.",
};

const POSTS = [
  { slug: "health-benefits-jeera", title: "7 Surprising Health Benefits of Jeera You Didn't Know", excerpt: "Cumin, or jeera, has been a cornerstone of Indian cooking and Ayurvedic medicine for thousands of years. Here's why it's a superfood in your drink.", category: "Health", date: "Dec 12, 2024", readTime: "5 min", color: "from-[#1B5E20] to-[#2E7D32]", emoji: "🌿" },
  { slug: "story-of-zeera-soda", title: "The Story of Zeera Soda: From Street Carts to Premium Brands", excerpt: "How a humble street beverage evolved into a premium category that's challenging cola giants in the Indian market.", category: "Brand Story", date: "Nov 28, 2024", readTime: "7 min", color: "from-[#5D4037] to-[#795548]", emoji: "📖" },
  { slug: "summer-refreshment-guide", title: "The Ultimate Indian Summer Refreshment Guide", excerpt: "Beat the heat with these authentic Indian drink recipes, featuring Raahi Zeera as the star ingredient.", category: "Lifestyle", date: "Oct 15, 2024", readTime: "4 min", color: "from-[#E65100] to-[#F57C00]", emoji: "☀️" },
  { slug: "distributor-success-story", title: "From Zero to ₹1 Crore: A Distributor's Success Story", excerpt: "Meet Ramesh from Jaipur — how he built a thriving distribution business with Raahi Zeera in just 18 months.", category: "Partner Stories", date: "Sep 20, 2024", readTime: "6 min", color: "from-[#1565C0] to-[#1976D2]", emoji: "💰" },
  { slug: "jeera-vs-cola", title: "Jeera Drinks vs Cola: Why India Is Making the Switch", excerpt: "A deep dive into why millions of Indians are trading sugary colas for authentic jeera-based beverages.", category: "Trends", date: "Aug 10, 2024", readTime: "8 min", color: "from-[#6A1B9A] to-[#7B1FA2]", emoji: "📊" },
  { slug: "rajasthan-jeera-farms", title: "Inside Rajasthan's Jeera Farms: Our Sourcing Journey", excerpt: "We travelled to the cumin fields of Rajasthan to understand what makes our jeera truly premium.", category: "Behind the Scenes", date: "Jul 5, 2024", readTime: "5 min", color: "from-[#558B2F] to-[#689F38]", emoji: "🌾" },
];

const CATEGORIES = ["All", "Health", "Brand Story", "Lifestyle", "Partner Stories", "Trends", "Behind the Scenes"];

export default function BlogPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">Stories & Insights</p>
          <h1 className="text-5xl sm:text-6xl font-black mb-6">The Raahi Blog</h1>
          <p className="text-green-100 text-lg">Flavour, culture, health, and the story behind every bottle</p>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white border-b border-gray-100 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 py-4 overflow-x-auto">
          {CATEGORIES.map(c => (
            <button key={c} className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold transition-all ${c === "All" ? "bg-[#1B5E20] text-white" : "bg-[#F1F8E9] text-[#1B5E20] hover:bg-[#C8E6C9]"}`}>{c}</button>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href={`/blog/${POSTS[0].slug}`} className="block">
            <div className={`rounded-3xl overflow-hidden bg-gradient-to-br ${POSTS[0].color} p-10 sm:p-16 text-white hover:scale-[1.01] transition-transform shadow-xl`}>
              <span className="px-4 py-1.5 bg-white/20 rounded-full text-sm font-bold">{POSTS[0].category}</span>
              <h2 className="text-3xl sm:text-4xl font-black mt-6 mb-4 max-w-2xl">{POSTS[0].title}</h2>
              <p className="text-white/80 text-lg max-w-2xl leading-relaxed mb-6">{POSTS[0].excerpt}</p>
              <div className="flex items-center gap-4 text-white/60 text-sm">
                <span>{POSTS[0].date}</span>
                <span>•</span>
                <span>{POSTS[0].readTime} read</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {POSTS.slice(1).map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 h-full flex flex-col">
                  <div className={`h-40 bg-gradient-to-br ${post.color} flex items-center justify-center text-6xl`}>
                    {post.emoji}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-xs font-bold text-[#4CAF50] uppercase tracking-wider mb-2">{post.category}</span>
                    <h3 className="font-black text-[#1B5E20] text-lg mb-3 group-hover:text-[#4CAF50] transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-[#666] text-sm leading-relaxed flex-1 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center gap-3 mt-4 text-xs text-[#888]">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime} read</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
