"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://cyqeehvdijkvrpgweyti.supabase.co",
  "sb_publishable_Yfcj9rSLo7vFMV8uRocscw_UbNafsgI"
);

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        router.push("/login");
        return;
      }
      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userData.user.id)
        .single();
      if (!prof || prof.role !== "owner") {
        router.push("/dashboard");
        return;
      }
      const { data: ord } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });
      setOrders(ord ?? []);
      const { data: profs } = await supabase.from("profiles").select("*");
      setProfiles(profs ?? []);
      setLoading(false);
    })();
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#05070d] text-white">
        Loading admin...
      </main>
    );
  }

  const revenue = orders
    .filter((o) => o.status === "delivered")
    .reduce((sum, o) => sum + Number(o.amount_inr || 0), 0);

  return (
    <main className="min-h-screen px-6 py-10 bg-[#05070d] text-white">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-8">Owner Dashboard</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <Stat label="Customers" value={profiles.filter((p) => p.role === "customer").length} />
          <Stat label="Employees" value={profiles.filter((p) => p.role === "employee").length} />
          <Stat label="Total Orders" value={orders.length} />
          <Stat label="Revenue (Delivered)" value={`₹${revenue.toLocaleString()}`} />
        </div>

        <h2 className="text-lg font-semibold mb-4">All Orders</h2>
        <div className="space-y-3">
          {orders.length === 0 && <p className="text-gray-500">No orders yet.</p>}
          {orders.map((o) => (
            <div key={o.id} className="p-4 rounded-xl border border-white/10 bg-white/5 flex justify-between">
              <div>
                <p className="font-semibold capitalize">{o.package_tier?.replace("_", " ")}</p>
                <p className="text-xs text-gray-500">{new Date(o.created_at).toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-[#3aa0ff]">₹{o.amount_inr}</p>
                <p className="text-xs text-gray-400">{o.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="p-4 rounded-xl border border-white/10 bg-white/5">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-xl font-bold mt-1">{value}</p>
    </div>
  );
}
