"use client";

import React, { useState, useEffect } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function SwitchPage() {
  const router = useRouter(); // Must be at top level
  const [isDay, setIsDay] = useState(true); // Initialize with true (day mode)

  const toggleSwitch = () => {
    const root = window.document.documentElement;
    const header = document.querySelector(".headers");

    if (isDay) {
      // Switch to dark mode
      root.classList.add("dark");
      header?.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      // Switch to light mode
      root.classList.remove("dark");
      header?.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    setIsDay(!isDay); // Toggle state
  };

  const handleLogout = async () => {
    await fetch("/api/logout", {
      method: "POST",
    });
    router.push("/login");
  };

  useEffect(() => {
    const root = window.document.documentElement;
    const storedTheme = localStorage.getItem("theme");

    if (storedTheme === "dark") {
      root.classList.add("dark");
      setIsDay(false);
    } else {
      root.classList.remove("dark");
      setIsDay(true);
    }
  }, []);

  return (
    <div className="flex gap-2">
      <button
        onClick={toggleSwitch}
        className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-700 transition"
      >
        {!isDay ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-blue-500" />}
      </button>

      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-4 py-1 rounded-md hover:bg-red-700 transition"
      >
        Logout
      </button>
    </div>
  );
}
