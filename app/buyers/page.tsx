"use client";

import BuyerTable from "@/components/BuyerTable";
import LogoutButton from "@/components/LogoutButton";

export default function BuyersPage() {
  return (
    <div className="flex flex-col min-h-screen p-6">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6">Buyers List</h1>

      {/* Buyers Table */}
      <div className="flex-grow">
        <BuyerTable />
      </div>

      {/* Logout at bottom */}
      <div className="mt-6 flex justify-center">
        <LogoutButton />
      </div>
    </div>
  );
}
