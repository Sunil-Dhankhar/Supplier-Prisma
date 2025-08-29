"use client";
import React, {useState, useEffect} from 'react';
import Link from 'next/link'; // Not used in current code but okay to leave
import SwitchPage from '../SwitchPage/SwitchPageComponent';
 // Assuming this is a component for switching pages

export default function Header() {
  /* useEffect (()=>{
    alert(localStorage.getItem('theme'));
  }); */
  return (
    <div className={`shadow sticky z-50 top-0`}  >
      <nav className="headers bg-white border-gray-200 flex justify-between items-center px-4 lg:px-6 py-2.5">
        <Link href="/" className="flex items-center">
          <img
            src="/images/3d-link-logo-brand-design-png-image-12-removebg-preview.png"
            className="mr-3 h-12"
            alt="Logo"
          />
        </Link>

        <div className="w-full text-center lg:text-center lg:w-auto mx-auto md:w-auto sm:w-auto ">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-orange-500 via-white to-green-600">
            EroSteps Pvt. Ltd
          </h1>
        </div>
        <SwitchPage />
      </nav>
    </div >
  );
}
