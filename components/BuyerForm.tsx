"use client";

import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

// schema
const buyerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(5),
  location: z.string().optional(),
  propertyType: z.string().optional(),
  budgetMin: z.number().optional(),
  budgetMax: z.number().optional(),
  tags: z.string().optional(), // simple text, not array
});

export default function BuyerForm({ ownerId }: { ownerId: string }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    propertyType: "",
    budgetMin: "",
    budgetMax: "",
    tags: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const parsed = buyerSchema.parse({
        ...formData,
        budgetMin: formData.budgetMin ? Number(formData.budgetMin) : undefined,
        budgetMax: formData.budgetMax ? Number(formData.budgetMax) : undefined,
      });

      const { error } = await supabase.from("buyers").insert([
        {
          ...parsed,
          ownerId, // 👈 link buyer to logged-in user
        },
      ]);

      if (error) throw error;

      router.push("/buyers"); // redirect to list page
    } catch (err: any) {
      alert(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Full Name"
        className="w-full p-3 border rounded-lg"
        required
      />
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
        className="w-full p-3 border rounded-lg"
        required
      />
      <input
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone Number"
        className="w-full p-3 border rounded-lg"
        required
      />
      <input
        name="location"
        value={formData.location}
        onChange={handleChange}
        placeholder="Preferred Location"
        className="w-full p-3 border rounded-lg"
      />
      <input
        name="propertyType"
        value={formData.propertyType}
        onChange={handleChange}
        placeholder="Property Type (Apartment, Villa, etc.)"
        className="w-full p-3 border rounded-lg"
      />
      <input
        name="budgetMin"
        value={formData.budgetMin}
        onChange={handleChange}
        placeholder="Minimum Budget"
        type="number"
        className="w-full p-3 border rounded-lg"
      />
      <input
        name="budgetMax"
        value={formData.budgetMax}
        onChange={handleChange}
        placeholder="Maximum Budget"
        type="number"
        className="w-full p-3 border rounded-lg"
      />
      <input
        name="tags"
        value={formData.tags}
        onChange={handleChange}
        placeholder="Tags (comma separated)"
        className="w-full p-3 border rounded-lg"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
