"use client";

import { Search } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-[#12171e] rounded-2xl">
      <div className="flex items-center gap-3">
        <img
          src="https://i.pinimg.com/736x/d1/24/cf/d124cf0275f0ee14da828f1a84d0aa3b.jpg"
          className="w-12 h-12 rounded-full border-2 border-gray-300"
        />

        <h1 className="text-lg font-semibold">Dashboard</h1>
      </div>

      <div className="flex items-center gap-2 bg-[#111827] px-3 py-2 rounded-lg w-72">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search by item name..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>
    </div>
  );
}
