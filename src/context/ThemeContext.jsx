import React, { createContext, useState, useEffect } from "react";
import themes from "../themes";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState("theme1");

  useEffect(() => {
    const saved = localStorage.getItem("selectedTheme");
    if (saved && themes[saved]) setCurrentTheme(saved);
  }, []);

  useEffect(() => {
    document.body.className = "";
    document.body.classList.add(...themes[currentTheme].bodyClass.split(" "));
    localStorage.setItem("selectedTheme", currentTheme);

    if (
      currentTheme === "theme3" &&
      !document.getElementById("pacifico-font")
    ) {
      const link = document.createElement("link");
      link.id = "pacifico-font";
      link.href =
        "https://fonts.googleapis.com/css2?family=Pacifico&display=swap";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    } else if (
      currentTheme !== "theme3" &&
      document.getElementById("pacifico-font")
    ) {
      document.getElementById("pacifico-font").remove();
    }
  }, [currentTheme]);

  return (
    <ThemeContext.Provider value={{ currentTheme, setCurrentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
