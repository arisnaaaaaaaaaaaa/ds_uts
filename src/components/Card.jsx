"use client"
// import styled, { css } from "styled-components"
import CardVariant from "./CardVariant"

// const CardBase = styled.div`
//   width: 260px;
//   border-radius: 14px;
//   padding: 18px;
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
//   color: #e8e8e8;
//   transition: all 0.3s ease;
//   background: #1e1e1f;
//   border: 1px solid #2b2b2b;
//   box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);

//   ${(props) =>
//     props.variant === "default" &&
//     css`
//       background: linear-gradient(145deg, #1c1c1e, #2a2a2b);
//       align-items: center;
//       justify-content: center;
//       text-align: center;
//       font-weight: bold;
//       color: #bcbcbc;
//       border: 1px solid #333;
//       &:hover {
//         box-shadow: 0 0 15px rgba(0, 114, 255, 0.25);
//       }
//     `}

//   ${(props) =>
//     props.variant === "articleButton" &&
//     css`
//       background: linear-gradient(160deg, #1d1d1f, #202225);
//       border: 1px solid #2d2d2f;
//       box-shadow: 0 0 12px rgba(0, 114, 255, 0.15);
//       &:hover {
//         box-shadow: 0 0 18px rgba(0, 114, 255, 0.3);
//         transform: translateY(-2px);
//       }
//     `}

//   ${(props) =>
//     props.variant === "article" &&
//     css`
//       background: #19191a;
//       border: 1px solid #333;
//       &:hover {
//         border-color: #0072ff;
//         box-shadow: 0 0 10px rgba(0, 114, 255, 0.25);
//       }
//     `}
// `

// const Title = styled.h4`
//   margin: 0;
//   font-size: 1.05rem;
//   font-weight: 700;
//   color: #cfd6e1;
// `

// const Text = styled.p`
//   margin: 0;
//   font-size: 0.9rem;
//   color: #9ea2a8;
//   line-height: 1.4;
// `

// const Button = styled.button`
//   align-self: flex-start;
//   background: linear-gradient(135deg, #0072ff, #0055cc);
//   color: #fff;
//   border: none;
//   border-radius: 8px;
//   padding: 8px 14px;
//   cursor: pointer;
//   font-size: 0.85rem;
//   font-weight: 600;
//   transition: all 0.25s ease;
//   &:hover {
//     background: linear-gradient(135deg, #338dff, #0072ff);
//     box-shadow: 0 0 8px rgba(0, 114, 255, 0.5);
//   }
// `

// const Wrapper = styled.div`
//   display: flex;
//   gap: 20px;
//   flex-wrap: wrap;
// `

// export default function CardShowcase() {
//   return (
//     <div>
//       <h3 style={{ color: "#e0e0e0" }}>Tampilan Variant Component Card</h3>
//       <Wrapper>
//         <CardBase variant="articleButton">Default Card</CardBase>

//         <CardBase variant="articleButton">
//           <Title>Article Title</Title>
//           <Text>
//             Ini contoh card dengan artikel singkat dan tombol untuk aksi
//             lanjut.
//           </Text>
//           <Button>Read More</Button>
//         </CardBase>

//         <CardBase variant="article">
//           <Title>Simple Article</Title>
//           <Text>
//             Card ini hanya berisi artikel tanpa tombol, cocok untuk tampilan
//             statis.
//           </Text>
//         </CardBase>
//       </Wrapper>

//       <p style={{ marginTop: "16px", color: "#bcbcbc" }}>
//         <b>Cara Menggunakan Component:</b>
//         <br />
//         {"<CardBase variant='default'>Isi</CardBase>"}
//         <br />
//         {"<CardBase variant='articleButton'><Title>Judul</Title>...</CardBase>"}
//         <br />
//         {"<CardBase variant='article'><Title>Judul</Title>...</CardBase>"}
//       </p>
//     </div>
//   )
// }


export default function page() {
  return (
    <>
      <CardVariant
      title = "Card Default"
      text = "Ini adalah contoh card dengan variant default. Card ini memiliki tampilan standar yang cocok untuk berbagai keperluan."
      image = "/cards/example1.jpg"
      variant = "default"
    />
    <CardVariant
    title="Card Animasi"
    text="Card ini memiliki efek animasi saat dihover, memberikan interaksi yang lebih menarik bagi pengguna."
    image="/cards/example2.jpg"
    variant="animasi"
  />
  </>
  );
}