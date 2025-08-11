import React from "react";

const Layout = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen">
      <div className="hidden md:flex w-full h-full">
        <img
          src="welcome.png"
          alt="versal"
          className="w-full h-full object-cover rounded-2xl"
        />
      </div>
      <div className="flex flex-col justify-center items-center bg-gray-50 p-6">
        <div className="flex flex-col w-full max-w-md gap-5 px-7 py-5 bg-white rounded-lg shadow-lg">
          <div className="font-bold text-3xl md:text-4xl text-center md:text-left">
            <h1>Welcome Back</h1>
          </div>
          <div className="text-gray-700 text-center md:text-left">
            Log in to explore exciting auctions <br /> and unique finds.
          </div>
          <div className="flex font-bold flex-col gap-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium">
                Email
              </label>
              <input
                className="mt-1 bg-gray-50 px-5 hover:bg-gray-100 border w-full h-12 rounded"
                type="email"
                id="email"
                placeholder="Enter your email, username, or phone"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium">
                Password
              </label>
              <input
                className="mt-1 bg-gray-50 px-5 hover:bg-gray-100 border w-full h-12 rounded"
                type="password"
                id="password"
                placeholder="Enter your password"
              />
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="form-checkbox size-4" />
              <span className="text-gray-800">Keep me logged in</span>
            </label>
            <a href="#" className="text-cyan-800 hover:underline">
              Forgot password?
            </a>
          </div>
          <button className="w-full h-12 rounded-full bg-cyan-600 text-white font-bold text-lg hover:bg-cyan-700 transition">
            Log into your account
          </button>
          <div className="flex justify-center items-center text-sm">
            New to Mumtlikaty?
            <a href="#" className="ml-1 text-cyan-800 hover:underline">
              Create Account
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
