import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import themes from "../themes";

const Home = () => {
  const { currentTheme } = useContext(ThemeContext);
  const theme = themes[currentTheme];

  return (
    <div className={`${theme.contentClass}`}>
      <h1 className={`${theme.titleClass}`}>Welcome Home</h1>
      <p className={`${theme.paragraphClass} mb-8`}>
        This is the home page content styled according to the selected theme.
      </p>
      <button className={theme.buttonClass}>Click Me</button>
    </div>
  );
};

export default Home;
