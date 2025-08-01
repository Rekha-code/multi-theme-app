// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

// const App = () => {
//   return (
//     <>
//       <Header />
//       <main className="pt-20 pb-10">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </main>
//     </>
//   );
// };

// export default App;

import React, { useState, useEffect } from "react";

const themes = {
  theme1: {
    name: "Theme 1",
    bodyClass: "bg-gray-100 text-gray-800 font-sans",
    headerClass: "bg-white shadow-md text-gray-800",
    contentClass: "max-w-4xl mx-auto p-6 md:p-8 space-y-6",
    titleClass: "text-3xl font-bold mb-4",
    paragraphClass: "text-lg leading-relaxed",
    buttonClass:
      "bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300",
    cardClass: "bg-white rounded-lg shadow-md p-6 border border-gray-200",
    cardGridClass: "grid grid-cols-1 md:grid-cols-2 gap-6",
    fontFamily: "font-sans", // Default sans-serif
  },
  theme2: {
    name: "Theme 2",
    bodyClass: "bg-gray-900 text-gray-100 font-serif",
    headerClass: "bg-gray-800 shadow-lg text-gray-100",
    contentClass:
      "flex flex-col md:flex-row max-w-full mx-auto p-6 md:p-8 space-y-6 md:space-y-0 md:space-x-8",
    titleClass: "text-4xl font-extrabold mb-6 border-b-2 border-gray-700 pb-2",
    paragraphClass: "text-xl leading-loose",
    buttonClass:
      "bg-purple-700 hover:bg-purple-800 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-colors duration-300 transform hover:scale-105",
    cardClass: "bg-gray-800 rounded-lg shadow-xl p-8 border border-gray-700",
    cardGridClass: "grid grid-cols-1 gap-8", // Sidebar layout, so cards stack
    fontFamily: "font-serif", // Default serif
  },
  theme3: {
    name: "Theme 3",
    bodyClass:
      "bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 text-white font-pacifico",
    headerClass:
      "bg-gradient-to-r from-purple-600 to-pink-600 shadow-xl text-white",
    contentClass: "max-w-6xl mx-auto p-6 md:p-8 space-y-8",
    titleClass:
      "text-5xl font-extrabold text-yellow-200 drop-shadow-lg mb-8 text-center",
    paragraphClass: "text-2xl leading-relaxed text-pink-100 text-center",
    buttonClass:
      "bg-yellow-400 hover:bg-yellow-500 text-purple-800 font-bold py-4 px-8 rounded-full shadow-2xl transition-all duration-300 transform hover:rotate-3 hover:scale-110",
    cardClass:
      "bg-white bg-opacity-30 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border-2 border-white border-opacity-50 transform hover:scale-105 transition-transform duration-300",
    cardGridClass: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8",
    fontFamily: "font-pacifico", // Custom Google Font
  },
};

