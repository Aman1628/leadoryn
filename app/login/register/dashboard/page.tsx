"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://cyqeehvdijkvrpgweyti.supabase.co",
  "sb_publishable_Yfcj9rSLo7vFMV8uRocscw_UbNafsgI"
);

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        router.push("/login");
        return;
      }
      setUser(data.user);

      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();
      setProfile(prof);

      const { data: ord } = await supabase
        .from("orders")
        .select("*")
        .eq("customer_id", data.user.id)
        .order("created_at", { ascending: false });
      setOrders(ord ?? []);
    })();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  return (
    <main className="min-h-screen px-6 py-10 bg-[#05070d] text-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">My Dashboard</h1>
          <button
            onClick={logout}
            className="px-4 py-2 rounded-lg border border-white/20 text-sm hover:bg-white/10"
          >
            Logout
          </button>
        </div>

        {profile && (
          <div className="p-6 rounded-xl border border-white/10 bg-white/5 mb-8">
            <p className="text-sm text-gray-400">Welcome back,</p>
            <p className="text-xl font-semibold">{profile.full_name || user?.email}</p>
            <p className="text-sm text-gray-500 mt-1">Role: {profile.role}</p>
          </div>
        )}

        <h2 className="text-lg font-semibold mb-4">My Orders</h2>
        {orders.length === 0 ? (
          <p className="text-gray-500">No orders yet. Choose a package to get started.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="p-4 rounded-xl border border-white/10 bg-white/5">
                <div className="flex justify-between">
                  <span className="font-semibold capitalize">{o.package_tier?.replace("_", " ")}</span>
                  <span className="text-[#3aa0ff]">₹{o.amount_inr}</span>
                </div>
                <p className="text-sm text-gray-400 mt-1">Status: {o.status}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
