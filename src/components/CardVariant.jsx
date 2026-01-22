"use client";

import React from "react";
import styled, { css, keyframes } from "styled-components";

const rotateBorder = keyframes `
    0% {background-position: 0% 50%;}
    50% {background-position: 100% 50%;}
    1005 {background-position: 0% 50%}
`;

const CardContainer = styled.div`
    width: 18rem;
    border-radius: 12px;
    overflow: hidden;
    background: #fff;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    position: relative;
    display: flex;
    flex-direction: column;

    ${({ variant }) => {
        switch (variant) {
            case "animasi":
                return css`
                display: flex;
                flex-direction: column;
                align-items: stretch;
                width: 30rem;
                height: auto;

                border: 2px solid transparent;
                background-image: linear-gradient(white, white),
                    linear-gradient(90deg, #f80404ff, #f7f307ff, #08f300ff);
                background-origin: border-box;
                background-clip: content-box, border-box;
                box-shadow: none;

                &:hover {
                transform: translateY(-3px);
                animation: ${rotateBorder} 3s linear infinite;
                background-image: linear-gradient(white, white),
                    linear-gradient(270deg, #f80404ff, #f7f307ff, #08f300ff);
                background-size: 400% 400%;
                }
            `;
        default:
            return css`
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                &:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
                }
            `;
        }
    }}
`;

const CardImage = styled.img`
    width: 100%;
    height: 180px;
    object-fit: cover;
    transition: transform 0.3s ease;

    ${({ variant }) =>
        variant === "animasi" &&
        css`
            width: 40%;
            height: auto;
            border-top-left-radius: 12px;
            border-bottom-left-radius: 12px;
            object-fit: cover;

            &:hover {
                transform: scale(1.05);
        }
    `}
`;

const CardBody = styled.div`
    padding: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: center;

    ${({ variant }) =>
        variant === "animasi" &&
        css`
            flex: 1;
            padding: 1.5rem;
        `}
`;

const CardTitle = styled.h5`
    font-size: 1.25rem;
    margin: 0.5rem;
    color: #222;
`;

const CardText = styled.p`
    font-size: 0.95rem;
    color: #555;
    margin-bottom: 1rem;
`;

const CardButton = styled.a`
    display: inline-block;
    padding: 0.5rem 1rem;
    background-color: #0070f3;
    color: white;
    border-radius: 6px;
    text-decoration: none;
    font-weight: 500;
    transition: background-color 0.2s ease;

    &:hover {
        background-color: #0059c1;
    }
`;

export default function CardVariant({
    image = "example.jpg",
    title = "Card Title",
    text = "This is a sample description for the card component.",
    link = "#",
    buttonText = "Button",
    variant = "default",
}) {
    return (
        <CardContainer variant={variant}>
            <CardImage src={image} alt={title} variant={variant} />
            <CardBody variant={variant}>
                <CardTitle>{title}</CardTitle>
                <CardText>{text}</CardText>
                <CardButton href={link}>{buttonText}</CardButton>
            </CardBody>
        </CardContainer>
    );
}