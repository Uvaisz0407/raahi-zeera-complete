import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const POSTS: Record<string, { title: string; content: string; category: string; date: string; readTime: string; color: string; emoji: string }> = {
  "health-benefits-jeera": {
    title: "7 Surprising Health Benefits of Jeera You Didn't Know",
    category: "Health", date: "Dec 12, 2024", readTime: "5 min",
    color: "from-[#1B5E20] to-[#2E7D32]", emoji: "🌿",
    content: `Cumin — or jeera — has been a cornerstone of Indian cooking and Ayurvedic medicine for thousands of years. Beyond flavouring your favourite dishes, jeera is packed with health benefits that make Raahi Zeera more than just a refreshing drink.\n\n**1. Aids Digestion**\nJeera stimulates the secretion of digestive enzymes, helping your body break down food more efficiently. That bloated feeling after a heavy meal? A chilled Raahi Zeera can help.\n\n**2. Rich in Antioxidants**\nCumin contains compounds like terpenes, phenols, and flavonoids that neutralise free radicals in the body, supporting long-term cellular health.\n\n**3. May Help Control Blood Sugar**\nSeveral studies suggest that cumin can help improve insulin sensitivity and regulate blood glucose levels, making jeera drinks a smarter choice than high-sugar colas.\n\n**4. Anti-Inflammatory Properties**\nThe active compound cuminaldehyde in jeera has demonstrated anti-inflammatory effects that may help reduce chronic inflammation.\n\n**5. Boosts Immunity**\nJeera is a good source of iron, which is essential for immune function. A single serving of Raahi Zeera contributes to your daily iron intake.\n\n**6. Supports Weight Management**\nResearch has shown that cumin consumption can improve metabolic rate and reduce body fat percentage when consumed regularly.\n\n**7. Improves Hydration**\nThe electrolyte-friendly composition of jeera water makes it an excellent hydration drink, especially during India's hot summers.\n\nAt Raahi Zeera, we've combined these ancient benefits with the refreshing experience of carbonation, creating a drink that's both delicious and beneficial.`,
  },
  "story-of-zeera-soda": {
    title: "The Story of Zeera Soda: From Street Carts to Premium Brands",
    category: "Brand Story", date: "Nov 28, 2024", readTime: "7 min",
    color: "from-[#5D4037] to-[#795548]", emoji: "📖",
    content: `Walk through Old Delhi's Chandni Chowk on a summer afternoon and you'll find them — street vendors with large clay pots filled with fizzy jeera water, serving paper cups to sweaty, grateful customers for just a few rupees.\n\nThis is the humble origin of India's most beloved local beverage: zeera soda.\n\n**A Thousand-Year Tradition**\nThe combination of cumin and water has been part of Indian culinary tradition for millennia. Ancient Ayurvedic texts describe jeera water as a digestive tonic, particularly beneficial after heavy meals.\n\nStreet vendors in North India began carbonating this concoction sometime in the early 20th century, creating the fizzy, spiced drink that generations of Indians grew up with.\n\n**The Premium Opportunity**\nFor decades, zeera soda remained a street-food staple — affordable, informal, inconsistent. No two vendors made it the same way. Quality control was non-existent.\n\nThis created an enormous white space: a beloved product with massive demand but zero premium players.\n\n**Raahi Zeera Enters**\nFounded in 2023, Raahi Zeera set out to do what no one had done before: take this beloved street drink and elevate it into a premium, consistent, nationally available product — without losing the soul of the original.\n\nWe spent months perfecting the recipe, sourcing cumin from Rajasthan's finest farms, and developing packaging that reflects the product's heritage while signalling its premium positioning.\n\nThe result? A drink that tastes like a memory — but better.`,
  },
};

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.content.slice(0, 160) };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) notFound();

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className={`bg-gradient-to-br ${post.color} text-white py-20`}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <span className="px-4 py-1.5 bg-white/20 rounded-full text-sm font-bold">{post.category}</span>
          <h1 className="text-3xl sm:text-4xl font-black mt-5 mb-5 leading-tight">{post.title}</h1>
          <div className="flex items-center justify-center gap-4 text-white/70 text-sm">
            <span>{post.date}</span><span>•</span><span>{post.readTime} read</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="prose prose-green max-w-none">
          {post.content.split("\n\n").map((para, i) => {
            if (para.startsWith("**") && para.includes("**")) {
              const parts = para.split("**");
              return (
                <p key={i} className="text-[#555] leading-relaxed mb-5">
                  <strong className="text-[#1B5E20] font-black">{parts[1]}</strong>{parts[2]}
                </p>
              );
            }
            return <p key={i} className="text-[#555] leading-relaxed mb-5">{para}</p>;
          })}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[#4CAF50] font-bold hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
