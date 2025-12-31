import React from 'react'

const butonVaryantlari = {
  varsayilan: 'buton-ana',
  disHat: 'buton-ana',
  canli: 'buton-canli'
}

const butonBoyutlari = {
  varsayilan: '',
  kucuk: '',
  buyuk: '',
  ikon: ''
}

export function Buton({ className = '', variant = 'varsayilan', size = 'varsayilan', children, ...props }) {
  const varyantClass = butonVaryantlari[variant] || butonVaryantlari.varsayilan
  const boyutClass = butonBoyutlari[size] || ''

  return (
    <button className={`${varyantClass} ${boyutClass} ${className}`} {...props}>
      {children}
    </button>
  )
}
