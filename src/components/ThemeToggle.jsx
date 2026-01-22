"use client";

import styled from "styled-components";
import { useDSTheme } from "../theme/ThemeProvider";

const Wrapper = styled.div`
  display: flex;
  gap: 8px;
`;

const ToggleBtn = styled.button`
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: ${({ theme }) => theme.primary};
  color: white;
`;

export default function ThemeToggle() {
  const { switchTheme } = useDSTheme();

  return (
    <Wrapper>
      <ToggleBtn onClick={() => switchTheme("light")}>Terang</ToggleBtn>
      <ToggleBtn onClick={() => switchTheme("dark")}>Gelap</ToggleBtn>
      <ToggleBtn onClick={() => switchTheme("colorful")}>Colorful</ToggleBtn>
    </Wrapper>
  );
}
