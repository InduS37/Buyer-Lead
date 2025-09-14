"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import BuyerForm from "./BuyerForm";

type Buyer = {
  id: string;
  fullName: string;
  email?: string;
  phone: string;
  city: string;
  propertyType: string;
  bhk?: string;
  purpose: string;
  budgetMin?: number;
  budgetMax?: number;
  timeline: string;
  source: string;
  notes?: string;
  tags?: string;
  status: string;
};

export default function BuyerList() {
  const [buyers, setBuyers] = useState<Buyer[]>([]);
  const [showForm, setShowForm] = useState(false);

  const fetchBuyers = async () => {
    const { data } = await supabase.from("buyers").select("*").order("updatedAt", { ascending: false });
    if (data) setBuyers(data);
  };

  const deleteBuyer = async (id: string) => {
    if (!confirm("Are you sure to delete this buyer?")) return;
    await supabase.from("buyers").delete().eq("id", id);
    fetchBuyers();
  };

  useEffect(() => { fetchBuyers(); }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Buyer List</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-green-500 text-white px-4 py-2 rounded">
          {showForm ? "Close Form" : "Add New Buyer"}
        </button>
      </div>

      {showForm && <BuyerForm />}

      <div className="overflow-x-auto mt-4">
        <table className="w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Phone</th>
              <th className="border px-2 py-1">Email</th>
              <th className="border px-2 py-1">City</th>
              <th className="border px-2 py-1">Property</th>
              <th className="border px-2 py-1">BHK</th>
              <th className="border px-2 py-1">Budget</th>
              <th className="border px-2 py-1">Purpose</th>
              <th className="border px-2 py-1">Timeline</th>
              <th className="border px-2 py-1">Source</th>
              <th className="border px-2 py-1">Status</th>
              <th className="border px-2 py-1">Actions</th>
            </tr>
          </thead>
          <tbody>
            {buyers.map(b => (
              <tr key={b.id}>
                <td className="border px-2 py-1">{b.fullName}</td>
                <td className="border px-2 py-1">{b.phone}</td>
                <td className="border px-2 py-1">{b.email}</td>
                <td className="border px-2 py-1">{b.city}</td>
                <td className="border px-2 py-1">{b.propertyType}</td>
                <td className="border px-2 py-1">{b.bhk || "-"}</td>
                <td className="border px-2 py-1">{b.budgetMin || "-"} - {b.budgetMax || "-"}</td>
                <td className="border px-2 py-1">{b.purpose}</td>
                <td className="border px-2 py-1">{b.timeline}</td>
                <td className="border px-2 py-1">{b.source}</td>
                <td className="border px-2 py-1">{b.status}</td>
                <td className="border px-2 py-1 space-x-1">
                  <button onClick={() => alert(JSON.stringify(b, null, 2))} className="bg-blue-500 text-white px-2 py-1 rounded">View</button>
                  <button onClick={() => setShowForm(true)} className="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
                  <button onClick={() => deleteBuyer(b.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
