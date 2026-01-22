"use client";
import { ThemeProvider } from "styled-components";
import { themes } from "../theme/themes"; // optional

export default function RootLayout({ children }) {
  return (
    <ThemeProvider theme={themes.light}>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ThemeProvider>
  );
}
