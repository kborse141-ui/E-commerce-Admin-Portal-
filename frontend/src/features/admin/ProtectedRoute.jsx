
import React from "react";
import { hasPermission } from "./permissions";

function ProtectedRoute({ role, permission, children }) {
  const allowed = hasPermission(role, permission);

  if (!allowed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h1 className="text-3xl font-bold text-red-600">
            Access Denied
          </h1>

          <p className="text-slate-600 mt-3">
            You do not have permission to view this page.
          </p>
        </div>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
