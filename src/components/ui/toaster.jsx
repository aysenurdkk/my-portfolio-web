import { bildirimKullan } from '../../hooks/use-toast'
import { CheckCircle, X } from 'lucide-react'

export function Bildirim() {
  const { bildirimler, kapat } = bildirimKullan()

  return (
    <div className="bildirim-konteyner">
      {bildirimler.map(({ id, title, description }) => (
        <div key={id} className="bildirim-kart">
          <div className="bildirim-icerik">
            <div className="bildirim-basari-ikon">
              <CheckCircle className="ikon" />
            </div>
            <div className="bildirim-metin">
              {title && <h4 className="bildirim-baslik">{title}</h4>}
              {description && <p className="bildirim-aciklama">{description}</p>}
            </div>
            <button onClick={() => kapat(id)} className="bildirim-kapat-buton">
              <X className="kapat-ikon" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}