"use client";

import React, { useEffect, useState } from "react";

type Attendance = {
  id: number;
  userid: number;
  username: string;
  status: string;
  extra: number;
  less: number;
  created_at: string;
};

type User = {
  id: string;
  username: string;
};

export default function AttendanceStats() {
  const [attendanceData, setAttendanceData] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);

  // 🔹 Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  // Fetch attendance data
  useEffect(() => {
    async function fetchAttendance() {
      try {
        const res = await fetch("/api/attendance");
        const data: Attendance[] = await res.json();
        setAttendanceData(data);
      } catch (err) {
        console.error("Failed to fetch attendance:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchAttendance();
  }, []);

  // Fetch users
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data: { id: number; username: string }[]) => {
        setUsers(data.map((u) => ({ id: String(u.id), username: u.username })));
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // 🔹 Pagination logic
  const totalPages = Math.ceil(attendanceData.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = attendanceData.slice(indexOfFirstRecord, indexOfLastRecord);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRecordsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1); // reset when page size changes
  };

  // 🔹 Build page list with ellipses
  const getPageNumbers = (
    current: number,
    total: number
  ): (number | "...")[] => {
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const pages: (number | "...")[] = [];
    const last = total;

    // Always include first page
    pages.push(1);

    // Insert ellipsis if needed
    if (current > 3) {
      pages.push("...");
    }

    // Middle pages: show current ±1
    const start = Math.max(2, current - 1);
    const end = Math.min(last - 1, current + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    // Insert ellipsis if needed
    if (current < last - 2) {
      pages.push("...");
    }

    // Always include last page
    pages.push(last);

    return pages;
  };


  const pageItems = getPageNumbers(currentPage, totalPages);

  return (
    <div className="font-sans min-h-screen sm:p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-white-900 text-2xl font-bold">Attendance Stats</h1>

        {/* page size selector on right side of heading */}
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

      {loading ? (
        <p>Loading attendance...</p>
      ) : attendanceData.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <div>
          <div className="overflow-x-auto shadow-md">
            <table className="w-full">
              <thead className="bg-green-900 uppercase text-sm">
                <tr>
                  <th className="px-4 py-2">Sr.No</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Extra</th>
                  <th className="px-4 py-2">Less</th>
                  <th className="px-4 py-2">Created At</th>
                </tr>
              </thead>
              <tbody>
                {currentRecords.map((log, index) => (
                  <tr key={log.id }
                    className="border-b">
                    <td className="px-4 text-center py-2">
                      {indexOfFirstRecord + index + 1}
                    </td>
                    <td className="px-4 text-center py-2">
                      {log.username
                        ? log.username.charAt(0).toUpperCase() + log.username.slice(1)
                        : "NULL"}
                    </td>
                    <td className="px-4 text-center py-2 capitalize">{log.status}</td>
                    <td className="px-4 text-center py-2">{log.extra}</td>
                    <td className="px-4 text-center py-2">{log.less}</td>
                    <td className="px-4 text-center py-2">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 🔹 Ellipsis Pagination Controls */}
          <div className="flex justify-center items-center mt-4 space-x-2">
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
                  className={`px-3 py-1 border rounded ${currentPage === item ? "bg-green-700 text-white" : ""
                    }`}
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
      )}
    </div>
  );
}
