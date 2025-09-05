"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  username: string;
  email: string;
  role: string;
};

interface Role {
  id: string;
  role: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("/api/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await fetch("/api/roles");
        const data: Role[] = await res.json();
        setRoles(data);
      } catch (err) {
        console.error("Failed to fetch roles", err);
      }
    };
    fetchRoles();
  }, []);

  const getRoleName = (roleId: string) => {
    const roleObj = roles.find((r) => r.id === roleId);
    return roleObj ? roleObj.role : "Unknown";
  };

  const capitalizeFirstWord = (text: string) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  // 🔹 Pagination logic
  const totalPages = Math.ceil(users.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = users.slice(indexOfFirstRecord, indexOfLastRecord);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleRecordsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const getPageNumbers = (current: number, total: number): (number | "...")[] => {
    const pages: (number | "...")[] = [];
    const delta = 1;
    pages.push(1);

    let left = Math.max(2, current - delta);
    let right = Math.min(total - 1, current + delta);

    if (left > 2) pages.push("...");
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < total - 1) pages.push("...");
    if (total > 1) pages.push(total);

    return pages;
  };

  const pageItems = getPageNumbers(currentPage, totalPages);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 space-y-2 sm:space-y-0  -mt-10 md:mt-0">
        <h1 className="text-2xl font-bold">Users</h1>
        <div className="flex items-center">
          <label htmlFor="records" className="mr-2">Show:</label>
          <select
            id="records"
            value={recordsPerPage}
            onChange={handleRecordsChange}
            className="border rounded px-2 py-1"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-xs sm:text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-2 py-2 sm:px-6 sm:py-3">Sr.No</th>
              <th className="px-2 py-2 sm:px-6 sm:py-3">Username</th>
              <th className="px-2 py-2 sm:px-6 sm:py-3">Email</th>
              <th className="px-2 py-2 sm:px-6 sm:py-3">Role</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800">
            {currentRecords.map((user, idx) => (
              <tr key={user.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="px-2 py-2 sm:px-6 sm:py-4">{indexOfFirstRecord + idx + 1}</td>
                <td className="px-2 py-2 sm:px-6 sm:py-4">{capitalizeFirstWord(user.username)}</td>
                <td className="px-2 py-2 sm:px-6 sm:py-4">{user.email}</td>
                <td className="px-2 py-2 sm:px-6 sm:py-4">{capitalizeFirstWord(getRoleName(user.role))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-4 space-x-2 flex-wrap">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        {pageItems.map((item, idx) =>
          item === "..." ? (
            <span key={`ellipsis-${idx}`} className="px-3 py-1 select-none">…</span>
          ) : (
            <button
              key={`page-${item}`}
              onClick={() => handlePageChange(item as number)}
              className={`px-3 py-1 border rounded ${currentPage === item ? "bg-green-700 text-white" : ""}`}
            >
              {item}
            </button>
          )
        )}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
