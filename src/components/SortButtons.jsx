"use client";

import { ArrowDownAZ, ArrowDownZA } from "lucide-react";

export default function SortButtons({ sortAZ, sortZA }) {
  return (
    <div className="flex gap-3 ">
      <button className="hover:text-yellow-400" onClick={sortAZ}>
        <ArrowDownAZ size={24} />
      </button>

      <button className="hover:text-yellow-400" onClick={sortZA}>
        <ArrowDownZA size={24} />
      </button>
    </div>
  );
}
