import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function Ul2({ children, className}: Props) {
  return (
    <ul className={className}>{children}</ul>
  )
}