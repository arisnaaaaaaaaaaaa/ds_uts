"use client";
import styled, { css } from "styled-components";

export const HeaderBase = styled.header`
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 10px;
  font-weight: bold;
  color: #FDF6E3;

  ${(props) =>
    props.variant === "withNav" &&
    css`
      background: linear-gradient(135deg, #8B4513, #A0522D);
      border: 1px solid #5C3317;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
      font-size: 1rem;
    `}
`;

export const Nav = styled.nav`
  display: flex;
  gap: 20px;
  a {
    color: #FDF6E3;
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s ease;
    &:hover {
      color: #F7A200; /* hover oranye/emas */
      text-shadow: 0 0 6px rgba(247,162,0,0.5);
    }
  }
`;
