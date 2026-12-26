"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://cyqeehvdijkvrpgweyti.supabase.co",
  "sb_publishable_Yfcj9rSLo7vFMV8uRocscw_UbNafsgI"
);

const PACKAGES = [
  { tier: "starter", label: "Starter", amount: 2000, leads: 50 },
  { tier: "growth", label: "Growth", amount: 6999, leads: 100 },
  { tier: "fully_managed", label: "Fully Managed", amount: 19999, leads: 0 },
] as const;

export default function OrderPage() {
  const router = useRouter();
  const [tier, setTier] = useState<string>("starter");
  const [niche, setNiche] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      router.push("/login");
      return;
    }
    const pkg = PACKAGES.find((p) => p.tier === tier)!;
    const { error: insertError } = await supabase.from("orders").insert({
      customer_id: userData.user.id,
      package_tier: pkg.tier,
      amount_inr: pkg.amount,
      target_niche: niche,
      target_location: location,
      notes,
    });
    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen px-6 py-10 bg-[#05070d] text-white">
      <form onSubmit={placeOrder} className="max-w-xl mx-auto p-8 rounded-xl border border-white/10 bg-white/5">
        <h1 className="text-2xl font-bold mb-6">Place Order</h1>
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <label className="block text-sm text-gray-400 mb-2">Select Package</label>
        <select
          value={tier}
          onChange={(e) => setTier(e.target.value)}
          className="w-full mb-4 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        >
          {PACKAGES.map((p) => (
            <option key={p.tier} value={p.tier}>
              {p.label} — ₹{p.amount.toLocaleString()}
            </option>
          ))}
        </select>

        <label className="block text-sm text-gray-400 mb-2">Target Niche / Industry</label>
        <input
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          placeholder="e.g. Real Estate, SaaS, Healthcare"
          className="w-full mb-4 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />

        <label className="block text-sm text-gray-400 mb-2">Target Location</label>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Delhi NCR, Mumbai, Global"
          className="w-full mb-4 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />

        <label className="block text-sm text-gray-400 mb-2">Notes (optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full mb-6 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-[#1e6fff] font-semibold text-white hover:bg-[#3aa0ff] disabled:opacity-50"
        >
          {loading ? "Placing order..." : "Place Order"}
        </button>
      </form>
    </main>
  );
}
