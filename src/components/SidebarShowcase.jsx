"use client"
import styled, { css } from "styled-components"
import { FaHome, FaUser, FaCog } from "react-icons/fa"

const Sidebar = styled.aside`
  height: 240px;
  border-radius: 14px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 14px;
  color: #f2f2f2;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;

  ${(props) =>
    props.variant === "default" &&
    css`
      background: linear-gradient(145deg, #1a1a1a, #252527);
      width: 190px;
      text-align: left;
      border: 1px solid #2d2d2e;

      ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      li {
        padding: 10px 0;
        cursor: pointer;
        color: #eaeaea;
        transition: all 0.25s ease;
        border-radius: 6px;
        padding-left: 6px;
      }

      li:hover {
        color: #00c6ff;
        text-shadow: 0 0 8px rgba(0, 198, 255, 0.5);
        background: rgba(255, 255, 255, 0.05);
      }
    `}

  ${(props) =>
    props.variant === "withProfile" &&
    css`
      background: linear-gradient(145deg, #111, #2b2b2e);
      width: 220px;
      align-items: center;
      text-align: center;
      border: 1px solid #2d2d2d;
      box-shadow: 0 0 10px rgba(0, 198, 255, 0.15);

      .profile {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        background: rgba(255, 255, 255, 0.05);
        padding: 10px 14px;
        border-radius: 8px;
        width: 100%;
      }

      h4 {
        font-size: 1rem;
        margin: 0;
        font-weight: 600;
        color: #00c6ff;
      }

      ul {
        list-style: none;
        padding: 0;
        width: 100%;
        margin-top: 12px;
      }

      li {
        padding: 8px 0;
        color: #ddd;
        transition: all 0.2s ease;
      }

      li:hover {
        color: #00c6ff;
        transform: translateX(4px);
      }
    `}

  ${(props) =>
    props.variant === "compact" &&
    css`
      background: linear-gradient(145deg, #1b1b1c, #2a2a2b);
      width: 70px;
      align-items: center;
      padding: 24px 0;
      border: 1px solid #2e2e2f;

      .icon {
        font-size: 1.5rem;
        margin: 14px 0;
        cursor: pointer;
        transition: transform 0.25s ease, color 0.25s ease;
        color: #e0e0e0;
      }

      .icon:hover {
        transform: scale(1.2);
        color: #00b3ff;
        text-shadow: 0 0 10px rgba(0, 179, 255, 0.6);
      }
    `}
`

const Container = styled.div`
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  align-items: flex-start;
`

export default function SidebarShowcase() {
  return (
    <div>
      <h3 style={{ color: "#eaeaea" }}>Tampilan Variant Component Sidebar</h3>

      <Container>
        {/* Default Sidebar */}
        <Sidebar variant="default">
          <ul>
            <li>🏠 Home</li>
            <li>📁 Projects</li>
            <li>⚙️ Settings</li>
          </ul>
        </Sidebar>

        {/* Sidebar with Profile */}
        <Sidebar variant="withProfile">
          <div className="profile">
            <h4>Profil</h4>
          </div>
          <ul>
            <li>Dashboard</li>
            <li>Messages</li>
            <li>Logout</li>
          </ul>
        </Sidebar>

        {/* Compact Sidebar */}
        <Sidebar variant="compact">
          <FaHome className="icon" />
          <FaUser className="icon" />
          <FaCog className="icon" />
        </Sidebar>
      </Container>

      {/* Cara Penggunaan */}
      <p style={{ marginTop: "16px", color: "#ddd" }}>
        <b>Cara Menggunakan Component:</b>
        <br />
        {"<Sidebar variant='default'>...menu...</Sidebar>"} <br />
        {"<Sidebar variant='withProfile'>...profile + menu...</Sidebar>"} <br />
        {"<Sidebar variant='compact'>...icons...</Sidebar>"}
      </p>
    </div>
  )
}
