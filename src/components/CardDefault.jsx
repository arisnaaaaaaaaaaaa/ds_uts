"use client";
import styled from "styled-components";
import CardVariant from "./CardVariant";

// Styled wrapper untuk theme batik
const ThemedCard = styled(CardVariant)`
  border-radius: 16px;
  overflow: hidden;
  background: #fdf6e3; /* krem hangat */
  border: 2px solid #8b4513; /* coklat hangat batik */
  box-shadow: 0 4px 12px rgba(139, 69, 19, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(139, 69, 19, 0.35);
  }

  h5 {
    color: #8b4513; /* coklat untuk judul */
  }

  p {
    color: #5c4033; /* coklat lebih gelap untuk teks */
  }

  a {
    background-color: #8b4513; /* tombol dalam card */
    color: #fff;
    &:hover {
      background-color: #a0522d; /* hover tombol */
    }
  }
`;

export default function CardDefault({ title, text, image, link = "#", buttonText = "Pesan" }) {
  return (
    <ThemedCard
      variant="default"
      title={title}
      text={text}
      image={image}
      link={link}
      buttonText={buttonText}
      textColor="#8b4513"
      textAlign="center"
      buttonColor="#8b4513" 
    />
  );
}
