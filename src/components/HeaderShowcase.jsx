"use client"
import styled, { css } from "styled-components"

const HeaderBase = styled.header`
  padding: 14px 24px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.3s ease;
  border-bottom: 1px solid #2a2a2b;
  border-radius: 10px;
  color: #e8e8e8;

  ${(props) =>
    props.variant === "withAction" &&
    css`
      background: linear-gradient(145deg, #1c1c1e, #232325);
      border: 1px solid #2b2b2d;
      box-shadow: 0 0 10px rgba(0, 114, 255, 0.15);
      &:hover {
        box-shadow: 0 0 18px rgba(0, 114, 255, 0.3);
      }
    `}

  ${(props) =>
    props.variant === "withNav" &&
    css`
      background: linear-gradient(135deg, #101010, #1b1b1d);
      border: 1px solid #2b2b2d;
      box-shadow: 0 0 14px rgba(0, 114, 255, 0.2);
      font-size: 1rem;
      color: #e8e8e8;
    `}

  ${(props) =>
    props.variant === "withSearch" &&
    css`
      background: linear-gradient(135deg, #18181a, #1e1e20);
      border: 1px solid #2c2c2e;
      box-shadow: 0 0 10px rgba(0, 114, 255, 0.2);
    `}
`

const Nav = styled.nav`
  display: flex;
  gap: 20px;
  a {
    color: #d0d0d0;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s ease;
    &:hover {
      color: #0072ff;
      text-shadow: 0 0 6px rgba(0, 114, 255, 0.5);
    }
  }
`

const SearchBox = styled.input`
  padding: 8px 12px;
  border: 1px solid #333;
  background: #121214;
  color: #e0e0e0;
  border-radius: 8px;
  outline: none;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  &:focus {
    border-color: #0072ff;
    box-shadow: 0 0 8px rgba(0, 114, 255, 0.4);
  }
`

const ActionButton = styled.button`
  background: linear-gradient(135deg, #0072ff, #0055cc);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.25s ease;
  &:hover {
    background: linear-gradient(135deg, #3399ff, #0072ff);
    box-shadow: 0 0 10px rgba(0, 114, 255, 0.5);
    transform: translateY(-2px);
  }
`

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`

export default function HeaderShowcase() {
  return (
    <div>
      <h3 style={{ color: "#e0e0e0" }}>Tampilan Variant Component Header</h3>

      <Container>
        {/* 1️⃣ Header with Action */}
        <HeaderBase variant="withAction">
          <div>withAction</div>
          <ActionButton>+ Add New</ActionButton>
        </HeaderBase>

        {/* 2️⃣ Header with Navigation */}
        <HeaderBase variant="withNav">
          <div>Ouevre</div>
          <Nav>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </Nav>
        </HeaderBase>

        {/* 3️⃣ Header with Search Bar */}
        <HeaderBase variant="withSearch">
          <div>Header with Search</div>
          <SearchBox type="text" placeholder="Search..." />
        </HeaderBase>
      </Container>

      <p style={{ marginTop: "16px", color: "#bcbcbc" }}>
        <b>Cara Menggunakan Component:</b><br />
        {"<HeaderBase variant='withAction'><ActionButton>...</ActionButton></HeaderBase>"}<br />
        {"<HeaderBase variant='withNav'><Nav>...</Nav></HeaderBase>"}<br />
        {"<HeaderBase variant='withSearch'><SearchBox /></HeaderBase>"}
      </p>
    </div>
  )
}
