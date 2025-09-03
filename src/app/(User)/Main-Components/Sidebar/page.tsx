'use client'; // This is a client component used for convert server component into client component
import React, { useState } from 'react'; // import react library wihth useState hook
import { FiMenu, FiChevronDown, FiChevronUp } from 'react-icons/fi'; // import rect fi icon library
import Link from 'next/link';// import Link for navigation
import { useRouter } from 'next/navigation';

export default function Sidebar() { // initilize and export Sidebar component
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false); // initlize state for mobile sidebar
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null); // initilize state for expand Accordion menu

  const toggleMenu = (menu: string) => { // initialize function to toggle menu with argument as menu or string value
    setExpandedMenu(expandedMenu === menu ? null : menu); // toggle the expanded menu state 
  };
  // Navigation items with submenus
  const navItems = [
    { label: 'Dashboard', href: "/" },
    { label: 'Attendance', children: [{ name: "Add Attendance", href: "/Attendance-Detail/Add_New_Attendance" }, { name: "View Attendance Stats", href: "/Attendance-Detail/View-Attendance-Stats" }] },
    { label: 'Productions', children: [] },
    { label: 'Networking', children: [] },
    { label: 'Supplier List', children: [{ name: "Add New Supplier", href: "/Supplier-List/Add-New-Supplier" }, { name: "All Suppliers", href: "/Supplier-List/View-All-Suppliers" }] },
    { label: 'Work Orders', children: [] },
    { label: 'Add User', href: "/add-user/" },
  ];

  return (
    <>
      {/* Mobile topbar with hamburger menu Icon */}
      <div className="md:hidden bg-gray-800 text-white flex justify-between items-center p-4 mb-15">{/* activate this div when screen size is less than 768px */}
        <h1 className="text-lg font-bold">Erosteps Dashboard</h1>
        <button onClick={() => setIsOpen(true)} aria-label="Open menu" className="focus:outline-none">{/* hamburger button with call back function for change state */}
          <FiMenu size={24} /> {/* hamburger icon */}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-15 left-0 h-full w-60 bg-gray-900 text-white p-8 z-40 transform transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:fixed md:flex-shrink-0`} /* if condition is true then => translate-x-0 = (sidebar visible) else => -translate-x-full = (sidebar hidden) */
        role="navigation"
        aria-label="Sidebar Navigation"
      >
        <h2 className="text-3xl font-semibold mb-6">Sidebar</h2>
        <nav> {/* start navigation */}
          <ul>
            {navItems.map(({ label, children, href }) => (
              <li key={label} className="mb-2">
                {href ? (
                  // Direct link for items like Add User
                  <Link
                    href={href}
                    className="flex justify-between items-center w-full px-2 py-2 hover:bg-gray-700 rounded"
                  >
                    {label}
                  </Link>
                ) : (
                  // Accordion for items with children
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
                      className={`pl-4 mt-2 space-y-1 overflow-hidden transition-all duration-300 ${expandedMenu === label ? 'max-h-40' : 'max-h-0'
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
                  </>
                )}
              </li>
            ))}

          </ul>
        </nav>
      </aside> {/* end of sidebar */}

      {/* Overlay behind sidebar on mobile */}
      {isOpen && ( // if isOpen is true then render the overlay
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        /> // overlay div, means display menu list after click on hamburger icon or mobile menu icon
      )}
    </>
  );
}
