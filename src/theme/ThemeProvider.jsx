"use client";

import { ThemeProvider as StyledProvider } from "styled-components";
import { createContext, useContext, useState } from "react";
import { lightTheme, darkTheme, colorfulTheme } from "./themes";

const ThemeContext = createContext();

export function DSThemeProvider({ children }) {
  const [theme, setTheme] = useState(lightTheme);

  const switchTheme = (mode) => {
    if (mode === "dark") setTheme(darkTheme);
    else if (mode === "colorful") setTheme(colorfulTheme);
    else setTheme(lightTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, switchTheme }}>
      <StyledProvider theme={theme}>{children}</StyledProvider>
    </ThemeContext.Provider>
  );
}

export const useDSTheme = () => useContext(ThemeContext);
