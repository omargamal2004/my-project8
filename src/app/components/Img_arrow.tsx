import React from 'react'

type Props = {
    className?: string
    src: string
    alt: string
}

export default function Img_arrow({ className, src, alt}: Props) {
  return (
    <img className={className} src={src} alt={alt} />
  )
}