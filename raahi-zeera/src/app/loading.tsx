export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F1F8E9]">
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="text-white font-black text-2xl">R</span>
        </div>
        <p className="text-[#1B5E20] font-bold animate-pulse">Loading...</p>
      </div>
    </div>
  );
}
