"use client";
import React, { useContext } from "react";
import useLocalStorage from "../Hooks/useLocalStorage";
let ThemeContext = React.createContext();
export default function ThemeProvider({ children }) {
  let [theme, setTheme] = useLocalStorage("theme", "dark");
  let changeTheme = (themeValue) => {
    if (themeValue === "Light") {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  };
  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
export let useTheme = () => useContext(ThemeContext);
