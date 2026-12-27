
const API_URL = "http://localhost:8000/api/v1";

export async function getAdminProfile() {
  const token = localStorage.getItem("adminToken");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/auth/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Unable to fetch admin profile.");
  }

  return await response.json();
}

export function logoutAdmin() {
  localStorage.removeItem("adminToken");
}
