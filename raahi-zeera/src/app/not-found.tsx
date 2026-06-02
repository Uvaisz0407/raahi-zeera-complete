import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl font-black text-[#4CAF50] mb-4">404</div>
        <h1 className="text-3xl font-black text-[#1B5E20] mb-3">Page Not Found</h1>
        <p className="text-[#555] mb-8 max-w-md mx-auto">
          Looks like you've wandered off the beaten path. Let's get you back to something refreshing.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/" className="px-8 py-3 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-bold rounded-full hover:scale-105 transition-transform">
            Go Home
          </Link>
          <Link href="/products" className="px-8 py-3 border-2 border-[#2E7D32] text-[#1B5E20] font-bold rounded-full hover:bg-[#2E7D32]/10">
            View Products
          </Link>
        </div>
      </div>
    </div>
  );
}
