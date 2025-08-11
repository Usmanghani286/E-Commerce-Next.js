"use client";

import { FaHeart } from "react-icons/fa";
import Image from "next/image";

export default function ProductGrid() {
  const products1 = [
    {
      id: 1,
      img: "/image1.png",
      price: "$500.00",
      time: "1hr ago",
      location: "College Road, Islamabad",
    },
    {
      id: 2,
      img: "/image2.png",
      price: "$800.00",
      time: "2hr ago",
      location: "College Road, Islamabad",
    },
    {
      id: 3,
      img: "/image3.png",
      price: "$850.00",
      time: "2hr ago",
      location: "College Road, Islamabad",
    },
    {
      id: 4,
      img: "/image4.png",
      price: "$805.00",
      time: "2hr ago",
      location: "College Road, Islamabad",
    },
  ];

  const products2 = [
    {
      id: 5,
      img: "/image5.png",
      price: "$550.00",
      time: "1hr ago",
      location: "College Road, Islamabad",
    },
    {
      id: 6,
      img: "/image6.png",
      price: "$880.00",
      time: "2hr ago",
      location: "College Road, Islamabad",
    },
    {
      id: 7,
      img: "/image11.png",
      price: "$899.00",
      time: "2hr ago",
      location: "College Road, Islamabad",
    },
    {
      id: 8,
      img: "/image8.png",
      price: "$799.00",
      time: "2hr ago",
      location: "College Road, Islamabad",
    },
  ];

  const Section = ({ title, products }) => (
    <div className="mb-10">
      {/* Heading */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">{title}</h2>
        <button className="text-blue-800 font-bold hover:underline">
          See All
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id} // ✅ Now every product has a unique id
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden relative"
          >
            {/* Image */}
            <div className="relative w-full h-48">
              <Image
                src={p.img}
                alt={`Product ${p.id}`}
                fill
                className="object-cover"
              />
              {/* Heart Icon */}
              <button className="absolute top-3 right-3 text-gray-400 p-2 shadow">
                <FaHeart className="text-white hover:text-red-600" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="text-lg font-bold">{p.price}</p>
              <p className="text-xs text-gray-400 mt-1">{p.location}</p>
              <p className="text-xs text-gray-400">{p.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <Section title="Recommended For You" products={products1} />
      <Section title="Furniture" products={products2} />
    </div>
  );
}
