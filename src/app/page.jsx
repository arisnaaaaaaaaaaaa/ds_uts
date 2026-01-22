"use client";

import { useState, useEffect } from "react";
import styled, { ThemeProvider } from "styled-components";

// ================== IMPORT COMPONENTS ==================
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import ButtonShowcase from "../components/BaseButton";
import CardShowcase from "../components/Card";
import HeaderShowcase from "../components/HeaderShowcase";
import FooterShowcase from "../components/FooterShowcase";
import SidebarShowcase from "../components/SidebarShowcase";
import CardVariant from "../components/CardVariant";

// ================== THEME ==================
const themes = {
  dark: {
    background: "#121212",
    mainBg: "#1a1a1a",
    text: "#f1f1f1",
    border: "#333",
    primary: "#38bdf8",
  },
  light: {
    background: "#f9fafb",
    mainBg: "#ffffff",
    text: "#111827",
    border: "#e5e7eb",
    primary: "#2563eb",
  },
  colorful: {
    background: "#fff7ed",
    mainBg: "#ffedd5",
    text: "#7c2d12",
    border: "#fdba74",
    primary: "#f97316",
  },
};

// ================== LAYOUT ==================
const Layout = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
  height: 100vh;

  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
`;

const SidebarArea = styled.div`
  grid-area: sidebar;
`;

const HeaderArea = styled.div`
  grid-area: header;
`;

const Main = styled.main`
  grid-area: main;
  padding: 24px;
  overflow-y: auto;

  background: ${({ theme }) => theme.mainBg};
  color: ${({ theme }) => theme.text};
  border-left: 1px solid ${({ theme }) => theme.border};
`;

const FooterArea = styled.div`
  grid-area: footer;
`;

// ================== THEME SWITCHER ==================
const ThemeSwitcher = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
`;

const ThemeButton = styled.button`
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 500;

  background: ${({ theme }) => theme.primary};
  color: white;
`;

// ================== PAGE COMPONENT ==================
export default function Home() {
  const [selected, setSelected] = useState("Button");
  const [themeMode, setThemeMode] = useState("dark");

  const [card15, setCard15] = useState(null);
  const [card16, setCard16] = useState(null);

  useEffect(() => {
  const dummyCard = {
    image: "/example.jpg",
    title: "Card Demo",
    text: "Ini card demo untuk deploy",
    link: "#",
    buttonText: "Klik"
  };

  setCard15(dummyCard);
  setCard16(dummyCard);
}, []);

  const renderShowcase = () => {
    switch (selected) {
      case "Button":
        return <ButtonShowcase />;
      case "Card":
        return <CardShowcase />;
      case "Header":
        return <HeaderShowcase />;
      case "Footer":
        return <FooterShowcase />;
      case "Sidebar":
        return <SidebarShowcase />;
      default:
        return <p>Pilih komponen di sidebar</p>;
    }
  };

  return (
    <ThemeProvider theme={themes[themeMode]}>
      <Layout>
        {/* SIDEBAR */}
        <SidebarArea>
          <Sidebar onSelect={setSelected} />
        </SidebarArea>

        {/* HEADER */}
        <HeaderArea>
          <Header />
        </HeaderArea>

        {/* MAIN */}
        <Main>
          {card15 && <CardVariant {...card15} />}
          {card16 && <CardVariant {...card16} />}

          <ThemeSwitcher>
            <ThemeButton onClick={() => setThemeMode("dark")}>
              Gelap
            </ThemeButton>
            <ThemeButton onClick={() => setThemeMode("light")}>
              Terang
            </ThemeButton>
            <ThemeButton onClick={() => setThemeMode("colorful")}>
              Colorful
            </ThemeButton>
          </ThemeSwitcher>

          {renderShowcase()}
        </Main>

        {/* FOOTER */}
        <FooterArea>
          <Footer />
        </FooterArea>
      </Layout>
    </ThemeProvider>
  );
}
