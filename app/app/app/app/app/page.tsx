import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#05070d] via-[#0a1224] to-[#05070d] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <span className="text-xl font-bold tracking-tight text-[#3aa0ff]">
          LEADORYN
        </span>
        <div className="flex gap-4 text-sm text-gray-300">
          <Link href="/login" className="hover:text-white">Login</Link>
          <Link href="/register" className="px-4 py-1.5 rounded-full bg-[#1e6fff] text-white font-medium hover:bg-[#3aa0ff]">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 max-w-4xl mx-auto text-center">
        <p className="text-xs tracking-widest text-[#3aa0ff] uppercase mb-4">
          B2B Lead Intelligence
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Find Better Leads.<br />
          <span className="text-[#3aa0ff]">Build Better Business.</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto mb-10">
          Discover verified business contacts, reach decision-makers, and grow
          with targeted B2B lead data — India and global markets.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/pricing" className="px-6 py-3 rounded-lg bg-[#1e6fff] font-semibold hover:bg-[#3aa0ff]">
            Explore Packages
          </Link>
          <Link href="/sample" className="px-6 py-3 rounded-lg border border-white/20 font-semibold hover:bg-white/10">
            Request Free Sample
          </Link>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10">Packages</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-white/10 bg-white/5">
            <h3 className="text-lg font-semibold mb-1">Starter</h3>
            <p className="text-3xl font-bold text-[#3aa0ff] mb-2">₹2,000</p>
            <p className="text-sm text-gray-400">50 verified business leads</p>
          </div>
          <div className="p-6 rounded-xl border border-[#3aa0ff]/40 bg-[#1e6fff]/10">
            <h3 className="text-lg font-semibold mb-1">Growth</h3>
            <p className="text-3xl font-bold text-[#3aa0ff] mb-2">₹6,999</p>
            <p className="text-sm text-gray-400">100 verified business leads</p>
          </div>
          <div className="p-6 rounded-xl border border-white/10 bg-white/5">
            <h3 className="text-lg font-semibold mb-1">Fully Managed</h3>
            <p className="text-3xl font-bold text-[#3aa0ff] mb-2">₹19,999</p>
            <p className="text-sm text-gray-400">End-to-end managed lead generation</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 border-t border-white/10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Leadoryn — India & International B2B Lead Data
      </footer>
    </main>
  );
}
