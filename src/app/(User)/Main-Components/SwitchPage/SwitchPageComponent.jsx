import React, {useState, useEffect} from 'react'// import react Library and hooks
import { FiSun, FiMoon } from 'react-icons/fi'; // import fi icons from ret icon library

export default function SwitchPage() { // initialize and export SwitchPage component
  const [isDay, setIsDay] = useState(); // create state variable to track if it's day or night (true for day, false for night), by default its  false value

  const toggleSwitch = () => { // function to toggle between day and night mode
    const root = window.document.documentElement; // get the root element
    const header = document.querySelector('.headers'); // get the header element
    if (isDay) { // verify if it's day or night
      // if its day then add dark class in window root or main windows with header element
      root.classList.add('dark');
      header.classList.add('dark');
      localStorage.setItem('theme', 'dark'); // set theme to dark and store the value into localStorage or local cache
    } else {
      // if its night then remove dark class in window root or main windows with header element
      root.classList.remove('dark');
      header.classList.remove('dark');
      localStorage.setItem('theme', 'light'); // set theme to light and store the value into localStorage or local cache
    }
    setIsDay(!isDay); // set isDay variable value into local state

  };

  useEffect(() => { // Check for stored theme on initial render
    const html = window.document.documentElement; // get the root element
    const storedTheme = localStorage.getItem('theme'); // get the stored theme from localStorage
    if (storedTheme === 'dark') {  // if stored theme is dark
      html.classList.add('dark'); // add dark class to root element
      setIsDay(false); // set isDay to false
    } else {
      // if stored theme is light
      html.classList.remove('dark'); // remove dark class from root element
      setIsDay(true); // set isDay to true
    }
  }, []); // Check for stored theme on initial render only once when the page loads


  return ( // Return the JSX for the component
    <div> {/* Theme Switcher element wrapper */}
        {/* create a button to toggle theme */}
        <button onClick={toggleSwitch} className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-700 transition">
         {!isDay ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-blue-500" />} {/* set icon based on theme */}
        </button>

    </div>
  )
}

