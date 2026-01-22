"use client"
import styled, { css } from "styled-components"
import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa"

const Footer = styled.footer`
  text-align: center;
  transition: all 0.3s ease;

  ${(props) =>
    props.variant === "hero" &&
    css`
      background: linear-gradient(145deg, #1a1a1d, #232327);
      color: #eaeaea;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 60px 20px;
      font-size: 1.25rem;
      box-shadow: 0 -4px 12px rgba(0, 114, 255, 0.15);

      h2 {
        font-size: 1.8rem;
        background: linear-gradient(90deg, #0072ff, #00c6ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      button {
        background: linear-gradient(135deg, #0072ff, #00c6ff);
        color: #fff;
        border: none;
        padding: 12px 22px;
        border-radius: 10px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 0 10px rgba(0, 114, 255, 0.3);
      }

      button:hover {
        transform: translateY(-3px);
        box-shadow: 0 0 16px rgba(0, 114, 255, 0.6);
      }
    `}

  ${(props) =>
    props.variant === "detailed" &&
    css`
      background: linear-gradient(145deg, #141416, #1a1a1c);
      color: #e0e0e0;
      padding: 40px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      border-top: 1px solid #2a2a2b;

      .menu-row {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 60px;
        width: 100%;
        max-width: 1000px;
        text-align: left;
      }

      .menu-section {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 120px;
      }

      h4 {
        font-size: 1rem;
        color: #00b3ff;
        margin-bottom: 6px;
      }

      a {
        color: #bcbcbc;
        text-decoration: none;
        font-size: 0.9rem;
        transition: all 0.2s ease;
      }

      a:hover {
        color: #00c6ff;
        text-shadow: 0 0 8px rgba(0, 198, 255, 0.6);
      }

      .bottom {
        text-align: center;
        font-size: 0.85rem;
        color: #888;
        border-top: 1px solid #333;
        margin-top: 16px;
        padding-top: 12px;
        width: 100%;
      }
    `}

  ${(props) =>
    props.variant === "social" &&
    css`
      background: linear-gradient(145deg, #0f0f10, #18181a);
      color: #eaeaea;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      padding: 28px 20px;

      .icons {
        display: flex;
        gap: 20px;
        font-size: 1.6rem;
      }

      svg {
        cursor: pointer;
        transition: transform 0.2s ease, color 0.2s ease, text-shadow 0.3s ease;
        color: #bcbcbc;
      }

      svg:hover {
        transform: translateY(-3px) scale(1.1);
        color: #00c6ff;
        text-shadow: 0 0 10px rgba(0, 198, 255, 0.6);
      }

      p {
        font-size: 0.9rem;
        color: #aaa;
      }
    `}
`

export default function FooterShowcase() {
  return (
    <div>
      <h3 style={{ color: "#e0e0e0" }}>Tampilan Variant Component Footer</h3>

      {/* Hero Footer */}
      <Footer variant="hero">
        <h2>Ready to get started?</h2>
        <p>Let’s build something amazing together.</p>
        <button>Get Started</button>
      </Footer>

      {/* Detailed Footer (Horizontal) */}
      <Footer variant="detailed">
        <div className="menu-row">
          <div className="menu-section">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
          </div>
          <div className="menu-section">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Contact</a>
            <a href="#">FAQs</a>
          </div>
          <div className="menu-section">
            <h4>Legal</h4>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
          <div className="menu-section">
            <h4>Follow Us</h4>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
        <div className="bottom">© 2025 YourBrand. All rights reserved.</div>
      </Footer>

      {/* Social Footer */}
      <Footer variant="social">
        <div className="icons">
          <FaTwitter />
          <FaInstagram />
          <FaLinkedin />
        </div>
        <p>© 2025 YourBrand. Stay Connected!</p>
      </Footer>

      {/* 🧾 Cara Menggunakan Component */}
      <p style={{ marginTop: "16px", color: "#ddd" }}>
        <b>Cara Menggunakan Component:</b>
        <br />
        {"<Footer variant='hero'>...cta...</Footer>"} <br />
        {"<Footer variant='detailed'>...menu horizontal...</Footer>"} <br />
        {"<Footer variant='social'>...social icons...</Footer>"}
      </p>
    </div>
  )
}
