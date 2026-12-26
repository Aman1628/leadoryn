"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://cyqeehvdijkvrpgweyti.supabase.co",
  "sb_publishable_Yfcj9rSLo7vFMV8uRocscw_UbNafsgI"
);
);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-[#05070d]">
      <form onSubmit={handleLogin} className="w-full max-w-md p-8 rounded-xl border border-white/10 bg-white/5">
        <h1 className="text-2xl font-bold mb-6 text-white">Login to Leadoryn</h1>
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full mb-4 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full mb-6 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-[#1e6fff] font-semibold text-white hover:bg-[#3aa0ff] disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        <p className="text-sm text-gray-400 mt-6 text-center">
          No account?{" "}
          <Link href="/register" className="text-[#3aa0ff] hover:underline">
            Register
          </Link>
        </p>
      </form>
    </main>
  );
}
