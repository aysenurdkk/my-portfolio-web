import { useState, useEffect } from 'react'

const BILDIRIM_LIMIT = 3
const BILDIRIM_KALDIRMA_GECIKME = 5000

let sayac = 0
const zamanAsimlari = new Map()
const dinleyiciler = []
let hafizaDurumu = { bildirimler: [] }

function idOlustur() {
  sayac = (sayac + 1) % Number.MAX_VALUE
  return sayac.toString()
}

function kaldirmaKuyrugunaEkle(bildirimId) {
  if (zamanAsimlari.has(bildirimId)) {
    return
  }

  const zamanAsimi = setTimeout(() => {
    zamanAsimlari.delete(bildirimId)
    gonder({ type: 'KALDIR', bildirimId })
  }, BILDIRIM_KALDIRMA_GECIKME)

  zamanAsimlari.set(bildirimId, zamanAsimi)
}

function kaldirToast(bildirimId) {
  if (zamanAsimlari.has(bildirimId)) {
    clearTimeout(zamanAsimlari.get(bildirimId))
    zamanAsimlari.delete(bildirimId)
  }
  gonder({ type: 'KALDIR', bildirimId })
}

function reducer(durum, aksiyon) {
  switch (aksiyon.type) {
    case 'EKLE':
      return {
        ...durum,
        bildirimler: [aksiyon.bildirim, ...durum.bildirimler].slice(0, BILDIRIM_LIMIT)
      }

    case 'GUNCELLE':
      return {
        ...durum,
        bildirimler: durum.bildirimler.map((b) =>
          b.id === aksiyon.bildirim.id ? { ...b, ...aksiyon.bildirim } : b
        )
      }

    case 'KAPAT': {
      const { bildirimId } = aksiyon
      if (bildirimId) {
        kaldirmaKuyrugunaEkle(bildirimId)
      } else {
        durum.bildirimler.forEach((bildirim) => {
          kaldirmaKuyrugunaEkle(bildirim.id)
        })
      }
      return {
        ...durum,
        bildirimler: durum.bildirimler.map((b) =>
          b.id === bildirimId || bildirimId === undefined ? { ...b, acik: false } : b
        )
      }
    }

    case 'KALDIR':
      if (aksiyon.bildirimId === undefined) {
        return { ...durum, bildirimler: [] }
      }
      return {
        ...durum,
        bildirimler: durum.bildirimler.filter((b) => b.id !== aksiyon.bildirimId)
      }

    default:
      return durum
  }
}

function gonder(aksiyon) {
  hafizaDurumu = reducer(hafizaDurumu, aksiyon)
  dinleyiciler.forEach((dinleyici) => {
    dinleyici(hafizaDurumu)
  })
}

function bildirimEkle({ ...ozellikler }) {
  const id = idOlustur()

  const guncelle = (ozellikler) =>
    gonder({ type: 'GUNCELLE', bildirim: { ...ozellikler, id } })

  const kapat = () => gonder({ type: 'KAPAT', bildirimId: id })

  gonder({
    type: 'EKLE',
    bildirim: {
      ...ozellikler,
      id,
      acik: true,
      acikDegisiklik: (acik) => {
        if (!acik) kapat()
      }
    }
  })

  return { id, kapat, guncelle }
}

function bildirimKullan() {
  const [durum, setDurum] = useState(hafizaDurumu)

  useEffect(() => {
    const indeks = dinleyiciler.length
    dinleyiciler.push(setDurum)
    return () => {
      dinleyiciler.splice(indeks, 1)
    }
  }, [])

  return {
    ...durum,
    bildirimEkle,
    kapat: (bildirimId) => kaldirToast(bildirimId)
  }
}

export { bildirimKullan, bildirimEkle }
