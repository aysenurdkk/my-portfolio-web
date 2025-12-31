import React, { useState } from 'react';
import '../App.css';
import { TemaKullan } from '../context/TemaContext.jsx';
import { kisiselBilgiler, hakkimda, projeler, yetenekler } from '../mock';
import { Sun, Moon, Github, Linkedin, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from '../hooks/use-toast';
import { Toaster } from './ui/toaster';

// Header komponenti - üst menü ve tema değiştirme butonu
const Header = () => {
    const { tema, temaDegistir, koyuMu } = TemaKullan();

    // Menü bölümlerine scroll yapan fonksiyon
    const bolumGit = (bolumId) => {
        const element = document.getElementById(bolumId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="ust-menu">
            <div className="icerik-kapsayici">
                <div className="menu-duzen">
                    {/* Logo/İsim */}
                    <div className="logo-metin">
                        Ayşenur Dik
                    </div>

                    {/* Navigasyon menüsü */}
                    <nav className="menu-navigasyon">
                        <button onClick={() => bolumGit('anasayfa')} className="menu-buton">
                            Ana Sayfa
                        </button>
                        <button onClick={() => bolumGit('hakkimda')} className="menu-buton">
                            Hakkımda
                        </button>
                        <button onClick={() => bolumGit('projeler')} className="menu-buton">
                            Projeler
                        </button>
                        <button onClick={() => bolumGit('yetenekler')} className="menu-buton">
                            Yetenekler
                        </button>
                        <button onClick={() => bolumGit('iletisim')} className="menu-buton">
                            İletişim
                        </button>
                    </nav>

                    {/* Tema değiştirme butonu */}
                    <Button
                        onClick={temaDegistir}
                        variant="outline"
                        size="icon"
                        className="tema-buton"
                    >
                        {koyuMu ? (
                            <Sun className="tema-ikon" />
                        ) : (
                            <Moon className="tema-ikon" />
                        )}
                    </Button>
                </div>
            </div>
        </header>
    );
};

// Hero bölümü - ana tanıtım alanı
const Hero = () => {
    return (
        <section id="anasayfa" className="ana-bolum">
            <div className="icerik-kapsayici">
                <div className="metin-kapsayici">
                    {/* İsim ve unvan */}
                    <h1 className="baslik-bir">
                        {kisiselBilgiler.isim}
                    </h1>
                    <h2 className="baslik-iki">
                        {kisiselBilgiler.unvan}
                    </h2>
                    <p className="aciklama-metin">
                        {kisiselBilgiler.aciklama}
                    </p>

                    {/* Sosyal medya ikonları */}
                    <div className="sosyal-medya">
                        <a href={kisiselBilgiler.sosyalMedya.github} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="icon" className="sosyal-buton">
                                <Github className="sosyal-ikon" />
                            </Button>
                        </a>
                        <a href={kisiselBilgiler.sosyalMedya.linkedin} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="icon" className="sosyal-buton">
                                <Linkedin className="sosyal-ikon" />
                            </Button>
                        </a>
                        <a href={`mailto:${kisiselBilgiler.email}`}>
                            <Button variant="outline" size="icon" className="sosyal-buton">
                                <Mail className="sosyal-ikon" />
                            </Button>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Hakkımda bölümü
const Hakkimda = () => {
    return (
        <section id="hakkimda" className="hakkimda-bolum">
            <div className="icerik-kapsayici-genis">
                <h2 className="bolum-baslik">
                    {hakkimda.baslik}
                </h2>
                <div className="kart-icerik">
                    <p className="kart-metin">
                        {hakkimda.metin}
                    </p>
                </div>
            </div>
        </section>
    );
};

// Projeler bölümü
const Projeler = () => {
    return (
        <section id="projeler" className="projeler-bolum">
            <div className="icerik-kapsayici">
                <h2 className="bolum-baslik">
                    Projelerim
                </h2>
                <div className="projeler-grid">
                    {projeler.map((proje) => (
                        <Card key={proje.id} className="proje-kart">
                            {/* Proje resmi */}
                            <div className="proje-resim">
                                <img
                                    src={proje.resim}
                                    alt={proje.baslik}
                                    className="resim-icerik"
                                />
                            </div>
                            <CardHeader>
                                <CardTitle className="kart-baslik">{proje.baslik}</CardTitle>
                                <CardDescription className="kart-aciklama">{proje.aciklama}</CardDescription>
                            </CardHeader>
                            {proje.teknolojiler && proje.teknolojiler.length > 0 && (
                                <CardContent>
                                    {/* Teknolojiler */}
                                    <div className="teknoloji-etiketler">
                                        {proje.teknolojiler.map((tech, index) => (
                                            <span
                                                key={index}
                                                className="teknoloji-etiket"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>
                            )}
                            <CardFooter className="kart-alt">
                                <a href={proje.githubLink} target="_blank" rel="noopener noreferrer" className={proje.canliLink ? "buton-link" : "buton-link-tam"}>
                                    <Button variant="outline" className="buton-ana">
                                        <Github className="buton-ikon" />
                                        GitHub
                                    </Button>
                                </a>
                                {proje.canliLink && (
                                    <a href={proje.canliLink} target="_blank" rel="noopener noreferrer" className="buton-link">
                                        <Button className="buton-canli">
                                            <ExternalLink className="buton-ikon" />
                                            Canlı Demo
                                        </Button>
                                    </a>
                                )}
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Yetenekler bölümü
const Yetenekler = () => {
    return (
        <section id="yetenekler" className="yetenekler-bolum">
            <div className="icerik-kapsayici-genis">
                <h2 className="bolum-baslik">
                    Yeteneklerim
                </h2>
                <div className="yetenekler-grid">
                    {yetenekler.map((kategori, index) => (
                        <div key={index} className="yetenek-kart">
                            <h3 className="yetenek-baslik">
                                {kategori.kategori}
                            </h3>
                            <ul className="yetenek-liste">
                                {kategori.liste.map((yetenek, idx) => (
                                    <li key={idx} className="yetenek-oge">
                                        <span className="liste-nokta"></span>
                                        {yetenek}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// İletişim bölümü
const Iletisim = () => {
    const [formVerileri, setFormVerileri] = useState({
        isim: '',
        email: '',
        mesaj: ''
    });

    // Form alanı değiştiğinde çalışır
    const inputDegistir = (e) => {
        const { name, value } = e.target;
        setFormVerileri(onceki => ({
            ...onceki,
            [name]: value
        }));
    };

    // Form gönderildiğinde çalışır
    const formGonder = (e) => {
        e.preventDefault();
        // Şimdilik sadece console'a yazdırıyoruz - backend eklenince gerçek gönderim yapılacak
        console.log('Form verileri:', formVerileri);
        toast({
            title: "Mesaj gönderildi!",
            description: "En kısa sürede size dönüş yapacağım.",
        });
        // Formu temizle
        setFormVerileri({ isim: '', email: '', mesaj: '' });
    };

    return (
        <section id="iletisim" className="iletisim-bolum">
            <div className="icerik-kapsayici-genis">
                <h2 className="bolum-baslik">
                    İletişim
                </h2>
                <div className="iletisim-grid">
                    {/* İletişim bilgileri */}
                    <div className="iletisim-bilgi">
                        <h3 className="bilgi-baslik">
                            Benimle İletişime Geçin
                        </h3>
                        <div className="bilgi-liste">
                            <div className="bilgi-oge">
                                <Mail className="bilgi-ikon" />
                                <div>
                                    <p className="bilgi-etiket">Email</p>
                                    <p className="bilgi-deger">{kisiselBilgiler.email}</p>
                                </div>
                            </div>
                            <div className="bilgi-oge">
                                <Phone className="bilgi-ikon" />
                                <div>
                                    <p className="bilgi-etiket">Telefon</p>
                                    <p className="bilgi-deger">{kisiselBilgiler.telefon}</p>
                                </div>
                            </div>
                            <div className="bilgi-oge">
                                <MapPin className="bilgi-ikon" />
                                <div>
                                    <p className="bilgi-etiket">Konum</p>
                                    <p className="bilgi-deger">{kisiselBilgiler.konum}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* İletişim formu */}
                    <div className="form-kart">
                        <form onSubmit={formGonder} className="form-icerik">
                            <div>
                                <label className="form-etiket">
                                    İsim
                                </label>
                                <Input
                                    type="text"
                                    name="isim"
                                    value={formVerileri.isim}
                                    onChange={inputDegistir}
                                    required
                                    className="form-girdi"
                                    placeholder="Adınız Soyadınız"
                                />
                            </div>
                            <div>
                                <label className="form-etiket">
                                    Email
                                </label>
                                <Input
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
                                <label className="form-etiket">
                                    Mesaj
                                </label>
                                <Textarea
                                    name="mesaj"
                                    value={formVerileri.mesaj}
                                    onChange={inputDegistir}
                                    required
                                    rows={4}
                                    className="form-girdi"
                                    placeholder="Mesajınızı buraya yazın..."
                                />
                            </div>
                            <Button
                                type="submit"
                                className="gonder-buton"
                            >
                                Mesaj Gönder
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Footer bölümü
const Footer = () => {
    return (
        <footer className="alt-bolum">
            <div className="alt-icerik">
                <p className="alt-metin">
                    © 2025 Ayşenur Dik
                </p>
            </div>
        </footer>
    );
};

// Ana uygulama içeriği
const AppIcerik = () => {
    return (
        <div className="ana-icerik">
            <Header />
            <Hero />
            <Hakkimda />
            <Projeler />
            <Yetenekler />
            <Iletisim />
            <Footer />
            <Toaster />
        </div>
    );
};

export default AppIcerik;