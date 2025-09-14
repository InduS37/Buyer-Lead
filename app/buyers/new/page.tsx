"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function BuyersPage() {
  const [buyers, setBuyers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUserId(user?.id ?? null);

      const { data, error } = await supabase.from("buyers").select("*").order("updatedAt", { ascending: false });
      if (!error && data) setBuyers(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    const { error } = await supabase.from("buyers").delete().eq("id", id).eq("ownerId", userId!);
    if (!error) setBuyers(buyers.filter((b) => b.id !== id));
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Buyers List</h1>
        <div className="space-x-2">
          <button onClick={() => router.push("/buyers/new")} className="bg-green-600 text-white px-3 py-1 rounded">
            ➕ Add Buyer
          </button>
          <button onClick={handleLogout} className="bg-gray-700 text-white px-3 py-1 rounded">
            Logout
          </button>
        </div>
      </div>

      <table className="w-full border shadow-md rounded bg-white">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">City</th>
            <th className="p-2 border">Property</th>
            <th className="p-2 border">Budget</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {buyers.map((buyer) => (
            <tr key={buyer.id} className="text-center">
              <td className="p-2 border">{buyer.fullName}</td>
              <td className="p-2 border">{buyer.phone}</td>
              <td className="p-2 border">{buyer.city}</td>
              <td className="p-2 border">{buyer.propertyType}</td>
              <td className="p-2 border">{buyer.budgetMin ?? ""} - {buyer.budgetMax ?? ""}</td>
              <td className="p-2 border space-x-2">
                <button onClick={() => alert(JSON.stringify(buyer, null, 2))} className="bg-blue-600 text-white px-2 py-1 rounded">View</button>
                {buyer.ownerId === userId && (
                  <>
                    <button onClick={() => router.push(`/buyers/edit/${buyer.id}`)} className="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
                    <button onClick={() => handleDelete(buyer.id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
