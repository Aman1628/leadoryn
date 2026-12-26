"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://cyqeehvdijkvrpgweyti.supabase.co",
  "sb_publishable_Yfcj9rSLo7vFMV8uRocscw_UbNafsgI"
);

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone,
          company_name: company,
        },
      },
    });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/login");
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-[#05070d]">
      <form onSubmit={handleRegister} className="w-full max-w-md p-8 rounded-xl border border-white/10 bg-white/5">
        <h1 className="text-2xl font-bold mb-6 text-white">Create Leadoryn Account</h1>
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          className="w-full mb-4 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />
        <input
          type="tel"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full mb-4 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full mb-4 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />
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
          minLength={6}
          className="w-full mb-6 px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-[#1e6fff] font-semibold text-white hover:bg-[#3aa0ff] disabled:opacity-50"
        >
          {loading ? "Creating..." : "Register"}
        </button>
        <p className="text-sm text-gray-400 mt-6 text-center">
          Already registered?{" "}
          <Link href="/login" className="text-[#3aa0ff] hover:underline">
            Login
          </Link>
        </p>
      </form>
    </main>
  );
}
