import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import '../App.css'
import { TemaKullan } from '../context/TemaContext.jsx'
import { DilKullan } from '../context/DilContext.jsx'
import { kisiselBilgiler, hakkimda, projeler, yetenekler } from '../mock.js'
import { Sun, Moon, Github, Linkedin, Mail, MapPin, Phone, ExternalLink, Download } from 'lucide-react'
import { Buton } from './ui/button.jsx'
import { Kart, KartIcerik, KartAciklama, KartAlt, KartBaslik, KartBaslikMetin } from './ui/card.jsx'
import { Girdi } from './ui/input.jsx'
import { MetinAlani } from './ui/textarea.jsx'
import { bildirimEkle } from '../hooks/use-toast.js'
import { Bildirim } from './ui/toaster.jsx'

const Header = () => {
  const { tema, temaDegistir, koyuMu } = TemaKullan()
  const { dil, dilDegistir, cevir } = DilKullan()
  const navigate = useNavigate()
  const location = useLocation()

  const sayfaGit = (yol) => {
    navigate(yol)
  }

  return (
    <header className="ust-menu">
      <div className="icerik-kapsayici">
        <div className="menu-duzen">
          <button onClick={() => sayfaGit('/')} className="logo-metin-buton">
            <div className="logo-metin">{kisiselBilgiler.isim}</div>
          </button>

          <nav className="menu-navigasyon">
            <button
              onClick={() => sayfaGit('/')}
              className={`menu-buton ${location.pathname === '/' ? 'aktif' : ''}`}
            >
              {cevir('anaSayfa')}
            </button>
            <button
              onClick={() => sayfaGit('/hakkimda')}
              className={`menu-buton ${location.pathname === '/hakkimda' ? 'aktif' : ''}`}
            >
              {cevir('hakkimda')}
            </button>
            <button
              onClick={() => sayfaGit('/projeler')}
              className={`menu-buton ${location.pathname === '/projeler' ? 'aktif' : ''}`}
            >
              {cevir('projeler')}
            </button>
            <button
              onClick={() => sayfaGit('/yetenekler')}
              className={`menu-buton ${location.pathname === '/yetenekler' ? 'aktif' : ''}`}
            >
              {cevir('yetenekler')}
            </button>
            <button
              onClick={() => sayfaGit('/iletisim')}
              className={`menu-buton ${location.pathname === '/iletisim' ? 'aktif' : ''}`}
            >
              {cevir('iletisim')}
            </button>
          </nav>

          <div className="buton-grubu">
            <Buton onClick={dilDegistir} variant="disHat" className="dil-buton">
              {dil === 'tr' ? 'ENG' : 'TR'}
            </Buton>
            <Buton onClick={temaDegistir} variant="disHat" size="ikon" className="tema-buton">
              {koyuMu ? <Sun className="tema-ikon" /> : <Moon className="tema-ikon" />}
            </Buton>
          </div>
        </div>
      </div>
    </header>
  )
}