// Main App Component
const App = () => {
  // State to manage the current theme, defaulting to 'theme1'
  const [currentTheme, setCurrentTheme] = useState("theme1");

  // Effect to apply body classes based on the current theme
  useEffect(() => {
    // Remove all existing theme-related classes to prevent conflicts
    document.body.className = "";
    // Add the body classes for the current theme
    document.body.classList.add(...themes[currentTheme].bodyClass.split(" "));

    // Dynamically load Google Font for Theme 3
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
      // Remove Pacifico font if not in Theme 3
      document.getElementById("pacifico-font").remove();
    }
  }, [currentTheme]); // Re-run effect when currentTheme changes

  // Handler for theme selection change
  const handleThemeChange = (event) => {
    setCurrentTheme(event.target.value);
  };

  // Get current theme configuration
  const theme = themes[currentTheme];

  return (
    <div className={`min-h-screen ${theme.fontFamily}`}>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full p-4 z-10 ${theme.headerClass}`}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          {/* App Name/Logo */}
          <div className="text-2xl font-bold flex items-center">
            <svg
              className="w-8 h-8 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v16a1 1 0 01-1.707.707L6 14.414V9.586L10.293 5.293a1 1 0 011.007-.247zM12 2a1 1 0 00-1-1H3a1 1 0 00-1 1v16a1 1 0 001 1h8a1 1 0 001-1V2z"
                clipRule="evenodd"
              ></path>
            </svg>
            ThemeApp
          </div>

          {/* Theme Switcher Dropdown */}
          <div className="relative">
            <select
              value={currentTheme}
              onChange={handleThemeChange}
              className={`block appearance-none w-full bg-white bg-opacity-20 border border-gray-300 text-gray-800 py-2 px-4 pr-8 rounded-lg shadow leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                currentTheme === "theme2"
                  ? "text-white border-gray-600 bg-gray-700"
                  : ""
              } ${
                currentTheme === "theme3"
                  ? "text-purple-800 border-yellow-300 bg-yellow-200"
                  : ""
              }`}
            >
              {Object.entries(themes).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg
                className="fill-current h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-20 pb-8">
        {" "}
        {/* Padding top to account for fixed header */}
        {currentTheme === "theme2" ? (
          // Theme 2: Sidebar Layout
          <div className={`${theme.contentClass}`}>
            {/* Sidebar */}
            <aside className="w-full md:w-1/4 p-6 bg-gray-800 rounded-lg shadow-xl border border-gray-700 mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">
                Navigation
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-purple-300 transition-colors duration-200"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-purple-300 transition-colors duration-200"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-purple-300 transition-colors duration-200"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block text-gray-300 hover:text-purple-300 transition-colors duration-200"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </aside>
            {/* Main Content */}
            <div className="w-full md:w-3/4">
              <h1 className={`${theme.titleClass}`}>Embrace the Dark Side</h1>
              <p className={`${theme.paragraphClass} mb-8`}>
                In this theme, we delve into a world of deep contrasts and
                sophisticated typography. The dark canvas provides a comfortable
                viewing experience, ideal for extended periods of reading or
                focused work. Our design emphasizes clarity and depth, ensuring
                every element stands out with purpose.
              </p>
              <button className={`${theme.buttonClass} mb-8`}>
                Explore Features
              </button>

              <h2 className="text-3xl font-bold mb-6 text-purple-300">
                Key Elements
              </h2>
              <div className={`${theme.cardGridClass}`}>
                <div className={`${theme.cardClass}`}>
                  <h3 className="text-xl font-bold mb-2 text-purple-400">
                    Robust Design
                  </h3>
                  <p className="text-gray-300">
                    Experience a layout built for durability and aesthetic
                    appeal. Every component is meticulously crafted.
                  </p>
                </div>
                <div className={`${theme.cardClass}`}>
                  <h3 className="text-xl font-bold mb-2 text-purple-400">
                    Enhanced Readability
                  </h3>
                  <p className="text-gray-300">
                    With carefully chosen fonts and spacing, your content is
                    always crystal clear.
                  </p>
                </div>
                <div className={`${theme.cardClass}`}>
                  <h3 className="text-xl font-bold mb-2 text-purple-400">
                    Dynamic Interactions
                  </h3>
                  <p className="text-gray-300">
                    Buttons and links come alive with subtle, engaging
                    animations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Theme 1 & 3: Standard Layout (with theme-specific styling)
          <div className={`${theme.contentClass}`}>
            <h1 className={`${theme.titleClass}`}>
              {currentTheme === "theme1"
                ? "A Minimalist Approach"
                : "Splash of Color"}
            </h1>
            <p className={`${theme.paragraphClass} mb-8`}>
              {currentTheme === "theme1"
                ? "This theme focuses on simplicity and clarity. With a clean, uncluttered layout and a light color palette, it provides an easy-on-the-eyes experience, allowing your content to take center stage without distractions. The design is intuitive and highly functional."
                : "Dive into a world of vibrant hues and playful designs! This theme embraces creativity with a lively color scheme and a unique card-based grid layout. It’s designed to be engaging and visually stimulating, perfect for showcasing dynamic content."}
            </p>
            <button className={`${theme.buttonClass} mb-8`}>
              {currentTheme === "theme1" ? "Learn More" : "Discover Joy"}
            </button>

            <h2
              className={`${
                currentTheme === "theme3"
                  ? "text-4xl font-extrabold text-yellow-100 drop-shadow-lg mb-6 text-center"
                  : "text-2xl font-bold mb-4"
              }`}
            >
              {currentTheme === "theme1"
                ? "Core Features"
                : "Colorful Components"}
            </h2>
            <div className={`${theme.cardGridClass}`}>
              {["Feature 1", "Feature 2", "Feature 3", "Feature 4"].map(
                (item, index) => (
                  <div key={index} className={`${theme.cardClass}`}>
                    <h3
                      className={`${
                        currentTheme === "theme3"
                          ? "text-2xl font-bold text-purple-800 mb-2"
                          : "text-xl font-semibold mb-2"
                      }`}
                    >
                      {item}
                    </h3>
                    <p
                      className={`${
                        currentTheme === "theme3"
                          ? "text-purple-900"
                          : "text-gray-700"
                      }`}
                    >
                      {currentTheme === "theme1"
                        ? `A concise description for ${item.toLowerCase()} highlighting its benefits.`
                        : `Experience the vibrant energy of ${item.toLowerCase()} with a unique visual flair.`}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
