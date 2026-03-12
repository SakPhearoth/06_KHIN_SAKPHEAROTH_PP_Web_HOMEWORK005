import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-60 p-4 border-r bg-[#12171e] border-gray-800 rounded-2xl">
      <p className="text-sm text-gray-400 mb-4">MENU</p>

      <div className="flex flex-col gap-3">
        <Link href="#" className="bg-[#1a1f26] p-3 rounded-lg">
          Overview
        </Link>

        <Link href="#" className="bg-[#1a1f26] p-3 rounded-lg">
          Items
        </Link>

        <Link href="#" className="bg-[#1a1f26] p-3 rounded-lg">
          Orders
        </Link>

        <Link href="#" className="bg-[#1a1f26] p-3 rounded-lg">
          Customers
        </Link>

        <Link href="#" className="bg-[#1a1f26] p-3 rounded-lg">
          Settings
        </Link>
      </div>
    </div>
  );
}
