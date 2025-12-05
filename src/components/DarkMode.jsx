import React, { useState, useEffect } from "react";
import { MdLightMode, MdDarkMode } from "react-icons/md";

const DarkMode = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      let initialTheme;
      
      if (savedTheme && (savedTheme === "dark" || savedTheme === "light")) {
        initialTheme = savedTheme;
      } else {
        initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
      const root = document.documentElement;
      if (initialTheme === "dark") {
        root.classList.add("dark");
        root.setAttribute("data-theme", "dark");
      } else {
        root.classList.remove("dark");
        root.setAttribute("data-theme", "light");
      }
      
      return initialTheme;
    }
    return "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
    localStorage.setItem("theme", theme);
    
    console.log("Theme changed to:", theme); 
  }, [theme]);

  const toggleTheme = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log("Toggle clicked, current theme:", theme); 
    
    setTheme(prevTheme => {
      const newTheme = prevTheme === "light" ? "dark" : "light";
      console.log("Switching to theme:", newTheme); 
      return newTheme;
    });
  };

  return (
    <button 
      type="button"
      className="cursor-pointer text-3xl hover:scale-110 transition-transform bg-transparent border-none outline-none focus:outline-none"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
    >
      {theme === "light" ? <MdDarkMode /> : <MdLightMode />}
    </button>
  );
};

export default DarkMode;
