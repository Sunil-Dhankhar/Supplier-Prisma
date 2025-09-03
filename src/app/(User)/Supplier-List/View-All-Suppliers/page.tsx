"use client";

import { useEffect, useState } from "react";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  useEffect(() => {
    async function fetchSuppliers() {
      try {
        const res = await fetch("/api/suppliar");
        const data = await res.json();
        setSuppliers(data);
      } catch (err) {
        console.error("Failed to fetch suppliers:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSuppliers();
  }, []);

  // 🔹 Pagination logic
  const totalPages = Math.ceil(suppliers.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = suppliers.slice(indexOfFirstRecord, indexOfLastRecord);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRecordsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1); // Reset to first page when page size changes
  };

  // 🔹 Ellipsis-style page numbers
  const getPageNumbers = (current: number, total: number): (number | "...")[] => {
    const pages: (number | "...")[] = [];
    const delta = 1;

    pages.push(1);

    let left = Math.max(2, current - delta);
    let right = Math.min(total - 1, current + delta);

    if (left > 2) pages.push("..."); // left ellipsis

    for (let i = left; i <= right; i++) {
      pages.push(i);
    }

    if (right < total - 1) pages.push("..."); // right ellipsis

    if (total > 1) pages.push(total); // last page

    return pages;
  };



  const pageItems = getPageNumbers(currentPage, totalPages);

  if (loading) return <p>Loading suppliers...</p>;

  return (
    <div className="p-6 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Suppliers</h1>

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

      <div className="overflow-x-auto shadow-md">
        <table className="w-full text-left">
          <thead className="bg-green-900 uppercase text-sm">
            <tr>
              <th className="px-4 py-2">Sr.No</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2 w-[160px]">Phone</th>
              <th className="px-4 py-2">Type</th>
              <th className="px-4 py-2">Products</th>
              <th className="px-4 py-2">Tax Id</th>
              <th className="px-4 py-2  w-[270px]">Address</th>
              <th className="px-4 py-2">Country</th>
              <th className="px-4 py-2">Since</th>
              <th className="px-4 py-2">Created At</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.map((supplier, index) => (
              <tr key={supplier.id} className="border-b">
                <td className="px-4 py-2">{indexOfFirstRecord + index + 1}</td>
                <td className="px-4 py-2">{supplier.fname} {supplier.lname}</td>
                <td className="px-4 py-2">{supplier.email}</td>
                <td className="px-4 py-2">
                  {typeof supplier.phone === "string"
                    ? JSON.parse(supplier.phone).join(", ")
                    : supplier.phone.join(", ")}
                </td>
                <td className="px-4 py-2">{supplier.vendor_type}</td>
                <td className="px-4 py-2">
                  {typeof supplier.products === "string"
                    ? JSON.parse(supplier.products).join(", ")
                    : supplier.products.join(", ")}
                </td>
                <td className="px-4 py-2">{supplier.tax_id}</td>
                <td className="px-4 py-2">{supplier.com_address}</td>
                <td className="px-4 py-2">{supplier.country}</td>
                <td className="px-4 py-2">{supplier.since}</td>
                <td className="px-4 py-2">
                  {new Date(supplier.created_on).toISOString().slice(0, 19).replace("T", " ")}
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
