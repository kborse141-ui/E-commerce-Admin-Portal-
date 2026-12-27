
import React from "react";
import AdminSidebar from "./sidebar";

function AdminLayout({ children, role = "founder" }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar role={role} />

      <main className="flex-1 p-6 overflow-x-auto">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;
