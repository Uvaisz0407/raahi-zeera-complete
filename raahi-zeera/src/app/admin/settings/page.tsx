export default function AdminSettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-black text-gray-900 mb-8">Settings</h1>
      <div className="max-w-2xl space-y-6">
        {[
          { title: "General", fields: [{ l: "Site Name", v: "Raahi Zeera" }, { l: "Tagline", v: "Taste The Refreshing Tradition" }, { l: "Contact Email", v: "hello@raahizeera.com" }, { l: "Contact Phone", v: "+91 98765 43210" }] },
          { title: "SEO", fields: [{ l: "Meta Title", v: "Raahi Zeera — Taste The Refreshing Tradition" }, { l: "Meta Description", v: "Premium Jeera-Based Carbonated Soft Drink." }] },
          { title: "Social Media", fields: [{ l: "Facebook URL", v: "" }, { l: "Instagram URL", v: "" }, { l: "Twitter URL", v: "" }, { l: "YouTube URL", v: "" }] },
        ].map(section => (
          <div key={section.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-gray-900 mb-5">{section.title}</h2>
            <div className="space-y-4">
              {section.fields.map(f => (
                <div key={f.l}>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">{f.l}</label>
                  <input defaultValue={f.v} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" />
                </div>
              ))}
            </div>
            <button className="mt-5 px-6 py-2.5 bg-[#1B5E20] text-white font-bold rounded-xl text-sm hover:bg-[#2E7D32] transition-colors">Save {section.title}</button>
          </div>
        ))}

        {/* Danger Zone */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-100">
          <h2 className="font-black text-red-700 mb-3">Danger Zone</h2>
          <p className="text-sm text-gray-500 mb-4">These actions are irreversible. Please proceed with caution.</p>
          <button className="px-6 py-2.5 border border-red-300 text-red-600 font-bold rounded-xl text-sm hover:bg-red-50 transition-colors">
            Clear All Test Data
          </button>
        </div>
      </div>
    </div>
  );
}
