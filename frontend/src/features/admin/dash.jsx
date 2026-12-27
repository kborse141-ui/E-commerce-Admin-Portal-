
import React from "react";
import AdminLayout from "./layout";

function AdminDashboard({ role = "founder" }) {
  const dashboardData = [
    {
      title: "Total Revenue",
      value: "₹0",
      description: "Total sales revenue",
    },
    {
      title: "Orders Today",
      value: "0",
      description: "Orders received today",
    },
    {
      title: "Pending Shipments",
      value: "0",
      description: "Orders waiting to ship",
    },
    {
      title: "Low-Stock Alerts",
      value: "0",
      description: "Products with low stock",
    },
  ];

  return (
    <AdminLayout role={role}>
      <div>
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Admin Dashboard
            </h1>

            <p className="text-slate-500 mt-2">
              Welcome to your E-Commerce Admin Portal.
            </p>
          </div>

          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold">
            Role: {role.replaceAll("_", " ")}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {dashboardData.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow p-6"
            >
              <h2 className="text-slate-500 text-sm font-medium">
                {item.title}
              </h2>

              <p className="text-3xl font-bold text-slate-800 mt-3">
                {item.value}
              </p>

              <p className="text-sm text-slate-400 mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow p-6 mt-8">
          <h2 className="text-xl font-bold text-slate-800">
            Sales Overview
          </h2>

          <p className="text-slate-500 mt-3">
            Sales chart will be added later.
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
