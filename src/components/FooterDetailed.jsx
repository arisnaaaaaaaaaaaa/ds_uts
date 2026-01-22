"use client";
import styled, { css } from "styled-components";

const FooterWrapper = styled.footer`
  background: linear-gradient(145deg, #8B4513, #A0522D);
  color: #FDF6E3;
  padding: 40px 20px;
  text-align: center;
  border-top: 1px solid #5C3317;
  display: flex;
  flex-direction: column;
  gap: 20px;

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
    color: #F7A200;
    margin-bottom: 6px;
  }

  a {
    color: #FDF6E3;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.2s ease;
  }

  a:hover {
    color: #fff;
    text-shadow: 0 0 6px rgba(247,162,0,0.6);
  }

  .bottom {
    font-size: 0.85rem;
    color: #eee;
    border-top: 1px solid #5C3317;
    margin-top: 16px;
    padding-top: 12px;
  }
`;

export default function FooterDetailed() {
  return (
    <FooterWrapper>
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
      <div className="bottom">© 2025 UMKM Batik Banyuwangi. All rights reserved.</div>
    </FooterWrapper>
  );
}
