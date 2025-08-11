import React from 'react'
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
   <footer className="bg-white text-white py-8 px-6">
      <div className="max-w-7xl mx-auto rounded-3xl py-9 bg-purple-900 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <div className="text-lg pl-10 font-semibold mb-4">
        <Link href="/">
          <Image className=" flex rounded-full" src="/img3.png" height={50} width={50} alt="logo" />
        </Link></div>
        <div className='flex flex-row items-end pl-15 gap-1 pt-20'>
        <Link href="/">
          <Image className=" flex rounded-full" src="/face.png" height={25} width={25} alt="logo" />
        </Link>
        <Link href="/">
          <Image className=" flex rounded-full" src="/twittwer.png" height={25} width={25} alt="logo" />
        </Link>
        <Link href="/">
          <Image className=" flex rounded-full" src="/github.png" height={25} width={25} alt="logo" />
        </Link>
        </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-3 text-purple-200 group-hover:text-white transition-colors duration-300">Pages</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">Home</Link></li>
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">Categories</Link></li>
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">Items</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-3 text-purple-200 group-hover:text-white transition-colors duration-300">Legal and Policies</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1' href="#">Terms & Conditions</Link></li>
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">Privacy Policy</Link></li>
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">Cookie Policy</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-3 text-purple-200 group-hover:text-white transition-colors duration-300">Platform Information</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">About</Link></li>
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">How It Works</Link></li>
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">FAQs</Link></li>
            <li><Link className='text-white hover:text-purple-200 hover:translate-x-2 transform transition-all duration-300 block py-1'  href="#">Contact Us</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer