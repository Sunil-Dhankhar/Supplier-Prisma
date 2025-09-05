"use client";

import React, { useEffect, useState, useMemo } from "react";
import Select from "react-select";
import AttendanceStats from "./AttendanceStats";


type User = {
  id: string;
  username: string;
  role: string;
};

interface Role {
  id: string;
  role: string;
}

type AttendanceStatus = "PRESENT" | "ABSENT";

type EmployeeOption = {
  value: string;
  label: string;
};

export default function AddAttendance() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedEmployee, setSelectedEmployee] = useState<string>("");
  const [status, setStatus] = useState<AttendanceStatus | "">("PRESENT");
  const [extra, setExtra] = useState<string>("");
  const [less, setLess] = useState<string>("");

  const [logs, setLogs] = useState<
    { id: string; empName: string; status: string; extra: string; less: string }[]
  >([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [usersRes, rolesRes] = await Promise.all([
          fetch("/api/users"),
          fetch("/api/roles"),
        ]);
        if (!usersRes.ok || !rolesRes.ok) {
          throw new Error("Failed to fetch data");
        }
        const usersData: User[] = await usersRes.json();
        const rolesData: Role[] = await rolesRes.json();

        setUsers(usersData.map((u) => ({ ...u, id: String(u.id) })));
        setRoles(rolesData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching users or roles:", err);
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const employeeOptions: EmployeeOption[] = useMemo(() => {
    return users.map((u) => {
      const roleName = roles.find((r) => r.id === u.role)?.role || "Unknown";
      return { value: u.id, label: `${u.username} (${roleName})` };
    });
  }, [users, roles]);

  const handleSubmit = async () => {
    if (!selectedEmployee || !status) {
      alert("Please select employee and status");
      return;
    }

    const emp = users.find((u) => u.id === selectedEmployee);
    const empName = emp?.username || "";

    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: selectedEmployee,
          status,
          extra: status === "PRESENT" ? extra : "0",
          less: status === "PRESENT" ? less : "0",
        }),
      });

      if (res.ok) {
        setLogs((prev) => [
          ...prev,
          {
            id: selectedEmployee,
            empName,
            status,
            extra: status === "PRESENT" ? extra : "0",
            less: status === "PRESENT" ? less : "0",
          },
        ]);
        setExtra("");
        setLess("");
        setStatus("");
        setSelectedEmployee("");
        alert("Attendance saved!");
      } else {
        const data = await res.json();
        alert(`Error: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      alert("Error saving attendance");
    }
  };

  if (loading) return <div>Loading data...</div>;

  return (
    <div className="max-w-6xl mx-auto -mt-10 md:mt-10 space-y-8">
      {/* --- Inline Attendance Form --- */}
      <div className="p-6 bg-white rounded-xl shadow-md ">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Add Attendance</h2>

        <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-end">
          {/* Employee */}
          <div className="flex-1 min-w-[80px] md:max-w-[280px]">
            <label
              htmlFor="employee"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Employee
            </label>
            <Select
              options={employeeOptions}
              value={employeeOptions.find((option) => option.value === selectedEmployee)}
              onChange={(option) => setSelectedEmployee(option?.value || "")}
              placeholder="Select"
              className="text-gray-800"
              isClearable
            />
          </div>

          {/* Status */}
          <div className="flex-1 md:max-w-[200px]">
            <label
              htmlFor="status"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Status
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as AttendanceStatus)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-gray-800 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="PRESENT">Present</option>
              <option value="ABSENT">Absent</option>
            </select>
          </div>

          {/* Extra Hour & Less Hour only if PRESENT */}
          {status !== "ABSENT" && (
            <>
              <div className="flex-1 md:max-w-[80px]">
                <label
                  htmlFor="extra"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Extra Hour
                </label>
                <input
                  id="extra"
                  type="number"
                  step="0.1"
                  min="0.0"
                  max="60.0"
                  value={extra}
                  onChange={(e) => setExtra(e.target.value)}
                  placeholder="0"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-gray-800 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex-1 md:max-w-[80px]">
                <label
                  htmlFor="less"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Less Hour
                </label>
                <input
                  id="less"
                  type="number"
                  step="0.1"
                  min="0.0"
                  max="60.0"
                  value={less}
                  onChange={(e) => setLess(e.target.value)}
                  placeholder="0"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-gray-800 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </>
          )}

          {/* Submit */}
          <div className="min-w-[100px]">
            <button
              onClick={handleSubmit}
              className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* --- Attendance Logs Table --- */}
      <AttendanceStats newLogs={logs} />
    </div>
  );
}

