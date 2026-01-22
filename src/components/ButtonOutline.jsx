"use client"
import BaseButton from "./BaseButton"

export default function ButtonOutline({ children, ...props }) {
  return (
    <BaseButton $variant="outline" {...props}>
      {children}
    </BaseButton>
  )
}
