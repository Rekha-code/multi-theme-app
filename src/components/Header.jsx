import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

import themes from "../themes";

const Header = () => {
  const { currentTheme, setCurrentTheme } = useContext(ThemeContext);

  const handleThemeChange = (e) => {
    setCurrentTheme(e.target.value);
  };

  return (
    <header
      className={`${themes[currentTheme].headerClass} p-4 flex justify-between items-center`}
    >
      <h1 className="text-xl font-bold">Multi Theme App</h1>
      <div className="flex items-center space-x-2">
        <label htmlFor="theme" className="text-sm">
          Theme:
        </label>
        <select
          id="theme"
          value={currentTheme}
          onChange={handleThemeChange}
          className="text-black rounded px-2 py-1"
        >
          {Object.keys(themes).map((key) => (
            <option key={key} value={key}>
              {themes[key].name}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
};

export default Header;
