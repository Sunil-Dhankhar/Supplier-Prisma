'use client';
import React, { useEffect, useState } from 'react';
import { FiMenu, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import Link from 'next/link';

export default function Sidebar() {
  const [userRole, setUserRole] = useState<string>("user"); // default role
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("/api/me");
        if (!res.ok) return;
        const data = await res.json();
        
        setUserRole(data.user.role);
      } catch (err) {
        console.error(err);
      }
    }
    alert(userRole);
    fetchUser();
  }, []);

  const toggleMenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  const navItems = [
    { label: 'Dashboard', href: "/", allowedRoles: ["admin", "manager", "user"] },
    { label: 'Attendance', href: "/Attendance-Detail/Add_New_Attendance/", allowedRoles: ["admin", "manager"] },
    { label: 'Productions', children: [], allowedRoles: ["admin"] },
    { label: 'Networking', children: [], allowedRoles: ["admin"] },
    {
      label: 'Supplier List',
      children: [
        { name: "Add New Supplier", href: "/Supplier-List/Add-New-Supplier" },
        { name: "View All Suppliers", href: "/Supplier-List/View-All-Suppliers" }
      ],
      allowedRoles: ["admin"]
    },
    { label: 'Work Orders', children: [], allowedRoles: ["admin"] },
    {
      label: 'Users',
      children: [
        { name: "Add User", href: "/users/add-user" },
        { name: "All Users", href: "/users/all-users" }
      ],
      allowedRoles: ["admin"]
    },
  ];

  const filteredNav = navItems.filter(item =>
    item.allowedRoles.includes(userRole)
  );

  return (
    <>
      {/* Mobile topbar */}
      <div className="md:hidden bg-gray-800 text-white flex justify-between items-center p-4 mb-10">
        <h1 className="text-lg font-bold">Erosteps Dashboard</h1>
        <button onClick={() => setIsOpen(true)} aria-label="Open menu" className="focus:outline-none">
          <FiMenu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-15 left-0 h-full w-60 bg-gray-900 text-white p-8 z-40 transform transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:fixed md:flex-shrink-0`}
        role="navigation"
        aria-label="Sidebar Navigation"
      >
        <h2 className="text-3xl font-semibold mb-6">Sidebar</h2>
        <nav>
          <ul>
            {filteredNav.map(({ label, children = [], href }) => (
              <li key={label} className="mb-2">
                {href ? (
                  <Link
                    href={href}
                    className="flex justify-between items-center w-full px-2 py-2 hover:bg-gray-700 rounded"
                  >
                    {label}
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => toggleMenu(label)}
                      className="flex justify-between items-center w-full px-2 py-2 hover:bg-gray-700 rounded focus:outline-none"
                      aria-expanded={expandedMenu === label}
                    >
                      <span>{label}</span>
                      {children.length !== 0 && (expandedMenu === label ? <FiChevronUp /> : <FiChevronDown />)}
                    </button>
                    <ul
                      className={`pl-4 mt-2 space-y-1 overflow-hidden transition-all duration-300 ${
                        expandedMenu === label ? 'max-h-40' : 'max-h-0'
                      }`}
                    >
                      {children.map(({ name, href }) => (
                        <li
                          key={href}
                          className="text-sm p-0"
                          tabIndex={expandedMenu === label ? 0 : -1}
                        >
                          <Link
                            href={href}
                            className="block hover:bg-gray-800 p-2 rounded w-full"
                          >
                            {name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
