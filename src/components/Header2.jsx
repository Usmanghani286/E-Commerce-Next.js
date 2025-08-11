import React from "react";
import Image from "next/image";
import Link from "next/link";

const Header2 = () => {
  return (
    <div className="flex justify-between items-center w-full px-6 py-4 bg-white shadow-sm rounded-md">
      <div className="flex items-center space-x-2 bg-gray-100 px-4 py-3 rounded-full w-full max-w-md">
        <svg
          className="w-5 h-5 text-gray-500"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 6.65a7.5 7.5 0 010 10.6z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent focus:outline-none w-full text-sm"
        />
      </div>
      <div className="flex items-center space-x-3">
        <Link href="/">
          <Image
            className=" flex rounded-full"
            src="/bell.png"
            height={40}
            width={40}
            alt="User Avatar"
          />
        </Link>
        <Link href="/">
          <Image
            className=" flex rounded-full"
            src="/logo.jpg"
            height={40}
            width={40}
            alt="User Avatar"
          />
        </Link>
        <div className="text-lg  font-semibold text-gray-700">
          Mr Usman Ghani
        </div>
      </div>
    </div>
  );
};

export default Header2;
