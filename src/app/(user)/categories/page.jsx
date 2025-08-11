import React from "react";
import { FaHeart } from "react-icons/fa";

const UserCategoriesPage = () => {
  return (
    <div className="flex bg-black text-9xl justify-center items-center w-full h-150 font-bold text-cyan-400 rounded-full ">
      Usman Ghani{" "}
      <button className="absolute top-8 right-50 text-blue-900 p-120 shadow">
        <FaHeart className="text-white hover:text-red-500" />
      </button>
    </div>
  );
};

export default UserCategoriesPage;
