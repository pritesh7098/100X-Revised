// // import context, useState from react

// import { createContext, useState } from "react";

// // 1- creating the context and store inside ref variable

// export const ThemeContext = createContext();

// // 2 - creating theme provider where the logic is written for the dark and light theme

// export function ThemeProvider({ children }) {
//   // actual logic for theme

//  const [theme, setTheme] = useState("light"); // setting the default theme to light

//   // toggling a theme

//   function toggleTheme() {
//     // here we switch between the theme i.e : light and dark

//     setTheme((prev) => (prev === "light" ? "dark" : "light"));
//   }

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {/* indivisual components who nedds this logic but instead of that will create children so it will accept all the components who needs this logic  */}

//       {children}
//     </ThemeContext.Provider>
//   );
// }

import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
