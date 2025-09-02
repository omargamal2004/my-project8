import React from 'react'

type Props = {
    
    className?: string
    type: string
     placeholder?: string
}

export default function Input({  className , type , placeholder}: Props) {
  return (
    <input className={className} type={type} placeholder={placeholder} />
  )
}