import React from 'react'

type Props = {
    className?: string
    children?: React.ReactNode
}

export default function H1_Location({ children, className}: Props) {
  return (
    <h1 className={`text-2xl font-bold ${className}`}>{children}</h1>
  )
}