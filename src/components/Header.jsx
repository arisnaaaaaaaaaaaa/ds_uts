"use client"
import styled from "styled-components"

const HeaderWrapper = styled.header`
  grid-area: header;
  background: linear-gradient(90deg, #0d0d0f, #1a1a1d);
  color: #ffffff;
  text-align: center;
  font-weight: 700;
  padding: 16px;
  font-size: 1.3rem;
  letter-spacing: 1px;
  box-shadow: 0 2px 10px rgba(0, 114, 255, 0.25);
  border-bottom: 1px solid #0072ff;
  text-transform: uppercase;
`

export default function Header() {
  return <HeaderWrapper>UTS DESIGN SYSTEM</HeaderWrapper>
}
