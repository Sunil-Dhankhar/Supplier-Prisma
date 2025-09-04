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
  <div className="p-4 sm:p-6 min-h-screen">
    {/* Header */}
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 space-y-2 sm:space-y-0 -mt-10 md:mt-0">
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

    {/* Table container */}
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-xs sm:text-sm text-left text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th className="px-2 py-2 sm:px-6 sm:py-3">Sr.No</th>
            <th className="px-2 py-2 sm:px-6 sm:py-3">Name</th>
            <th className="px-2 py-2 sm:px-6 sm:py-3">Email</th>
            <th className="px-2 py-2 sm:px-6 sm:py-3 w-[140px]">Phone</th>
            <th className="px-2 py-2 sm:px-6 sm:py-3 md:table-cell">Type</th>
            <th className="px-2 py-2 sm:px-6 sm:py-3 md:table-cell">Products</th>
            <th className="px-2 py-2 sm:px-6 sm:py-3 lg:table-cell">Tax Id</th>
            {/* <th className="px-2 py-2 sm:px-6 sm:py-3 lg:table-cell w-[220px]">Address</th> */}
            <th className="px-2 py-2 sm:px-6 sm:py-3 lg:table-cell">Country</th>
            <th className="px-2 py-2 sm:px-6 sm:py-3 lg:table-cell">Since</th>
            <th className="px-2 py-2 sm:px-6 sm:py-3 lg:table-cell">Created At</th>
          </tr>
        </thead>

        <tbody className="bg-white dark:bg-gray-800">
          {currentRecords.map((supplier, index) => (
            <tr
              key={supplier.id}
              className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <td className="px-2 py-2 sm:px-6 sm:py-4">{indexOfFirstRecord + index + 1}</td>
              <td className="px-2 py-2 sm:px-6 sm:py-4">{supplier.fname} {supplier.lname}</td>
              <td className="px-2 py-2 sm:px-6 sm:py-4 break-words">{supplier.email}</td>
              <td className="px-2 py-2 sm:px-6 sm:py-4">
                {typeof supplier.phone === "string"
                  ? JSON.parse(supplier.phone).join(", ")
                  : supplier.phone.join(", ")}
              </td>
              <td className="px-2 py-2 sm:px-6 sm:py-4 md:table-cell">{supplier.vendor_type}</td>
              <td className="px-2 py-2 sm:px-6 sm:py-4 md:table-cell">
                {typeof supplier.products === "string"
                  ? JSON.parse(supplier.products).join(", ")
                  : supplier.products.join(", ")}
              </td>
              <td className="px-2 py-2 sm:px-6 sm:py-4 lg:table-cell">{supplier.tax_id}</td>
              {/* <td className="px-2 py-2 sm:px-6 sm:py-4 lg:table-cell">{supplier.com_address}</td> */}
              <td className="px-2 py-2 sm:px-6 sm:py-4 lg:table-cell">{supplier.country}</td>
              <td className="px-2 py-2 sm:px-6 sm:py-4 lg:table-cell">{supplier.since}</td>
              <td className="px-2 py-2 sm:px-6 sm:py-4 lg:table-cell">
                {new Date(supplier.created_on).toISOString().slice(0, 19).replace("T", " ")}
              </td>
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
