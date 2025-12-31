import React from 'react'

const Kart = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={`proje-kart ${className || ''}`} {...props} />
))
Kart.displayName = 'Kart'

const KartBaslik = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={className || ''} {...props} />
))
KartBaslik.displayName = 'KartBaslik'

const KartBaslikMetin = React.forwardRef(({ className, ...props }, ref) => (
  <h3 ref={ref} className={`kart-baslik ${className || ''}`} {...props} />
))
KartBaslikMetin.displayName = 'KartBaslikMetin'

const KartAciklama = React.forwardRef(({ className, ...props }, ref) => (
  <p ref={ref} className={`kart-aciklama ${className || ''}`} {...props} />
))
KartAciklama.displayName = 'KartAciklama'

const KartIcerik = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={className || ''} {...props} />
))
KartIcerik.displayName = 'KartIcerik'

const KartAlt = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={`kart-alt ${className || ''}`} {...props} />
))
KartAlt.displayName = 'KartAlt'

export { Kart, KartBaslik, KartAlt, KartBaslikMetin, KartAciklama, KartIcerik }
