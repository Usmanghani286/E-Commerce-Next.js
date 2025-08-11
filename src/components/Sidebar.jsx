"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Hamburger Menu Button (Mobile Only) */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button onClick={toggleSidebar}>
          <Image src="/menuicon.png" alt="Menu" width={30} height={30} />
        </button>
      </div>

      {/* Sidebar for Desktop and Mobile */}
      <div
        className={`
          fixed top-0 left-0 h-full bg-black text-amber-100 w-60 
          flex flex-col items-center border rounded-3xl p-4 
          transition-transform duration-300 z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:h-screen
        `}
      >
        {/* Logo */}
        <div className="flex flex-col justify-center items-center w-full">
          <Link href="/">
            <Image
              className="rounded-full"
              src="/img3.png"
              height={50}
              width={50}
              alt="logo"
            />
          </Link>
        </div>

        {/* Nav Items */}
        <div className="flex flex-col gap-7 mt-20 w-full">
          <NavItem href="#" icon="/dashboard.png" label="Dashboard" />
          <NavItem href="#" icon="/user.png" label="User" />
          <NavItem href="/admin/items" icon="/item.png" label="Items" />
          <NavItem href="#" icon="/star.png" label="Categories" />
        </div>

        {/* Logout */}
        <div className="flex mt-auto pr-13 gap-3 items-center text-red-300">
          <Link href="#">
            <Image
              className="rounded-full"
              src="/logout.png"
              height={30}
              width={30}
              alt="logout"
            />
          </Link>
          <button className="font-bold">Logout</button>
        </div>
      </div>
    </>
  );
};

// Reusable NavItem component
const NavItem = ({ href, icon, label }) => (
  <div className="flex items-center gap-3 px-3 py-2 hover:bg-gray-800 rounded-lg w-full">
    <Link href={href} className="flex items-center gap-3 w-full">
      <Image src={icon} height={30} width={30} alt={label} />
      <span className="font-bold">{label}</span>
    </Link>
  </div>
);

export default Sidebar;
