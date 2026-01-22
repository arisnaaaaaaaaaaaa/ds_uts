"use client"
import styled from "styled-components"

const FooterWrapper = styled.footer`
  grid-area: footer;
  background: linear-gradient(90deg, #1a1a1d, #0d0d0f);
  color: #ccc;
  text-align: center;
  padding: 14px 0;
  font-size: 0.9rem;
  border-top: 1px solid #0072ff;
  box-shadow: 0 -2px 10px rgba(0, 114, 255, 0.2);

  span {
    color: #0072ff;
    font-weight: 600;
  }
`

export default function Footer() {
  return (
    <FooterWrapper>
      © 2025 <span>Arisna</span> UTS Design System
    </FooterWrapper>
  )
}
