"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Header = () => {
  const headerLinks = [
    {
      href: "/",
      title: "Home",
    },
    {
      href: "/items",
      title: "Items",
    },
    {
      href: "/categories",
      title: "Categories",
    },
  ];

  const pathname = usePathname();

  return (
    <div className="flex w-full bg-white flex-col items-center justify-center">
      <div className="flex items-center w-full h-20 px-5 py-2 bg-white justify-evenly max-w-7xl">
        <div className="flex flex-col pr-60">
        <Link href="/">
          <Image className=" flex rounded-full" src="/img3.png" height={50} width={80} alt="logo" />
        </Link>
        </div>
        <div className="flex items-center pr-20 font-bold gap-6">
          {headerLinks.map((item, index) => {
            const isSelected = item.href === pathname;
            return (
              <Link
                className={`text-gray-700 ${isSelected && "underline"}`}
                href={item.href}
                key={item.title + index}
              >
                {item.title}
              </Link>
            );
          })}
          <div className="flex flex-row rounded-full pl-50"><Link href="/">
          <Image  className=" flex rounded-full border-zinc-600" src="/img1.png" height={50} width={50} alt="logo" />
        </Link>
        <Link href="/">
          <Image  className=" flex rounded-full" src="/logo.jpg" height={50} width={50} alt="logo" />
        </Link>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Header;