import React, { createContext, useContext, useState, useEffect } from 'react';

// Tema yönetimi için Context oluşturuyoruz
const TemaContext = createContext();

// Custom hook - temayı kullanmak için
export const TemaKullan = () => {
  const context = useContext(TemaContext);
  if (!context) {
    throw new Error('TemaKullan hook, TemaProvider içinde kullanılmalıdır');
  }
  return context;
};

// Tema Provider - tüm uygulamayı sarar
export const TemaProvider = ({ children }) => {
  // State: 'koyu' veya 'acik' tema
  const [tema, setTema] = useState('koyu');

  // Sayfa yüklendiğinde localStorage'dan temayı al
  useEffect(() => {
    const kaydedilmisTema = localStorage.getItem('tema');
    if (kaydedilmisTema) {
      setTema(kaydedilmisTema);
    }
  }, []);

  // Tema değiştiğinde localStorage'a kaydet ve HTML class'ını güncelle
  useEffect(() => {
    localStorage.setItem('tema', tema);
    if (tema === 'koyu') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [tema]);

  // Temayı değiştiren fonksiyon
  const temaDegistir = () => {
    setTema(oncekiTema => oncekiTema === 'koyu' ? 'acik' : 'koyu');
  };

  // Context değeri
  const deger = {
    tema,
    temaDegistir,
    koyuMu: tema === 'koyu'
  };

  return (
    <TemaContext.Provider value={deger}>
      {children}
    </TemaContext.Provider>
  );
};