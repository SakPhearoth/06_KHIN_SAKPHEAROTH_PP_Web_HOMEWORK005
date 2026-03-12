"use client";

export default function ItemDetail({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-[#0a0f17] p-6 rounded-xl w-125">
        <div className="flex justify-between">
          <h2 className="text-lg font-semibold mb-4">Item Details</h2>
          <button
            onClick={onClose}
            className="mb-4 bg-[#12171e] py-2 rounded-lg w-[70] border border-gray-500"
          >
            Close
          </button>
        </div>

        <div className="space-y-2 text-gray-300">
          <p>
            <span className="font-bold text-white">ID:</span> {item.id}
          </p>
          <p>
            <span className="font-bold text-white">Name:</span> {item.item_name}
          </p>
          <p>
            <span className="font-bold text-white">Price: </span>$
            {item.item_price}
          </p>
          <p>
            <span className="font-bold text-white">Description:</span>{" "}
            {item.item_description}
          </p>
        </div>
      </div>
    </div>
  );
}
