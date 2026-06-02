import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the Raahi Zeera team. Exciting opportunities in sales, marketing, operations and more.",
};

const JOBS = [
  { title: "Regional Sales Manager", dept: "Sales", loc: "Delhi / Mumbai / Bangalore", type: "Full-time", desc: "Lead sales strategy and distributor network expansion across your assigned region." },
  { title: "Brand Marketing Executive", dept: "Marketing", loc: "New Delhi (HQ)", type: "Full-time", desc: "Drive brand campaigns, social media presence, and on-ground activations." },
  { title: "Area Sales Executive", dept: "Sales", loc: "Pan India", type: "Full-time", desc: "Manage retail relationships, drive sell-through and achieve territory targets." },
  { title: "Supply Chain Coordinator", dept: "Operations", loc: "New Delhi", type: "Full-time", desc: "Coordinate procurement, inventory and logistics to ensure smooth supply chain." },
  { title: "Digital Marketing Intern", dept: "Marketing", loc: "Remote", type: "Internship", desc: "Support digital campaigns, content creation and social media management." },
  { title: "Key Account Manager", dept: "Sales", loc: "Mumbai", type: "Full-time", desc: "Manage modern trade, e-commerce and key account partnerships." },
];

const PERKS = [
  { icon: "📈", title: "Fast Growth", desc: "Rapid promotions in a scaling startup" },
  { icon: "💊", title: "Health Insurance", desc: "Comprehensive medical coverage" },
  { icon: "🏡", title: "Flexible Work", desc: "Hybrid work options available" },
  { icon: "🎓", title: "Learning Budget", desc: "Annual upskilling allowance" },
  { icon: "🎁", title: "ESOPs", desc: "Employee stock ownership plan" },
  { icon: "🍻", title: "Free Product", desc: "Unlimited Raahi Zeera! 🎉" },
];

export default function CareersPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-green-300 tracking-[0.3em] uppercase text-sm font-bold mb-4">Join Our Team</p>
          <h1 className="text-5xl sm:text-6xl font-black mb-6">Work at Raahi Zeera</h1>
          <p className="text-green-100 text-xl leading-relaxed">
            Be part of a mission-driven team building India's most authentic premium beverage brand from the ground up.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 bg-[#F1F8E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-[#1B5E20] text-center mb-10">Why Join Us?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PERKS.map(p => (
              <div key={p.title} className="bg-white rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">{p.icon}</div>
                <h3 className="font-black text-[#1B5E20] text-sm">{p.title}</h3>
                <p className="text-[#888] text-xs mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-[#1B5E20] mb-10">Open Positions</h2>
          <div className="space-y-4">
            {JOBS.map(job => (
              <div key={job.title} className="border border-green-100 rounded-2xl p-6 hover:border-[#4CAF50] hover:shadow-md transition-all group">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="px-3 py-0.5 bg-[#E8F5E9] text-[#1B5E20] text-xs font-bold rounded-full">{job.dept}</span>
                      <span className={`px-3 py-0.5 text-xs font-bold rounded-full ${job.type === "Internship" ? "bg-yellow-50 text-yellow-700" : "bg-blue-50 text-blue-700"}`}>{job.type}</span>
                    </div>
                    <h3 className="font-black text-[#1B5E20] text-xl mb-1">{job.title}</h3>
                    <p className="text-[#888] text-sm mb-2">📍 {job.loc}</p>
                    <p className="text-[#666] text-sm leading-relaxed">{job.desc}</p>
                  </div>
                  <a href={`/careers/${job.title.toLowerCase().replace(/\s+/g, "-")}`} className="flex-shrink-0 px-6 py-2.5 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-bold rounded-full text-sm hover:scale-105 transition-transform self-start">
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Spontaneous */}
          <div className="mt-12 bg-[#F1F8E9] rounded-3xl p-8 text-center border border-green-100">
            <h3 className="text-2xl font-black text-[#1B5E20] mb-3">Don't see the right role?</h3>
            <p className="text-[#666] mb-6">We're always looking for passionate people. Send us your profile and we'll reach out when the right opportunity comes up.</p>
            <a href="mailto:careers@raahizeera.com" className="inline-block px-8 py-3 bg-[#1B5E20] text-white font-bold rounded-full hover:bg-[#2E7D32] transition-colors">
              Send Spontaneous Application
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
