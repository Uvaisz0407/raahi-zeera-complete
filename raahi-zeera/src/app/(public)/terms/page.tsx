import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms & Conditions" };
export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-16"><div className="max-w-3xl mx-auto px-4 text-center"><h1 className="text-4xl font-black">Terms & Conditions</h1><p className="text-green-200 mt-3">Last updated: December 2024</p></div></section>
      <section className="py-16 bg-white"><div className="max-w-3xl mx-auto px-4">
        {[{h:"Acceptance of Terms",b:"By accessing raahizeera.com, you agree to these terms. If you do not agree, please do not use our website."},
        {h:"Use of Website",b:"You may use this website for lawful purposes only. You must not misuse the site by introducing viruses, attempting unauthorized access, or scraping content without permission."},
        {h:"Intellectual Property",b:"All content on this website — including the Raahi Zeera logo, product images, text, and design — is the property of Raahi Zeera Beverages Pvt. Ltd. and protected by Indian and international copyright laws."},
        {h:"Product Information",b:"Product descriptions, pricing, and availability are subject to change without notice. We reserve the right to modify or discontinue products at any time."},
        {h:"Distributor/Retailer Applications",b:"Submitting an application does not guarantee approval. All partnerships are subject to evaluation, territory availability, and execution of formal agreements."},
        {h:"Limitation of Liability",b:"Raahi Zeera Beverages shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or our products beyond the extent permitted by applicable law."},
        {h:"Governing Law",b:"These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in New Delhi, India."}
        ].map(s=>(
          <div key={s.h} className="mb-8"><h2 className="text-xl font-black text-[#1B5E20] mb-3">{s.h}</h2><p className="text-[#555] leading-relaxed">{s.b}</p></div>
        ))}
      </div></section>
    </div>
  );
}
