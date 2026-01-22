"use client"
import styled, { css } from "styled-components"

const BaseButton = styled.button`
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: bold;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.25s ease;
  font-size: 0.95rem;

  ${(props) =>
    props.$variant === "default" &&
    css`
      background: linear-gradient(135deg, #8b4513, #a0522d); /* Warna Batik */
      color: #fdf6e3;
      &:hover {
        background: linear-gradient(135deg, #a0522d, #8b4513);
      }
    `}

  ${(props) =>
    props.$variant === "icon" &&
    css`
      background: #111;
      color: #fff;
      border: 1px solid #333;
      &:hover {
        background: #1c1c1f;
        border-color: #8b4513;
        color: #fdf6e3;
      }
    `}

  ${(props) =>
    props.$variant === "outline" &&
    css`
      background: transparent;
      color: #8b4513; /* Warna Batik */
      border: 2px solid #8b4513;
      &:hover {
        background: rgba(139,69,19,0.1);
      }
    `}
`

export default BaseButton
