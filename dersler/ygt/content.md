# 🌩️ YÜKSEK GERİLİM TEKNİĞİ — EKSİKSİZ KONU ANLATIMLI DERS NOTU

> [!IMPORTANT]
> **📌 Kapsam ve İçerik Notu:**
> * Bu çalışma notu; yüksek gerilim temellerinden ve güç sistemi ekipmanlarından başlayarak koordinat sistemleri, temel elektrostatik denklemler, düzlemsel / küresel / silindirsel elektrot sistemleri, çok tabakalı yapılar, düzgün zorlanmalı kablolar, kondansatörlü geçit izolatörleri, maksimum elektrik alanın yaklaşık hesabı ve Schwaiger yararlanma faktörü, elektriksel deşarj olayları (Townsend, Paschen, kanal/streamer teorisi, SF₆ ve vakum) ile korona deşarjına kadar **Yüksek Gerilim Tekniği (YGT)** müfredatının tüm konularını sıfırdan anlaşılır biçimde kapsayan eksiksiz konu anlatımı ve çözümlü örnek rehberidir.
> * İçerik yalnızca **teorik konu anlatımlarını**, **fiziksel yorumları**, **matematiksel türetimleri**, **karşılaştırma tablolarını**, **ders içi çözümlü uygulama örneklerini (`📌 Uygulama Örneği`)** ve **Hızlı Başvuru Formül ve Kavram Özeti** bölümünü içerir. Çıkmış sınav ve çalışma soruları son bölümde yer tutucu olarak ayrılmıştır.
> * **📚 Ek Arşiv Bütünleme (LMS Dışı)** çerçevesiyle işaretlenen bölüm, konu ve açıklamalar; ana ders slayt setinde doğrudan yer almayıp **ek ders defterleri ve başvuru kaynaklarından** konuyu bütünleştirmek amacıyla derlenmiştir. **Önemli:** Bu çerçeve, ilgili içeriğin *"sınav dışı"* olduğu anlamına **gelmez**; özellikle transformatör koruma donanımları (Buchholz rölesi, basınç kontrol valfi, transformatör yağı), yaklaşma mesafeleri, içi boş kablo, kanal (streamer) boşalması, polarite etkisi ve ek bütünleme üniteleri sınavlarda ve uygulamada sık karşılaşılan kritik kavramsal ayrıntıları kapsar.

---

## 📑 İçindekiler

