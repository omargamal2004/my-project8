import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function Ul({ children, className}: Props) {
  return (
    <ul className={className}>
        {children}
    </ul>
  )
}