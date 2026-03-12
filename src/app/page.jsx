"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import ItemCard from "@/components/ItemCard";
import SortButtons from "@/components/SortButtons";
import ItemDetail from "@/components/ItemDetail";
import { items } from "./data/items";
import { BookMarked } from "lucide-react";

export default function Page() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemList, setItemList] = useState(items);
  const [showBookmarks, setShowBookmarks] = useState(false);

  const sortAZ = () => {
    const sorted = [...itemList].sort((a, b) =>
      a.item_name.localeCompare(b.item_name),
    );
    setItemList(sorted);
  };

  const sortZA = () => {
    const sorted = [...itemList].sort((a, b) =>
      b.item_name.localeCompare(a.item_name),
    );
    setItemList(sorted);
  };

  const bookmarkItem = (id) => {
    const updated = itemList.map((item) =>
      item.id === id ? { ...item, saved: !item.saved } : item,
    );

    setItemList(updated);
  };

  // filter bookmarked items
  const bookmarkedItems = itemList.filter((item) => item.saved);

  return (
    <div className="bg-[#0a0f17] text-white min-h-screen">
      <Navbar />

      <div className="flex gap-3 p-3">
        <Sidebar />

        <div className="flex-1 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowBookmarks(false)}
              className="bg-white text-black hover:bg-gray-400 px-3 py-1 rounded-lg"
            >
              Back
            </button>

            <div className="flex items-center gap-4">
              <div
                onClick={() => setShowBookmarks(true)}
                className="flex items-center gap-2 cursor-pointer hover:text-yellow-400"
              >
                <BookMarked size={18} />
                <span className="font-bold">Your Bookmark</span>
              </div>

              <SortButtons sortAZ={sortAZ} sortZA={sortZA} />
            </div>
          </div>

          {/* items list */}
          <div className="space-y-4">
            {(showBookmarks ? bookmarkedItems : itemList).map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onView={() => setSelectedItem(item)}
                toggleBookmark={bookmarkItem}
              />
            ))}
          </div>
        </div>
      </div>

      {/* item detail */}
      <ItemDetail item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
