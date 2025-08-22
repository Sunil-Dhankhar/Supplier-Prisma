'use client';
import React, { useState } from 'react';
import { FiMenu, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import Link from 'next/link';// Import Link for navigation

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false); // mobile sidebar open/close
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null); // which accordion expanded

  const toggleMenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };
    // Navigation items with submenus
  const navItems = [
    { label: 'Dashboard', children: [{ name: "Overview", href: "/Home/Overview" }, { name: "Stats", href: "/Home/Stats" }] },
    { label: 'Settings', children: [{ name: "Profile", href: "/Accounts-Setting/Profile" }, { name: "Account", href: "/Accounts-Setting/Account" }] },
    { label: 'Reports', children: [{ name: "Sales", href: "/Reports/Sales" }, { name: "Expenses", href: "/Reports/Expenses" }] },
  ];

  return (
    <>
      
      {/* Mobile topbar with hamburger */}
      <div className="md:hidden bg-gray-800 text-white flex justify-between items-center p-4">
        <h1 className="text-lg font-bold">My Dashboard</h1>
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
            {navItems.map(({ label, children }) => (
              <li key={label} className="mb-2">
                <button
                  onClick={() => toggleMenu(label)}
                  className="flex justify-between items-center w-full px-2 py-2 hover:bg-gray-700 rounded focus:outline-none"
                  aria-expanded={expandedMenu === label}
                >
                  <span>{label}</span>
                  {expandedMenu === label ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                {/* Accordion submenu */}
                <ul
                  className={`pl-4 mt-2 space-y-1 overflow-hidden transition-all duration-300 ${
                    expandedMenu === label ? 'max-h-40' : 'max-h-0'
                  }`}
                >
                  {children.map(({ name, href }) => (
                    <li
                      key={href}
                      className="text-sm hover:bg-gray-800 p-2 rounded cursor-pointer"
                      tabIndex={expandedMenu === label ? 0 : -1}
                    >
                      <Link href={href}>{name}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Overlay behind sidebar on mobile */}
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
