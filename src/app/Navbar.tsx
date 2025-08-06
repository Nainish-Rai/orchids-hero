import Image from "next/image";
import React from "react";

type Props = {};

function Navbar({}: Props) {
  return (
    <div className="w-full flex items-center justify-between fixed px-16 top-0 left-0 z-50  p-4">
      <div className="flex w-fit items-center justify-center gap-0 text-white font-medium text-xl">
        <Image src="/logo.png" alt="Logo" width={50} height={50} />
        orchids
      </div>
      <div className="flex items-center gap-4">
        <ul className="flex items-center gap-4">
          <li className="text-gray-100 text-sm">Careers</li>
          <li className="text-gray-100 text-sm">Pricing</li>
        </ul>
        <div className="flex items-center gap-2">
          <button className="bg-neutral-900 text-sm text-white px-4 py-1 rounded-md">
            login
          </button>

          <button className="bg-white text-sm text-black px-4 py-1 rounded-md">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
