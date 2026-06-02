import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const SocialLinks = () => (
  <div className="flex gap-3">
    {[
      { label: "Facebook", icon: "f" },
      { label: "Instagram", icon: "in" },
      { label: "Twitter", icon: "𝕏" },
      { label: "YouTube", icon: "▶" },
    ].map(s => (
      <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-full bg-[#1B5E20] hover:bg-[#4CAF50] flex items-center justify-center transition-colors text-white text-xs font-bold">
        {s.icon}
      </a>
    ))}
  </div>
);

export default function Footer() {
  return (
    <footer className="bg-[#0A2E0A] text-white">
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="fill-[#f0fdf4]">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#81C784] flex items-center justify-center">
                <span className="text-white font-black text-lg">R</span>
              </div>
              <div>
                <span className="font-black text-xl text-white block leading-none">Raahi</span>
                <span className="text-xs font-semibold text-[#81C784] tracking-[0.2em] uppercase">Zeera</span>
              </div>
            </div>
            <p className="text-green-300 text-sm leading-relaxed">
              Taste The Refreshing Tradition. Premium Jeera-Based Carbonated Soft Drink crafted with authentic spices and natural ingredients.
            </p>
            <SocialLinks />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5 text-[#81C784]">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Products", href: "/products" },
                { label: "Gallery", href: "/gallery" },
                { label: "Blog", href: "/blog" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "/contact" },
              ].map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-green-300 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    → {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h3 className="font-bold text-lg mb-5 text-[#81C784]">Partners</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Become Distributor", href: "/distributors" },
                { label: "Become Retailer", href: "/retailers" },
                { label: "Distributor Login", href: "/login" },
                { label: "Retailer Login", href: "/login" },
                { label: "FAQ", href: "/faq" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-green-300 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    → {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5 text-[#81C784]">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-green-300">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#81C784]" />
                <span>Raahi Zeera Beverages Pvt. Ltd.<br />New Delhi, India 110001</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-green-300">
                <Phone className="w-4 h-4 shrink-0 text-[#81C784]" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-green-300">
                <Mail className="w-4 h-4 shrink-0 text-[#81C784]" />
                <span>hello@raahizeera.com</span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold text-white mb-2">Subscribe for updates</p>
              <form className="flex gap-2">
                <input type="email" placeholder="Your email" className="flex-1 bg-[#1B5E20] border border-[#2E7D32] rounded-full px-3 py-2 text-sm text-white placeholder-green-400 focus:outline-none focus:border-[#4CAF50]" />
                <button type="submit" className="px-4 py-2 bg-[#4CAF50] hover:bg-[#66BB6A] text-white text-sm font-semibold rounded-full transition-colors">Join</button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1B5E20] flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-green-400">
          <p>© {new Date().getFullYear()} Raahi Zeera Beverages Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/shipping-policy" className="hover:text-white transition-colors">Shipping</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
