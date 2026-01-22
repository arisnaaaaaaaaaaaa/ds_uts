"use client"
import styled from "styled-components"

const SidebarWrapper = styled.aside`
  grid-area: sidebar;
  background: linear-gradient(180deg, #1e1e1f 0%, #151516 100%);
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: flex-start;
  color: #f1f1f1;
  border-right: 1px solid #2d2d2d;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.3);
`

const SidebarTitle = styled.h2`
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 6px;
  background: linear-gradient(90deg, #00c6ff, #0072ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 1px;
`

const Title = styled.h3`
  margin-bottom: 10px;
  font-size: 1rem;
  font-weight: 600;
  color: #c0c0c0;
  text-transform: uppercase;
`

const Item = styled.button`
  background: #252526;
  border: 1px solid #3a3a3a;
  border-radius: 10px;
  padding: 8px 14px;
  cursor: pointer;
  width: 100%;
  text-align: left;
  color: #f0f0f0;
  transition: all 0.25s ease-in-out;
  font-weight: 500;
  letter-spacing: 0.3px;

  &:hover {
    background: #2f2f31;
    border-color: #0072ff;
    color: #fff;
    box-shadow: 0 0 8px rgba(0, 114, 255, 0.3);
    transform: translateX(4px);
  }

  &:active {
    background: #3a3a3c;
    transform: scale(0.98);
  }
`

export default function Sidebar({ onSelect }) {
  const items = ["Button", "Card", "Header", "Footer", "Sidebar"]
  return (
    <SidebarWrapper>
      <SidebarTitle>SIDEBAR</SidebarTitle>
      <Title>Components</Title>
      {items.map((item) => (
        <Item key={item} onClick={() => onSelect(item)}>
          {item}
        </Item>
      ))}
    </SidebarWrapper>
  )
}