1. [Bölüm 1: Yüksek Gerilime Giriş, Ekipmanlar, Koordinat Sistemleri ve Temel Alan Denklemleri](#bölüm-1-yüksek-gerilime-giriş-ekipmanlar-koordinat-sistemleri-ve-temel-alan-denklemleri)
2. [Bölüm 2: Düzlemsel ve Çok Tabakalı Düzlemsel Elektrot Sistemleri](#bölüm-2-düzlemsel-ve-çok-tabakalı-düzlemsel-elektrot-sistemleri)
3. [Bölüm 3: Eş Merkezli Küresel Elektrot Sistemleri](#bölüm-3-eş-merkezli-küresel-elektrot-sistemleri)
4. [Bölüm 4: Tek ve Çok Tabakalı Eş Eksenli Silindirsel Elektrot Sistemleri](#bölüm-4-tek-ve-çok-tabakalı-eş-eksenli-silindirsel-elektrot-sistemleri)
5. [Bölüm 5: Düzgün Zorlanmalı Kablolar ve Kondansatörlü Geçit İzolatörleri](#bölüm-5-düzgün-zorlanmalı-kablolar-ve-kondansatörlü-geçit-izolatörleri)
6. [Bölüm 6: Maksimum Elektrik Alanın Yaklaşık Hesabı ve Schwaiger Yararlanma Faktörü](#bölüm-6-maksimum-elektrik-alanın-yaklaşık-hesabı-ve-schwaiger-yararlanma-faktörü)
7. [Bölüm 7: Elektriksel Deşarj Olayları (Gaz, Sıvı ve Katı Yalıtkanlarda Delinme)](#bölüm-7-elektriksel-deşarj-olayları-gaz-sıvı-ve-katı-yalıtkanlarda-delinme)
8. [Bölüm 8: Korona Deşarjı, Korona Kayıpları ve Demet İletkenler](#bölüm-8-korona-deşarjı-korona-kayıpları-ve-demet-iletkenler)
9. [Bölüm 9: Ek Arşiv Bütünleme — İzolatörler, Dielektrik Kayıplar, Aşırı Gerilimler ve YG Ölçme](#bölüm-9-ek-arşiv-bütünleme-izolatörler-dielektrik-kayıplar-aşırı-gerilimler-ve-yg-ölçme)
10. [Bölüm 10: Hızlı Başvuru Formül ve Kavram Özeti](#bölüm-10-hızlı-başvuru-formül-ve-kavram-özeti)
11. [Bölüm 11: Çalışma Soruları ve Uygulama Seti](#bölüm-11-çalışma-soruları-ve-uygulama-seti)

<!-- TOPIC_DIVIDER: 1 | ⚡ | YÜKSEK GERİLİME GİRİŞ VE ELEKTROSTATİK TEMELLER | Bölüm 1 • Güç Sistemleri, YG Ekipmanları, Koordinat Sistemleri ve Temel Denklemler -->

## Bölüm 1: Yüksek Gerilime Giriş, Ekipmanlar, Koordinat Sistemleri ve Temel Alan Denklemleri

### 1.1. Yüksek Gerilim Tanımı, Standart Seviyeler ve İletimde Yüksek Gerilim

Elektrik Kuvvetli Akım Tesisleri Yönetmeliği'ne göre elektrik tesisleri, etkin fazlar arası gerilim değerine bağlı olarak iki ana sınıfa ayrılır:

* **Alçak Gerilim (AG):** Etkin değeri **$1000\text{ V}$ ve altındaki** ($\le 1\text{ kV}$) fazlar arası gerilimdir. Konut ve küçük tüketici şebekeleri ($220\text{ V}$ faz-nötr, $380/400\text{ V}$ faz-faz) bu gruptadır.
* **Yüksek Gerilim (YG):** Etkin değeri **$1000\text{ V}$ üzerindeki** ($> 1\text{ kV}$) fazlar arası gerilimdir. Uygulamada dağıtım kademesi çoğunlukla **Orta Gerilim (OG)** olarak adlandırılır; iletim ise **YG**, **Çok Yüksek Gerilim (ÇYG)** ve **Ultra Yüksek Gerilim (UYG)** kademelerine ayrılır.

| Bölge / Standart | AG | OG | YG | ÇYG | UYG |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Türkiye** | $220\text{ V}$ (1~), $380\text{ V}$ (3~) | $34{,}5\text{ kV}$ ($36\text{ kV}$); özel sanayi $3{,}3\text{–}6{,}3\text{ kV}$ | $154\text{ kV}$, $380\text{ kV}$ | — | — |
| **Avrupa** | $415,\ 440,\ 650,\ 1000\text{ V}$ | $5,\ 11,\ 22,\ 33,\ 66\text{ kV}$ | $110,\ 132,\ 156,\ 220\text{ kV}$ | $275,\ 380,\ 400,\ 800\text{ kV}$ | $1000,\ 1600\text{ kV}$ |
| **Amerika** | $110,\ 208,\ 600\text{ V}$ | $2{,}4,\ 6{,}9,\ 23,\ 69\text{ kV}$ | $115,\ 138,\ 161,\ 230\text{ kV}$ | $287,\ 345,\ 500,\ 675\text{ kV}$ | — |

#### Neden Yüksek Gerilimle İletim Yapılır?

Sabit bir aktif/görünür güç ($S = UI$ veya üç fazda $S = \sqrt{3}\,U I$) uzun mesafelere taşınırken, hat direnci $R_{\text{hat}}$ üzerinde oluşan **gerilim düşümü** ve **Joule güç kaybı** akıma doğrudan bağlıdır:

$$\Delta V = I \cdot R_{\text{hat}}, \qquad P_{\text{kayıp}} = I^2 \cdot R_{\text{hat}} \qquad \left(\text{3 fazda: } \Delta P = 3 I^2 R_{\text{hat}},\; \frac{\Delta P}{P} \propto \frac{1}{U^2 \cos^2\varphi}\right)$$

Gerilim bir transformatörle $k$ kat yükseltildiğinde taşınan aynı güç için akım $k$ kat küçülür; hat üzerindeki gerilim düşümü $k$ kat, güç kaybı ise **$k^2$ kat** azalır.

* **Olumlu Sonuçlar:** Uzun mesafeli enerji iletimi mümkün olur; hat kayıpları ve gerilim düşümü dramatik biçimde düşer; daha ince iletken kesitiyle daha düşük iletken/direk maliyeti elde edilir.
* **Olumsuz Sonuçlar:** Ciddi **yalıtım (izolasyon)** problemleri (delinme, atlama, korona) doğar; insan sağlığı ve tesis güvenliği riskleri artar.

![Güç Sistemi Gerilim Kademeleri ve Yüksek Gerilimle İletim Avantajı](images/b1_yg_guc_sistemi_gerilim.svg)

#### 📌 Uygulama Örneği 1.1: 220 V ile 22 kV İletiminin Karşılaştırılması

$S = 22\text{ kVA}$ gücündeki bir yük, direnci $R_{\text{hat}} = 2\,\Omega$ olan bir hat üzerinden beslenecektir. (a) Doğrudan $U_1 = 220\text{ V}$ ile iletim, (b) $220 / 22\,000\text{ V}$ yükseltici transformatör ile iletim durumlarında hat akımı, gerilim düşümü, yük ucu gerilimi ve hat güç kaybını hesaplayınız.

**Çözüm:**

1. **Durum (a) — Doğrudan $220\text{ V}$ İletimi:**
   $$I = \frac{22\,000}{220} = 100\text{ A}$$
   $$\Delta V = I \cdot R_{\text{hat}} = 100 \times 2 = 200\text{ V} \implies U_2 = 220 - 200 = 20\text{ V}$$
   $$P_{\text{kayıp}} = I^2 R_{\text{hat}} = 100^2 \times 2 = \mathbf{20\,000\text{ W}}$$
   Gerilimin $\%90{,}9$'u hatta düşmüştür; bu şekilde iletim pratikte imkânsızdır.

2. **Durum (b) — $100\times$ Yükseltilmiş $22\,000\text{ V}$ İletimi:**
   $$I = \frac{22\,000}{22\,000} = 1\text{ A}$$
   $$\Delta V = 1 \times 2 = 2\text{ V} \implies U_2 = 22\,000 - 2 = 21\,998\text{ V}$$
   $$P_{\text{kayıp}} = 1^2 \times 2 = \mathbf{2\text{ W}}$$
   Yük ucunda aynı oranlı indirici transformatörle **$219{,}98\text{ V}$** elde edilir; kayıp tam **$10\,000$ kat** azalmıştır.

#### AC ve DC İletim Farkı — Deri Olayı (Skin Effect)

İletken direnci $R = \rho \dfrac{l}{S}$ ($S = \pi r^2$) ile verilir. Doğru akımda (DC) akım yoğunluğu iletken kesitinin tamamına düzgün yayılırken, alternatif akımda (AC) frekans arttıkça değişken manyetik alanın oluşturduğu girdap akımları akımı iletkenin dış yüzeyine iter. Etkin kesit alanı küçüldüğünden ($S_{\text{DC}} > S_{\text{AC}}$) aynı iletkenin AC direnci DC direncinden büyüktür ($R_{\text{AC}} > R_{\text{DC}}$); dolayısıyla AC hatlarda ek gerilim düşümü ve kayıp oluşur.

<!-- LMS_EXTRA_START: Bölüm 1.1 — Yüksek Gerilim Tesislerinde Yaklaşma (Emniyet) Mesafeleri -->

> [!EXTRA]
> **Kaynak Notu:** Aşağıdaki yaklaşma (emniyet) mesafeleri tablosu ana slayt seti dışındaki **ek ders defterlerinden** bütünleme amacıyla eklenmiştir.

YG tesislerinde arızaların temel nedeni elektrik alan zorlanmasıdır. Canlı kısımlara güvenli yaklaşma sınırları gerilim seviyesiyle birlikte büyür:

| Etkin Gerilim Aralığı | Minimum Yaklaşma Mesafesi | Tipik Şebeke Karşılığı |
| :--- | :---: | :--- |
| $50\text{ – }3\,500\text{ V}$ | $30\text{ cm}$ | AG ve özel sanayi |
| $3\,500\text{ – }10\,000\text{ V}$ | $60\text{ cm}$ | OG dağıtım alt kademe |
| $10\,000\text{ – }50\,000\text{ V}$ | $90\text{ cm}$ | $31{,}5\text{ – }34{,}5\text{ kV}$ dağıtım |
| $50\,000\text{ – }100\,000\text{ V}$ | $150\text{ cm}$ | Ara kademe (bazı yabancı şebekeler) |
| $100\,000\text{ – }250\,000\text{ V}$ | $300\text{ cm}$ | $154\text{ kV}$ iletim |
| $250\,000\text{ – }450\,000\text{ V}$ | $400\text{ cm}$ | $380\text{ kV}$ iletim |

<!-- LMS_EXTRA_END: Bölüm 1.1 Bitti -->

---

### 1.2. Yüksek Gerilim Tesisleri ve Ekipmanları

Bir **Trafo Merkezi (TM)**; gerilim dönüştürme (ör. $154\text{ kV} \to 34{,}5\text{ kV}$), enerji yönlendirme, koruma/kontrol ve ölçme/izleme işlevlerini yerine getiren düğüm noktasıdır. Temel YG tesis elemanları şunlardır:

| Ekipman | Temel Görevi | Önemli Teknik Özellikler / Pratik Kurallar |
| :--- | :--- | :--- |
| **Senkron Generatör** | Mekanik enerjiyi elektrik enerjisine çevirir | Turbo (yüksek devirli) ve çıkık kutuplu (düşük devirli) tipler; tipik çıkış $6{,}3\text{–}6{,}9\text{ kV}$. |
| **Güç & Dağıtım Trafosu** | Gerilim seviyesini değiştirir | Güç: $380/154\text{ kV}$ ($150\text{–}250\text{ MVA}$), $154/34{,}5\text{ kV}$ ($25\text{–}100\text{ MVA}$, 25 kademeli yük altında kademe değiştirici); Dağıtım: $6\text{–}36\text{ kV} / 0{,}4\text{ kV}$ ($50\text{ kVA–}10\text{ MVA}$). |
| **Soğutma Sınıfları** | Transformatör kayıp ısısını uzaklaştırır | `ONAN` (doğal yağ–doğal hava), `ONAF` (doğal yağ–cebî hava/fan), `OFAF` (pompalı yağ–fan), `OFWF` (pompalı yağ–su). |
| **MMMH Hücreler** | Kapalı şalt (Metal Mahfazalı Modüler Hücre) | Hava veya $\text{SF}_6$ yalıtımlı; Anahtarlama, Mekanizma, Bara ve AG bölmeleri. Hava yalıtımda pratik yalıtım açıklığı kuralı: **her $1\text{ kV}$ için $\approx 1\text{ cm}$** (ör. $36\text{ kV} \to 36\text{ cm}$). |
| **Kesiciler** | Yük ve kısa devre akımlarını keser | Yağlı, basınçlı havalı, manyetik üflemeli, $\text{SF}_6$ gazlı ve vakumlu kesiciler. |
| **Ayırıcılar (Seksiyoner)** | **Yüksüz** devrede gözle görülür izolasyon sağlar | Asla yük altında açılmaz! Hat, bara, toprak, by-pass ve transfer ayırıcıları; $35\text{–}800\text{ kV}$ döner izolatörlü/bıçaklı tipler. |
| **YG Sigortası** | Aşırı akım / kısa devrede eriyerek korur | Porselen gövde, gümüş eriyen tel, ark söndürücü kuvars kumu ve bakır başlıklar. |
| **Ölçü Trafoları** | Yüksek $I$ ve $U$'yu ölçüm/koruma düzeyine indirir | Akım trafosu (AT) sekonderi tipik **$5\text{ A}$** (ör. $200/5\text{ A}$); Gerilim trafosu (GT) sekonderi tipik **$100\text{ V}$** (ör. $1200/100\text{ V}$). |
| **Baralar & Faz Renkleri** | Enerji toplama ve dağıtma iletkenleri | YG'de çoğunlukla Al, AG'de Cu. Faz renkleri: **R = Sarı**, **S = Yeşil**, **T = Mor**. |
| **İzolatörler & Kablolar** | Gerilimli iletkeni topraktan yalıtır ve taşır | Mesnet, zincir ve geçit izolatörleri (porselen, cam, silikon); yer altı kablolarında iletken → iç yarı iletken ekran → XLPE/PVC/yağlı kağıt → dış ekran → metal kılıf/zırh → dış kılıf. |
| **Koruma Elemanları** | Aşırı gerilim, ark ve korona kontrolü | Parafudrlar, gerilim dengeleme halkaları, ark boynuzları, korona halkaları, kuşkonmazlar, ara tutucular (spacer), titreşim sönümleyiciler (damper) ve koruma telleri. |

![Yağlı Güç Transformatörü — Yalıtım ve Koruma Donanımları Şeması](images/b1_trafo_koruma_buchholz.svg)

<!-- LMS_EXTRA_START: Bölüm 1.2 — Transformatör Yağı, Buchholz Rölesi, Basınç Kontrol Valfi ve Silikajel -->

> [!EXTRA]
> **Kaynak Notu:** Aşağıdaki yağlı güç transformatörü koruma/yalıtım donanımlarının görev özeti ana slayt setini bütünlemek amacıyla **ek ders arşivinden** eklenmiştir. Bu dört elemanın görevleri kavramsal olarak doğrudan sorulabilmektedir.

* **Transformatör Yağının Kullanım Amaçları ($\varepsilon_r \approx 2{,}2$):**
  1. **Elektriksel yalıtım:** Sargılar arasında ve sargı ile topraklanmış kazan arasında yüksek dielektrik dayanımlı ortam oluşturur; hava boşluklarını doldurarak kısmi boşalmayı önler.
  2. **Soğutma:** Nüve ve sargılarda oluşan kayıp ısısını konveksiyonla soğutma radyatörlerine taşır.
  3. **Koruma ve ark söndürme:** Sargıların oksijen ve nemle doğrudan temasını keser; yerel küçük arkların sönmesine yardımcı olur.
* **Buchholz Rölesi:** Ana kazan ile genleşme tankı arasındaki **eğimli boru** üzerine yerleştirilir ve **yalnızca iç arızalara** duyarlıdır.
  * *Hafif iç arıza* (yalıtım zorlanması, yerel ısınma, gevşek bağlantı) sonucu yağ ayrışıp **gaz kabarcıkları** üretir → gaz üst bölmede birikerek üst şamandırayı düşürür → **ALARM** kontağı kapanır.
  * *Ağır iç arıza* (sargı kısa devresi, güçlü ark) kazandan genleşme tankına doğru ani **yağ akımı (dalga)** oluşturur → alt palet/şamandıra hareket ederek **AÇMA (tripping)** sinyali gönderir ve kesicileri açtırır.
* **Basınç Kontrol (Tahliye) Valfi:** Transformatör içinde şiddetli kısa devre veya ark meydana geldiğinde yağın hızla buharlaşmasıyla oluşan **ani yüksek basıncı** güvenli biçimde dışarı tahliye ederek ana kazanın yırtılmasını veya patlamasını önler.
* **Silikajel (Nem Alıcı) ve Genleşme Tankı:** Isınan/soğuyan yağın hacim değişimini genleşme tankı dengeler; tank nefes alırken dış havadaki nemin yağa karışmasını silikajel kristalleri engeller (çünkü çok az nem bile yağın delinme dayanımını $E_d$ ciddi biçimde düşürür).

<!-- LMS_EXTRA_END: Bölüm 1.2 Bitti -->

---

### 1.3. Koordinat Sistemleri ve Vektör Analizi

Yüksek gerilim mühendisliğinde elektrot geometrisine uygun koordinat sisteminin seçilmesi, alan denklemlerini üç boyuttan tek boyuta indirgeyerek çözümü son derece basitleştirir:

* **Düzlemsel elektrotlar** → **Kartezyen** $(x, y, z)$
* **Kablo, havai hat, geçit izolatörü** → **Silindirsel** $(r, \theta, z)$
* **Eş merkezli küreler, ölçü küreleri** → **Küresel** $(r, \theta, \varphi)$

![Koordinat Sistemlerinde Diferansiyel Uzunluk, Yüzey ve Hacim Elemanları](images/b1_koordinat_diferansiyel.svg)

| Büyüklük | Kartezyen $(x, y, z)$ | Silindirsel $(r, \theta, z)$ | Küresel $(r, \theta, \varphi)$ |
| :--- | :--- | :--- | :--- |
| **Değişken aralıkları** | $-\infty < x,y,z < +\infty$ | $0 < r < \infty,\; 0 < \theta < 2\pi,\; -\infty < z < \infty$ | $0 < r < \infty,\; 0 < \theta < 2\pi,\; 0 < \varphi < \pi$ |
| **Kartezyen dönüşüm** | — | $x = r\cos\theta,\; y = r\sin\theta,\; z = z$ | $x = r\sin\varphi\cos\theta,\; y = r\sin\varphi\sin\theta,\; z = r\cos\varphi$ |
| **Diferansiyel uzunluk $d\vec{l}$** | $dx\,\vec{a}_x + dy\,\vec{a}_y + dz\,\vec{a}_z$ | $dr\,\vec{a}_r + r\,d\theta\,\vec{a}_\theta + dz\,\vec{a}_z$ | $dr\,\vec{a}_r + r\sin\varphi\,d\theta\,\vec{a}_\theta + r\,d\varphi\,\vec{a}_\varphi$ |
| **Yüzey elemanları $d\vec{S}$** | $dS_x = dy\,dz,\; dS_y = dx\,dz,\; dS_z = dx\,dy$ | $dS_r = r\,d\theta\,dz,\; dS_\theta = dr\,dz,\; dS_z = r\,dr\,d\theta$ | $dS_r = r^2\sin\varphi\,d\varphi\,d\theta,\; dS_\theta = r\,dr\,d\varphi,\; dS_\varphi = r\sin\varphi\,dr\,d\theta$ |
| **Hacim elemanı $dV$** | $dx\,dy\,dz$ | $r\,dr\,d\theta\,dz$ | $r^2\sin\varphi\,dr\,d\varphi\,d\theta$ |

*(Not: Küresel koordinatlarda $\theta$, $xy$-düzlemindeki azimut açısını; $\varphi$, $+z$ ekseninden ölçülen kutup açısını gösterir.)*

#### Temel Vektör İşlemleri ve Nabla (∇) Operatörü

* **Noktasal (Skaler) Çarpım:** $\vec{A}\cdot\vec{B} = |\vec{A}||\vec{B}|\cos\theta$. Dik vektörler için $\vec{A}\cdot\vec{B} = 0$, paralel vektörler için $|\vec{A}||\vec{B}|$. Birim vektörler: $\vec{a}_x\cdot\vec{a}_x = 1$, $\vec{a}_x\cdot\vec{a}_y = 0$.
* **Vektörel Çarpım:** $\vec{A}\times\vec{B} = |\vec{A}||\vec{B}|\sin\theta\,\vec{a}_n$. Değişme özelliği yoktur ($\vec{A}\times\vec{B} = -\vec{B}\times\vec{A}$), $\vec{a}_x\times\vec{a}_y = \vec{a}_z$, $\vec{a}_y\times\vec{a}_z = \vec{a}_x$, $\vec{a}_z\times\vec{a}_x = \vec{a}_y$.
* **Nabla Operatörü** (Kartezyen): $\nabla = \dfrac{\partial}{\partial x}\vec{a}_x + \dfrac{\partial}{\partial y}\vec{a}_y + \dfrac{\partial}{\partial z}\vec{a}_z$.
  * **Gradyant** (skaler → vektör): $\nabla f = \dfrac{\partial f}{\partial x}\vec{a}_x + \dfrac{\partial f}{\partial y}\vec{a}_y + \dfrac{\partial f}{\partial z}\vec{a}_z$ (en hızlı artış yönü ve büyüklüğü).
  * **Diverjans** (vektör → skaler): $\nabla\cdot\vec{A} = \dfrac{\partial A_x}{\partial x} + \dfrac{\partial A_y}{\partial y} + \dfrac{\partial A_z}{\partial z}$ (birim hacimden çıkan net akı / kaynak yoğunluğu).
  * **Rotasyonel** (vektör → vektör): $\nabla\times\vec{A} = \left(\dfrac{\partial A_z}{\partial y}-\dfrac{\partial A_y}{\partial z}\right)\vec{a}_x + \left(\dfrac{\partial A_x}{\partial z}-\dfrac{\partial A_z}{\partial x}\right)\vec{a}_y + \left(\dfrac{\partial A_y}{\partial x}-\dfrac{\partial A_x}{\partial y}\right)\vec{a}_z$.
  * **Laplasyen:** $\nabla^2 V = \nabla\cdot(\nabla V)$.

#### 📌 Uygulama Örneği 1.2: Vektör Alanının Diverjansının Hesaplanması

$\vec{A} = (x^3 y^2 \sin x)\vec{a}_x - (e^y \sin x)\vec{a}_y + (x\ln z)\vec{a}_z$ vektör alanı için $\operatorname{div}(\vec{A}) = \nabla\cdot\vec{A}$ ifadesini bulunuz.

**Çözüm:**

Her bileşenin ilgili değişkene göre kısmi türevi alınır:

$$\frac{\partial A_x}{\partial x} = \frac{\partial}{\partial x}(x^3 y^2 \sin x) = 3x^2 y^2 \sin x + x^3 y^2 \cos x$$
$$\frac{\partial A_y}{\partial y} = \frac{\partial}{\partial y}(-e^y \sin x) = -e^y \sin x$$
$$\frac{\partial A_z}{\partial z} = \frac{\partial}{\partial z}(x \ln z) = \frac{x}{z}$$

Toplam skaler sonuç:

$$\nabla\cdot\vec{A} = 3x^2 y^2 \sin x + x^3 y^2 \cos x - e^y \sin x + \frac{x}{z}$$

---

### 1.4. Statik Elektrik Alanın Temel Denklemleri, Delinme ve Atlama

Yüksek gerilim tekniğinin beş ana problem başlığı vardır: **(1)** deşarj olayları, **(2)** yalıtım problemleri, **(3)** korona kayıpları, **(4)** radyo parazitleri ve **(5)** aşırı gerilimler. Yalıtkanlarda iki temel başarısızlık biçimi birbirinden net ayrılır:

* **Delinme (Breakdown — iç yol $d$):** Akımın yalıtkanın *hacmi (içi)* boyunca geçmesidir. Katı yalıtkanda kalıcı tahribat oluşturur (yalıtkan bir daha kullanılamaz). Gaz ve sıvı yalıtkanlar uygun şartlarda kısmen kendini yenileyebilir.
* **Atlama (Flashover — dış yol $a$):** Akımın yalıtkanın *dış yüzeyi* boyunca çevre gazda geçmesidir. Genellikle yüzeyde küçük/onarılabilir iz bırakır ancak nem ve kirlilik atlama gerilimini ciddi biçimde düşürür.

![Yalıtkanlarda Delinme ve Atlama Karşılaştırması](images/b1_delinme_atlama_kavram.svg)

* **Emniyet Katsayısı (Derecesi):** $e = \dfrac{U_d}{U_n} > 1$ ($U_d$: delinme gerilimi, $U_n$: anma/işletme gerilimi).
* **Delinme Dayanımı ($E_d$):** Düzgün alanda kalınlığı $a$ olan bir yalıtkanın delindiği ortalama alan şiddetidir:
  $$E_d = \frac{U_d}{a} \quad \left[\frac{\text{kV}}{\text{cm}}\right]$$
* **Genel Boşalma Başlangıç Koşulu:** Yalıtım sisteminin herhangi bir noktasında maksimum elektrik alan $E_{\max}$, o malzemenin delinme dayanımına ulaştığında veya aştığında boşalma başlar:
  $$E_{\max} \ge E_d$$

#### 📌 Uygulama Örneği 1.3: Farklı Kalınlıklarda Delinme Dayanımı Kıyaslama Tuzağı

İki farklı yalıtkan numunede şu ölçüm değerleri elde edilmiştir: Malzeme 1 kalınlığı $a_1 = 0{,}2\text{ cm}$ iken $U_{d1} = 20\text{ kV}$'ta; Malzeme 2 kalınlığı $a_2 = 0{,}1\text{ cm}$ iken $U_{d2} = 15\text{ kV}$'ta delinmiştir. Yalnızca bu verilerle Malzeme 2'nin kesinlikle daha iyi olduğunu söylemek doğru mudur?

**Çözüm:**

Ortalama delinme dayanımları hesaplanırsa:
$$E_{d1} = \frac{20}{0{,}2} = 100\text{ kV/cm}, \qquad E_{d2} = \frac{15}{0{,}1} = 150\text{ kV/cm}$$

**Kritik Kavramsal Sonuç:** Yalnızca bu sayısal kıyasla "Malzeme 2 kesinlikle üstündür" **denilemez**. Çünkü yalıtkanların delinme dayanımı kalınlıkla doğrusal ölçeklenmez ($0{,}1\text{ cm}$'de ölçülen $E_d$, $1\text{ cm}$ için geçerli değildir; ince tabakalarda birim dayanım genellikle daha yüksektir). Ayrıca alan düzgün değilse boşalma ortalama alana göre değil **$E_{\max}$** değerine göre başlar.

#### Dört Temel Deneyle Elektrostatik Alan Denklemleri

Durgun (zamanla değişmeyen) yüklerin oluşturduğu **statik elektrik alan** dört temel fiziksel gözlemden türetilir:

1. **Kuvvet Alanı:** $Q$ yükünün çevresindeki $q$ test yüküne etkiyen kuvvet (SI'da $k=1$): $\vec{F} = q\,\vec{E}$ ($\text{N}$; $q$ [C], $E$ [V/m]).
2. **Potansiyel Alanı ve Stokes Teoremi:** Statik elektrik alanda kapalı bir eğri boyunca test yükünü taşımak için yapılan net iş sıfırdır:
   $$\oint \vec{E}\cdot d\vec{l} = 0 \xrightarrow{\text{Stokes}} \int_S (\nabla\times\vec{E})\cdot d\vec{S} = 0 \implies \nabla\times\vec{E} = 0 \implies \vec{E} = -\nabla V = -\operatorname{grad}(V)$$
3. **Boşlukta Gauss Yasası:** Kapalı bir yüzeyden çıkan toplam elektriksel akı, içerideki net yüke eşittir:
   $$\varepsilon_0 \oint \vec{E}\cdot d\vec{S} = Q, \qquad \varepsilon_0 = 8{,}854\times 10^{-12}\text{ F/m} \quad (\text{bazı hesaplarda } 8{,}86\times 10^{-12}\text{ F/m})$$
4. **Yalıtkan İçinde Gauss / Diverjans Teoremi:** Bağıl dielektrik geçirgenliği $\varepsilon_r$ olan ortamda $\varepsilon = \varepsilon_0 \varepsilon_r$ ve **elektrik akı yoğunluğu (deplasman vektörü)** $\vec{D} = \varepsilon\vec{E}$ [$\text{C/m}^2$] tanımlanır:
   $$\oint \vec{D}\cdot d\vec{S} = Q = \int_V \rho\,dV \xrightarrow{\text{Diverjans}} \nabla\cdot\vec{D} = \rho \implies \nabla\cdot(\varepsilon\vec{E}) = \rho$$

Sabit $\varepsilon$ ortamında $\vec{E} = -\nabla V$ yerine yazılırsa **Poisson denklemi**, serbest hacimsel yükün bulunmadığı ($\rho = 0$) ideal yalıtkanlarda ise **Laplace denklemi** elde edilir:

$$\text{Poisson: } \nabla^2 V = -\frac{\rho}{\varepsilon}, \qquad \text{Laplace } (\rho = 0)\text{: } \nabla^2 V = 0$$

| Yalıtım Ortamı | Tipik Bağıl Geçirgenlik ($\varepsilon_r$) | Açıklama |
| :--- | :---: | :--- |
| **Boşluk (Vakum)** | $1$ | Referans ortam |
| **Hava (normal şartlar)** | $1{,}0006 \approx 1$ | Pratikte boşlukla aynı alınır |
| **Petrolden elde edilen yağlar** | $2\text{ – }2{,}5$ | Transformatör yağlarında tipik $2{,}2$ |
| **Zeytin ve pamuk yağı** | $3$ | Klasik deneysel karşılaştırma sıvıları |
| **Etil alkol** | $25$ | Yüksek polariteli sıvı |
| **Saf su** | $80$ | Yağda çok az nem bile $\varepsilon$ farkıyla alanı bozar |

#### Gradyant ve Laplace Denklemlerinin Koordinat Biçimleri

| Koordinat | 3B Laplace Denklemi ($\nabla^2 V = 0$) | 1B Radyal / Doğrusal İndirgenmiş Form | 1B Alan ($E$) |
| :--- | :--- | :--- | :--- |
| **Kartezyen** $(x,y,z)$ | $\dfrac{\partial^2 V}{\partial x^2} + \dfrac{\partial^2 V}{\partial y^2} + \dfrac{\partial^2 V}{\partial z^2} = 0$ | $\dfrac{d^2 V}{dx^2} = 0$ | $E = -\dfrac{dV}{dx}$ |
| **Silindirsel** $(r,\theta,z)$ | $\dfrac{\partial^2 V}{\partial r^2} + \dfrac{1}{r}\dfrac{\partial V}{\partial r} + \dfrac{1}{r^2}\dfrac{\partial^2 V}{\partial \theta^2} + \dfrac{\partial^2 V}{\partial z^2} = 0$ | $\dfrac{d^2 V}{dr^2} + \dfrac{1}{r}\dfrac{dV}{dr} = 0$ | $E = -\dfrac{dV}{dr}$ |
| **Küresel** $(r,\theta,\varphi)$ | $\dfrac{\partial^2 V}{\partial r^2} + \dfrac{2}{r}\dfrac{\partial V}{\partial r} + \dfrac{1}{r^2\sin\varphi}\dfrac{\partial}{\partial\varphi}\!\left(\sin\varphi\dfrac{\partial V}{\partial\varphi}\right) + \dfrac{1}{r^2\sin^2\varphi}\dfrac{\partial^2 V}{\partial\theta^2} = 0$ | $\dfrac{d^2 V}{dr^2} + \dfrac{2}{r}\dfrac{dV}{dr} = 0$ | $E = -\dfrac{dV}{dr}$ |

---

<!-- TOPIC_DIVIDER: 2 | 📐 | DÜZLEMSEL VE KÜRESEL ELEKTROT SİSTEMLERİ | Bölüm 2–3 • Çok Tabakalı Yapılar, Delinme Zinciri ve En Elverişli Düzen -->

## Bölüm 2: Düzlemsel ve Çok Tabakalı Düzlemsel Elektrot Sistemleri

### 2.1. Tek Tabakalı Düzlemsel Elektrot Sistemi

Aralarında $a$ açıklığı bulunan, kenar etkileri ihmal edilmiş (sonlu alana kıyasla küçük açıklıklı) iki paralel metal plaka arasındaki ortam homojen, izotrop ve yüksüz ($\rho = 0$) ise potansiyel yalnızca $x$ eksenine bağlıdır.

* **Sınır Koşulları:** $x = 0$'da $V = 0$ (topraklı elektrot); $x = a$'da $V = U$ (gerilimli elektrot).
* **1B Laplace Çözümü:**
  $$\frac{d^2 V}{dx^2} = 0 \implies \frac{dV}{dx} = B \implies V(x) = A + Bx$$
  Sınır koşullarından $A = 0$ ve $B = \dfrac{U}{a}$ elde edilir:
  $$V(x) = \frac{U}{a}\,x, \qquad E(x) = -\frac{dV}{dx} = -\frac{U}{a} \implies |E| = \frac{U}{a} = \text{sabit}$$
  *(Eksi işareti, elektrik alanın yüksek potansiyelden düşük potansiyele doğru yöneldiğini gösterir.)*
* **Sistemin Kapasitesi ($C$) ve Yüzey Yük Yoğunluğu ($\sigma$):**
  $$Q = U C = \varepsilon E S = \varepsilon \frac{U}{a} S \implies C = \varepsilon \frac{S}{a} = \varepsilon_0 \varepsilon_r \frac{S}{a}\ \text{[F]}, \qquad \sigma = \frac{Q}{S} = D = \varepsilon E\ \left[\frac{\text{C}}{\text{m}^2}\right]$$
* **Zorlanma ve Delinme:** Düzlemsel sistemde $E_{\max} = E_{\min} = E = U/a$ olduğu için alan **tam düzgündür** ($\eta = 1$). Bu nedenle $E \ge E_d$ ($U \ge U_d = E_d \cdot a$) koşulu sağlandığı anda boşalma kısmi aşamada kalamaz; **her zaman doğrudan tam delinme** meydana gelir.

![Tek Tabakalı Düzlemsel Elektrot Sistemi: Geometri, V(x) ve E(x) Dağılımı](images/b2_duzlemsel_tek_tabaka.svg)

#### 📌 Uygulama Örneği 2.1: Tek Tabakalı Düzlemsel Kapasitörün Tüm Büyüklükleri

Aralarında $a = 2\text{ mm}$ açıklık bulunan, yüzey alanı $S = 4\text{ cm}^2$ olan hava yalıtımlı ($\varepsilon_r = 1$, $E_d = 30\text{ kV/cm}$) düzlemsel elektrot sistemine $U = 5\text{ kV}$ gerilim uygulanmıştır. $C$, $Q$, $E$, $D$, $\sigma$ ve delinme gerilimi $U_d$'yi hesaplayınız ($\varepsilon_0 = 8{,}854\times 10^{-12}\text{ F/m}$).

**Çözüm:**

1. Birim dönüşümleri: $a = 2\times 10^{-3}\text{ m} = 0{,}2\text{ cm}$, $S = 4\times 10^{-4}\text{ m}^2$.
2. Kapasite:
   $$C = \frac{8{,}854\times 10^{-12}\times 1\times 4\times 10^{-4}}{2\times 10^{-3}} = \mathbf{1{,}7708\text{ pF}}$$
3. Depolanan yük:
   $$Q = C\cdot U = 1{,}7708\times 10^{-12}\times 5\times 10^3 = \mathbf{8{,}854\text{ nC}}$$
4. Elektrik alan şiddeti:
   $$E = \frac{U}{a} = \frac{5\text{ kV}}{0{,}2\text{ cm}} = \mathbf{25\text{ kV/cm}} = 25\times 10^5\text{ V/m}$$
5. Elektrik akı yoğunluğu ve yüzey yük yoğunluğu:
   $$D = \varepsilon E = 8{,}854\times 10^{-12}\times 1\times 25\times 10^5 = \mathbf{2{,}2135\times 10^{-5}\text{ C/m}^2}$$
   $$\sigma = \frac{Q}{S} = \frac{8{,}854\times 10^{-9}}{4\times 10^{-4}} = \mathbf{2{,}2135\times 10^{-5}\text{ C/m}^2}$$
6. Delinme gerilimi: $U_d = E_d \cdot a = 30 \times 0{,}2 = \mathbf{6\text{ kV}}$. ($U = 5\text{ kV} < 6\text{ kV}$ olduğu için sistem güvenlidir.)

#### 📌 Uygulama Örneği 2.2: Düzlemsel Sistemde Grafik ve Zeytinyağı Kapasitesi

Boyutları $10\text{ cm}\times 20\text{ cm}$ olan iki paralel plaka arasına $a = 3\text{ cm}$ mesafe bırakılıp zeytinyağı ($\varepsilon_r = 3$) dolduruluyor ve $U = 150\text{ kV}$ uygulanıyor. $V(x)$, $E(x)$ denklemlerini ve $C$ kapasitesini bulunuz.

**Çözüm:**

* Potansiyel: $V(x) = \dfrac{150}{3}\,x = \mathbf{50x\text{ [kV]}}$ ($x=0$'da $0$, $x=3\text{ cm}$'de $150\text{ kV}$).
* Elektrik alan: $E(x) = \dfrac{150}{3} = \mathbf{50\text{ kV/cm}}$ (tüm aralıkta sabit).
* Kapasite ($S = 0{,}1\times 0{,}2 = 0{,}02\text{ m}^2$, $a = 0{,}03\text{ m}$):
  $$C = 8{,}854\times 10^{-12}\times 3\times \frac{0{,}02}{0{,}03} = \mathbf{17{,}71\text{ pF}} \quad (\varepsilon_0 = 8{,}86\times 10^{-12}\text{ ile } 17{,}72\text{ pF})$$

---

### 2.2. Dielektrik Sınır Yüzeyinde Kırılma

<!-- LMS_EXTRA_START: Bölüm 2.2 — Dielektrik Sınır Yüzeyinde Kırılma (Ek Arşiv & Müfredat Notu) -->

> [!EXTRA]
> **Kapsam Notu:** Sınır yüzeylerde kırılma konusu temel kavramsal bütünlük için burada eksiksiz verilmiştir. Bazı güncel dönemlerde sınav kapsamı dışına çıkarılmış olmakla birlikte çok tabakalı sistemlerdeki normal ($D_n$) ve teğetsel ($E_t$) alan sürekliliğinin fiziksel temelidir.

Elektrik alan çizgileri dielektrik geçirgenliği $\varepsilon_1$ olan ortamdan $\varepsilon_2$ olan ortama geçerken, serbest yüzey yükü yokluğunda iki temel sınır koşulu sağlanır (açılar $\alpha_1, \alpha_2$ **yüzey normaline** göre ölçülür):

1. **Teğetsel bileşen sürekliliği** ($\oint \vec{E}\cdot d\vec{l} = 0$'dan): $E_{t1} = E_{t2} \implies E_1\sin\alpha_1 = E_2\sin\alpha_2$
2. **Normal bileşen sürekliliği** ($\oint \vec{D}\cdot d\vec{S} = 0$'dan): $\varepsilon_1 E_{n1} = \varepsilon_2 E_{n2} \implies \varepsilon_1 E_1\cos\alpha_1 = \varepsilon_2 E_2\cos\alpha_2$

Bu iki eşitliğin oranlanmasından **kırılma kanunu** ve kırılan alan şiddetinin büyüklüğü çıkar:

$$\frac{\tan\alpha_1}{\tan\alpha_2} = \frac{\varepsilon_1}{\varepsilon_2}, \qquad E_2 = E_1\sqrt{\sin^2\alpha_1 + \left(\frac{\varepsilon_1}{\varepsilon_2}\right)^2\cos^2\alpha_1}$$

![İki Dielektrik Sınır Yüzeyinde Elektrik Alanın Kırılması](images/b2_sinir_yuzey_kirilma.svg)

* **Fiziksel Yorum:** $\varepsilon_2 > \varepsilon_1$ ise $\alpha_2 > \alpha_1$ olur; alan çizgileri yüksek $\varepsilon$'li ortamda normalden uzaklaşır. **Teğetsel bileşen ($E_t$)** yüzeysel boşalmaya (atlamaya), **normal bileşen ($E_n$)** ise yalıtkan içi delinmeye zorlar. Dik gelişte ($\alpha_1 = 0^\circ$) $E_2 = E_1(\varepsilon_1/\varepsilon_2)$ olur — doğrudan seri tabakalı sisteme dönüşür.

#### 📌 Uygulama Örneği 2.3: Trafo Yağı – Prespan Sınır Yüzeyinde Kırılma

Elektrik alan çizgileri trafo yağından ($\varepsilon_{r1} = 2{,}7$) prespana ($\varepsilon_{r2} = 3{,}7$) normalle $\alpha_1 = 30^\circ$ açı yaparak $E_1 = 250\text{ kV/cm}$ şiddetiyle geçmektedir. Prespandaki kırılma açısı $\alpha_2$ ve alan şiddeti $E_2$'yi bulunuz.

**Çözüm:**

$$\tan\alpha_2 = \frac{\varepsilon_{r2}}{\varepsilon_{r1}}\tan\alpha_1 = \frac{3{,}7}{2{,}7}\tan 30^\circ = 0{,}7912 \implies \alpha_2 = \mathbf{38{,}4^\circ}$$
$$E_2 = 250\sqrt{\sin^2 30^\circ + \left(\frac{2{,}7}{3{,}7}\right)^2\cos^2 30^\circ} = 250\sqrt{0{,}25 + 0{,}3994} = \mathbf{201{,}4\text{ kV/cm}}$$

<!-- LMS_EXTRA_END: Bölüm 2.2 Bitti -->

---

### 2.3. İki ve Çok Tabakalı Seri Düzlemsel Elektrot Sistemleri

Kalınlıkları $a_1, a_2, \dots, a_n$ ve geçirgenlikleri $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ olan $n$ adet düzlemsel yalıtkan tabaka elektrotlar arasında seri dizildiğinde, her tabaka $C_k = \varepsilon_k \dfrac{S}{a_k}$ değerinde bir kapasitör gibi davranır. **Eşit yüzey alanı ($S$) varsayımı altında:**

$$\frac{1}{C} = \sum_{k=1}^{n} \frac{1}{C_k} \implies C = \frac{S}{A}, \qquad A = \sum_{k=1}^{n} \frac{a_k}{\varepsilon_k}$$

Seri bağlı kapasitörlerde yükler eşit olduğundan ($Q = Q_1 = Q_2 = \dots = Q_n \Rightarrow U C = C_k U_k$):

$$U_k = U\frac{C}{C_k} = \frac{a_k}{\varepsilon_k}\cdot\frac{U}{A}, \qquad E_k = \frac{U_k}{a_k} = \frac{1}{\varepsilon_k}\cdot\frac{U}{A}$$

> [!WARNING]
> **Kritik Mühendislik ve Sınav Uyarıları:**
> 1. **$A$ İçinde $\varepsilon_r$ Kullanımı:** $U_k$ ve $E_k$ formüllerinde $\varepsilon_0$ hem pay hem paydada sadeleştiği için doğrudan **bağıl geçirgenlikler ($\varepsilon_{rk}$)** yazılabilir; ancak **kapasite $C$** hesaplanırken $\varepsilon_0 = 8{,}854\times 10^{-12}\text{ F/m}$ ve **metre** cinsinden boyutlar mutlaka kullanılmalıdır!
> 2. **Farklı Yüzey Alanı ($S_1 \neq S_2$) Durumu:** Ezbere $A = \sum a_k/\varepsilon_k$ yazmak **yanlıştır!** Her tabakanın $C_k = \varepsilon_k S_k / a_k$ değeri ayrı hesaplanır ve doğrudan $1/C = \sum 1/C_k$, $U_k = U(C/C_k)$, $E_k = U_k/a_k$ kullanılır.

* **Aynı Dielektrikli Tabakaları Birleştirme İlkesi:** İki farklı malzeme dönüşümlü dizilse dahi $E_k = (1/\varepsilon_k)(U/A)$ yalnızca o tabakanın $\varepsilon_k$ değerine bağlıdır; dolayısıyla aynı $\varepsilon$'ye sahip tüm tabakalar tek bir toplam kalınlıkta ($a_{\text{top}} = a_1 + a_3 + \dots$) toplanarak analiz edilebilir.
* **Hiçbir Tabakanın Delinmemesi İçin Maksimum Güvenli Gerilim:**
  $$U_{dk} = E_{dk} \cdot \varepsilon_k \cdot A \implies U_{\max} = \min_k(E_{dk} \cdot \varepsilon_k) \cdot A$$
* **İnce Düşük-$\varepsilon$ Tabakası (Hava Aralığı) Özel Durumu:** $\varepsilon_1 < \varepsilon_2$ ve $a_1 \ll a_2$ ise $A \approx a_2/\varepsilon_2 \approx a/\varepsilon_2$ olur:
  $$E_2 \approx \frac{U}{a} = E, \qquad E_1 \approx \frac{\varepsilon_2}{\varepsilon_1}\cdot\frac{U}{a} = \frac{\varepsilon_2}{\varepsilon_1}\,E$$
  Katı yalıtkan içinde veya elektrot arayüzünde kalan çok ince bir hava tabakası, ortalama alanın **$\varepsilon_2/\varepsilon_1$ katı** kadar zorlanır! Hava delindiğinde oluşan ozon ($\text{O}_3$) nem ve azotla tepkimeye girerek nitrik asit üretir ($\text{O}_3 + \text{N}_2 + \text{O}_2 + \text{H}_2\text{O} \to 2\text{HNO}_3$) ve organik yalıtkanı aylarca süren kimyasal-ısıl yaşlanmayla tahrip eder.

![İki Tabakalı Düzlemsel Sistemler: Seri ve Paralel Düzen](images/b2_cok_tabakali_seri_paralel.svg)

### 2.4. Paralel Düzlemsel Düzen ve Yüzeysel Deşarj

Elektrotlar arasında $S_1, S_2$ alanlı iki yalıtkan yan yana (paralel) yerleştirildiğinde her ikisine de aynı $U$ gerilimi uygulanır:

$$C = C_1 + C_2 = \frac{\varepsilon_1 S_1 + \varepsilon_2 S_2}{a}, \qquad E_1 = E_2 = E = \frac{U}{a}$$

Paralel düzende en kritik zayıflık **yüzeysel deşarjdır**: Havanın tek başına delinme dayanımı $\approx 30\text{ kV/cm}$ olmasına karşın, katı–hava paralel arayüzünde yüzeysel boşalmalar **$10\text{–}15\text{ kV/cm}$** civarında başlar. İzolatörlerde bu etki, kaçak yolunu uzatan **şemsiyeler (etekler)** ve **barikatlar** ile önlenir.

![Üç Tabakalı Seri Düzlemsel Sistemde Zincirleme Delinme Analizi](images/b2_duzlemsel_delinme_zinciri.svg)

---

### 2.5. Düzlemsel ve Çok Tabakalı Çözümlü Uygulama Örnekleri

#### 📌 Uygulama Örneği 2.4: Hava + Pertinaks Seri Sistemi (Kalın vs İnce Hava Aralığı)

Toplam açıklık $a = 5\text{ cm}$, uygulanan gerilim $U = 100\text{ kV}$. Hava ($\varepsilon_{r1} = 1$, $E_{d1} = 30\text{ kV/cm}$) ve pertinaks ($\varepsilon_{r2} = 4$, $E_{d2} = 100\text{ kV/cm}$) seri bağlıdır. (a) $a_1 = 3\text{ cm}$, $a_2 = 2\text{ cm}$; (b) $a_1 = 0{,}1\text{ cm}$, $a_2 = 4{,}9\text{ cm}$ durumları için delinme analizi yapınız.

**Çözüm:**

**(a) $a_1 = 3\text{ cm},\; a_2 = 2\text{ cm}$:**
$$A = \frac{3}{1} + \frac{2}{4} = 3{,}5$$
$$U_1 = \frac{3}{1}\cdot\frac{100}{3{,}5} = 85{,}71\text{ kV}, \qquad U_2 = 100 - 85{,}71 = 14{,}29\text{ kV}$$
$$E_1 = \frac{85{,}71}{3} = \mathbf{28{,}57\text{ kV/cm}} < 30, \qquad E_2 = \frac{14{,}29}{2} = \mathbf{7{,}15\text{ kV/cm}} < 100$$
Her iki tabaka sağlıklıdır; sistemde boşalma olmaz.

**(b) İnce hava tabakası $a_1 = 0{,}1\text{ cm},\; a_2 = 4{,}9\text{ cm}$:**
$$A = \frac{0{,}1}{1} + \frac{4{,}9}{4} = 1{,}325$$
$$U_1 = \frac{0{,}1}{1}\cdot\frac{100}{1{,}325} = 7{,}55\text{ kV}, \qquad U_2 = 92{,}45\text{ kV}$$
$$E_1 = \frac{7{,}55}{0{,}1} = \mathbf{75{,}5\text{ kV/cm}} > E_{d1}\ (\text{bu kalınlıkta } \approx 45\text{ kV/cm}), \qquad E_2 = \frac{92{,}45}{4{,}9} = \mathbf{18{,}87\text{ kV/cm}} < 100$$
Hava tabakası **delinerek iletkenleşir**. Gerilimin tamamı pertinaksa biner:
$$E_2' = \frac{100}{4{,}9} = \mathbf{20{,}4\text{ kV/cm}} < 100\text{ kV/cm}$$
Başlangıçta **kısmi deşarj** oluşur (hemen tam delinme olmaz); ancak $\text{O}_3/\text{HNO}_3$ oluşumu uzun vadede pertinaksı yıpratarak delinmeye götürür.

#### 📌 Uygulama Örneği 2.5: Dört Tabakalı Seri Sistem ve Kısmi Deşarj Yeniden Analizi

$\varepsilon_1 = 2,\; \varepsilon_2 = 1,\; \varepsilon_3 = 3,\; \varepsilon_4 = 4$; kalınlıklar $a_1 = 1,\; a_2 = 2,\; a_3 = 1,\; a_4 = 4\text{ cm}$; delinme dayanımları $E_{d1} = 100,\; E_{d2} = 30,\; E_{d3} = 80,\; E_{d4} = 60\text{ kV/cm}$ ve $U = 200\text{ kV}$. Sistemi inceleyiniz.

**Çözüm:**

1. **Adım 1 (4 tabaka):** $A = \dfrac{1}{2} + \dfrac{2}{1} + \dfrac{1}{3} + \dfrac{4}{4} = 3{,}833$.
   * $E_1 = \dfrac{200}{2\times 3{,}833} = 26{,}1\text{ kV/cm}$ ($U_1 = 26{,}1\text{ kV}$) $< 100$ (sağlam)
   * $E_2 = \dfrac{200}{1\times 3{,}833} = \mathbf{52{,}18\text{ kV/cm}}$ ($U_2 = 104{,}36\text{ kV}$) $> 30 \implies$ **2. tabaka delinir!**
   * $E_3 = \dfrac{200}{3\times 3{,}833} = 17{,}4\text{ kV/cm}$ ($U_3 = 17{,}4\text{ kV}$) $< 80$ (sağlam)
   * $E_4 = \dfrac{200}{4\times 3{,}833} = 13{,}05\text{ kV/cm}$ ($U_4 = 52{,}2\text{ kV}$) $< 60$ (sağlam)

2. **Adım 2 (kalan 3 tabaka — 2. tabaka kısa devre):** $A' = \dfrac{1}{2} + \dfrac{1}{3} + \dfrac{4}{4} = 1{,}833$.
   * $E_1' = \dfrac{200}{2\times 1{,}833} = 54{,}55 < 100$, $\;E_3' = \dfrac{200}{3\times 1{,}833} = 36{,}37 < 80$, $\;E_4' = \dfrac{200}{4\times 1{,}833} = 27{,}28 < 60$.
   * **Sonuç:** Tam delinme gerçekleşmez; ancak 2. tabaka delindiği için sistem **kısmi deşarjla** (sağlıksız) çalışır.

#### 📌 Uygulama Örneği 2.6: 110 kV Güç Transformatörü 13 Tabakalı Ana Yalıtımı

$110\text{ kV}$, $50\text{ Hz}$ bir transformatörün AG–YG sargıları arasındaki 13 yalıtım tabakasına $U = 220\text{ kV}$ deney gerilimi uygulanıyor: yağlı kağıt ($\varepsilon_1 = 3{,}1$; $0{,}5\text{ mm} + 1{,}5\text{ mm} = 2\text{ mm}$), trafo yağı ($\varepsilon_2 = 2{,}2$; altı adet $5\text{ mm}$ kanal = $30\text{ mm}$) ve sert kağıt ($\varepsilon_3 = 4{,}2$; beş adet $2\text{ mm}$ bariyer = $10\text{ mm}$). Her malzemede $E$'yi ve tek bir $5\text{ mm}$ yağ kanalındaki gerilimi bulunuz.

**Çözüm:**

Aynı malzemeler birleştirilirse: $a_1 = 0{,}2\text{ cm}$, $a_2 = 3\text{ cm}$, $a_3 = 1\text{ cm}$.
$$A = \frac{0{,}2}{3{,}1} + \frac{3}{2{,}2} + \frac{1}{4{,}2} = 1{,}666$$
$$E_1 = \frac{220}{3{,}1\times 1{,}666} = \mathbf{42{,}6\text{ kV/cm}}, \quad E_2 = \frac{220}{2{,}2\times 1{,}666} = \mathbf{60{,}0\text{ kV/cm}}, \quad E_3 = \frac{220}{4{,}2\times 1{,}666} = \mathbf{31{,}4\text{ kV/cm}}$$
Tek bir $5\text{ mm}$ ($0{,}5\text{ cm}$) yağ kanalı üzerindeki gerilim: $U_{\text{kanal}} = E_2 \cdot 0{,}5 = 60 \times 0{,}5 = \mathbf{30\text{ kV}}$.

#### 📌 Uygulama Örneği 2.7: Ölçü Transformatöründe Optimum Tabaka Kalınlığı

Yağ kazanı ile YG sargısı arasında ($U = 110\text{ kV}$): (1) Porselen ($\varepsilon_1 = 5,\; a_1 = 1{,}5\text{ cm},\; E_{d1} = 250\text{ kV/cm}$), (2) Trafo yağı ($\varepsilon_2 = 2{,}2,\; a_2 = 2\text{ cm},\; E_{d2} = 150\text{ kV/cm}$), (3) Yağlı kağıt ($\varepsilon_3 = 3{,}1,\; a_3 = 1\text{ cm},\; E_{d3} = 200\text{ kV/cm}$). (a) $E_i$'leri, (b) hiçbir tabakanın delinmemesi için $U_{\max}$'ı, (c) porselen sabit kalıp kalan $3\text{ cm}$ yağ ($3-x$) ve yağlı kağıt ($x$) olarak paylaşılsa $U_{\max}$'ı maksimize eden $x$ değerini bulunuz.

**Çözüm:**

**(a)** $A = \dfrac{1{,}5}{5} + \dfrac{2}{2{,}2} + \dfrac{1}{3{,}1} = 1{,}5317 \approx 1{,}533$:
$$E_1 = \mathbf{14{,}35\text{ kV/cm}}, \qquad E_2 = \mathbf{32{,}61\text{ kV/cm}}, \qquad E_3 = \mathbf{23{,}14\text{ kV/cm}}$$

**(b)** En zayıf tabaka $E_{dk}\varepsilon_k$ çarpımı en küçük olandır:
$$E_{d1}\varepsilon_1 = 1250, \qquad E_{d2}\varepsilon_2 = \mathbf{330}\ (\text{en küçük!}), \qquad E_{d3}\varepsilon_3 = 620$$
$$U_{\max} = U_{d2} = 330 \times 1{,}5317 \approx \mathbf{505{,}5\text{ kV}} \quad (\text{yani } U < 505\text{ kV})$$

**(c)** $a_2 = 3 - x$, $a_3 = x$ yazılırsa ($0 \le x \le 3$):
$$A(x) = \frac{1{,}5}{5} + \frac{3 - x}{2{,}2} + \frac{x}{3{,}1} = 1{,}6636 - 0{,}1320\,x$$
Sınırlayıcı tabaka hâlen yağ olduğundan $U_{\max}(x) = 330\,A(x)$ doğrusal **azalan** fonksiyondur; dolayısıyla maksimum **$x = 0\text{ cm}$** (yalnızca trafo yağı) seçildiğinde elde edilir: $U_{\max}(0) = 330 \times 1{,}66 \approx \mathbf{548\text{ kV}}$.

#### 📌 Uygulama Örneği 2.8: Üç Tabakalı Zincirleme Tam Delinme

$U = 250\text{ kV}$ altında; Tabaka 1 ($\varepsilon_1 = 8,\; a_1 = 0{,}5\text{ cm},\; E_{d1} = 90\text{ kV/cm}$), Tabaka 2 ($\varepsilon_2 = 3,\; a_2 = 0{,}8\text{ cm},\; E_{d2} = 260\text{ kV/cm}$), Tabaka 3 ($\varepsilon_3 = 1,\; a_3 = 0{,}2\text{ cm},\; E_{d3} = 30\text{ kV/cm}$) için (a) delinme sürecini ve (b) hiçbir tabakanın delinmemesi için $U_{\max}$'ı bulunuz.

**Çözüm:**

* **Adım 1:** $A = \dfrac{0{,}5}{8} + \dfrac{0{,}8}{3} + \dfrac{0{,}2}{1} = 0{,}5292$.
  $E_1 = 59{,}07 < 90$, $E_2 = 157{,}5 < 260$, **$E_3 = 472{,}5 > 30$ → Tabaka 3 delinir!**
* **Adım 2:** $A' = \dfrac{0{,}5}{8} + \dfrac{0{,}8}{3} = 0{,}3292$.
  **$E_1' = \dfrac{250}{8\times 0{,}3292} = 94{,}98 > 90$ → Tabaka 1 delinir!**, $E_2' = \dfrac{250}{3\times 0{,}3292} = 253{,}29 < 260$.
* **Adım 3:** Kalan tek tabaka (Tabaka 2): **$E_2'' = \dfrac{250}{0{,}8} = 312{,}5 > 260$ → Tabaka 2 delinir ⇒ TAM DELİNME!**
* **Güvenli sınır:** En küçük $E_{dk}\varepsilon_k = E_{d3}\varepsilon_3 = 30\times 1 = 30 \implies U_{\max} = 30 \times 0{,}5292 = \mathbf{15{,}87\text{ kV}}$ ($U < 15{,}87\text{ kV}$).

---

## Bölüm 3: Eş Merkezli Küresel Elektrot Sistemleri

### 3.1. Küresel Laplace Çıkarımı, Potansiyel, Elektrik Alan ve Kapasite

İç yarıçapı $r_1$ ($V = U$), dış yarıçapı $r_2$ ($V = 0$, topraklı) ve aradaki açıklığı $a = r_2 - r_1$ olan eş merkezli küresel sistemde simetri gereği potansiyel yalnızca radyal uzaklığa ($r$) bağlıdır.

* **1B Küresel Laplace Denklemi:**
  $$\frac{d^2 V}{dr^2} + \frac{2}{r}\frac{dV}{dr} = 0 \implies \frac{1}{r^2}\frac{d}{dr}\!\left(r^2\frac{dV}{dr}\right) = 0 \implies \frac{dV}{dr} = -\frac{B}{r^2} \implies V(r) = A + \frac{B}{r}$$
* **Sınır Koşullarından ($V(r_1) = U$, $V(r_2) = 0$):**
  $$B = U\frac{r_1 r_2}{r_2 - r_1}, \qquad A = -U\frac{r_1}{r_2 - r_1}$$
  $$V(r) = U\frac{r_1}{r_2 - r_1}\left(\frac{r_2}{r} - 1\right), \qquad E(r) = -\frac{dV}{dr} = U\frac{r_1 r_2}{r_2 - r_1}\cdot\frac{1}{r^2}$$
* **Ekstremum Alan Değerleri:** ($r_1 < r_2$ olduğundan alan $1/r^2$ ile hızla düşer!)
  $$E_{\max} = E(r_1) = \frac{U}{r_2 - r_1}\cdot\frac{r_2}{r_1}, \qquad E_{\min} = E(r_2) = \frac{U}{r_2 - r_1}\cdot\frac{r_1}{r_2}$$
* **Sistemin Kapasitesi ($S = 4\pi r^2$):**
  $$C = \frac{Q}{U} = \frac{\varepsilon E(r)\cdot 4\pi r^2}{U} = 4\pi\varepsilon\,\frac{r_1 r_2}{r_2 - r_1}\ \text{[F]}$$
* **Temel Geometrik Karakteristikler:**
  $$a = r_2 - r_1, \qquad \alpha = \frac{U}{E_{\max}} = (r_2 - r_1)\frac{r_1}{r_2}, \qquad p = \frac{r_1 + a}{r_1} = \frac{r_2}{r_1} = q, \qquad \eta = \frac{\alpha}{a} = \frac{r_1}{r_2} = \frac{1}{p}$$

![Eş Merkezli Küresel Elektrot Sistemi: Kesit, V(r) ve E(r) Dağılımı](images/b3_kuresel_alan_potansiyel.svg)

#### 📌 Uygulama Örneği 3.1: Eş Merkezli Küresel Sistemin Temel Parametreleri

$r_1 = 3\text{ cm}$, $r_2 = 5\text{ cm}$, $U = 150\text{ kV}$ ve zeytinyağı ($\varepsilon_r = 3$) için $E_{\max}$, $E_{\min}$, $C$, $a$, $\alpha$, $p$, $q$ ve $\eta$ değerlerini hesaplayınız ($\varepsilon_0 = 8{,}86\times 10^{-12}\text{ F/m}$).

**Çözüm:**

$$E_{\max} = \frac{150}{5 - 3}\cdot\frac{5}{3} = \mathbf{125\text{ kV/cm}}, \qquad E_{\min} = \frac{150}{5 - 3}\cdot\frac{3}{5} = \mathbf{45\text{ kV/cm}}$$
$$C = 4\pi\cdot 8{,}86\times 10^{-12}\cdot 3\cdot\frac{0{,}03\times 0{,}05}{0{,}05 - 0{,}03} = \mathbf{25{,}05\text{ pF}}$$
$$a = 2\text{ cm}, \qquad \alpha = 2\cdot\frac{3}{5} = \mathbf{1{,}2\text{ cm}}, \qquad p = q = \frac{5}{3} = \mathbf{1{,}67}, \qquad \eta = \frac{3}{5} = \mathbf{0{,}60}$$

---

### 3.2. Delinme İncelenmesi ve Elektriksel En Elverişli Düzen (Durum 1: r₂ ve U Sabit)

Dış yarıçap $r_2$ ve gerilim $U$ sabit tutulup iç yarıçap $r_1$ değiştirilirse, $E_{\max}(r_1) = \dfrac{U r_2}{r_1(r_2 - r_1)}$ fonksiyonu hem $r_1 \to 0$'da (sivri nokta) hem de $r_1 \to r_2$'de (sıfır açıklık) sonsuza gider. Arada **minimum** yaptığı değer **elektriksel olarak en elverişli düzendir**:

$$\frac{dE_{\max}}{dr_1} = U r_2\cdot\frac{2r_1 - r_2}{r_1^2(r_2 - r_1)^2} = 0 \implies \mathbf{r_1 = \frac{r_2}{2}} \iff \mathbf{p = q = 2, \quad \eta = 0{,}5}$$

Bu optimum geometride en küçük maksimum alan ve en büyük boşalmasız gerilim:

$$(E_{\max})_{\min} = \frac{4U}{r_2} = \frac{2U}{r_1}, \qquad U_{d,\max} = \frac{E_d \cdot r_2}{4}$$

![Küresel Sistemde En Elverişli Düzen ve Üç Delinme Bölgesi](images/b3_kuresel_optimum_bolgeler.svg)

$U < U_{d,\max}$ (yani $(E_{\max})_{\min} < E_d$) iken $E_{\max} = E_d$ doğrusunu iki kökte ($r_A < r_2/2 < r_B$) keser ve **üç çalışma bölgesi** oluşur:

| Bölge | Aralık | Fiziksel Davranış | Sonuç |
| :--- | :--- | :--- | :--- |
| **I. Bölge** | $0 < r_1 < r_A$ ($p > p_A > 2$) | $E_{\max} \ge E_d$ olduğu için iç kürede korona başlar; oluşan iletken korona tabakası etkin yarıçapı $r_1 \to r_1'$ büyütür, $E_{\max}$ **düşer** ve $r_1' = r_A$'da durur. | **Kararlı kısmi deşarj (korona)** — tam delinme yok |
| **II. Bölge** | $r_A < r_1 < r_B$ | $E_{\max} < E_d$ ($U < U_d$). | **Sağlıklı / boşalmasız çalışma** |
| **III. Bölge** | $r_B < r_1 < r_2$ ($1 < p < p_B < 2$) | Korona tabakası $r_1 \to r_1'$ büyüdükçe $E_{\max}$ **daha da artar** → dış küreye kadar kararsız ilerleme. | **Doğrudan TAM DELİNME** |

* **Teğet gerilimde ($U = U_{d,\max}$):** Sadece iki bölge kalır; $r_1/r_2 = 0{,}5$ teğet noktası **kararsızdır** (tam delinme kabul edilir).
* **$U > U_{d,\max}$ iken:** $0 < r_1/r_2 < 1$ aralığının tamamında **tam delinme** oluşur.

---

### 3.3. Durum 2 (r₁ Sabit, r₂ Değişken) ve Ekonomik En Elverişli Düzen

İç yarıçap $r_1$ sabit tutulup dış yarıçap $r_2$ büyütüldüğünde $\dfrac{dE_{\max}}{dr_2} = -\dfrac{U}{(r_2 - r_1)^2} \neq 0$ olduğu için sonlu bir ekstremum yoktur. **L'Hôpital kuralı** ile limit alındığında:

$$\lim_{r_2\to\infty} E_{\max} = \lim_{r_2\to\infty}\frac{U r_2}{r_1(r_2 - r_1)} = \frac{U}{r_1} \implies \mathbf{U_{d\infty} = E_d \cdot r_1}$$

Büyük $r_2/r_1$ değerlerinde $U_d$ eğrisi $U_{d\infty}$ yatay asimptotuna doyuma ulaşır; bu bölgede dış küreyi büyütmek neredeyse hiç kazanç sağlamaz, gerilim dayanımını artırmak için **iç yarıçap $r_1$ büyütülmelidir**.

![Küresel Sistemde r1 Sabit r2 Değişken Asimptotu](images/b3_kuresel_r2_asimptot.svg)

#### Ekonomik Açıdan En Elverişli Düzen (Minimum Yalıtkan Hacmi/Ağırlığı)

Sabit $U_d$ ve $E_d$ için küresel yalıtkan kabuğun hacmi $V = \dfrac{4}{3}\pi(r_2^3 - r_1^3) = \dfrac{4}{3}\pi r_1^3(p^3 - 1)$ ve $r_1 = \dfrac{U_d}{E_d}\dfrac{p}{p-1}$ yerine konup $dV/dp = 0$ çözüldüğünde:

* **Elektriksel optimum:** $p = 2$ ($\eta = 0{,}50$)
* **Ekonomik optimum:** $p \cong \mathbf{1{,}8}$ *(kesin türev kökü $p^3 - p^2 - p - 1 = 0 \Rightarrow p \approx 1{,}839$)*

---

### 3.4. Küresel Elektrot Çözümlü Uygulama Örnekleri

#### 📌 Uygulama Örneği 3.2: İkinci Derece Köklerle Bölge Tespiti

$r_1 = 1\text{ cm}$, $r_2 = 8\text{ cm}$, $E_d = 100\text{ kV/cm}$ ve $U = 150\text{ kV}$ olan eş merkezli küresel sistemin delinme durumunu inceleyiniz.

**Çözüm:**

1. Minimum mümkün maksimum alan:
   $$(E_{\max})_{\min} = \frac{4U}{r_2} = \frac{4\times 150}{8} = 75\text{ kV/cm} < E_d = 100\text{ kV/cm}$$
   Eğri $E_d$'yi iki noktada keser (3 bölge oluşur).
2. Kesişim kökleri ($E_{\max} = E_d$):
   $$100 = \frac{150}{8 - r_{AB}}\cdot\frac{8}{r_{AB}} \implies r_{AB}^2 - 8r_{AB} + 12 = 0 \implies \Delta = 64 - 48 = 16$$
   $$r_A = \frac{8 - 4}{2} = \mathbf{2\text{ cm}}, \qquad r_B = \frac{8 + 4}{2} = \mathbf{6\text{ cm}}$$
3. Değerlendirme: $r_1 = 1\text{ cm} < r_A = 2\text{ cm}$ olduğundan sistem **I. Bölgededir**. Korona başlar, etkin yarıçap $2\text{ cm}$'ye kadar genişleyip durur; **kısmi deşarj** oluşur, tam delinme meydana gelmez.

#### 📌 Uygulama Örneği 3.3: Optimum Kürede Güvenli Gerilim ve U = 300 kV Aralıkları

Elektriksel olarak en elverişli eş merkezli küresel sistemde $r_2 = 50\text{ cm}$ ve $E_d = 30\text{ kV/cm}$'dir. (a) $r_1$'i, (b) $U_{d,\max}$'ı, (c) $U = 300\text{ kV}$ için $r_A/r_2$ ve $r_B/r_2$ sınırlarını bulunuz.

**Çözüm:**

* **(a)** $r_1 = r_2/2 = \mathbf{25\text{ cm}}$.
* **(b)** $U_{d,\max} = 30 \times (50 - 25) \times \dfrac{25}{50} = \mathbf{375\text{ kV}}$.
* **(c)** $30 = \dfrac{300}{50 - r_1}\cdot\dfrac{50}{r_1} \implies r_1^2 - 50r_1 + 500 = 0$:
  $$r_A = \frac{50 - \sqrt{500}}{2} = \mathbf{13{,}82\text{ cm}}\ \left(\frac{r_A}{r_2} = \mathbf{0{,}276}\right), \qquad r_B = \frac{50 + \sqrt{500}}{2} = \mathbf{36{,}18\text{ cm}}\ \left(\frac{r_B}{r_2} = \mathbf{0{,}724}\right)$$
  $300\text{ kV}$'ta yalnızca $0{,}276 < r_1/r_2 < 0{,}724$ aralığında sağlıklı çalışma mümkündür.

#### 📌 Uygulama Örneği 3.4: U_d(r₁/r₂) Eğrisi Üzerinde Çok Aşamalı Yorum

Bir $U_d$–$(r_1/r_2)$ parabolü $U_1$ gerilimini $r_1/r_2 = 0{,}2$ (nokta II) ve $r_1/r_2 = 0{,}8$ (nokta III) noktalarında kesmektedir. (a) $E_d = 30\text{ kV/cm}$ ve $r_2 = 10\text{ cm}$ için $U_1$'i bulunuz. (b) Aynı yalıtkanda $r_1 = 0{,}3\text{ cm}$, $r_2 = 3\text{ cm}$ ve $U = 10\text{ kV}$ uygulanırsa ne olur?

**Çözüm:**

* **(a)** Nokta II'de $r_1 = 0{,}2\times 10 = 2\text{ cm}$:
  $$U_1 = E_d(r_2 - r_1)\frac{r_1}{r_2} = 30 \times (10 - 2) \times 0{,}2 = \mathbf{48\text{ kV}}$$
  *(Kontrol — Nokta III: $r_1 = 8\text{ cm} \Rightarrow U_1 = 30 \times 2 \times 0{,}8 = 48\text{ kV}$.)*
* **(b)** $r_1 = 0{,}3\text{ cm},\; r_2 = 3\text{ cm}$ için:
  $$U_d = 30 \times (3 - 0{,}3) \times \frac{0{,}3}{3} = \mathbf{8{,}1\text{ kV}}, \qquad U_{d,\max} = \frac{30\times 3}{4} = \mathbf{22{,}5\text{ kV}}$$
  $8{,}1 < U = 10 < 22{,}5\text{ kV}$ ve $p = r_2/r_1 = 10 > 2$ ($r_1/r_2 = 0{,}1 < 0{,}5$) olduğundan **kısmi deşarj** oluşur.

#### 📌 Uygulama Örneği 3.5: Elektriksel (p = 2) vs Ekonomik (p = 1,8) Optimum Karşılaştırması

$E_d = 100\text{ kV/cm}$ ve $r_1 = 10\text{ cm}$ için elektriksel ve ekonomik optimum tasarımların $U_d$ ve yalıtkan hacmi (maliyet) yüzdelerini karşılaştırınız.

**Çözüm:**

* **Elektriksel optimum ($p = 2$):** $r_2 = 20\text{ cm}$, $U_d = 100(20-10)\dfrac{10}{20} = \mathbf{500\text{ kV}}$, $V_{\text{el}} = \dfrac{4}{3}\pi(20^3 - 10^3) = \mathbf{29\,321\text{ cm}^3}$.
* **Ekonomik optimum ($p = 1{,}8$):** $r_2 = 18\text{ cm}$, $U_d = 100(18-10)\dfrac{10}{18} = \mathbf{444{,}4\text{ kV}}$, $V_{\text{ek}} = \dfrac{4}{3}\pi(18^3 - 10^3) = \mathbf{20\,240\text{ cm}^3}$.
* **Karşılaştırma:** Yalıtkan hacmi/maliyeti **$\approx \%31$ azalırken** ($\frac{29321-20240}{29321}$), delinme gerilimi yalnızca **$\approx \%11{,}1$** düşmüştür.

---

<!-- TOPIC_DIVIDER: 3 | 🔌 | SİLİNDİRSEL SİSTEMLER, KABLOLAR VE YAKLAŞIK ALAN HESABI | Bölüm 4–6 • Çok Tabakalı Kablolar, Geçit İzolatörleri ve Schwaiger Faktörü -->

## Bölüm 4: Tek ve Çok Tabakalı Eş Eksenli Silindirsel Elektrot Sistemleri

### 4.1. Tek Tabakalı Eş Eksenli Silindirsel Sistem

İç iletken yarıçapı $r_1$ ($V = U$), dış kılıf/elektrot yarıçapı $r_2$ ($V = 0$, topraklı) ve uzunluğu $l$ olan koaksiyel (eş eksenli) silindirsel sistem, yer altı kabloları ve gaz yalıtımlı hatların temel modelidir.

* **1B Silindirsel Laplace Çözümü:**
  $$\frac{d^2 V}{dr^2} + \frac{1}{r}\frac{dV}{dr} = 0 \implies \frac{dE}{dr} + \frac{E}{r} = 0 \implies E(r) = \frac{A}{r} \implies V(r) = -A\ln r + K$$
  Sınır koşullarından ($V(r_1) = U$, $V(r_2) = 0$) $A = \dfrac{U}{\ln(r_2/r_1)}$ ve $K = A\ln r_2$:
  $$V(r) = \frac{U}{\ln(r_2/r_1)}\ln\frac{r_2}{r}, \qquad E(r) = \frac{U}{\ln(r_2/r_1)}\cdot\frac{1}{r}$$
* **Ekstremumlar:**
  $$E_{\max} = E(r_1) = \frac{U}{r_1\ln(r_2/r_1)}, \qquad E_{\min} = E(r_2) = \frac{U}{r_2\ln(r_2/r_1)}$$
* **Kapasite ($S = 2\pi r l$):** *(Not: $\ln(r_2/r_1)$ boyutsuzdur; $l$ mutlaka **metre** olmalıdır!)*
  $$C = \frac{\varepsilon E(r)\cdot 2\pi r l}{U} = \frac{2\pi\varepsilon\, l}{\ln(r_2/r_1)}\ \text{[F]}$$
* **Temel Parametreler ve Boşalma Başlangıç Gerilimi:**
  $$a = r_2 - r_1, \quad \alpha = r_1\ln\frac{r_2}{r_1}, \quad p = q = \frac{r_2}{r_1}, \quad \eta = \frac{\alpha}{a} = \frac{\ln p}{p - 1}, \quad U_d = E_d\cdot r_1\ln\frac{r_2}{r_1} = E_d\,\eta\,a$$

---

### 4.2. Elektriksel (1/e) ve Ekonomik (p ≈ 2,21) Optimumlar ve Üç Bölge

* **Elektriksel Optimum ($r_2$ ve $U$ sabit):**
  $$\frac{dE_{\max}}{dr_1} = 0 \implies \ln\frac{r_2}{r_1} - 1 = 0 \implies \mathbf{\frac{r_2}{r_1} = e \approx 2{,}718} \iff \mathbf{\frac{r_1}{r_2} = \frac{1}{e} \approx 0{,}368}$$
  $$(E_{\max})_{\min} = \frac{e\cdot U}{r_2} = \frac{U}{r_1}, \qquad \eta_{\text{opt}} = \frac{\ln e}{e - 1} = \mathbf{0{,}582}$$
* **Üç Delinme Bölgesi:** Küresel sistemdeki mantık aynen geçerlidir; tek fark dönüm noktasının $0{,}5$ yerine **$1/e \approx 0{,}368$** olmasıdır:
  * **I. Bölge ($0 < r_1/r_2 < A < 1/e$):** Kararlı **kısmi deşarj / korona** ($r_1 \to r_A$).
  * **II. Bölge ($A < r_1/r_2 < B$):** **Sağlıklı / boşalmasız çalışma**.
  * **III. Bölge ($B < r_1/r_2 < 1$):** Kararsız yayılma → **tam delinme**.
* **Ekonomik Optimum (Minimum Yalıtkan Hacmi):**
  $$V = l\pi(r_2^2 - r_1^2) = l\pi\left(\frac{U_d}{E_d}\right)^2\frac{p^2 - 1}{(\ln p)^2} \xrightarrow{\;dV/dp=0\;} p^2\ln p - p^2 + 1 = 0 \implies \mathbf{p \cong 2{,}21}$$

![Eş Eksenli Silindirsel Elektrot: Alan Profili ve Optimumlar](images/b4_silindirsel_alan_optimum.svg)

<!-- LMS_EXTRA_START: Bölüm 4.2 — İçi Boş (Hollow-Core) Yüksek Gerilim Kablosu -->

> [!EXTRA]
> **Kaynak Notu:** İçi boş iletken tasarımı ana slayt setini bütünlemek amacıyla **ek ders defterlerinden** eklenmiştir.

Yüksek gerilim kablolarında akım taşıma kesiti örneğin $S_{\text{akım}} = 350\text{ mm}^2$ iken, elektriksel delinme optimumu ($r_1 = U_d/E_d$) $S_{\text{opt}} = 803{,}8\text{ mm}^2$ gibi çok daha büyük bir dış iletken yarıçapı gerektirebilir. İletken içinde elektrik alan **sıfır** ($E = 0$) olduğundan, ortadaki fazla bakır yerine boşluk (yağ soğutma kanalı) bırakılarak **içi boş (hollow-core) kablo** üretilir; böylece hem delinme dayanımı sağlanır hem de bakır ağırlığı/maliyeti ve deri olayı kayıpları düşürülür.

<!-- LMS_EXTRA_END: Bölüm 4.2 Bitti -->

#### 📌 Uygulama Örneği 4.1: 240 mm² Elektriksel Optimum Kablo ve p = 3 Durumu

İletken kesiti $S = 240\text{ mm}^2$, $E_d = 200\text{ kV/cm}$ ve $\varepsilon_r = 6$ olan kablo için (a) elektriksel optimumda $r_1$, $r_2$, $U_d$ ve birim uzunluk kapasitesini ($C/l$); (b) aynı $r_1$ ile $p = 3$ yapıldığında $U_d$ aşılırsa ne olacağını belirleyiniz.

**Çözüm:**

* **(a)** $\pi r_1^2 = 240\text{ mm}^2 \implies r_1 = 8{,}74\text{ mm} = \mathbf{0{,}874\text{ cm}}$; $r_2 = e\cdot r_1 = \mathbf{2{,}375\text{ cm}}$.
  $$U_d = 200 \times 0{,}874 \times \ln e = \mathbf{174{,}8\text{ kV}}, \qquad \frac{C}{l} = \frac{2\pi\times 8{,}854\times 10^{-12}\times 6}{\ln e} = \mathbf{334\text{ pF/m}}$$
* **(b)** $p = 3 > e$ yani $r_1/r_2 = 0{,}333 < 1/e = 0{,}368$ olduğundan nokta **I. Bölgededir**; $U_d$ aşılırsa **kısmi deşarj** oluşur.

#### 📌 Uygulama Örneği 4.2: Silindirsel Sistemde Elektriksel vs Ekonomik Optimum

$E_d = 100\text{ kV/cm}$, $l = 100\text{ m}$ ($10\,000\text{ cm}$) ve $r_1 = 10\text{ cm}$ için $p = 2{,}718$ (elektriksel) ve $p = 2{,}21$ (ekonomik) tasarımlarını karşılaştırınız.

**Çözüm:**

* **Elektriksel ($p = 2{,}718$):** $r_2 = 27{,}18\text{ cm}$, $U_d = 100\times 10\times \ln 2{,}718 = \mathbf{1000\text{ kV}}$, $V = 10\,000\pi(27{,}18^2 - 10^2) = \mathbf{20{,}07\times 10^6\text{ cm}^3}$.
* **Ekonomik ($p = 2{,}21$):** $r_2 = 22{,}1\text{ cm}$, $U_d = 100\times 10\times \ln 2{,}21 = \mathbf{793\text{ kV}}$, $V = 10\,000\pi(22{,}1^2 - 10^2) = \mathbf{12{,}20\times 10^6\text{ cm}^3}$.
* **Sonuç:** Yalıtkan hacmi/maliyeti **$\%39$ azalır**, delinme gerilimi **$\%20{,}7$** düşer.

---

### 4.3. İki ve Çok Tabakalı Eş Eksenli Silindirsel Sistemler

İçten dışa yarıçapları $r_1 < r_2 < \dots < r_{n+1} = R$ ve geçirgenlikleri $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ olan $n$ tabaka seri bağlı silindirsel kapasitörler gibi davranır:

$$C_i = \frac{2\pi\varepsilon_i l}{\ln(r_{i+1}/r_i)}, \qquad C = \frac{2\pi l}{A}, \qquad A = \sum_{i=1}^{n}\frac{1}{\varepsilon_i}\ln\frac{r_{i+1}}{r_i}$$
$$U_i = \frac{\ln(r_{i+1}/r_i)}{\varepsilon_i}\cdot\frac{U}{A}, \qquad E_{i,\max} = \frac{U_i}{r_i\ln(r_{i+1}/r_i)} = \frac{U}{\varepsilon_i r_i A}$$

*(Kısayol: Hiçbir tabakanın delinmemesi için maksimum güvenli gerilim $U_{\max} = \min_i(E_{di}\varepsilon_i r_i)\cdot A$.)*

İki tabakalı sistemde tepe alanların oranı $\dfrac{E_{1\max}}{E_{2\max}} = \dfrac{\varepsilon_2 r_2}{\varepsilon_1 r_1}$ ve sınır sıçraması $\dfrac{E_{1\min}}{E_{2\max}} = \dfrac{\varepsilon_2}{\varepsilon_1}$ şeklindedir. Dolayısıyla **iletkenin hemen etrafına daha yüksek $\varepsilon$'li bir tabaka** ($\varepsilon_1 > \varepsilon_2$) sarılması iç yüzeydeki alan zorlanmasını düşürür. İki tabakalı sistemde $E_{1\max}(r_1)$'in minimum olduğu optimum iç yarıçap:

$$r_{1,\text{opt}} = \frac{r_2}{e}\left(\frac{R}{r_2}\right)^{\varepsilon_1/\varepsilon_2}$$

![İki Tabakalı Silindirsel Sistemler: E(r) Profilleri ve Paravanalı Yapı](images/b4_tabakali_silindirsel_profiller.svg)

### 4.4. Paravanalı (Bariyerli) Sistemler

Transformatör ve geçit izolatörlerinde kullanılan yağ içerisindeki nemli/lifli yabancı parçacıklar ($\varepsilon_{\text{su}} \approx 80 \gg \varepsilon_{\text{yağ}} \approx 2{,}2$) yüksek alan bölgesine çekilerek köprü oluşturur ve erken delinmeye yol açar. Sıvı içine ince katı yalıtkan silindirler (**paravana / bariyer**) yerleştirilerek bu köprüleşme fiziksel olarak kesilir. Ancak $\varepsilon_{\text{yağ}} < \varepsilon_{\text{katı}}$ olduğu için yağdaki $E_{\max}$ bir miktar yükselir; bu nedenle paravanalar mümkün olduğunca **ince** tutulur.

---

### 4.5. Çok Tabakalı Silindirsel Çözümlü Uygulama Örnekleri

#### 📌 Uygulama Örneği 4.3: İki Tabakalı Kabloda Zincirleme Tam Delinme

$r_1 = 2\text{ cm}$, $r_2 = 6\text{ cm}$ ($a = 4\text{ cm}$), $R = 8\text{ cm}$ ($b = 2\text{ cm}$), $\varepsilon_1 = 2{,}2$, $\varepsilon_2 = 3{,}1$, $E_{d1} = 50\text{ kV/cm}$, $E_{d2} = 80\text{ kV/cm}$, $U = 154\text{ kV}$. Delinme analizi yapınız.

**Çözüm:**

1. **Adım 1 (2 tabaka):** $A = \dfrac{1}{2{,}2}\ln\dfrac{6}{2} + \dfrac{1}{3{,}1}\ln\dfrac{8}{6} = 0{,}592$.
   * $U_1 = \dfrac{\ln 3}{2{,}2}\cdot\dfrac{154}{0{,}592} = 129{,}90\text{ kV}$, $\;U_2 = 24{,}14\text{ kV}$.
   * $E_{1\max} = \dfrac{129{,}90}{2\ln 3} = \mathbf{59{,}12\text{ kV/cm}} > 50 \implies$ **Tabaka 1'de deşarj başlar!**
   * $E_{2\max} = \dfrac{24{,}14}{6\ln(8/6)} = \mathbf{13{,}98\text{ kV/cm}} < 80$ (sağlam).

2. **Adım 2 (Tabaka 1 kısmi mi, tam mı?):**
   $$r_{1,\text{opt}} = \frac{6}{e}\left(\frac{8}{6}\right)^{2{,}2/3{,}1} = \mathbf{2{,}7072\text{ cm}}$$
   Tam $U = 154\text{ kV}$ denklemiyle bu noktadaki minimum alan (toplam $A_{\text{opt}}$ ile):
   $$A_{\text{opt}} = \frac{1}{2{,}2}\ln\frac{6}{2{,}7072} + \frac{1}{3{,}1}\ln\frac{8}{6} = 0{,}4549 \implies (E_{1\max})_{\min} = \frac{154}{2{,}2\times 2{,}7072\times 0{,}4549} = \mathbf{56{,}89\text{ kV/cm}} > 50$$
   *(Not: Sabit $U_1 = 129{,}9\text{ kV}$ ile hesaplandığında $60{,}29\text{ kV/cm}$ çıkar; her iki durumda da $E_{d1} = 50$'den büyüktür.)* Minimum değer $E_{d1}$'i aştığı için **Tabaka 1 tam delinerek kısa devre olur**.

3. **Adım 3 (yalnızca Tabaka 2: $r_1' = 6\text{ cm},\; r_2' = 8\text{ cm}$):**
   $$E_{2\max}' = \frac{154}{6\ln(8/6)} = \mathbf{89{,}2\text{ kV/cm}} > 80, \qquad (E_{2\max}')_{\min} = \frac{154}{(8/e)\ln e} = 52{,}32 < 80$$
   $r_1'/r_2' = 6/8 = 0{,}75 > 1/e = 0{,}368$ olduğundan **III. Bölgededir** ⇒ **TAM DELİNME!**

#### 📌 Uygulama Örneği 4.4: Yağ – Sert Kağıt – Yağ Paravanalı Sistem

$U = 22\text{ kV}$, $r_1 = 2\text{ cm}$, $r_2 = 2{,}4\text{ cm}$, $r_3 = 2{,}6\text{ cm}$, $R = 3{,}2\text{ cm}$; yağ ($\varepsilon_1 = \varepsilon_3 = 2{,}2$), sert kağıt paravana ($\varepsilon_2 = 4$). Paravanalı ve paravanasız $E_{\max}$ değerlerini karşılaştırınız.

**Çözüm:**

* **Paravanalı:** $A = \dfrac{1}{2{,}2}\ln\dfrac{2{,}4}{2} + \dfrac{1}{4}\ln\dfrac{2{,}6}{2{,}4} + \dfrac{1}{2{,}2}\ln\dfrac{3{,}2}{2{,}6} = 0{,}1973$.
  $$E_{1\max} = \frac{22}{2{,}2\times 2\times 0{,}1973} = \mathbf{25{,}34\text{ kV/cm}}, \quad E_{2\max} = \mathbf{11{,}61\text{ kV/cm}}, \quad E_{3\max} = \mathbf{19{,}50\text{ kV/cm}}$$
* **Paravanasız (yalnızca yağ):** $E_{\max} = \dfrac{22}{2\ln(3{,}2/2)} = \mathbf{23{,}4\text{ kV/cm}}$.
* **Oran:** $25{,}34 / 23{,}4 = \mathbf{1{,}083}$ (yağdaki alan $\%8{,}3$ artmıştır; köprüleşmeyi önlemek için kabul edilebilir bir bedeldir).

#### 📌 Uygulama Örneği 4.5: Yüksek-ε İç Katman ile Yağlı Kabloda Alan Düşürme

$S = 350\text{ mm}^2$, $U = 220\text{ kV}$, $p = 2{,}5$, $\varepsilon_{\text{yağ}} = 2{,}2$. (a) Tek tabakalı yağlı kabloda $E_{\max}$'ı; (b) iletken üstüne $0{,}5\text{ cm}$ kalınlığında $\varepsilon_1 = 5$ katı yalıtkan konulduğunda yağdaki yeni $E_{2\max}$ ve iç katmanın gereken $E_{d1}$ değerini bulunuz.

**Çözüm:**

* **(a)** $r_1 = \sqrt{350/\pi} = 1{,}055\text{ cm}$, $R = 2{,}5 r_1 = 2{,}637\text{ cm}$:
  $$E_{\max} = \frac{220}{1{,}055\ln 2{,}5} = \mathbf{227{,}58\text{ kV/cm}}$$
* **(b)** $r_2 = 1{,}055 + 0{,}5 = 1{,}555\text{ cm}$:
  $$A = \frac{1}{5}\ln\frac{1{,}555}{1{,}055} + \frac{1}{2{,}2}\ln\frac{2{,}637}{1{,}555} = 0{,}3176$$
  $$U_2 = 166{,}3\text{ kV}, \quad E_{2\max} = \frac{166{,}3}{1{,}555\ln(2{,}637/1{,}555)} = \mathbf{202{,}48\text{ kV/cm}}\ (\text{düştü!})$$
  $$U_1 = 53{,}7\text{ kV} \implies E_{d1} \ge \frac{53{,}7}{1{,}055\ln(1{,}555/1{,}055)} = \mathbf{131{,}21\text{ kV/cm}}$$

---

## Bölüm 5: Düzgün Zorlanmalı Kablolar ve Kondansatörlü Geçit İzolatörleri

### 5.1. Genel Düzgün Zorlanma Koşulu

Çok tabakalı bir silindirsel sistemde yalıtkanı en verimli biçimde kullanmanın yolu, her tabakanın kendi maksimum elektrik alanının eşitlenmesidir ($E_{1\max} = E_{2\max} = \dots = E_{n\max}$). $U_i = U(C/C_i)$ ve $C_i = \dfrac{2\pi\varepsilon_i l_i}{\ln(r_{i+1}/r_i)}$ ifadeleri $E_{i,\max} = \dfrac{U_i}{r_i\ln(r_{i+1}/r_i)}$ içinde yerine konulduğunda $\ln(r_{i+1}/r_i)$ sadeleşir:

$$E_{i,\max} = \frac{U C}{2\pi\,\varepsilon_i l_i r_i} = \text{sabit} \implies \mathbf{\varepsilon_1 l_1 r_1 = \varepsilon_2 l_2 r_2 = \dots = \varepsilon_n l_n r_n}$$

Bu genel denklemden iki temel mühendislik uygulaması doğar:

1. **Düzgün zorlanmalı kablo:** Boylar eşit ($l_i = \text{sabit}$) → **$\varepsilon_i$ kademelendirilir**.
2. **Kondansatörlü geçit izolatörü (buşing):** Malzeme tek ($\varepsilon_i = \text{sabit}$) → **tabaka boyları $l_i$ kademelendirilir**.

---

### 5.2. Düzgün Zorlanmalı (Kademeli) Kablolar

$l_1 = l_2 = \dots = l_n$ olduğundan tasarım koşulu:

$$\mathbf{\varepsilon_1 r_1 = \varepsilon_2 r_2 = \dots = \varepsilon_n r_n}$$

İçten dışa doğru $r_i$ büyüdüğü için geçirgenlik **kademeli olarak azaltılmalıdır** ($\varepsilon_1 > \varepsilon_2 > \dots > \varepsilon_n$). Eşit $a = (R - r_1)/n$ kalınlıklı ve eşit gerilimli ($U_i = U/n$) $n$ tabakalı bir kablonun tek tabakalı optimum ($R/r_1 = e$) kabloyla karşılaştırması ($a \ll r_1$ iken $\ln(1 + a/r_1) \approx a/r_1$):

$$\frac{E_{2\max}}{E_{\max}} \approx \frac{\ln(R/r_1)}{(R - r_1)/r_1} = \frac{1}{e - 1} = \mathbf{0{,}582}\quad (\mathbf{\%41{,}8\text{ alan azalması}})$$
$$\frac{U_{d2}}{U_d} = e - 1 = \mathbf{1{,}718}\quad (\text{aynı } E_d\text{'de delinme gerilimi }\mathbf{1{,}718\text{ kat}})$$

![Tek Tabakalı Optimum Kablo vs Düzgün Zorlanmalı Kablo](images/b5_duzgun_zorlanmali_kablo.svg)

<!-- LMS_EXTRA_START: Bölüm 5.2 — Düzgün Zorlanmalı Kabloda Hacim Tasarrufu -->

> [!EXTRA]
> **Kaynak Notu:** Eşit delinme gerilimi altındaki hacim oranı karşılaştırması **ek ders defterlerinden** eklenmiştir.

Aynı delinme gerilimi $U_d$ ve aynı $E_d$ hedeflendiğinde, tek tabakalı optimum kablonun ($p_1 = e$) yalıtkan hacminin ($V_1$) düzgün zorlanmalı kablonun hacmine ($V_1'$) oranı:

$$\frac{V_1}{V_1'} = \frac{p_1^2 - 1}{(1 + \ln p_1)^2 - 1} = \frac{e^2 - 1}{2^2 - 1} = \mathbf{2{,}13} \implies V_1' = \mathbf{0{,}47\,V_1}\quad (\mathbf{\%53\text{ hacim tasarrufu!}})$$

<!-- LMS_EXTRA_END: Bölüm 5.2 Bitti -->

---

### 5.3. Kondansatörlü Geçit İzolatörleri (Buşingler)

Geçit izolatörleri yüksek gerilimli bir iletkenin topraklanmış bir duvar, tank veya transformatör kazanından güvenli biçimde geçmesini sağlar. **$> 25\text{ kV}$** gerilimlerde hem radyal delinmeyi hem de eksenel yüzeysel boşalmayı dengelemek için tek cins yalıtkan (yağlı kağıt, RIP veya RIS; $1\text{–}2\text{ mm}$ kalınlıkta katmanlar) içine ince **alüminyum folyolar** sarılarak eş merkezli seri kondansatörler oluşturulur. Örneğin $245\text{ kV}$'luk bir buşingde yaklaşık $50$ kondansatör katmanı bulunur.

$\varepsilon_1 = \varepsilon_2 = \dots = \varepsilon_n$ olduğundan düzgün zorlanma koşulu:

$$\mathbf{l_1 r_1 = l_2 r_2 = l_3 r_3 = \dots = l_n r_n}$$

![Kondansatörlü Geçit İzolatörü Kesiti ve Alan Dengesi](images/b5_kondansatorlu_gecit_izolatoru.svg)

#### 📌 Uygulama Örneği 5.1: 110 kV, 10 Katmanlı Kondansatörlü Geçit İzolatörü

$110\text{ kV}$ geçit izolatöründe $n = 10$ eşit kalınlıklı tabaka vardır. İletken çapı $50\text{ mm}$ ($r_1 = 25\text{ mm}$), en dış kondansatör çapı $200\text{ mm}$ ($R = 100\text{ mm}$) ve en dış folyo boyu $l_{10} = 250\text{ mm}$'dir. İlk iki tabakanın boylarını bulunuz.

**Çözüm:**

Tabaka kalınlığı: $a = \dfrac{200 - 50}{2\times 10} = 7{,}5\text{ mm}$.
Yarıçaplar: $r_1 = 25,\; r_2 = 32{,}5,\; \dots,\; r_{10} = 92{,}5\text{ mm}$.
Sabit çarpım: $l_{10} r_{10} = 250 \times 92{,}5 = 23\,125\text{ mm}^2$.

$$l_1 = \frac{23\,125}{25} = \mathbf{925\text{ mm}}, \qquad l_2 = \frac{23\,125}{32{,}5} = \mathbf{711{,}54\text{ mm}}\ (\approx 712\text{ mm})$$

#### 📌 Uygulama Örneği 5.2: 200 kV, 3 Katmanlı Kondansatörlü Geçit İzolatörü

$\varepsilon_{r1} = \varepsilon_{r2} = \varepsilon_{r3} = 4$, $r_1 = 2{,}5\text{ cm}$, $r_2 = 3{,}25\text{ cm}$, $r_3 = 4\text{ cm}$, $R = 4{,}75\text{ cm}$, $l_3 = 20\text{ cm}$ ve $U = 200\text{ kV}$ için (a) $l_1, l_2$; (b) $C_1, C_2, C_3$ ve $C$; (c) $U_1, U_2, U_3$ ve (d) $E_{i,\max}$ değerlerini bulunuz.

**Çözüm:**

* **(a) Boylar:** $l_3 r_3 = 20 \times 4 = 80\text{ cm}^2$:
  $$l_1 = \frac{80}{2{,}5} = \mathbf{32\text{ cm}}, \qquad l_2 = \frac{80}{3{,}25} = \mathbf{24{,}615\text{ cm}}, \qquad l_3 = \mathbf{20\text{ cm}}$$
* **(b) Kapasiteler** ($C_i = \dfrac{2\pi\varepsilon_0\varepsilon_r l_i}{\ln(r_{i+1}/r_i)}$, $l_i$ metre olarak):
  $$C_1 = \mathbf{271{,}4\text{ pF}}, \qquad C_2 = \mathbf{263{,}8\text{ pF}}, \qquad C_3 = \mathbf{258{,}8\text{ pF}}, \qquad C = \left(\frac{1}{C_1}+\frac{1}{C_2}+\frac{1}{C_3}\right)^{-1} = \mathbf{88{,}2\text{ pF}}$$
* **(c) Gerilim paylaşımı** ($U_i = U\cdot C/C_i$):
  $$U_1 = \mathbf{65{,}0\text{ kV}}, \qquad U_2 = \mathbf{66{,}9\text{ kV}}, \qquad U_3 = \mathbf{68{,}1\text{ kV}}\qquad (\text{Toplam} = 200\text{ kV})$$
* **(d) Maksimum elektrik alan:**
  $$E_{1\max} = E_{2\max} = E_{3\max} = \frac{65{,}0}{2{,}5\ln(3{,}25/2{,}5)} = \mathbf{99{,}1\text{ kV/cm}}$$

---

## Bölüm 6: Maksimum Elektrik Alanın Yaklaşık Hesabı ve Schwaiger Yararlanma Faktörü

### 6.1. Yaklaşık Hesaplama İlkeleri ve Dört Temel Geometri

Gerçek yüksek gerilim düzeneklerinin çoğu (küre–düzlem, simetrik ölçü küreleri, havai hat iletkenleri, bara–duvar vb.) analitik Laplace çözümü için elverişli tam simetriye sahip değildir. Bu durumda üç temel fiziksel ilkeye dayanarak $E_{\max}$ yaklaşık olarak hesaplanır:

1. Maksimum elektrik alan $E_{\max}$, elektrotlar arasındaki **en dar açıklık** bölgesinde ($A$–$B$ doğrusu üzerinde) oluşur.
2. $E_{\max}$, **yarıçapı küçük olan elektrodun** yüzeyi ($A$ noktası) üzerinde bulunur.
3. Açıklık $a$ büyüdükçe $E_{\max}$'ın karşı elektrodun eğrilik yarıçapına bağlılığı azalır; bu nedenle düzlem elektrot yerine $B$ noktasından teğet geçen hayali eş merkezli/eş eksenli $K'$ elektrodu ($r_2 = r + a$) alınır ve geometri farkı bir **düzeltme katsayısı ($k$)** (tipik $0{,}9\text{–}1{,}0$) ile giderilir. Simetrik iki elektrotlu sistemde tam orta noktaya ($a/2$) potansiyeli $V = 0$ olan hayali bir simetri düzlemi $D$ konur ($U \to U/2$, $a \to a/2$).

| Elektrot Geometrisi | İç/Dış Eşdeğer Yarıçaplar | Yaklaşık $E_{\max}$ Bağıntısı | Uygulama Alanı |
| :--- | :--- | :--- | :--- |
| **Küre – Düzlem** | $r_1 = r,\; r_2 = r + a$ | $E_{\max} = k\cdot\dfrac{U}{a}\cdot\dfrac{r + a}{r}$ | Katı/sıvı yalıtkan delinme deneyleri |
| **Simetrik Küre – Küre** | $U/2,\; a/2$ simetrisi | $E_{\max} = k\cdot\dfrac{U}{a}\cdot\dfrac{r + a/2}{r}$ | Ölçü küreleri ile tepe gerilim ölçümü |
| **Silindir – Düzlem** | $r_1 = r,\; r_2 = r + a$ | $E_{\max} = k\cdot\dfrac{U}{r\ln\!\left(\frac{r + a}{r}\right)}$ | İletken–toprak / bara–duvar mesafesi |
| **Simetrik Silindir – Silindir** | $U/2,\; a/2$ simetrisi | $E_{\max} = k\cdot\dfrac{U/2}{r\ln\!\left(\frac{r + a/2}{r}\right)}$ | Havai hatlar ve paralel dairesel baralar |

![Maksimum Elektrik Alanın Yaklaşık Hesabı — Dört Temel Geometri](images/b6_yaklasik_elektrot_geometrileri.svg)

---

### 6.2. Schwaiger Yararlanma Faktörü (η) ve Karar Akışı

**Schwaiger yararlanma (faydalanma) faktörü $\eta$**, bir elektrot sistemindeki ortalama alanın ($E_{\text{ort}} = U/a$) maksimum alana ($E_{\max}$) oranıdır ve o geometrinin yalıtkanı ne kadar verimli kullandığını ölçer:

$$\alpha = \frac{U}{E_{\max}}, \qquad \eta = \frac{\alpha}{a} = \frac{E_{\text{ort}}}{E_{\max}}, \qquad U_d = E_d \cdot \eta \cdot a$$

* **$\eta = 1$:** Tam düzgün alan (düzlemsel sistem — yalıtkan hacminin tamamı aynı anda zorlanır).
* **$0 < \eta < 1$:** Düzgün olmayan alan ($p = r_2/r_1$ büyüdükçe $\eta$ hızla düşer ve yerel korona başlar).
* **Aynı $p$ oranında verim sırası:** $\eta_{\text{düzlemsel}} (=1) > \eta_{\text{silindirsel}} \left(=\frac{\ln p}{p-1}\right) > \eta_{\text{küresel}} \left(=\frac{1}{p}\right)$.

![Schwaiger Yararlanma Faktörü: Temel Elektrot Kıyaslaması](images/b6_schwaiger_yararlanma.svg)

```mermaid
flowchart TD
    A["Adım 1 — Elektrot Geometrisini Tanımla"] --> B{"Alan Tam Düzgün mü?"}
    B -- "Evet: Paralel Düzlem" --> C["Düzlemsel: E = U/a, η = 1"]
    C --> C1["E ≥ E_d ise doğrudan Tam Delinme"]
    B -- "Hayır: Eğrilikli Elektrot" --> D{"Analitik Simetri Var mı?"}
    D -- "Evet: Eş Merkezli / Eş Eksenli" --> E["Küre (r₁/r₂ = 0,5) veya Silindir (r₁/r₂ = 1/e)"]
    E --> F{"Çok Tabakalı mı?"}
    F -- "Evet" --> G["A = Σ ile U_i, E_imax bul → En zayıf tabakayı kontrol et"]
    F -- "Hayır" --> H{"E_max ≥ E_d mi?"}
    H -- "Hayır" --> H1["Bölge II: Sağlıklı Çalışma"]
    H -- "Evet" --> H2{"r₁/r₂ < opt mi?"}
    H2 -- "Evet" --> H3["Bölge I: Kararlı Kısmi Deşarj / Korona"]
    H2 -- "Hayır" --> H4["Bölge III: Kararsız — Tam Delinme"]
    D -- "Hayır: Açık Sistem" --> I["Yaklaşık k-faktörlü Bağıntılar ve η = α/a"]
```

---

### 6.3. Yaklaşık Alan Hesabı Çözümlü Uygulama Örnekleri

#### 📌 Uygulama Örneği 6.1: Küre – Düzlem ile 6 Numuneli Delinme Deneyi

Yarıçapı $r = 10\text{ mm} = 1\text{ cm}$ olan küre ve düzlem elektrot arasında ($k = 0{,}9$) 6 numune test edilmiştir. Ölçülen $(a\text{ [mm]},\; U_d\text{ [kV]})$ çiftleri için $E_d$ değerlerini, minimum ve ortalama dayanımı bulunuz.

**Çözüm:**

Formül: $E_d = 0{,}9\cdot\dfrac{U_d}{a\text{ [cm]}}\cdot\dfrac{1 + a\text{ [cm]}}{1}$.

| Numune | Açıklık $a$ (mm) | Delinme Gerilimi $U_d$ (kV) | Hesaplanan $E_d$ (kV/cm) |
| :---: | :---: | :---: | :---: |
| $1$ | $4{,}5$ | $75$ | $0{,}9\cdot\frac{75}{0{,}45}\cdot 1{,}45 = \mathbf{217{,}5}$ |
| $2$ | $5{,}1$ | $86$ | $\mathbf{229{,}1}$ |
| $3$ | $4{,}8$ | $82$ | $\mathbf{227{,}5}$ |
| $4$ | $5{,}5$ | $85$ | $\mathbf{215{,}6}$ |
| $5$ | $5{,}0$ | $81$ | $\mathbf{218{,}7}$ |
| $6$ | $4{,}7$ | $75$ | $\mathbf{211{,}1}$ |

* **Minimum dayanım:** $E_{d,\min} = \mathbf{211{,}1\text{ kV/cm}}$ (tasarım için güvenli referans).
* **Ortalama dayanım:** $E_{d,\text{ort}} = \mathbf{219{,}9\text{ kV/cm}}$.

#### 📌 Uygulama Örneği 6.2: 400 kV İletim Hattında Silindir – Silindir Alan Hesabı

Yarıçapları $r_1 = r_2 = 32\text{ mm} = 3{,}2\text{ cm}$, eksenler arası açıklık $a = 6\text{ m} = 600\text{ cm}$, hat gerilimi $U = 400\text{ kV}$ ve $k = 0{,}9$ için $E_{\max}$ değerini hesaplayınız.

**Çözüm:**

$$E_{\max} = 0{,}9\cdot\frac{400/2}{3{,}2\ln\!\left(\frac{3{,}2 + 300}{3{,}2}\right)} = 0{,}9\cdot\frac{200}{3{,}2\times 4{,}551} = \mathbf{12{,}36\text{ kV/cm}}$$

#### 📌 Uygulama Örneği 6.3: Bileşik Küre + Silindir Basınçlı Gaz Kondansatörü

$U = 300\text{ kV}$ için elektriksel olarak optimum ($p_{\text{küre}} = 2$, $p_{\text{sil}} = e$) tasarlanan basınçlı gaz kondansatöründe $E_d = 75\text{ kV/cm}$, $\varepsilon_r = 1$ ve silindir boyu $l = 2\text{ m}$'dir. (a) Yarıçapları ve toplam kapasiteyi; (b) iç yarıçaplar sabitken $U_d = 100\text{ kV}$ için gereken yeni dış yarıçapları bulunuz.

**Çözüm:**

* **(a) Optimum yarıçaplar ve kapasite:**
  * Küresel bölüm ($r_{k2} = 2r_{k1}$): $75 = \dfrac{300}{2r_{k1}-r_{k1}}\cdot 2 \implies r_{k1} = \mathbf{8\text{ cm}}$, $r_{k2} = \mathbf{16\text{ cm}}$.
  * Silindirsel bölüm ($r_{s2} = e\cdot r_{s1}$): $75 = \dfrac{300}{r_{s1}\ln e} \implies r_{s1} = \mathbf{4\text{ cm}}$, $r_{s2} = 4e = \mathbf{10{,}87\text{ cm}}$.
  * Paralel kapasiteler:
    $$C_{\text{küre}} = \frac{4\pi\cdot 8{,}854\times 10^{-12}\cdot 0{,}08\cdot 0{,}16}{0{,}08} = \mathbf{17{,}80\text{ pF}}, \qquad C_{\text{sil}} = \frac{2\pi\cdot 8{,}854\times 10^{-12}\cdot 2}{\ln e} = \mathbf{111{,}26\text{ pF}}$$
    $$C_{\text{toplam}} = 17{,}80 + 111{,}26 = \mathbf{129{,}06\text{ pF}}$$
* **(b) $U_d = 100\text{ kV}$ için yeni dış yarıçaplar ($r_{k1}=8\text{ cm},\; r_{s1}=4\text{ cm}$ sabit):**
  * Küresel: $75 = \dfrac{100}{r_{k2} - 8}\cdot\dfrac{r_{k2}}{8} \implies r_{k2} = \mathbf{9{,}6\text{ cm}}$.
  * Silindirsel: $75 = \dfrac{100}{4\ln(r_{s2}/4)} \implies r_{s2} = 4e^{1/3} = \mathbf{5{,}58\text{ cm}}$.

#### 📌 Uygulama Örneği 6.4: 380 kV Havai Hatta Minimum Fazlar Arası Açıklık

İletken çapı $32\text{ mm}$ ($r = 1{,}6\text{ cm}$), $U = 380\text{ kV}$, $E_d = 30\text{ kV/cm}$ ve $k = 1$ için (a) boşalma olmaması adına minimum açıklık $a_{\min}$, (b) $a = 2\text{ m}$ için maksimum gerilim ve (c) $a = 4\text{ m}$ için $E_{\max}$'ı bulunuz.

**Çözüm:**

* **(a)** $30 = \dfrac{190}{1{,}6\ln((1{,}6 + a/2)/1{,}6)} \implies \ln\!\left(\dfrac{1{,}6+a/2}{1{,}6}\right) = 3{,}958 \implies a_{\min} = \mathbf{164{,}4\text{ cm}}$.
* **(b)** $a = 200\text{ cm}$: $30 = \dfrac{U/2}{1{,}6\ln(101{,}6/1{,}6)} \implies U = \mathbf{398{,}5\text{ kV}}$.
* **(c)** $a = 400\text{ cm}$: $E_{\max} = \dfrac{190}{1{,}6\ln(201{,}6/1{,}6)} = \mathbf{24{,}55\text{ kV/cm}} < 30\text{ kV/cm}$.

---

<!-- TOPIC_DIVIDER: 4 | 🌩️ | ELEKTRİKSEL DEŞARJ OLAYLARI VE KORONA | Bölüm 7–8 • Gaz/Sıvı/Katı Delinmesi, Townsend, Paschen, Streamer ve Korona Kayıpları -->

## Bölüm 7: Elektriksel Deşarj Olayları (Gaz, Sıvı ve Katı Yalıtkanlarda Delinme)

### 7.1. Gazlarda Boşalma Biçimleri, Ortalama Serbest Yol ve İyonizasyon

Bir yalıtkan ortamda elektrik alan şiddetinin kritik değeri aşmasıyla yük taşıyıcılarının hızla çoğalması olayına **elektriksel deşarj (boşalma)** denir. Uygulamada başlıca dört biçimi görülür: **hacim içi delinme**, **yüzeysel deşarj / atlama**, **transformatör sargı–kazan atlaması** ve **hat–hat / hat–toprak atlaması**.

| Gaz Boşalma Biçimi | Basınç | Kaynak Gücü | Akım & Karakteristik |
| :--- | :--- | :--- | :--- |
| **Işıltılı Deşarj (Glow)** | Düşük ($< 1\text{ atm}$) | Düşük | $\sim\text{mA}$ düzeyinde, yumuşak parıltı (ör. neon/floresan tüpler). |
| **Kıvılcım Deşarjı (Spark)** | Yüksek ($> 1\text{ atm}$) | Düşük | Çok kısa süreli, ince ışıklı kanal; kaynak gerilimi hemen çöker. |
| **Ark Deşarjı (Arc)** | Yüksek ($> 1\text{ atm}$) | Yüksek | Sürekli, birkaç amperden çok yükseğe, aşırı ısınma ve kısa devre karakteristiği. |

* **Temel Parçacık Sabitleri:** Proton ($+1{,}602\times 10^{-19}\text{ C}$, $1{,}67\times 10^{-27}\text{ kg}$), nötron ($0\text{ C}$, $1{,}68\times 10^{-27}\text{ kg}$), elektron ($-1{,}602\times 10^{-19}\text{ C}$, $9{,}11\times 10^{-31}\text{ kg}$).
* **Ortalama Serbest Yol ($\bar{\lambda}_e$):** Bir elektronun ardışık iki çarpışma arasında katettiği ortalama mesafedir. Sıcaklıkla doğru, basınçla ters orantılıdır:
  $$\bar{\lambda}_e = \frac{k T}{\pi r^2 p} = \frac{1}{A \cdot p} \qquad \left(A = \frac{\pi r^2}{k T}\right)$$
* **Dört Temel İyonizasyon Mekanizması:**
  1. **Çarpma iyonizasyonu:** Hızlanan elektronun kinetik enerjisi iyonlaşma enerjisini aşar ($\frac{1}{2}m v^2 \ge W_i$ ya da $q E \lambda_{ei} \ge W_i \iff E \lambda_{ei} \ge U_i$).
  2. **Foto-iyonizasyon:** Yeterli frekanslı fotonun ($hf \ge W_i$) nötr atomdan elektron koparması.
  3. **Termik iyonizasyon:** Çok yüksek sıcaklıkta atom/moleküllerin çarpışarak iyonlaşması (ark plazması).
  4. **Yüzey iyonizasyonu:** Pozitif iyon, foton veya sıcaklığın katot metal yüzeyinden ikincil elektron sökmesi.

---

### 7.2. Townsend Boşalma Teorisi ve Paschen Yasası

Düzgün elektrik alanda katottan salınan $n_0$ adet başlangıç elektronu anoda doğru ilerlerken her $dx$ mesafesinde **birinci Townsend (iyonizasyon) katsayısı $\alpha$** kadar çarpma iyonizasyonu yapar (birim uzunlukta üretilen elektron–pozitif iyon çifti sayısı):

$$dn_x = n_x\,\alpha\,dx \implies n_x = n_0 e^{\alpha x}, \qquad i_a = i_0 e^{\alpha a}$$

$$\alpha = \frac{1}{\bar{\lambda}_e}e^{-\lambda_{ei}/\bar{\lambda}_e} = \mathbf{A\cdot p\cdot e^{-B\cdot p / E}} \qquad (B = A U_i)$$

*Bu aşamada dış kaynak ($n_0, i_0$) kesilirse akım durur; kendi kendini besleyen delinme için ikincil mekanizma şarttır.*

Çığ sırasında oluşan $e^{\alpha a} - 1$ adet pozitif iyon katoda geri çarpıp her bir çarpışmada **ikincil Townsend katsayısı $\gamma$** kadar yeni elektron koparırsa, bir elektronun kendisini yeniden üretmesi şartı **Townsend kendi kendini besleme (delinme) kriteri**ni verir:

$$\mathbf{\gamma\left(e^{\alpha a} - 1\right) = 1} \implies \alpha a = \ln\!\left(1 + \frac{1}{\gamma}\right)$$

![Townsend Elektron Çığı Mekanizması](images/b7_townsend_elektron_cigi.svg)

Düzgün alanda $E = U_d / a$ yazılıp $\alpha = A p e^{-Bp/E}$ yukarıdaki kriterde yerine konduğunda **Paschen Yasası** elde edilir:

$$\mathbf{U_d = \frac{B \cdot p \cdot a}{\ln\!\left(\dfrac{A \cdot p \cdot a}{\ln(1 + 1/\gamma)}\right)}}, \qquad \frac{E_d}{p} = \frac{B}{\ln\!\left(\dfrac{A \cdot p \cdot a}{\ln(1 + 1/\gamma)}\right)}$$

**Hava için sabitler ($20^\circ\text{C}$):** $A = 14{,}6\text{ (cm}\cdot\text{mmHg)}^{-1}$, $B = 365\text{ V/(cm}\cdot\text{mmHg)}$, $\gamma \approx 1/500$ (genel aralık $1/50\text{–}1/5000$).

![Paschen Eğrisi: Minimum Delinme Gerilimi ve Fiziksel Bölgeler](images/b7_paschen_egrisi.svg)

* **Paschen Eğrisinin Fiziksel Yorumu:** Sabit gaz türü ve sıcaklıkta $U_d$ yalnızca **$p \cdot a$ çarpımına** bağlıdır. Hava için minimum delinme gerilimi yaklaşık **$U_{d,\min} \approx 350\text{ V}$**'tur.
  * *Sol bölge (küçük $p\cdot a$):* Gaz çok seyrek veya açıklık çok küçük olduğundan ortalama serbest yol $\bar{\lambda}_e$ büyüktür; elektronlar yeterince çarpışma yapamadan anoda ulaşır → delinme için $U_d$ yükselir.
  * *Sağ bölge (büyük $p\cdot a$):* Basınç yüksek veya açıklık büyük olduğundan $\bar{\lambda}_e$ çok kısadır; elektron iki çarpışma arasında yeterli iyonizasyon enerjisi toplayamaz → daha yüksek $E$ ve $U_d$ gerekir.

---

### 7.3. Havanın Ampirik Delinme Gerilimi, Bağıl Hava Yoğunluğu (δ), SF₆ ve Vakum

Atmosferik şartlardaki ($20^\circ\text{C}$, $p = 760\text{ mmHg}$) hava için ampirik delinme gerilimi ve sıcaklık–basınç düzeltmesi (**bağıl hava yoğunluğu $\delta$**):

$$U_d = 6{,}72\sqrt{p \cdot a} + 24{,}36\cdot p \cdot a \quad \left(a = 1\text{ cm},\; p = 1\text{ atm} \Rightarrow U_d \approx 30\text{ kV/cm}\right)$$
$$\mathbf{\delta = \frac{p}{760\text{ mmHg}}\cdot\frac{273 + 20}{273 + T[^\circ\text{C}]} = 0{,}386\cdot\frac{p\text{ [mmHg]}}{273 + T[^\circ\text{C}]}}, \qquad U_d(\delta) = \delta \cdot U_d$$

#### Yalıtkan Gazlarda Aranan Başlıca Özellikler

Yüksek dielektrik dayanım, yüksek ısı iletkenliği, yanıcı/patlayıcı ve zehirli olmama, düşük sıvılaşma sıcaklığı, kimyasal kararlılık, elektrotlarla reaksiyona girmeme, ark sonrası hızlı dielektrik toparlanma, kolay depolama, ucuzluk, düşük çevresel etki ve elektronegatiflik (serbest elektron yakalama).

#### SF₆ Gazı ve Vakum Karşılaştırması

* **$\text{SF}_6$ (Kükürt Hekzaflorür):** Güçlü **elektronegatif** bir gazdır; serbest elektronları yakalayarak ağır negatif iyonlar oluşturur ve çığ gelişimini baskılar. Dielektrik dayanımı **havanın yaklaşık $3$ katıdır**. GIS (gaz yalıtımlı şalt) sistemlerinde $2\text{–}5\text{ bar}$ basınçta kullanılır. *(Not: Basınç arttıkça sıvılaşma sıcaklığı yükselir; $1\text{ bar}$'da $\approx -70^\circ\text{C}$ iken $3{,}5\text{ bar}$'da $\approx -40^\circ\text{C}$ olur — bu nedenle çok soğuk iklimlerde ısıtma/karışım gaz önlemi gerekebilir.)*
* **Vakum ($10^{-5}\text{–}10^{-3}\text{ Pa}$):** Çarpışma yapacak gaz molekülü neredeyse yoktur; ark sonrası metal buharının hızla yayılması sayesinde olağanüstü hızlı toparlanma sağlar. Delinme gerilimi kontak açıklığıyla doğrusal artmaz (doyuma gider) ve **$52\text{ kV}$ üzerinde** tank/bakım maliyeti nedeniyle $\text{SF}_6$ tercih edilir.

| Özellik | Vakumlu Kesici | SF₆ Kesici |
| :--- | :--- | :--- |
| **Tipik Gerilim Sınıfı** | OG ($\le 52\text{ kV}$ yaygın) | YG / ÇYG ($72{,}5\text{ kV}$ – $800\text{ kV}+$) |
| **U_d – Kontak Aralığı** | Doğrusal olmayan (doyumlu eğri) | Doğrusal artış (basınçla orantılı) |
| **Mekanik Ömür & Tahrik** | Çok yüksek ($\sim 100\,000$ işlem), düşük enerji | Orta–yüksek, daha yüksek tahrik enerjisi |
| **Öne Çıkan Avantaj** | Hızlı $di/dt$, $dv/dt$ kesme; gaz sızıntısı yok | En yüksek kısa devre akımı ve iyi ısı transferi |
| **Sınırlama** | Çok yüksek gerilimde maliyet ve yalıtım | Sera gazı etkisi; ark/koronada zehirli ayrışma ürünleri |

![SF6, Vakum, Yağ ve Hava Delinme Gerilimi Karşılaştırması](images/b7_sf6_vakum_karsilastirma.svg)

---

### 7.4. Streamer (Kanal) Deşarjı, Polarite Etkisi ve Sıvı/Katı Yalıtkanlar

<!-- LMS_EXTRA_START: Bölüm 7.4 — Streamer (Kanal) Teorisi, Polarite Etkisi ve Sıvı/Katı Yalıtkanlarda Delinme -->

> [!EXTRA]
> **Kaynak Notu:** Streamer (kanal) teorisi, polarite etkisi ve sıvı/katı yalıtkanlardaki delinme mekanizmaları ana ders slaytlarını bütünlemek üzere **ek ders defterlerinden** derlenmiştir. Düzgün olmayan alanlarda boşalma davranışının kavramsal yorumunda doğrudan kullanılır.

* **Streamer (Kanal) Teorisi ($p\cdot a \ge 500\text{ mmHg}\cdot\text{cm}$):** Yüksek basınç veya büyük açıklıklarda deşarj, Townsend'in yavaş $\gamma$ döngüsü beklenmeden **$< 10^{-7}\text{ s}$** gibi çok kısa sürede gerçekleşir. Çığ başındaki uzay yükü kritik düzeye ulaştığında (**Raether kriteri:** $\alpha x \approx 18\text{–}20$, $N_c \approx 10^8$ taşıyıcı), yayılan fotonlar önde/arkada **foto-iyonizasyon** ile ikincil çığlar doğurur ve bunlar birleşerek iletken bir plazma kanalı (streamer) oluşturur.
* **Polarite Etkisi (Düzgün Olmayan Alan — Sivri / Çubuk – Düzlem):**
  * **Pozitif sivri ($+$) / Negatif düzlem ($-$):** Sivri uç yakınında kalan ağır pozitif uzay yükü, sivri ucu düzleme doğru *"uzatmış"* gibi davranarak karşı bölgedeki elektrik alanı **artırır** → **daha düşük** gerilimde delinme!
  * **Negatif sivri ($-$) / Pozitif düzlem ($+$):** Pozitif iyon bulutu sivri ucu hemen çevreleyip **perdeleyerek/yuvarlatarak** alan yoğunluğunu düşürür → **daha yüksek** gerilimde delinme!
  * **Delinme gerilimi sıralaması:**
    $$\text{DC: } U_d(\text{çubuk}^-\text{–düzlem}^+) > U_d(\text{çubuk}^+\text{–çubuk}^-) > U_d(\text{çubuk}^+\text{–düzlem}^-), \qquad \text{AC: } U_d(\text{çubuk–çubuk}) > U_d(\text{çubuk–düzlem})$$

![Streamer (Kanal) Deşarjı ve Polarite Etkisi](images/b7_streamer_polarite_etkisi.svg)

* **Sıvı Yalıtkanlarda Delinme:** Saf sıvıda elektronik çığ yerine uygulamada en sık **yabancı madde/nem köprüleşmesi** ($\varepsilon_{\text{su}} \approx 80$ parçacıklar yüksek alana çekilir) ve yerel ısınma/kısmi boşalma kaynaklı **gaz kabarcığı mekanizması** ($\varepsilon_{\text{gaz}} < \varepsilon_{\text{sıvı}}$ → kabarcıkta aşırı zorlanma) delinmeyi başlatır.
* **Katı Yalıtkanlarda Delinme:** (1) **Elektriksel delinme** (hızlı, yüksek $E$), (2) **Isıl delinme** (dielektrik kayıp ısısının soğutmadan büyük olup sıcaklığın kaçması), (3) **Kısmi deşarj / erozyon delinmesi** (iç hava boşluklarında zamanla ağaçlanma / treeing ve kimyasal yaşlanma).

```mermaid
flowchart TD
    S["Adım 1 — Deşarj Başlangıcı: E_max ≥ E_d"] --> O{"Yalıtkan Ortamı Nedir?"}
    O -- "Gaz Ortamı" --> G{"p·a Çarpımı ve Alan Türü"}
    G -- "Küçük p·a (düzgün alan)" --> T["Townsend Çığı ve Paschen Yasası"]
    T --> T1["γ(e^(αa) − 1) = 1 → U_d = f(p·a)"]
    G -- "Büyük p·a ≥ 500 mmHg·cm" --> ST["Streamer / Kanal Teorisi (Foto-iyonizasyon)"]
    ST --> P{"Alan Düzgün mü?"}
    P -- "Hayır: Sivri–Düzlem" --> POL["Polarite Etkisi: (−) sivri U_d &gt; (+) sivri U_d"]
    P -- "Evet" --> DIR["Hızlı Kanal Delinmesi"]
    O -- "Sıvı (Trafo Yağı)" --> L["Nem/Lif Köprüleşmesi ve Gaz Kabarcığı"]
    O -- "Katı Yalıtkan" --> K["Elektriksel, Isıl veya Kısmi Deşarj / Ağaçlanma"]
```

<!-- LMS_EXTRA_END: Bölüm 7.4 Bitti -->

---

## Bölüm 8: Korona Deşarjı, Korona Kayıpları ve Demet İletkenler

### 8.1. Korona Fiziği, I–U Karakteristiği ve Olumsuz Etkileri

İletken yarıçapı açıklığa göre çok küçük olduğunda ($r \ll a$, düzgün olmayan alan), iletken yüzeyindeki maksimum elektrik alan havanın delinme dayanımını aşar ancak aradaki açıklığın tamamını delmez. İletken çevresinde morumsu/mavi-kırmızımsı ışıltılı, cızırtı sesli ve ozon kokulu bu **kararlı kısmi deşarja** **korona** denir. Genellikle **$U > 35\text{ kV}$** havai hatlarda belirginleşir.

* **$I$–$U$ Karakteristiğindeki Üç Kritik Gerilim Eşiği:**
  1. **$U_0$ — Kritik Korona (Başlangıç) Gerilimi:** Çarpma iyonizasyonunun başladığı, düzensiz/parçalı ışıltının belirdiği ilk eşik.
  2. **$U_k$ — Görünür Korona Gerilimi:** İletken çevresinde sürekli ışıltı, cızırtı ve ozon oluşumunun başladığı eşik.
  3. **$U_d$ — Delinme Gerilimi:** Fazlar arası veya faza–toprağa tam atlamanın/kısa devrenin oluştuğu sınır.
* **Koronanın 7 Olumsuz Etkisi:** (1) Aktif güç kaybı, (2) radyo/TV paraziti (elektromanyetik girişim), (3) akustik gürültü, (4) ozon ($\text{O}_3$) ve nitrik asit ($\text{HNO}_3$) kaynaklı kimyasal korozyon, (5) şebekede **3. harmonik** akımlar, (6) izolasyonun zamanla atlama/delinmeye gitmesi ve (7) $\text{SF}_6$ gazlı sistemlerde zehirli ayrışma gazları.

---

### 8.2. Peek Formülü, Yüzey Faktörü (m) ve Bağıl Hava Yoğunluğu (δ)

Havanın normal şartlardaki delinme tepe değeri $30\text{ kV/cm}$'in etkin karşılığı $E_0 = \dfrac{30}{\sqrt{2}} = \mathbf{21{,}2\text{ kV}_{\text{eff}}/\text{cm}}$'dir. **Peek ampirik görünür korona alan şiddeti** ($r$ [cm] cinsinden):

$$\mathbf{E_k = 21{,}2 \cdot m \cdot \delta \cdot \left(1 + \frac{0{,}301}{\sqrt{r \cdot \delta}}\right)}\ \left[\frac{\text{kV}_{\text{eff}}}{\text{cm}}\right], \qquad \delta = 0{,}386\cdot\frac{p\text{ [mmHg]}}{273 + T_{\text{hava}}[^\circ\text{C}]}$$

| İletken Yüzey Durumu | Yüzey Düzgünlük Faktörü ($m$) |
| :--- | :---: |
| Parlatılmış pürüzsüz iletken | $1{,}00$ |
| Düz ve yeni iletken | $0{,}98\text{ – }0{,}93$ |
| Uzun süre hava etkisinde kalmış düz iletken | $0{,}93\text{ – }0{,}88$ |
| Örgülü eski iletken | $0{,}88\text{ – }0{,}87$ |
| Örgülü yeni iletken | $0{,}87\text{ – }0{,}81$ |

* **Örgülü İletken Yarıçap Kuralı:** Çok telli örgülü bir iletkenin dış çapı (boşluklar dahil) verilmişse bazı problemlerde etkin yarıçap **$0{,}81 \times r$** ile düzeltilir; ancak *"ortalama yarıçap"* zaten verilmişse veya tek/som iletkense $0{,}81$ **kullanılmaz**.
* **Tek Fazlı ve Üç Fazlı Hatlar İçin $U_k$ ve $U_0$ Denklemleri (Temel Ders Tanımı):**
  * **1-fazlı hat:** $U_k = 2\cdot 21{,}2\cdot m\cdot r\cdot\delta\left(1 + \dfrac{0{,}301}{\sqrt{r\delta}}\right)\ln\dfrac{a}{r}$, $\quad U_0 = 2\cdot 21{,}2\cdot m\cdot r\ln\dfrac{a}{r}$
  * **3-fazlı hat (faz-faz $\text{kV}_{\text{eff}}$):** $U_k = \sqrt{3}\cdot 21{,}2\cdot m\cdot r\cdot\delta\left(1 + \dfrac{0{,}301}{\sqrt{r\delta}}\right)\ln\dfrac{a}{r}$, $\quad U_0 = \sqrt{3}\cdot 21{,}2\cdot m\cdot r\ln\dfrac{a}{r}$

> [!NOTE]
> **Tanım Notu:** Ana ders slaytlarında ve çözümlü örneklerinde $U_0$ tanımı $\delta$ çarpanını dışarıda tutar; bu nedenle iki gerilim arasında doğrudan $\mathbf{U_k = U_0 \cdot \delta \cdot \left(1 + \dfrac{0{,}301}{\sqrt{r\delta}}\right)}$ bağıntısı kullanılır. (Peterson kayıp formülünde ise $\delta^{2/3}$ ve iletken yüzey sıcaklığı ayrıca devreye girer.)

---

### 8.3. Koronayı Azaltma Yöntemleri ve Demet İletkenler

Korona gerilimini yükseltmek için iletken yüzeyindeki $E_{\max}$ düşürülmelidir: (1) fazlar arası mesafe $a$'yı büyütmek (sınırlı etki), (2) daha büyük yarıçaplı veya **içi boş iletken** kullanmak, (3) **demet iletken** kullanmak ($220\text{ kV} \to 2$'li, $345\text{–}380\text{ kV} \to 3$'lü, $500\text{ kV} \to 4$'lü; alt iletken aralığı $d \approx 20\text{–}40\text{ cm}$). Demet iletken ayrıca hattın karakteristik empedansını ($Z_c = \sqrt{L/C}$) düşürerek enerji iletim kapasitesini artırır.

| Demet Sayısı ($n$) | Alt İletken Düzeni | Doğru Geometrik Ortalama Yarıçap ($\text{GMR}$) | Demet Sabiti ($A$) |
| :---: | :--- | :--- | :---: |
| **$n = 2$** | Doğrusal (aralık $d$) | $\text{GMR} = \sqrt{r \cdot d}$ | $1{,}00$ |
| **$n = 3$** | Eşkenar üçgen (kenar $d$) | $\text{GMR} = \sqrt[3]{r \cdot d^2}$ | $1{,}73$ |
| **$n = 4$** | Kare (kenar $d$, köşegen $d\sqrt{2}$) | $\text{GMR} = 1{,}09\,\sqrt[4]{r \cdot d^3}$ | $2{,}12$ |

> [!CAUTION]
> **Yaygın Yazım Hatası Uyarısı:** Bazı el yazısı notlarda 3'lü demet için yanlışlıkla $(d\cdot r^2)^{1/3}$ yazılabilmektedir! Eşkenar üçgen geometride her iletkenin diğer iki iletkene uzaklığı $d$, kendi yarıçapı $r$ olduğundan doğru ifade **$\text{GMR} = \sqrt[3]{r \cdot d^2}$** biçimindedir.

* **Demet İletkenli Hatlarda Görünür Korona Gerilimi ($\text{kV}_{\text{eff}}$):**
  * **1-fazlı demet:** $U_k = \dfrac{2 n r d}{d + A\cdot 2r}\cdot E_0\cdot m\cdot\delta\left(1 + \dfrac{0{,}301}{\sqrt{r\delta}}\right)\ln\dfrac{2h}{\text{GMR}}$
  * **3-fazlı demet:** $U_k = \dfrac{\sqrt{3}\, n r d}{d + A\cdot 2r}\cdot E_0\cdot m\cdot\delta\left(1 + \dfrac{0{,}301}{\sqrt{r\delta}}\right)\ln\dfrac{a}{\text{GMR}}$

![Korona I-U Karakteristiği, Peek ve Demet İletken GMR Bağıntıları](images/b8_korona_peek_demet.svg)

```mermaid
flowchart LR
    K1["Adım 1 — p ve T_hava ile δ hesapla"] --> K2["Adım 2 — Tek / Demet için U_k ve U_0 bul"]
    K2 --> K3{"U_işletme &gt; U_0 mı?"}
    K3 -- "Hayır" --> K4["Korona Kaybı Yok: P_k = 0"]
    K3 -- "Evet" --> K5["Adım 3 — Peek veya Peterson ile P_k hesapla"]
    K5 --> K6["Adım 4 — P_k yüksekse r büyüt veya Demet İletkene geç"]
```

---

### 8.4. Korona Güç Kaybı Hesabı (Peek ve Peterson)

* **Peek Kayıp Formülü:** Tipik iyi hava kayıpları $500\text{ kV}$'ta $0{,}3\text{–}1{,}7\text{ kW/(faz}\cdot\text{km)}$ iken yağışlı havalarda **$\ge 10$ kat** artar.
  * **1-fazlı (faz başına, faz-nötr $U_f, U_{f0}$):**
    $$P_{fk} = \frac{241}{\delta}(f + 25)\sqrt{\frac{r}{a}}\cdot 10^{-5}\cdot(U_f - U_{f0})^2\ \left[\frac{\text{kW}}{\text{km}\cdot\text{faz}}\right]$$
  * **3-fazlı toplam (faz-faz $U, U_0$):** *(3 ile çarpımda $3(U_f - U_{f0})^2 = (U - U_0)^2$ olduğundan)*
    $$P_k = \frac{241}{\delta}(f + 25)\sqrt{\frac{r}{a}}\cdot 10^{-5}\cdot(U - U_0)^2\ \left[\frac{\text{kW}}{\text{km}}\right], \qquad P_T = P_k \cdot l\ \text{[kW]}$$
  * **Eşdeğer korona direnci:** $P_k = \dfrac{(U - U_0)^2}{R_k} \implies R_k = \dfrac{\delta}{241(f + 25)}\sqrt{\dfrac{a}{r}}\cdot 10^5\ [\text{k}\Omega/\text{km}]$.
* **Peterson Kayıp Formülü (3-fazlı, özellikle yağışlı havalarda başarılı):**
  $$P_k = F\cdot\frac{2{,}1\times 10^{-5}\,f\,U^2}{\left(\ln\frac{a}{r}\right)^2}\ \left[\frac{\text{kW}}{\text{km}}\right], \qquad U_0 = \sqrt{3}\,E_0\,m\,\delta^{2/3}\,r\ln\frac{a}{r}$$
  Burada $\delta$ hesabında **iletken yüzey sıcaklığı** kullanılır ve $F$ katsayısı $U/U_0$ oranına bağlı grafikten okunur.

---

### 8.5. Korona Çözümlü Uygulama Örnekleri

#### 📌 Uygulama Örneği 8.1: 400 kV, 200 km Tek İletkenli Hatta Korona Kaybı

3-fazlı, $U = 400\text{ kV}$, $l = 200\text{ km}$, $r = 16\text{ mm} = 1{,}6\text{ cm}$, $m = 0{,}98$, $a = 12\text{ m} = 1200\text{ cm}$, $p = 650\text{ mmHg}$, $T_{\text{hava}} = 25^\circ\text{C}$, $f = 50\text{ Hz}$ hattında (a) $U_k$ ve $U_0$'ı, (b) Peek korona kaybını hesaplayınız.

**Çözüm:**

* **(a)** $\delta = 0{,}386\cdot\dfrac{650}{273 + 25} = \mathbf{0{,}84}$.
  $$U_k = \sqrt{3}\times 21{,}2\times 0{,}98\times 1{,}6\times 0{,}84\left(1 + \frac{0{,}301}{\sqrt{1{,}6\times 0{,}84}}\right)\ln\frac{1200}{1{,}6} = \mathbf{403{,}3\text{ kV}_{\text{eff}}}$$
  $$U_0 = \frac{U_k}{\delta\left(1 + \frac{0{,}301}{\sqrt{r\delta}}\right)} = \mathbf{381{,}16\text{ kV}_{\text{eff}}}$$
* **(b)** $U = 400\text{ kV} > U_0 = 381{,}16\text{ kV}$ olduğu için korona kaybı **oluşur**:
  $$P_k = \frac{241}{0{,}84}(50 + 25)\sqrt{\frac{1{,}6}{1200}}\times 10^{-5}\times (400 - 381{,}16)^2 = \mathbf{2{,}8\text{ kW/km}}$$
  $$P_T = 2{,}8 \times 200 = \mathbf{560\text{ kW}}$$

#### 📌 Uygulama Örneği 8.2: 400 kV Hattın 4'lü Demet İletkene Dönüştürülmesi

3-fazlı, $U = 400\text{ kV}$, $l = 300\text{ km}$, $r = 1{,}4\text{ cm}$ ($28\text{ mm}$ çap), $p = 750\text{ mmHg}$, $T_{\text{hava}} = 20^\circ\text{C}$, $a = 1200\text{ cm}$, $m = 0{,}98$, $f = 50\text{ Hz}$. Tek iletkende $U_0 = 284\text{ kV}$, $U_k = 360\text{ kV}$ ve $P_T = 22{,}7\text{ MW}$ kayıp varken, hat aynı çaplı **$n = 4$**, $d = 24{,}5\text{ cm}$ ($A = 2{,}12$) demet iletkene çevriliyor. Yeni $U_k, U_0$ ve kayıp azalmasını bulunuz.

**Çözüm:**

$$\delta = 0{,}386\cdot\frac{750}{273 + 20} = \mathbf{0{,}988}, \qquad \text{GMR} = 1{,}09\,\sqrt[4]{1{,}4\times 24{,}5^3} = \mathbf{13{,}057\text{ cm}}$$
$$U_k = \frac{\sqrt{3}\times 4\times 1{,}4\times 24{,}5}{24{,}5 + 2{,}12\times 2\times 1{,}4}\times 21{,}2\times 0{,}98\times 0{,}988\left(1 + \frac{0{,}301}{\sqrt{1{,}4\times 0{,}988}}\right)\ln\frac{1200}{13{,}057} = \mathbf{909{,}87\text{ kV}_{\text{eff}}}$$
$$U_0 = \frac{909{,}87}{0{,}988\left(1 + \frac{0{,}301}{\sqrt{1{,}4\times 0{,}988}}\right)} = \mathbf{733{,}17\text{ kV}_{\text{eff}}}$$
$U_0 = 733{,}17\text{ kV} > U_{\text{işletme}} = 400\text{ kV}$ olduğundan **$P_k = 0$** (**$\%100$ kayıp azalması!**). *(Normal tasarımda demet alt iletken yarıçapı tek iletkene göre küçültülerek optimum maliyet yakalanır.)*

---

<!-- TOPIC_DIVIDER: 5 | 📚 | EK BÜTÜNLEME, HIZLI BAŞVURU VE ÇALIŞMA SETİ | Bölüm 9–11 • İzolatörler, Dielektrik Kayıplar, Aşırı Gerilimler, Master Formül Tablosu -->

## Bölüm 9: Ek Arşiv Bütünleme — İzolatörler, Dielektrik Kayıplar, Aşırı Gerilimler ve YG Ölçme

<!-- LMS_EXTRA_START: Bölüm 9 — Ek Arşiv Bütünleme Üniteleri -->

> [!EXTRA]
> **Kaynak Notu:** Bu bölümün tamamı ana 14 derslik slayt setinin ötesinde, **ek ders arşivi ve başvuru kaynaklarında** yer alan yüksek gerilim konularını genel kültür ve teknik bütünlük amacıyla özetler.

### 9.1. YG İzolatörleri ve Zincir İzolatörde Gerilim Dağılımı

* **Malzeme kıyaslaması:** **Porselen** (sırlı, $E_d \approx 55\text{–}70\text{ kV/cm}$), **Cam** (saydam olduğu için çatlak kolay görülür, $E_d \approx 140\text{–}150\text{ kV/cm}$, termik genleşme düşük ancak nem yoğunlaşması/kirlilik hassas), **Epoksi reçine / Silikon** (hafif ve kirlenmeye dayanıklı).
* **Kullanım yerine göre:** Dahili tip, harici tip ve **ağır şartlar / sis tipi** (kirli, tozlu, deniz/sanayi yakınındaki bölgelerde uzun kaçak yollu etek yapısı).
* **Zincir izolatörde gerilim dağılımı:** Her elemanın öz kapasitesi ($C$) yanında toprak/direğe olan kaçak kapasitesi ($C_e$) bulunduğu için gerilim elemanlara **eşit dağılmaz**; en büyük zorlanma **iletkene en yakın** elemandadır. Zincir verimi $\eta_{\text{zincir}} = \dfrac{U}{n\cdot U_n}$ olarak tanımlanır ve **ark koruma çemberi (grading ring)** eklenerek iletken–eleman kapasiteleri ($C_x$) ile dağılım homojenleştirilir.

### 9.2. Dielektrik Kayıpları (tan δ) ve Schering Köprüsü

İdeal olmayan bir yalıtkanın paralel/seri $R$–$C$ eşdeğer devresinde akım, ideal kapasitif akımdan bir **kayıp açısı $\delta$** kadar sapar:

$$\tan\delta = \frac{I_R}{I_C} = \frac{1}{\omega C_x R_x}, \qquad P = \omega C U^2 \tan\delta = 2\pi f C U^2 \tan\delta, \qquad \varepsilon^* = \varepsilon' - j\varepsilon'' \;\;(\varepsilon'' = \varepsilon'\tan\delta)$$

Yüksek gerilim yalıtkanlarının kapasite ve $\tan\delta$ değerleri **Schering Köprüsü** ile (etalon kondansatör $C_2$, ayarlı $R_3$, paralel $R_4$–$C_4$ ve sıfır aleti) ölçülür. Denge durumunda:

$$\tan\delta_x = \omega R_4 C_4, \qquad C_x = \frac{R_4 C_2}{R_3(1 + \omega^2 R_4^2 C_4^2)}$$

### 9.3. Aşırı Gerilimler, Yıldırım Koruması, Parafudrlar ve Darbe Üretimi

* **Aşırı gerilim kaynakları:** Hat arızaları, anahtarlama (açma-kapama) ve atmosferik olaylar (**yıldırım**).
* **Dalga empedansı ve doğal güç (SIL):** $Z_c = \sqrt{L'/C'}$, yayılma hızı $v = 1/\sqrt{L'C'} \approx 3\times 10^8\text{ m/s}$, doğal güç $P_{\text{SIL}} = U^2 / Z_c$.
* **Koruma teli:** Havai hatlarda tipik koruma açısı **$\alpha \le 30^\circ$**. Faz iletkenine düşen yıldırımda yaklaşık $V = \frac{1}{2} I Z_0$ aşırı gerilimi doğar; direk tepesine düşmede topraklama direnci $R_d$ düşük tutulmazsa **geri atlama (back-flashover)** olur.
* **Parafudrlar:** Boynuzlu, valf tipi (SiC) veya metal oksit (ZnO) non-lineer dirençli yapılar; korunan teçhizatın **en yakınına** bağlanır ve açma gerilimi teçhizatın delinme geriliminden küçük seçilir.
* **Darbe gerilimi üretimi (Marx üreteci):** Kondansatörler paralel şarj edilip atlama aralıklarıyla aynı anda seri boşaltılarak $n \cdot U_m$ düzeyinde yüksek yıldırım/anahtarlama darbe gerilimi üretilir.

### 9.4. Küresel Ölçü Elektrotları ile YG Tepe Değeri Ölçümü

Alternatif, DC ($\pm$) ve darbe gerilimlerinin **tepe değeri** standart ölçü küreleriyle ölçülür. Kaba boyut kuralı $D\text{ [mm]} \approx U_{\max}\text{ [kV]}$ (ör. $25\text{ cm}$ küre $\approx 250\text{ kV}$). Devreye seri **ön direnç** (atlama akımını ve küre aşınmasını sınırlar, rezonansı önler) konur. **$U \le 50\text{ kV}$ ve $D \le 12{,}5\text{ cm}$** için istatistiksel dağılımı azaltmak adına mor ötesi (UV) aydınlatma uygulanır; standart $20^\circ\text{C},\; 760\text{ mmHg}$ tablolarından okunan değer $U = U_0 \cdot \delta$ ile düzeltilir.

<!-- LMS_EXTRA_END: Bölüm 9 Bitti -->

---

## Bölüm 10: Hızlı Başvuru Formül ve Kavram Özeti

### 10.1. Üç Temel Elektrot Sisteminin Master Karşılaştırması

| Büyüklük | Düzlemsel ($0 \le x \le a$) | Eş Merkezli Küresel ($r_1 \le r \le r_2$) | Eş Eksenli Silindirsel ($r_1 \le r \le r_2$) |
| :--- | :--- | :--- | :--- |
| **1B Laplace** | $\dfrac{d^2V}{dx^2} = 0$ | $\dfrac{d^2V}{dr^2} + \dfrac{2}{r}\dfrac{dV}{dr} = 0$ | $\dfrac{d^2V}{dr^2} + \dfrac{1}{r}\dfrac{dV}{dr} = 0$ |
| **Potansiyel $V$** | $\dfrac{U}{a}\,x$ | $U\dfrac{r_1}{r_2-r_1}\left(\dfrac{r_2}{r} - 1\right)$ | $\dfrac{U}{\ln(r_2/r_1)}\ln\dfrac{r_2}{r}$ |
| **Elektrik Alan $E$** | $\dfrac{U}{a}$ (sabit) | $U\dfrac{r_1 r_2}{r_2 - r_1}\cdot\dfrac{1}{r^2}$ | $\dfrac{U}{\ln(r_2/r_1)}\cdot\dfrac{1}{r}$ |
| **$E_{\max}$ (iç yüzey)** | $\dfrac{U}{a}$ | $\dfrac{U}{r_2 - r_1}\cdot\dfrac{r_2}{r_1}$ | $\dfrac{U}{r_1\ln(r_2/r_1)}$ |
| **Kapasite $C$** | $\varepsilon\dfrac{S}{a}$ | $4\pi\varepsilon\dfrac{r_1 r_2}{r_2 - r_1}$ | $\dfrac{2\pi\varepsilon l}{\ln(r_2/r_1)}$ |
| **Karakteristik $p = r_2/r_1$** | $p = 1$ | $p = r_2/r_1$ | $p = r_2/r_1$ |
| **Yararlanma $\eta = \alpha/a$** | $1$ | $\dfrac{1}{p} = \dfrac{r_1}{r_2}$ | $\dfrac{\ln p}{p - 1}$ |
| **Elektriksel Optimum** | Daima düzgün | $r_1/r_2 = 0{,}5\;(p=2,\;\eta=0{,}50)$ | $r_1/r_2 = 1/e\;(p=2{,}718,\;\eta=0{,}582)$ |
| **Ekonomik Optimum** | — | $p \cong 1{,}8$ (kesin $1{,}839$) | $p \cong 2{,}21$ |

### 10.2. Çok Tabakalı, Düzgün Zorlanmalı ve Yaklaşık Formüller

| Sistem / Kural | Ana Formül |
| :--- | :--- |
| **Seri düzlemsel ($S$ sabit)** | $A = \sum \frac{a_k}{\varepsilon_k},\quad C = \frac{S}{A},\quad U_k = \frac{a_k}{\varepsilon_k}\frac{U}{A},\quad E_k = \frac{1}{\varepsilon_k}\frac{U}{A},\quad U_{\max} = \min_k(E_{dk}\varepsilon_k)A$ |
| **Paralel düzlemsel** | $C = \frac{\varepsilon_1 S_1 + \varepsilon_2 S_2}{a},\quad E_1 = E_2 = \frac{U}{a}$ (arayüzde yüzeysel deşarj $10\text{–}15\text{ kV/cm}$) |
| **Seri silindirsel** | $A = \sum \frac{1}{\varepsilon_i}\ln\frac{r_{i+1}}{r_i},\quad C = \frac{2\pi l}{A},\quad E_{i,\max} = \frac{U}{\varepsilon_i r_i A},\quad U_{\max} = \min_i(E_{di}\varepsilon_i r_i)A$ |
| **2 tabakalı silindirsel opt. $r_1$** | $r_{1,\text{opt}} = \frac{r_2}{e}\left(\frac{R}{r_2}\right)^{\varepsilon_1/\varepsilon_2}$ |
| **Düzgün zorlanma (genel)** | $\varepsilon_1 l_1 r_1 = \varepsilon_2 l_2 r_2 = \dots = \varepsilon_n l_n r_n$ (Kablo: $\varepsilon_i r_i = \text{sabit}$; Buşing: $l_i r_i = \text{sabit}$) |
| **Yaklaşık $E_{\max}$** | Küre–düzlem: $k\frac{U}{a}\frac{r+a}{r}$ · Küre–küre: $k\frac{U}{a}\frac{r+a/2}{r}$ · Sil–düzlem: $k\frac{U}{r\ln((r+a)/r)}$ · Sil–sil: $k\frac{U/2}{r\ln((r+a/2)/r)}$ |

### 10.3. Deşarj ve Korona Özet Tablosu

| Konu | Ana Bağıntı / Sabit |
| :--- | :--- |
| **Townsend & Paschen** | $\alpha = A p e^{-Bp/E}$, $\;\gamma(e^{\alpha a}-1)=1$, $\;U_d = \frac{Bpa}{\ln[Apa/\ln(1+1/\gamma)]}$ ($A=14{,}6$, $B=365$, $\gamma\approx 1/500$) |
| **Hava ampirik & $\delta$** | $U_d = 6{,}72\sqrt{pa} + 24{,}36\,pa$, $\;\delta = 0{,}386\frac{p\text{ [mmHg]}}{273 + T[^\circ\text{C}]}$, $\;U_d(\delta)=\delta U_d$ |
| **Peek korona alanı** | $E_k = 21{,}2\,m\,\delta\left(1 + \frac{0{,}301}{\sqrt{r\delta}}\right)\text{ kV}_{\text{eff}}/\text{cm}$ ($r$ [cm]) |
| **Korona gerilimleri** | 1~: katsayı $2$; 3~: katsayı $\sqrt{3}$; $U_k = U_0\delta(1 + 0{,}301/\sqrt{r\delta})$ |
| **Demet GMR** | $n=2:\sqrt{rd}$ · $n=3:\sqrt[3]{r d^2}$ · $n=4:1{,}09\sqrt[4]{r d^3}$ ($A$: $1,\; 1{,}73,\; 2{,}12$) |
| **Peek 3~ kaybı** | $P_k = \frac{241}{\delta}(f+25)\sqrt{\frac{r}{a}}\cdot 10^{-5}\cdot(U - U_0)^2\ \text{kW/km}$ |

### 10.4. Temel Sabitler ve Kritik Kontrol Listesi

* $\varepsilon_0 = 8{,}854\times 10^{-12}\text{ F/m}$ (kapasite $C$ hesabında $l$, $a$, $S$, $r$ **metre** cinsinden girilir; $E$ hesabında $U$ [kV] ve uzunluk [cm] kullanılırsa doğrudan `kV/cm` çıkar).
* **Ezber yerine türetim:** Açık hesap sorularında temel formülü doğrudan yazmak yerine 1B Laplace denkleminden ($\nabla^2 V = 0$) sınır koşullarıyla türetmek tam puan için esastır.
* **Sık yapılan tuzaklar:** (1) Tabakalı düzlemsel sistemde $S_1 \neq S_2$ verilirse $A$ kısayolunu değil $C_i$'leri kullan! (2) Düzlemsel ve küresel $V(r), E(r)$ grafik şekillerini net çiz! (3) Örgülü iletkende dış çap verilirse $0{,}81r$ kuralını kontrol et! (4) 3'lü demet GMR ifadesi $(d\cdot r^2)^{1/3}$ **değil**, **$\sqrt[3]{r\cdot d^2}$**! (5) $\text{SF}_6$ vs vakumlu kesici farklarını ve Buchholz rölesi / basınç kontrol valfi / trafo yağı görevlerini eksiksiz özetle!

---

## Bölüm 11: Çalışma Soruları ve Uygulama Seti

> [!NOTE]
> **2. Aşama Yer Tutucusu:** Bu bölüm, çıkmış sınav soruları, ayrıntılı adım adım çözümleri ve sınav odaklı ek uygulama seti için ayrılmıştır. Konu anlatımı ve Hızlı Başvuru Özeti tamamlandıktan sonra 2. aşamada bu bölüme eklenecektir.
