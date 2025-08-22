import React, {useState, useEffect} from 'react'
import { FiSun, FiMoon } from 'react-icons/fi';

export default function SwitchPage() {
  const [isDay, setIsDay] = useState(true);

  const toggleSwitch = () => {
    const root = window.document.documentElement;
    if (isDay) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    setIsDay(!isDay);
    //alert(localStorage);
  };

  useEffect(() => {
    const html = window.document.documentElement;
    const storedTheme = localStorage.getItem('theme');
   //alert(storedTheme);
    if (storedTheme === 'dark') {
      html.classList.add('dark');
      setIsDay(false);
    } else {
      html.classList.remove('dark');
      setIsDay(true);
    }
  }, []);

   
  return (
    <div>
        <button onClick={toggleSwitch} className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-700 transition">
         {!isDay ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-blue-500" />}
        </button>

    </div>
  )
}

