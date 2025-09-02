import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function H3({ children, className}: Props) {
  return (
    <h3 className={className}>{children}</h3>
  )
}