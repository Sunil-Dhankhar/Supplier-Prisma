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

  // Fetch attendance data from API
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

  const [users, setUsers] = useState<User[]>([]);

  // 🔹 Fetch users from /api/users
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data: { id: number; username: string }[]) => {
        setUsers(data.map((u) => ({ id: String(u.id), username: u.username })));
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  return (
    <div className="font-sans min-h-screen sm:p-8">
      <h1 className="text-white-900 text-2xl font-bold mb-4">
        Attendance Stats
      </h1>

      {loading ? (
        <p>Loading attendance...</p>
      ) : attendanceData.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead className="bg-green-900">
              <tr>
                <th className="px-4 py-2 border-b">Sr.No</th>
                <th className="px-4 py-2 border-b">Name</th>
                <th className="px-4 py-2 border-b">Status</th>
                <th className="px-4 py-2 border-b">Extra</th>
                <th className="px-4 py-2 border-b">Less</th>
                <th className="px-4 py-2 border-b">Created At</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((log, index) => (
                <tr key={log.userid}>
                  <td className="px-4 text-center py-2 border-b">{index + 1}</td>
                  <td className="px-4 text-center py-2 border-b">
                    {log.username
                      ? log.username.charAt(0).toUpperCase() + log.username.slice(1)
                      : "NULL"}
                  </td>
                  <td className="px-4 text-center py-2 border-b capitalize">{log.status}</td>
                  <td className="px-4 text-center py-2 border-b">{log.extra}</td>
                  <td className="px-4 text-center py-2 border-b">{log.less}</td>
                  <td className="px-4 text-center py-2 border-b">
                    {new Date(log.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
