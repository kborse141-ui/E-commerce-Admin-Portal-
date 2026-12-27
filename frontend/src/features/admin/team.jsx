
import React from "react";
import AdminLayout from "../components/AdminLayout";

function AdminTeam() {
  const teamMembers = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@example.com",
      role: "Founder",
      status: "Active",
    },
    {
      id: 2,
      name: "Amit Patil",
      email: "amit@example.com",
      role: "Operations Manager",
      status: "Active",
    },
    {
      id: 3,
      name: "Priya Singh",
      email: "priya@example.com",
      role: "Catalog Admin",
      status: "Active",
    },
    {
      id: 4,
      name: "Sneha Verma",
      email: "sneha@example.com",
      role: "Support Agent",
      status: "Inactive",
    },
  ];

  return (
    <AdminLayout>
      <div>
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Team & Roles
            </h1>

            <p className="text-slate-500 mt-2">
              Manage admin team members and their roles.
            </p>
          </div>

          <button
            type="button"
            onClick={() => alert("Add Team Member feature will be added later.")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
          >
            + Add Member
          </button>
        </div>

        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id} className="border-t">
                  <td className="p-4 font-medium text-slate-800">
                    {member.name}
                  </td>

                  <td className="p-4 text-slate-600">
                    {member.email}
                  </td>

                  <td className="p-4 text-slate-600">
                    {member.role}
                  </td>

                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      member.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                      {member.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminTeam;
