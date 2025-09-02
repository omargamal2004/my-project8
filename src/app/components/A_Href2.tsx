import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
    href?: string
}

export default function A_Href2({ children, className ,href }: Props) {
  return (
    <a href={href} className={className}>{children}</a>
  )
}