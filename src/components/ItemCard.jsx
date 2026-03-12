import Image from "next/image";
import { Bookmark } from "lucide-react";

export default function ItemCard({ item, onView, toggleBookmark }) {
  return (
    <div className="flex items-center justify-between bg-[#080d13] p-4 rounded-xl border border-gray-800">
      <div className="flex items-center gap-4">
        <Image
          src={item.image}
          width={100}
          height={100}
          alt={item.item_name}
          className="rounded-lg"
        />

        <div>
          <div className="flex items-center gap-4">
            <h2 className="font-semibold text-white">{item.item_name}</h2>

            <p className="text-gray-400 text-sm">${item.item_price}</p>

            <div
              onClick={() => toggleBookmark(item.id)}
              className={`cursor-pointer p-1 rounded ${
                item.saved ? "bg-yellow-400 text-black" : ""
              }`}
            >
              <Bookmark size={24} />
            </div>
          </div>

          <p className="text-sm text-gray-400 max-w-md">
            {item.item_description}
          </p>
        </div>
      </div>

      <button
        onClick={onView}
        className="bg-[#251e48] hover:bg-[#3a2f72] px-4 py-2 rounded-lg text-sm "
      >
        View
      </button>
    </div>
  );
}
