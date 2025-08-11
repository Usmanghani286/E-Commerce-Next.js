import React from "react";
import { FiEdit, FiTrash2, FiEye } from "react-icons/fi";

const users = [
  {
    name: "Kristin Watson",
    email: "debra.holt@example.com",
    role: "Buyer",
    accountStatus: "Active",
    verificationStatus: "",
    date: "29 Dec 2022",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Brooklyn Simmons",
    email: "nevaeh.simmons@example.com",
    role: "Seller",
    accountStatus: "Active",
    verificationStatus: "Approved",
    date: "29 Dec 2022",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Kristin Watson",
    email: "debra.holt@example.com",
    role: "Buyer",
    accountStatus: "Active",
    verificationStatus: "",
    date: "29 Dec 2022",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Brooklyn Simmons",
    email: "nevaeh.simmons@example.com",
    role: "Seller",
    accountStatus: "Active",
    verificationStatus: "Approved",
    date: "29 Dec 2022",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Robert Fox",
    email: "tim.jennings@example.com",
    role: "Buyer",
    accountStatus: "Disabled",
    verificationStatus: "",
    date: "12 Dec 2022",
    img: "https://randomuser.me/api/portraits/men/10.jpg",
  },
];

const StatusBadge = ({ status }) => {
  let color = "";
  switch (status) {
    case "Active":
      color = "bg-green-100 text-green-600";
      break;
    case "Disabled":
      color = "bg-red-100 text-red-600";
      break;
    case "Approved":
      color = "bg-blue-100 text-blue-600";
      break;
    case "Pending":
      color = "bg-yellow-100 text-yellow-600";
      break;
    default:
      color = "bg-gray-100 text-gray-600";
  }
  return (
    <span className={`px-2 py-1 text-xs rounded-full font-medium ${color}`}>
      {status}
    </span>
  );
};

export default function UsersTable() {
  return (
    <div className="bg-white rounded-xl shadow p-4 mt-4 overflow-x-auto">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-3">
              <input type="checkbox" />
            </th>
            <th className="p-3">Name</th>
            <th className="p-3">Role</th>
            <th className="p-3">Account Status</th>
            <th className="p-3">Verification Status</th>
            <th className="p-3">Registration Date</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr
              key={idx}
              className="border-b hover:bg-gray-50 transition duration-150"
            >
              <td className="p-3">
                <input type="checkbox" />
              </td>
              <td className="p-3 flex items-center gap-3">
                <img
                  src={user.img}
                  alt={user.name}
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <div className="font-medium text-gray-800">{user.name}</div>
                  <div className="text-gray-500 text-xs">{user.email}</div>
                </div>
              </td>
              <td className="p-3">{user.role}</td>
              <td className="p-3">
                <StatusBadge status={user.accountStatus} />
              </td>
              <td className="p-3">
                {user.verificationStatus && (
                  <StatusBadge status={user.verificationStatus} />
                )}
              </td>
              <td className="p-3">{user.date}</td>
              <td className="p-3 flex gap-2 text-gray-500">
                <button>
                  <FiEye />
                </button>
                <button>
                  <FiEdit />
                </button>
                <button className="text-red-500">
                  <FiTrash2 />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
