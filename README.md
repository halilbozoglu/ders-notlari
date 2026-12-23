# Mühendislik Ders Notları — Statik Web Sitesi

Modern, mobil uyumlu ve ders seçim ekranlı statik çalışma notu sitesi. Üç göz dostu tema (Gece, Gündüz, Sepya) ve okuma ayarları (yazı boyutu, Sans/Serif yazı tipi, satır genişliği) ile cihazda saklanan tercihler sunar. GitHub Pages üzerinden ek bir sunucu veya kurulum gerektirmeden ücretsiz yayınlanabilir.

## Klasör Yapısı

```text
DersNotlariSitesi/
├── .nojekyll               # GitHub Pages statik dosya servisi
├── index.html              # Ana sayfa (ders seçimi & arama)
├── css/style.css           # Ortak responsive stil (masaüstü, telefon, yazdırma)
├── js/
│   ├── courses-data.js     # Ders kataloğu listesi
│   ├── home.js             # Ana sayfa kartları, arama ve ilerleme
│   ├── prefs.js            # Görünüm tercihleri paneli (tema ve okuma ayarları)
│   └── reader.js           # Okuyucu (KaTeX, Mermaid, TOC, Lightbox)
└── dersler/
    └── elmak/              # Elektrik Makinaları I ders notu, HTML ve görselleri
        ├── index.html
        ├── content.md
        └── images/
```

## GitHub Pages Üzerinde Yayınlama (2 Dakika)

1. GitHub hesabınızda yeni bir **Public** (veya Pro/Enterprise ile Private) repository oluşturun (ör. `ders-notlari`).
2. `DersNotlariSitesi/` klasörünün **içindeki** tüm dosya ve alt klasörleri (`.nojekyll`, `index.html`, `css/`, `js/`, `dersler/`, `README.md`) repository kök dizinine yükleyin:
   - **Tarayıcıdan (Git kurmadan):** Repository sayfasında **Add file → Upload files** yolunu izleyip tüm içeriği sürükleyip bırakın ve **Commit changes** deyin.
   - **Git ile (opsiyonel):**
     ```bash
     git init
     git add .
     git commit -m "Ilk yayin: Ders Notlari Sitesi"
     git branch -M main
     git remote add origin https://github.com/<kullanici-adin>/<repo-adin>.git
     git push -u origin main
     ```
3. GitHub'da repository içinden **Settings → Pages** menüsüne girin.
4. **Source** altında **Deploy from a branch** seçin; Branch olarak **`main`** ve **`/(root)`** seçip **Save** butonuna basın.
5. 1–2 dakika içinde siteniz `https://<kullanici-adin>.github.io/<repo-adin>/` adresinde yayına alınacaktır. Bu bağlantıyı doğrudan paylaşabilirsiniz.

## Yeni Ders Ekleme

1. `dersler/<yeni-ders-kodu>/` klasörü oluşturup içine `images/` ve `dersler/elmak/index.html` yapısını örnek alarak yeni `index.html` dosyasını koyun.
2. `js/courses-data.js` dosyasındaki `window.COURSES_DATA` dizisine yeni ders nesnesini ekleyin:
   ```js
   {
     id: 'yeni-ders',
     code: 'KOD',
     title: 'Yeni Ders Adı',
     icon: '📘',
     status: 'active',
     chapters: 8,
     figures: 40,
     summary: 'Kısa ders özeti...',
     tags: ['Etiket 1', 'Etiket 2'],
     url: 'dersler/yeni-ders/index.html'
   }
   ```
3. Değişiklikleri GitHub'a yüklediğinizde ana sayfada yeni ders kartı otomatik olarak görünür.
