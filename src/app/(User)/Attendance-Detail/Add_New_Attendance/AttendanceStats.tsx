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

type AttendanceStatsProps = {
  newLogs?: {
    id: string;
    empName: string;
    status: string;
    extra: string;
    less: string;
  }[];
};

type User = {
  id: string;
  username: string;
};


export default function AttendanceStats({ newLogs = [] }: AttendanceStatsProps) {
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

  const combinedData = [
    ...newLogs.map((log) => ({
      id: Number(log.id),
      userid: Number(log.id),
      username: log.empName,
      status: log.status,
      extra: Number(log.extra),
      less: Number(log.less),
      created_at: new Date().toISOString(),
    })),
    ...attendanceData
  ];

  // 🔹 Pagination logic
  const totalPages = Math.ceil(combinedData.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = combinedData.slice(indexOfFirstRecord, indexOfLastRecord);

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
    <div className="border rounded-xl border-gray-100 font-sans sm:p-8 p-4 bg-white shadow-md mb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-2">
        <h1 className="text-gray-900 text-xl sm:text-2xl font-bold">
          Attendance Stats
        </h1>

        {/* Page size selector */}
        <div className="flex items-center">
          <label htmlFor="records" className="mr-2 text-sm sm:text-base">
            Show:
          </label>
          <select
            id="records"
            value={recordsPerPage}
            onChange={handleRecordsChange}
            className="border rounded px-2 py-1 text-sm sm:text-base"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* Table + Content */}
      {loading ? (
        <p>Loading attendance...</p>
      ) : attendanceData.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <div>
          {/* 🔹 Make table horizontally scrollable on mobile */}
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="min-w-full text-sm text-left text-gray-500">
              <thead className="bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-3 sm:px-6 py-3">Sr.No</th>
                  <th scope="col" className="px-3 sm:px-6 py-3">Name</th>
                  <th scope="col" className="px-3 sm:px-6 py-3">Status</th>
                  <th scope="col" className="px-3 sm:px-6 py-3">Extra</th>
                  <th scope="col" className="px-3 sm:px-6 py-3">Less</th>
                  <th scope="col" className="px-3 sm:px-6 py-3">Created At</th>
                </tr>
              </thead>
              <tbody>
                {currentRecords.map((log, index) => (
                  <tr
                    key={index + 1}
                    className="bg-white text-gray-600 border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-3 sm:px-4 text-center py-2">
                      {indexOfFirstRecord + index + 1}
                    </td>
                    <td className="px-3 sm:px-6 py-2">
                      {log.username
                        ? log.username.charAt(0).toUpperCase() + log.username.slice(1)
                        : "NULL"}
                    </td>
                    <td className="px-3 sm:px-6 py-2 capitalize">{log.status}</td>
                    <td className="px-3 sm:px-6 py-2">{log.extra}</td>
                    <td className="px-3 sm:px-6 py-2">{log.less}</td>
                    <td className="px-3 sm:px-6 py-2 whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 🔹 Pagination */}
          <div className="flex flex-wrap justify-center items-center mt-4 gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded disabled:opacity-50 text-sm sm:text-base"
            >
              Prev
            </button>

            {pageItems.map((item, idx) =>
              item === "..." ? (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-3 py-1 select-none text-sm sm:text-base"
                >
                  …
                </span>
              ) : (
                <button
                  key={`page-${item}`}
                  onClick={() => handlePageChange(item as number)}
                  className={`px-3 py-1 border rounded text-sm sm:text-base ${currentPage === item ? "bg-green-700 text-white" : ""
                    }`}
                >
                  {item}
                </button>
              )
            )}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border rounded disabled:opacity-50 text-sm sm:text-base"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );

}
