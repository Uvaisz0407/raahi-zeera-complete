import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function PrivacyPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-16"><div className="max-w-3xl mx-auto px-4 text-center"><h1 className="text-4xl font-black">Privacy Policy</h1><p className="text-green-200 mt-3">Last updated: December 2024</p></div></section>
      <section className="py-16 bg-white"><div className="max-w-3xl mx-auto px-4 prose prose-green">
        {[{h:"Information We Collect",b:"We collect information you provide directly, such as name, email, phone number when you fill out forms on our website. We also collect usage data including pages visited, time spent, and device information through cookies and analytics tools."},
        {h:"How We Use Your Information",b:"We use your information to process applications (distributor/retailer), respond to enquiries, send relevant communications with your consent, improve our website experience, and comply with legal obligations."},
        {h:"Data Sharing",b:"We do not sell your personal data. We may share it with trusted service providers who help us operate our website and business, subject to confidentiality agreements. We may disclose data if required by law."},
        {h:"Cookies",b:"Our website uses cookies to enhance your experience. You can control cookie settings through your browser. Essential cookies are required for the site to function; optional analytics cookies can be disabled."},
        {h:"Your Rights",b:"You have the right to access, correct, or delete your personal data. You can opt out of marketing communications at any time. Contact us at privacy@raahizeera.com for any data-related requests."},
        {h:"Contact",b:"For privacy concerns: privacy@raahizeera.com | Raahi Zeera Beverages Pvt. Ltd., New Delhi 110001, India."}
        ].map(s=>(
          <div key={s.h} className="mb-8"><h2 className="text-xl font-black text-[#1B5E20] mb-3">{s.h}</h2><p className="text-[#555] leading-relaxed">{s.b}</p></div>
        ))}
      </div></section>
    </div>
  );
}
