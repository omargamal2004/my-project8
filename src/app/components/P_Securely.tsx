import React from 'react'

type Props = {
    className?: string
    children?: React.ReactNode
}

export default function P_Securely({ className, children}: Props) {
  return (
    <p className={`font-sans text-sm/6 ${className}`}>{children}</p>
  )
}