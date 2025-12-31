import { createContext, useContext, useState, useEffect } from 'react'
import trCeviriler from '../locales/tr.json'
import enCeviriler from '../locales/en.json'

const DilContext = createContext()

export const DilKullan = () => {
  const context = useContext(DilContext)
  if (!context) {
    throw new Error('DilKullan hook, DilProvider içinde kullanılmalıdır')
  }
  return context
}

const ceviriler = {
  tr: trCeviriler,
  en: enCeviriler
}

export const DilProvider = ({ children }) => {
  const [dil, setDil] = useState('tr')

  useEffect(() => {
    const kayitliDil = localStorage.getItem('language')
    if (kayitliDil === 'tr' || kayitliDil === 'en') {
      setDil(kayitliDil)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('language', dil)
  }, [dil])

  const cevir = (anahtar) => {
    return ceviriler[dil]?.[anahtar] || anahtar
  }

  const dilDegistir = () => {
    setDil(onceki => onceki === 'tr' ? 'en' : 'tr')
  }

  return (
    <DilContext.Provider value={{ dil, dilDegistir, cevir }}>
      {children}
    </DilContext.Provider>
  )
}