const Hero = () => {
  const { dil, cevir } = DilKullan()

  return (
    <section className="ana-bolum">
      <div className="icerik-kapsayici">
        <div className="metin-kapsayici">
          <h1 className="baslik-bir">{kisiselBilgiler.isim}</h1>
          <h2 className="baslik-iki">{kisiselBilgiler.unvan}</h2>
          <p className="aciklama-metin">{kisiselBilgiler.aciklama[dil]}</p>
          <div className="sosyal-medya">
            <a href={kisiselBilgiler.sosyalMedya.github} target="_blank" rel="noopener noreferrer">
              <Buton variant="disHat" size="ikon" className="sosyal-buton">
                <Github className="sosyal-ikon" />
              </Buton>
            </a>
            <a href={kisiselBilgiler.sosyalMedya.linkedin} target="_blank" rel="noopener noreferrer">
              <Buton variant="disHat" size="ikon" className="sosyal-buton">
                <Linkedin className="sosyal-ikon" />
              </Buton>
            </a>
            <a href={`mailto:${kisiselBilgiler.email}`}>
              <Buton variant="disHat" size="ikon" className="sosyal-buton">
                <Mail className="sosyal-ikon" />
              </Buton>
            </a>
          </div>
          <div className="mt-6 flex justify-center">
            <a href="/cv.pdf" download="Ayşenur_Dik_CV.pdf" className="cv-indir-buton">
              <Download className="indir-ikon" />
              CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

const Hakkimda = () => {
  const { dil, cevir } = DilKullan()

  return (
    <section className="hakkimda-bolum">
      <div className="icerik-kapsayici-genis">
        <div className="kart-icerik">
          <p className="kart-metin">{hakkimda.metin[dil]}</p>
        </div>
      </div>
    </section>
  )
}

const Projeler = () => {
  const { dil, cevir } = DilKullan()

  return (
    <section className="projeler-bolum">
      <div className="icerik-kapsayici">
        <h2 className="bolum-baslik">{cevir('projelerim')}</h2>
        <div className="projeler-grid">
          {projeler.map((proje) => (
            <Kart key={proje.id} className="proje-kart">
              <div className="proje-resim">
                <img src={proje.resim} alt={proje.baslik[dil]} className="resim-icerik" />
              </div>
              <KartBaslik>
                <KartBaslikMetin className="kart-baslik">{proje.baslik[dil]}</KartBaslikMetin>
                <KartAciklama className="kart-aciklama">{proje.aciklama[dil]}</KartAciklama>
              </KartBaslik>
              {proje.teknolojiler && proje.teknolojiler.length > 0 && (
                <KartIcerik>
                  <div className="teknoloji-etiketler">
                    {proje.teknolojiler.map((tech, index) => (
                      <span key={index} className="teknoloji-etiket">
                        {tech}
                      </span>
                    ))}
                  </div>
                </KartIcerik>
              )}
              <KartAlt className="kart-alt">
                <a
                  href={proje.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={proje.canliLink ? 'buton-link' : 'buton-link-tam'}
                >
                  <Buton variant="disHat" className="buton-ana">
                    <Github className="buton-ikon" />
                    {cevir('github')}
                  </Buton>
                </a>
                {proje.canliLink && (
                  <a href={proje.canliLink} target="_blank" rel="noopener noreferrer" className="buton-link">
                    <Buton variant="canli">
                      <ExternalLink className="buton-ikon" />
                      {cevir('canliDemo')}
                    </Buton>
                  </a>
                )}
              </KartAlt>
            </Kart>
          ))}
        </div>
      </div>
    </section>
  )
}

const Yetenekler = () => {
  const { dil, cevir } = DilKullan()

  const ProgressBar = ({ seviye }) => (
    <div className="progress-kapsayici">
      <div className="progress-cubuk">
        <div className="progress-dolgu" style={{ width: `${seviye}%` }}></div>
      </div>
      <div className="seviye-etiket">{seviye}%</div>
    </div>
  )

  return (
    <section className="yetenekler-bolum">
      <div className="icerik-kapsayici-genis">
        <h2 className="bolum-baslik">{cevir('yeteneklerim')}</h2>
        <div className="yetenekler-grid">
          {yetenekler.map((kategori, index) => (
            <div key={index} className="yetenek-kart">
              <h3 className="yetenek-baslik">{kategori.kategori[dil]}</h3>
              <div className="yetenek-liste">
                {kategori.liste.map((yetenek, idx) => (
                  <div key={idx} className="mb-3">
                    <div className="flex justify-between items-center">
                      <span className="yetenek-isim">{yetenek.isim}</span>
                    </div>
                    <div className="relative">
                      <ProgressBar seviye={yetenek.seviye} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Iletisim = () => {
  const { dil, cevir } = DilKullan()
  const [formVerileri, setFormVerileri] = useState({
    isim: '',
    email: '',
    mesaj: ''
  })

  const inputDegistir = (e) => {
    const { name, value } = e.target
    setFormVerileri((onceki) => ({
      ...onceki,
      [name]: value
    }))
  }

  const formGonder = (e) => {
    e.preventDefault()
    const gonderButon = e.target.querySelector('.gonder-buton')
    if (gonderButon) {
      gonderButon.disabled = true
      gonderButon.textContent = dil === 'en' ? 'Sending...' : 'Gönderiliyor...'
    }

    setTimeout(() => {
      bildirimEkle({
        title: cevir('mesajGonderildi'),
        description: cevir('mesajAciklama')
      })
      setFormVerileri({ isim: '', email: '', mesaj: '' })

      if (gonderButon) {
        gonderButon.disabled = false
        gonderButon.textContent = cevir('mesajGonder')
      }
    }, 1500)
  }

  return (
    <section className="iletisim-bolum">
      <div className="icerik-kapsayici-genis">
        <h2 className="bolum-baslik">{cevir('iletisim')}</h2>
        <div className="iletisim-grid">
          <div className="iletisim-bilgi">
            <h3 className="bilgi-baslik">{cevir('benimleIletisimeGecin')}</h3>
            <div className="bilgi-liste">
              <div className="bilgi-oge">
                <Mail className="bilgi-ikon" />
                <div>
                  <p className="bilgi-etiket">{cevir('email')}</p>
                  <p className="bilgi-deger">{kisiselBilgiler.email}</p>
                </div>
              </div>
              <div className="bilgi-oge">
                <Phone className="bilgi-ikon" />
                <div>
                  <p className="bilgi-etiket">{cevir('telefon')}</p>
                  <p className="bilgi-deger">{kisiselBilgiler.telefon}</p>
                </div>
              </div>
              <div className="bilgi-oge">
                <MapPin className="bilgi-ikon" />
                <div>
                  <p className="bilgi-etiket">{cevir('konum')}</p>
                  <p className="bilgi-deger">{kisiselBilgiler.konum}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="form-kart">
            <form onSubmit={formGonder} className="form-icerik">
              <div>
                <label className="form-etiket">{cevir('isim')}</label>
                <Girdi
                  type="text"
                  name="isim"
                  value={formVerileri.isim}
                  onChange={inputDegistir}
                  required
                  className="form-girdi"
                  placeholder={dil === 'en' ? 'Your Name Surname' : 'Adınız Soyadınız'}
                />
              </div>
              <div>
                <label className="form-etiket">{cevir('email')}</label>
                <Girdi
                  type="email"
                  name="email"
                  value={formVerileri.email}
                  onChange={inputDegistir}
                  required
                  className="form-girdi"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="form-etiket">{cevir('mesaj')}</label>
                <MetinAlani
                  name="mesaj"
                  value={formVerileri.mesaj}
                  onChange={inputDegistir}
                  required
                  rows={4}
                  className="form-girdi"
                  placeholder={dil === 'en' ? 'Write your message here...' : 'Mesajınızı buraya yazın...'}
                />
              </div>
              <Buton type="submit" className="gonder-buton">
                {cevir('mesajGonder')}
              </Buton>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

const Footer = () => {
  return (
    <footer className="alt-bolum">
      <div className="alt-icerik">
        <p className="alt-metin">© Ayşenur Dik 🩷</p>
      </div>
    </footer>
  )
}

const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

const AppContent = () => {
  return (
    <div className="ana-icerik">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/hakkimda" element={<Hakkimda />} />
        <Route path="/projeler" element={<Projeler />} />
        <Route path="/yetenekler" element={<Yetenekler />} />
        <Route path="/iletisim" element={<Iletisim />} />
        <Route path="*" element={<Hero />} />
      </Routes>
      <Footer />
      <Bildirim />
    </div>
  )
}

export default AppContent
