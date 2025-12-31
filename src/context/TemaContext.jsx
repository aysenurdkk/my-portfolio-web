import { createContext, useContext, useState, useEffect } from 'react'

const TemaContext = createContext()

export const TemaKullan = () => {
  const context = useContext(TemaContext)
  if (!context) {
    throw new Error('TemaKullan hook, TemaProvider içinde kullanılmalıdır')
  }
  return context
}

export const TemaProvider = ({ children }) => {
  const [tema, setTema] = useState('dark')

  useEffect(() => {
    const kayitliTema = localStorage.getItem('theme')
    if (kayitliTema === 'dark' || kayitliTema === 'light') {
      setTema(kayitliTema)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('theme', tema)
    if (tema === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [tema])

  const temaDegistir = () => {
    setTema(onceki => onceki === 'dark' ? 'light' : 'dark')
  }

  return (
    <TemaContext.Provider value={{ tema, temaDegistir, koyuMu: tema === 'dark' }}>
      {children}
    </TemaContext.Provider>
  )
}