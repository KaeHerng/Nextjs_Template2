"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

export default function DashboardWidgets({ data }) {
  const [selectedItem, setSelectedItem] = useState(null);

  if (!data) return null;

  return (
    <div className="flex flex-col gap-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.items?.map((item) => (
          <div
            key={item.id}
            className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition cursor-pointer flex flex-col justify-between"
            onClick={() => setSelectedItem(item)}
          >
            <h3 className="text-lg font-semibold text-gray-700">{item.title}</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{item.summary}</p>
            <p className="text-sm text-gray-400 mt-1">{item.details}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders Table */}
      {data.recentOrders?.length > 0 && (
        <div className="bg-white rounded-2xl shadow overflow-x-auto">
          <h3 className="text-lg font-semibold text-gray-700 p-6 border-b">Recent Orders</h3>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.customer}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.total}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        order.status === "Shipped"
                          ? "bg-green-100 text-green-800"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Selected Stats Details */}
      {selectedItem && (
        <div className="mt-4 p-6 bg-blue-50 rounded-2xl shadow">
          <h4 className="font-bold text-lg">{selectedItem.title}</h4>
          <p className="text-gray-700 mt-2">{selectedItem.details}</p>
        </div>
      )}
    </div>
  );
}
