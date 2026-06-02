"use client";

import { useState, use } from "react";
import Link from "next/link";
import { submitCareerApplication } from "@/actions";

const JOB_MAP: Record<string, { title: string; dept: string; loc: string; type: string; desc: string; requirements: string[] }> = {
  "regional-sales-manager": {
    title: "Regional Sales Manager", dept: "Sales", loc: "Delhi / Mumbai / Bangalore", type: "Full-time",
    desc: "Lead sales strategy and distributor network expansion across your assigned region. You'll be responsible for hitting revenue targets, growing the distributor base, and ensuring flawless execution of brand standards at the retail level.",
    requirements: ["5+ years of FMCG sales experience", "Proven track record of managing distributor networks", "Strong leadership and team management skills", "Excellent communication in English and Hindi", "Willingness to travel 50% of the time"],
  },
  "brand-marketing-executive": {
    title: "Brand Marketing Executive", dept: "Marketing", loc: "New Delhi (HQ)", type: "Full-time",
    desc: "Drive Raahi Zeera's brand presence across digital and offline channels. You'll manage campaigns, activations, social media strategy and agency relationships to build a nationally recognized premium beverage brand.",
    requirements: ["3+ years in brand/marketing roles", "Experience with FMCG or beverage brands preferred", "Strong digital marketing and analytics skills", "Creative thinking with attention to brand guidelines", "MBA in Marketing preferred"],
  },
};

export default function CareerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const job = JOB_MAP[slug] || {
    title: "Open Position", dept: "Various", loc: "Pan India", type: "Full-time",
    desc: "We are always looking for talented individuals to join our growing team.",
    requirements: ["Relevant experience in FMCG or beverages", "Strong communication skills", "Team player with growth mindset"],
  };

  const [form, setForm] = useState({ careerId: slug, name: "", email: "", phone: "", coverLetter: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await submitCareerApplication(form);
    setStatus(result.success ? "success" : "error");
  };

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/careers" className="text-green-300 text-sm hover:text-white mb-4 inline-block">← All Positions</Link>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold">{job.dept}</span>
            <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold">{job.type}</span>
          </div>
          <h1 className="text-4xl font-black mb-2">{job.title}</h1>
          <p className="text-green-200">📍 {job.loc}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-black text-[#1B5E20] mb-4">About This Role</h2>
            <p className="text-[#555] leading-relaxed mb-8">{job.desc}</p>
            <h3 className="text-lg font-black text-[#1B5E20] mb-3">Requirements</h3>
            <ul className="space-y-2">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2 text-[#555] text-sm">
                  <span className="text-[#4CAF50] font-black mt-0.5">✓</span>{req}
                </li>
              ))}
            </ul>
          </div>

          <div>
            {status === "success" ? (
              <div className="bg-[#F1F8E9] rounded-3xl p-10 text-center">
                <div className="text-5xl mb-3">🎉</div>
                <h3 className="text-xl font-black text-[#1B5E20] mb-2">Application Sent!</h3>
                <p className="text-[#666] text-sm">We'll review your application and get back to you soon.</p>
                <Link href="/careers" className="inline-block mt-5 px-6 py-2 bg-[#4CAF50] text-white font-bold rounded-full text-sm">View More Roles</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#F1F8E9] rounded-3xl p-8 space-y-4">
                <h2 className="text-xl font-black text-[#1B5E20]">Apply for This Role</h2>
                {[{ k: "name", l: "Full Name *", t: "text" }, { k: "email", l: "Email *", t: "email" }, { k: "phone", l: "Phone *", t: "tel" }].map(f => (
                  <div key={f.k}>
                    <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">{f.l}</label>
                    <input type={f.t} value={form[f.k as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [f.k]: e.target.value }))} required className="w-full bg-white border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Cover Letter</label>
                  <textarea rows={4} value={form.coverLetter} onChange={e => setForm(p => ({ ...p, coverLetter: e.target.value }))} className="w-full bg-white border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none" placeholder="Tell us why you're a great fit..." />
                </div>
                <button type="submit" disabled={status === "loading"} className="w-full py-3.5 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-black rounded-xl hover:shadow-lg transition-all disabled:opacity-60 text-sm">
                  {status === "loading" ? "Submitting..." : "Submit Application →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
