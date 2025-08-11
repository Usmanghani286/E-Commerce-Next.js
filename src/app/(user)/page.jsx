import React from "react";
import { MdGavel } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import ProductGrid from "@/components/ProductGrid";

const UserPage = () => {
  return (
    <div className="flex flex-col justify-center gap-8 items-center w-full h-full">
      <div className="flex max-w-7xl pt-5">
        <img className="rounded-3xl w-280" src="img2.png" alt="image" />
      </div>
      <div className="flex justify-center w-full max-h-140 h-screen">
        <div className="flex flex-row w-full max-w-7xl">
          <div className="flex justify-center items-center w-full max-w-3xl">
            <div className="flex flex-col gap-5 text-direction-left bg-white w-120 h-100">
              <span className="flex font-bold text-2xl">
                Iphone 6s, 10/10 condition..
              </span>
              <span className="flex ">
                Lorem ipsum dolor sit amThis device is pre-owned and fully
                functional, with minor signs of use (if any). Available in
                multiple storage options and colors ...
              </span>
              <button className="flex items-center justify-between bg-purple-900 text-white px-5 py-3 rounded-lg w-50 h-15 hover:bg-blue-600 transition">
                <MdGavel />
                <span>Place your Bid </span>
                <FaArrowRight />
              </button>
              <span className="flex text-2xl font-bold ">
                Auction Ending In
              </span>
              <div className="flex flex-row  gap-5">
                <div className="flex bg-blue-300 w-15 h-15 rounded-2xl justify-center items-center text-3xl font-bold">
                  04
                </div>
                <div className="flex bg-blue-300 w-15 h-15 rounded-2xl justify-center items-center text-3xl font-bold">
                  21
                </div>
                <div className="flex bg-blue-300 w-15 h-15 rounded-2xl justify-center items-center text-3xl font-bold">
                  04
                </div>
              </div>
              <div className="flex flex-row pl-4 text-2xl gap-10">
                <span>Hr</span>
                <span>Mins</span>
                <span>Sec</span>
              </div>
            </div>
          </div>
          <div className="flex  w-full max-w-4xl">
            <div className="flex justify-center items-center w-125">
              <img
                className="flex rounded-3xl w-100 h-100"
                src="picture.jpg"
                alt="picture"
              />
            </div>
            <div className="flex flex-col pt-17 gap-8  w-35">
              <img
                className="flex w-20 h-20 rounded-2xl"
                src="picture.jpg"
                alt="picture"
              />
              <img
                className="flex w-20 h-20 rounded-2xl"
                src="picture.jpg"
                alt="picture"
              />
              <img
                className="flex w-20 h-20 rounded-2xl"
                src="picture.jpg"
                alt="picture"
              />
              <img
                className="flex w-20 h-20 rounded-2xl"
                src="picture.jpg"
                alt="picture"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white max-w-7xl w-full">
        <ProductGrid />;
      </div>
    </div>
  );
};

export default UserPage;
