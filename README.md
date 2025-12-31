# Ayşenur Dik - Kişisel Portfolyo

Yeteneklerimi, projelerimi ve iletişim bilgilerimi sergileyen modern, duyarlı bir portfolyo web sitesi. Portfolyo, iki dilli arayüze (Türkçe/İngilizce) ve koyu/açık tema seçeneklerine sahiptir.

## 🚀 Özellikler

- **Duyarlı Tasarım**: Masaüstü, tablet ve mobil cihazlarda sorunsuz çalışır
- **İki Dilli Destek**: Türkçe ve İngilizce arasında kolayca dil değiştirme
- **Koyu/Açık Tema**: Kullanıcı tercihine göre koyu ve açık temalar arasında geçiş
- **Etkileşimli Bölümler**: 
  - Kişisel tanıtım içeren Ana Sayfa/Başlangıç bölümü
  - Arka plan bilgileri içeren Hakkımda bölümü
  - Teknoloji etiketleriyle proje sergisi
  - İlerleme çubukları içeren Yetenekler bölümü
  - Doğrulama içeren İletişim formu
- **Modern Teknoloji Yığını**: React, Vite ve Tailwind CSS ile oluşturulmuştur

## 🛠️ Kullanılan Teknolojiler

- **Frontend Çerçevesi**: React 18
- **Derleme Aracı**: Vite
- **Stil**: Tailwind CSS
- **Simgeler**: Lucide React
- **Yönlendirme**: React Router DOM
- **Durum Yönetimi**: React Context API
- **Uluslararasılaştırma**: Özel çeviri bağlamı
- **UI Bileşenleri**: Özel olarak oluşturulmuş yeniden kullanılabilir bileşenler

## 📋 Proje Yapısı

```
src/
├── components/           # React bileşenleri
│   ├── ui/              # Yeniden kullanılabilir UI bileşenleri
│   └── AppContent.jsx   # Ana uygulama bileşeni
├── context/             # React Context sağlayıcıları
│   ├── DilContext.jsx   # Dil bağlamı (TR/EN)
│   └── TemaContext.jsx  # Tema bağlamı (Koyu/Açık)
├── hooks/               # Özel React hook'ları
├── locales/             # Çeviri dosyaları
│   ├── en.json          # İngilizce çeviriler
│   └── tr.json          # Türkçe çeviriler
├── App.jsx              # Ana Uygulama bileşeni
├── main.jsx             # Uygulama giriş noktası
└── mock.js              # Portfolyo içeriği için sahte veri
```

## 🚀 Başlarken

### Gereksinimler

- Node.js (v16 veya üzeri)
- npm veya yarn paket yöneticisi

### Kurulum

1. Depoyu klonlayın:
```bash
git clone https://github.com/aysenurdkk/my-portfolio.git
```

2. Proje dizinine gidin:
```bash
cd my-portfolio
```

3. Bağımlılıkları yükleyin:
```bash
npm install
```

4. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

5. Tarayıcınızı açın ve `http://localhost:5173` adresine gidin

### Kullanılabilir Komutlar

- `npm run dev` - Geliştirme sunucusunu başlatır
- `npm run build` - Projeyi üretim için derler
- `npm run preview` - Yerel olarak üretim derlemesini önizler

## 📁 Proje Bölümleri

1. **Ana Sayfa/Başlangıç**: Ad, unvan ve sosyal bağlantılarla tanıtım
2. **Hakkımda**: Kişisel arka plan ve deneyimler
3. **Projeler**: Açıklamalar ve bağlantılarla proje sergisi
4. **Yetenekler**: Yeterlilik seviyeleriyle teknik yetenekler
5. **İletişim**: İletişim formu ve kişisel bilgiler

## 🔧 Yapılandırma

Portfolyo içeriği `src/mock.js` dosyası aracılığıyla yönetilir. Kolayca güncelleyebilirsiniz:
- Kişisel bilgiler (isim, unvan, açıklama)
- Hakkımda bölümü içeriği
- Proje detayları (başlık, açıklama, teknolojiler, bağlantılar)
- Yetenekler ve yeterlilik seviyeleri

Çeviri içeriği şu dosyalarda yönetilir:
- `src/locales/tr.json` - Türkçe çeviriler
- `src/locales/en.json` - İngilizce çeviriler

## 🎨 Özelleştirme

### Proje Ekleme
Yeni bir proje eklemek için `src/mock.js` dosyasındaki `projeler` dizisini değiştirin:
```javascript
{
  id: 2, // Kimliği artırın
  baslik: {
    tr: 'Türkçedeki Proje Başlığı',
    en: 'İngilizcedeki Proje Başlığı'
  },
  aciklama: {
    tr: 'Türkçedeki proje açıklaması',
    en: 'İngilizcedeki proje açıklaması'
  },
  teknolojiler: ['React', 'Node.js'], // Kullanılan teknolojiler
  resim: 'proje/resmi/yolu',
  githubLink: 'https://github.com/kullanici-adiniz/deponuz',
  canliLink: 'https://canli-demo-baglantisi.com' // İsteğe bağlı
}
```

### Yetenek Güncelleme
Yetenekleri güncellemek için `src/mock.js` dosyasındaki `yetenekler` dizisini değiştirin:
```javascript
{
  kategori: {
    tr: 'Türkçedeki Kategori',
    en: 'İngilizcedeki Kategori'
  },
  liste: [
    { isim: 'Yetenek Adı', seviye: 85 } // Yeterlilik seviyesi (0-100)
  ]
}
```

## 📱 Tarayıcı Desteği

Portfolyo tüm modern tarayıcılarla uyumludur:
- Chrome, Firefox, Safari, Edge (en son sürümler)
