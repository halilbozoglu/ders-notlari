# 🌩️ YÜKSEK GERİLİM TEKNİĞİ — EKSİKSİZ KONU ANLATIMLI DERS NOTU

> [!IMPORTANT]
> **📌 Kapsam ve İçerik Notu:**
> * Bu çalışma notu; yüksek gerilim temellerinden ve güç sistemi ekipmanlarından başlayarak koordinat sistemleri, temel elektrostatik denklemler, düzlemsel / küresel / silindirsel elektrot sistemleri, çok tabakalı yapılar, düzgün zorlanmalı kablolar, kondansatörlü geçit izolatörleri, maksimum elektrik alanın yaklaşık hesabı ve Schwaiger yararlanma faktörü, elektriksel deşarj olayları (Townsend, Paschen, kanal/streamer teorisi, SF₆ ve vakum) ile korona deşarjına kadar **Yüksek Gerilim Tekniği (YGT)** müfredatının tüm konularını sıfırdan anlaşılır biçimde kapsayan eksiksiz konu anlatımı ve çözümlü örnek rehberidir.
> * İçerik; **teorik konu anlatımlarını**, **fiziksel yorumları**, **matematiksel türetimleri**, **karşılaştırma tablolarını**, **ders içi çözümlü uygulama örneklerini (`📌 Uygulama Örneği`)**, **Hızlı Başvuru Formül ve Kavram Özeti** bölümünü ve **Bölüm 11'de** sınav stratejisi, 22 tam çözümlü problem (`17` temel konu problemi + `5` ileri düzey problem ve türetim uygulaması) ile 17 sözel/kavramsal sorudan oluşan eksiksiz **Çalışma Soruları ve Uygulama Seti**'ni kapsar.
> * **📚 Ek Kaynak / Bütünleme** çerçevesiyle işaretlenen bölüm, konu ve açıklamalar; temel müfredat akışını **ek başvuru kaynaklarıyla** bütünleştirmek amacıyla derlenmiştir. **Önemli:** Bu çerçeve, ilgili içeriğin *"kapsam dışı"* olduğu anlamına **gelmez**; özellikle transformatör koruma donanımları (Buchholz rölesi, basınç kontrol valfi, transformatör yağı), yaklaşma mesafeleri, içi boş kablo, kanal (streamer) boşalması, polarite etkisi ve ek konular sınavlarda ve uygulamada sık karşılaşılan kritik kavramsal ayrıntıları kapsar.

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
9. [Bölüm 9: Ek Konular — İzolatörler, Dielektrik Kayıplar, Aşırı Gerilimler ve YG Ölçme](#bölüm-9-ek-konular-izolatörler-dielektrik-kayıplar-aşırı-gerilimler-ve-yg-ölçme)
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

**Basit Çözüm:**

* **(a) $220\text{ V}$:** $I = 22\,000/220 = \mathbf{100\text{ A}}$, $\Delta V = 100\times 2 = \mathbf{200\text{ V}}$, $U_2 = 220 - 200 = \mathbf{20\text{ V}}$, $P_{\text{kayıp}} = 100^2\times 2 = \mathbf{20\,000\text{ W}}$.
* **(b) $22\,000\text{ V}$:** $I = 22\,000/22\,000 = \mathbf{1\text{ A}}$, $\Delta V = 1\times 2 = \mathbf{2\text{ V}}$, $U_2 = 22\,000 - 2 = \mathbf{21\,998\text{ V}}$ ($\to \mathbf{219{,}98\text{ V}}$), $P_{\text{kayıp}} = 1^2\times 2 = \mathbf{2\text{ W}}$.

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
> **Kaynak Notu:** Aşağıdaki yaklaşma (emniyet) mesafeleri tablosu **ek başvuru kaynaklarından** bütünleme amacıyla eklenmiştir.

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
| **Soğutma Sınıfları** | Transformatör kayıp ısısını uzaklaştırır | `ONAN` (doğal yağ–doğal hava), `ONAF` (doğal yağ–cebrî hava/fan), `OFAF` (pompalı yağ–fan), `OFWF` (pompalı yağ–su). |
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
> **Kaynak Notu:** Aşağıdaki yağlı güç transformatörü koruma/yalıtım donanımlarının görev özeti temel konuyu bütünlemek amacıyla **ek kaynaklardan** eklenmiştir. Bu dört elemanın görevleri kavramsal olarak doğrudan sorulabilmektedir.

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
  * **Rotasyonel** (vektör → vektör):
    $$\nabla\times\vec{A} = \left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z}\right)\vec{a}_x + \left(\frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x}\right)\vec{a}_y + \left(\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)\vec{a}_z$$
  * **Laplasyen:** $\nabla^2 V = \nabla\cdot(\nabla V)$.

#### 📌 Uygulama Örneği 1.2: Vektör Alanının Diverjansının Hesaplanması

Aşağıdaki vektör alanı için $\operatorname{div}(\vec{A}) = \nabla\cdot\vec{A}$ ifadesini bulunuz:
$$\vec{A} = (x^3 y^2 \sin x)\vec{a}_x - (e^y \sin x)\vec{a}_y + (x\ln z)\vec{a}_z$$

**Basit Çözüm:**

$$\nabla\cdot\vec{A} = \frac{\partial A_x}{\partial x} + \frac{\partial A_y}{\partial y} + \frac{\partial A_z}{\partial z} = \mathbf{3x^2 y^2 \sin x + x^3 y^2 \cos x - e^y \sin x + \frac{x}{z}}$$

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

**Basit Çözüm:**

$$E_{d1} = \frac{20}{0{,}2} = \mathbf{100\text{ kV/cm}}, \qquad E_{d2} = \frac{15}{0{,}1} = \mathbf{150\text{ kV/cm}}$$
**Sonuç:** **Doğru değildir** (farklı kalınlıklarda $E_d$ doğrusal ölçeklenmez).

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

**Basit Çözüm:**

$$\begin{aligned}
C &= \varepsilon_0 \varepsilon_r \frac{S}{a} = 8{,}854\times 10^{-12}\cdot\frac{4\times 10^{-4}}{2\times 10^{-3}} = \mathbf{1{,}7708\text{ pF}} \\
Q &= C U = 1{,}7708\times 10^{-12}\cdot 5\times 10^3 = \mathbf{8{,}854\text{ nC}} \\
E &= \frac{U}{a} = \frac{5}{0{,}2} = \mathbf{25\text{ kV/cm}}, \quad D = \sigma = \varepsilon_0 E = \mathbf{2{,}2135\times 10^{-5}\text{ C/m}^2} \\
U_d &= E_d a = 30\times 0{,}2 = \mathbf{6\text{ kV}}
\end{aligned}$$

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

**Basit Çözüm:**

$$\begin{aligned}
V(x) &= \frac{150}{3}\,x = \mathbf{50x\text{ [kV]}}, \qquad E(x) = \frac{150}{3} = \mathbf{50\text{ kV/cm}} \\
C &= 8{,}854\times 10^{-12}\cdot 3\cdot\frac{0{,}02}{0{,}03} = \mathbf{17{,}71\text{ pF}}
\end{aligned}$$

**Çözüm:**

* Potansiyel: $V(x) = \dfrac{150}{3}\,x = \mathbf{50x\text{ [kV]}}$ ($x=0$'da $0$, $x=3\text{ cm}$'de $150\text{ kV}$).
* Elektrik alan: $E(x) = \dfrac{150}{3} = \mathbf{50\text{ kV/cm}}$ (tüm aralıkta sabit).
* Kapasite ($S = 0{,}1\times 0{,}2 = 0{,}02\text{ m}^2$, $a = 0{,}03\text{ m}$):
  $$C = 8{,}854\times 10^{-12}\times 3\times \frac{0{,}02}{0{,}03} = \mathbf{17{,}71\text{ pF}} \quad (\varepsilon_0 = 8{,}86\times 10^{-12}\text{ ile } 17{,}72\text{ pF})$$

---

### 2.2. Dielektrik Sınır Yüzeyinde Kırılma

<!-- LMS_EXTRA_START: Bölüm 2.2 — Dielektrik Sınır Yüzeyinde Kırılma (Ek Kaynak) -->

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

**Basit Çözüm:**

$$\begin{aligned}
\tan\alpha_2 &= \frac{3{,}7}{2{,}7}\tan 30^\circ = 0{,}7912 \implies \alpha_2 = \mathbf{38{,}4^\circ} \\
E_2 &= 250\sqrt{\sin^2 30^\circ + (2{,}7/3{,}7)^2\cos^2 30^\circ} = \mathbf{201{,}5\text{ kV/cm}}
\end{aligned}$$

**Çözüm:**

$$\tan\alpha_2 = \frac{\varepsilon_{r2}}{\varepsilon_{r1}}\tan\alpha_1 = \frac{3{,}7}{2{,}7}\tan 30^\circ = 0{,}7912 \implies \alpha_2 = \mathbf{38{,}4^\circ}$$
$$E_2 = 250\sqrt{\sin^2 30^\circ + \left(\frac{2{,}7}{3{,}7}\right)^2\cos^2 30^\circ} = 250\sqrt{0{,}25 + 0{,}3994} = \mathbf{201{,}5\text{ kV/cm}}$$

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

**Basit Çözüm:**

* **(a)** $A = 3/1 + 2/4 = 3{,}5 \implies E_1 = 100/(1\times 3{,}5) = \mathbf{28{,}57\text{ kV/cm}} < 30$, $E_2 = 100/(4\times 3{,}5) = \mathbf{7{,}14\text{ kV/cm}} < 100$ → **Sağlam.**
* **(b)** $A = 0{,}1/1 + 4{,}9/4 = 1{,}325 \implies E_1 = 100/1{,}325 = \mathbf{75{,}5\text{ kV/cm}} > E_{d1}$ (hava delinir), $E_2' = 100/4{,}9 = \mathbf{20{,}4\text{ kV/cm}} < 100$ → **Kısmi deşarj.**

**Çözüm:**

**(a) $a_1 = 3\text{ cm},\; a_2 = 2\text{ cm}$:**
$$A = \frac{3}{1} + \frac{2}{4} = 3{,}5$$
$$U_1 = \frac{3}{1}\cdot\frac{100}{3{,}5} = 85{,}71\text{ kV}, \qquad U_2 = 100 - 85{,}71 = 14{,}29\text{ kV}$$
$$E_1 = \frac{85{,}71}{3} = \mathbf{28{,}57\text{ kV/cm}} < 30, \qquad E_2 = \frac{14{,}29}{2} = \mathbf{7{,}14\text{ kV/cm}} < 100$$
Her iki tabaka sağlıklıdır; sistemde boşalma olmaz.

**(b) İnce hava tabakası $a_1 = 0{,}1\text{ cm},\; a_2 = 4{,}9\text{ cm}$:**
$$A = \frac{0{,}1}{1} + \frac{4{,}9}{4} = 1{,}325$$
$$U_1 = \frac{0{,}1}{1}\cdot\frac{100}{1{,}325} = 7{,}55\text{ kV}, \qquad U_2 = 92{,}45\text{ kV}$$
$$\begin{aligned} E_1 &= \frac{7{,}55}{0{,}1} = \mathbf{75{,}5\text{ kV/cm}} > E_{d1}\ (\text{bu kalınlıkta } \approx 45\text{ kV/cm}) \\ E_2 &= \frac{92{,}45}{4{,}9} = \mathbf{18{,}87\text{ kV/cm}} < 100 \end{aligned}$$
Hava tabakası **delinerek iletkenleşir**. Gerilimin tamamı pertinaksa biner:
$$E_2' = \frac{100}{4{,}9} = \mathbf{20{,}4\text{ kV/cm}} < 100\text{ kV/cm}$$
Başlangıçta **kısmi deşarj** oluşur (hemen tam delinme olmaz); ancak $\text{O}_3/\text{HNO}_3$ oluşumu uzun vadede pertinaksı yıpratarak delinmeye götürür.

#### 📌 Uygulama Örneği 2.5: Dört Tabakalı Seri Sistem ve Kısmi Deşarj Yeniden Analizi

$\varepsilon_1 = 2,\; \varepsilon_2 = 1,\; \varepsilon_3 = 3,\; \varepsilon_4 = 4$; kalınlıklar $a_1 = 1,\; a_2 = 2,\; a_3 = 1,\; a_4 = 4\text{ cm}$; delinme dayanımları $E_{d1} = 100,\; E_{d2} = 30,\; E_{d3} = 80,\; E_{d4} = 60\text{ kV/cm}$ ve $U = 200\text{ kV}$. Sistemi inceleyiniz.

**Basit Çözüm:**

* $A = 1/2 + 2/1 + 1/3 + 4/4 = 3{,}833 \implies E_1 = 26{,}1$, **$E_2 = \mathbf{52{,}18} > 30$** (T2 delinir), $E_3 = 17{,}4$, $E_4 = 13{,}04\text{ kV/cm}$.
* T2 kısa devre: $A' = 1/2 + 1/3 + 4/4 = 1{,}833 \implies E_1' = 54{,}55 < 100$, $E_3' = 36{,}37 < 80$, $E_4' = 27{,}28 < 60$ → **Kısmi deşarj.**

**Çözüm:**

1. **Adım 1 (4 tabaka):** $A = \dfrac{1}{2} + \dfrac{2}{1} + \dfrac{1}{3} + \dfrac{4}{4} = 3{,}833$.
   * $E_1 = \dfrac{200}{2\times 3{,}833} = 26{,}1\text{ kV/cm}$ ($U_1 = 26{,}1\text{ kV}$) $< 100$ (sağlam)
   * $E_2 = \dfrac{200}{1\times 3{,}833} = \mathbf{52{,}18\text{ kV/cm}}$ ($U_2 = 104{,}36\text{ kV}$) $> 30 \implies$ **2. tabaka delinir!**
   * $E_3 = \dfrac{200}{3\times 3{,}833} = 17{,}4\text{ kV/cm}$ ($U_3 = 17{,}4\text{ kV}$) $< 80$ (sağlam)
   * $E_4 = \dfrac{200}{4\times 3{,}833} = 13{,}04\text{ kV/cm}$ ($U_4 = 52{,}17\text{ kV}$) $< 60$ (sağlam)

2. **Adım 2 (kalan 3 tabaka — 2. tabaka kısa devre):** $A' = \dfrac{1}{2} + \dfrac{1}{3} + \dfrac{4}{4} = 1{,}833$.
   * $E_1' = \dfrac{200}{2\times 1{,}833} = 54{,}55\text{ kV/cm} < 100$, $E_3' = \dfrac{200}{3\times 1{,}833} = 36{,}37\text{ kV/cm} < 80$, $E_4' = \dfrac{200}{4\times 1{,}833} = 27{,}28\text{ kV/cm} < 60$.
   * **Sonuç:** Tam delinme gerçekleşmez; ancak 2. tabaka delindiği için sistem **kısmi deşarjla** (sağlıksız) çalışır.

#### 📌 Uygulama Örneği 2.6: 110 kV Güç Transformatörü 13 Tabakalı Ana Yalıtımı

$110\text{ kV}$, $50\text{ Hz}$ bir transformatörün AG–YG sargıları arasındaki 13 yalıtım tabakasına $U = 220\text{ kV}$ deney gerilimi uygulanıyor: yağlı kağıt ($\varepsilon_1 = 3{,}1$; $0{,}5\text{ mm} + 1{,}5\text{ mm} = 2\text{ mm}$), trafo yağı ($\varepsilon_2 = 2{,}2$; altı adet $5\text{ mm}$ kanal = $30\text{ mm}$) ve sert kağıt ($\varepsilon_3 = 4{,}2$; beş adet $2\text{ mm}$ bariyer = $10\text{ mm}$). Her malzemede $E$'yi ve tek bir $5\text{ mm}$ yağ kanalındaki gerilimi bulunuz.

**Basit Çözüm:**

$$\begin{aligned}
A &= \frac{0{,}2}{3{,}1} + \frac{3}{2{,}2} + \frac{1}{4{,}2} = 1{,}666 \\
E_1 &= \mathbf{42{,}6}, \quad E_2 = \mathbf{60{,}0}, \quad E_3 = \mathbf{31{,}4\text{ kV/cm}}, \quad U_{\text{kanal}} = 60\times 0{,}5 = \mathbf{30\text{ kV}}
\end{aligned}$$

**Çözüm:**

Aynı malzemeler birleştirilirse: $a_1 = 0{,}2\text{ cm}$, $a_2 = 3\text{ cm}$, $a_3 = 1\text{ cm}$.
$$A = \frac{0{,}2}{3{,}1} + \frac{3}{2{,}2} + \frac{1}{4{,}2} = 1{,}666$$
$$E_1 = \frac{220}{3{,}1\times 1{,}666} = \mathbf{42{,}6\text{ kV/cm}}, \quad E_2 = \frac{220}{2{,}2\times 1{,}666} = \mathbf{60{,}0\text{ kV/cm}}, \quad E_3 = \frac{220}{4{,}2\times 1{,}666} = \mathbf{31{,}4\text{ kV/cm}}$$
Tek bir $5\text{ mm}$ ($0{,}5\text{ cm}$) yağ kanalı üzerindeki gerilim: $U_{\text{kanal}} = E_2 \cdot 0{,}5 = 60 \times 0{,}5 = \mathbf{30\text{ kV}}$.

#### 📌 Uygulama Örneği 2.7: Ölçü Transformatöründe Optimum Tabaka Kalınlığı

Yağ kazanı ile YG sargısı arasında ($U = 110\text{ kV}$): (1) Porselen ($\varepsilon_1 = 5,\; a_1 = 1{,}5\text{ cm},\; E_{d1} = 250\text{ kV/cm}$), (2) Trafo yağı ($\varepsilon_2 = 2{,}2,\; a_2 = 2\text{ cm},\; E_{d2} = 150\text{ kV/cm}$), (3) Yağlı kağıt ($\varepsilon_3 = 3{,}1,\; a_3 = 1\text{ cm},\; E_{d3} = 200\text{ kV/cm}$). (a) $E_i$'leri, (b) hiçbir tabakanın delinmemesi için $U_{\max}$'ı, (c) porselen sabit kalıp kalan $3\text{ cm}$ yağ ($3-x$) ve yağlı kağıt ($x$) olarak paylaşılsa $U_{\max}$'ı maksimize eden $x$ değerini bulunuz.

**Basit Çözüm:**

* **(a)** $A = 1{,}5/5 + 2/2{,}2 + 1/3{,}1 = 1{,}5317 \implies E_1 = \mathbf{14{,}36}$, $E_2 = \mathbf{32{,}64}$, $E_3 = \mathbf{23{,}17\text{ kV/cm}}$.
* **(b)** $\min(E_{dk}\varepsilon_k) = 330$ (yağ) $\implies U_{\max} = 330\times 1{,}5317 = \mathbf{505{,}5\text{ kV}}$.
* **(c)** $A(x) = 1{,}6636 - 0{,}1320\,x$ ($0 \le x < 3\text{ cm}$) $\implies$ en büyük değer **$x = 0\text{ cm}$**: $U_{\max}(0) = 330\times 1{,}6636 = \mathbf{549\text{ kV}}$ *(yağ tamamen kaldırılırsa $x=3\text{ cm}$'de $U_{\max} = 620\times 1{,}2677 = \mathbf{786\text{ kV}}$)*.

**Çözüm:**

**(a)** $A = \dfrac{1{,}5}{5} + \dfrac{2}{2{,}2} + \dfrac{1}{3{,}1} = 1{,}5317 \approx 1{,}532$:
$$E_1 = \mathbf{14{,}36\text{ kV/cm}}, \qquad E_2 = \mathbf{32{,}64\text{ kV/cm}}, \qquad E_3 = \mathbf{23{,}17\text{ kV/cm}}$$

**(b)** En zayıf tabaka $E_{dk}\varepsilon_k$ çarpımı en küçük olandır:
$$E_{d1}\varepsilon_1 = 1250, \qquad E_{d2}\varepsilon_2 = \mathbf{330}\ (\text{en küçük!}), \qquad E_{d3}\varepsilon_3 = 620$$
$$U_{\max} = U_{d2} = 330 \times 1{,}5317 \approx \mathbf{505{,}5\text{ kV}} \quad (\text{yani } U < 505\text{ kV})$$

**(c)** $a_2 = 3 - x$, $a_3 = x$ yazılırsa (soğutma/yalıtım için yağ tabakasının bulunması koşuluyla $0 \le x < 3\text{ cm}$, $a_2 > 0$):
$$A(x) = \frac{1{,}5}{5} + \frac{3 - x}{2{,}2} + \frac{x}{3{,}1} = 1{,}6636 - 0{,}1320\,x$$
Sınırlayıcı tabaka hâlen yağ olduğundan $U_{\max}(x) = 330\,A(x)$ doğrusal **azalan** fonksiyondur; dolayısıyla bu aralıkta maksimum **$x = 0\text{ cm}$** (yalnızca trafo yağı) seçildiğinde elde edilir: $U_{\max}(0) = 330 \times 1{,}6636 = \mathbf{549\text{ kV}}$. *(Not: Eğer yağ tamamen kaldırılırsa $x = 3\text{ cm}$, $a_2 = 0$ olur ve sınırlayıcı tabaka yağlı kağıda ($620$) geçerek $U_{\max}(3) = 620 \times 1{,}2677 = \mathbf{786\text{ kV}}$'a sıçrar.)*

#### 📌 Uygulama Örneği 2.8: Üç Tabakalı Zincirleme Tam Delinme

$U = 250\text{ kV}$ altında; Tabaka 1 ($\varepsilon_1 = 8,\; a_1 = 0{,}5\text{ cm},\; E_{d1} = 90\text{ kV/cm}$), Tabaka 2 ($\varepsilon_2 = 3,\; a_2 = 0{,}8\text{ cm},\; E_{d2} = 260\text{ kV/cm}$), Tabaka 3 ($\varepsilon_3 = 1,\; a_3 = 0{,}2\text{ cm},\; E_{d3} = 30\text{ kV/cm}$) için (a) delinme sürecini ve (b) hiçbir tabakanın delinmemesi için $U_{\max}$'ı bulunuz.

**Basit Çözüm:**

* **(a)** $A = 0{,}5292 \implies E_3 = 472{,}44 > 30$ (T3 delinir) $\to A' = 0{,}3292 \implies E_1' = 94{,}94 > 90$ (T1 delinir) $\to E_2'' = 250/0{,}8 = 312{,}5 > 260$ (**TAM DELİNME**).
* **(b)** $U_{\max} = \min(E_{dk}\varepsilon_k)\cdot A = 30\times 0{,}5292 = \mathbf{15{,}88\text{ kV}}$.

**Çözüm:**

* **Adım 1:** $A = \dfrac{0{,}5}{8} + \dfrac{0{,}8}{3} + \dfrac{0{,}2}{1} = 0{,}5292$.
  $E_1 = 59{,}06\text{ kV/cm} < 90$, $E_2 = 157{,}48\text{ kV/cm} < 260$, **$E_3 = 472{,}44\text{ kV/cm} > 30$ → Tabaka 3 delinir!**
* **Adım 2:** $A' = \dfrac{0{,}5}{8} + \dfrac{0{,}8}{3} = 0{,}3292$.
  **$E_1' = \dfrac{250}{8\times 0{,}3292} = 94{,}94\text{ kV/cm} > 90$ → Tabaka 1 delinir!**, $E_2' = \dfrac{250}{3\times 0{,}3292} = 253{,}16\text{ kV/cm} < 260$.
* **Adım 3:** Kalan tek tabaka (Tabaka 2): **$E_2'' = \dfrac{250}{0{,}8} = 312{,}5\text{ kV/cm} > 260$ → Tabaka 2 delinir ⇒ TAM DELİNME!**
* **Güvenli sınır:** En küçük $E_{dk}\varepsilon_k = E_{d3}\varepsilon_3 = 30\times 1 = 30$ olduğundan ($U < 15{,}88\text{ kV}$):
  $$U_{\max} = 30 \times 0{,}5292 = \mathbf{15{,}88\text{ kV}}$$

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
  $$\begin{aligned} a &= r_2 - r_1, & \alpha &= \frac{U}{E_{\max}} = (r_2 - r_1)\frac{r_1}{r_2} \\ p &= \frac{r_1 + a}{r_1} = \frac{r_2}{r_1} = q, & \eta &= \frac{\alpha}{a} = \frac{r_1}{r_2} = \frac{1}{p} \end{aligned}$$

![Eş Merkezli Küresel Elektrot Sistemi: Kesit, V(r) ve E(r) Dağılımı](images/b3_kuresel_alan_potansiyel.svg)

#### 📌 Uygulama Örneği 3.1: Eş Merkezli Küresel Sistemin Temel Parametreleri

$r_1 = 3\text{ cm}$, $r_2 = 5\text{ cm}$, $U = 150\text{ kV}$ ve zeytinyağı ($\varepsilon_r = 3$) için $E_{\max}$, $E_{\min}$, $C$, $a$, $\alpha$, $p$, $q$ ve $\eta$ değerlerini hesaplayınız ($\varepsilon_0 = 8{,}86\times 10^{-12}\text{ F/m}$).

**Basit Çözüm:**

$$\begin{aligned}
E_{\max} &= \frac{150}{2}\cdot\frac{5}{3} = \mathbf{125\text{ kV/cm}}, \quad E_{\min} = \frac{150}{2}\cdot\frac{3}{5} = \mathbf{45\text{ kV/cm}} \\
C &= 4\pi(8{,}86\times 10^{-12})(3)\frac{0{,}03\cdot 0{,}05}{0{,}02} = \mathbf{25{,}05\text{ pF}} \\
a &= \mathbf{2\text{ cm}}, \quad \alpha = \mathbf{1{,}2\text{ cm}}, \quad p = q = \mathbf{1{,}67}, \quad \eta = \mathbf{0{,}60}
\end{aligned}$$

**Çözüm:**

$$E_{\max} = \frac{150}{5 - 3}\cdot\frac{5}{3} = \mathbf{125\text{ kV/cm}}, \qquad E_{\min} = \frac{150}{5 - 3}\cdot\frac{3}{5} = \mathbf{45\text{ kV/cm}}$$
$$C = 4\pi\cdot 8{,}86\times 10^{-12}\cdot 3\cdot\frac{0{,}03\times 0{,}05}{0{,}05 - 0{,}03} = \mathbf{25{,}05\text{ pF}}$$
$$a = 2\text{ cm}, \qquad \alpha = 2\cdot\frac{3}{5} = \mathbf{1{,}2\text{ cm}}, \qquad p = q = \frac{5}{3} = \mathbf{1{,}67}, \qquad \eta = \frac{3}{5} = \mathbf{0{,}60}$$

---

### 3.2. Delinme İncelenmesi ve Elektriksel En Elverişli Düzen (Durum 1: r₂ ve U Sabit)

Dış yarıçap $r_2$ ve gerilim $U$ sabit tutulup iç yarıçap $r_1$ değiştirilirse, $E_{\max}(r_1) = \dfrac{U r_2}{r_1(r_2 - r_1)}$ fonksiyonu hem $r_1 \to 0$'da (sivri nokta) hem de $r_1 \to r_2$'de (sıfır açıklık) sonsuza gider. Arada **minimum** yaptığı değer **elektriksel olarak en elverişli düzendir**:

$$\frac{dE_{\max}}{dr_1} = U r_2\cdot\frac{2r_1 - r_2}{r_1^2(r_2 - r_1)^2} = 0 \implies \mathbf{r_1 = \frac{r_2}{2}} \iff \mathbf{p = q = 2}, \quad \boldsymbol{\eta}\mathbf{ = 0{,}5}$$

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

**Basit Çözüm:**

* $(E_{\max})_{\min} = \dfrac{4\times 150}{8} = 75 < 100$; $r_{AB}^2 - 8r_{AB} + 12 = 0 \implies r_A = \mathbf{2\text{ cm}},\; r_B = \mathbf{6\text{ cm}}$.
* $r_1 = 1 < 2\text{ cm}$ → **I. Bölge (kısmi deşarj).**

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

**Basit Çözüm:**

* **(a)** $r_1 = 50/2 = \mathbf{25\text{ cm}}$.
* **(b)** $U_{d,\max} = 30\times 50/4 = \mathbf{375\text{ kV}}$.
* **(c)** $r_1^2 - 50r_1 + 500 = 0 \implies r_A = \mathbf{13{,}82\text{ cm}}$ ($\mathbf{0{,}276}$), $r_B = \mathbf{36{,}18\text{ cm}}$ ($\mathbf{0{,}724}$).

**Çözüm:**

* **(a)** $r_1 = r_2/2 = \mathbf{25\text{ cm}}$.
* **(b)** $U_{d,\max} = 30 \times (50 - 25) \times \dfrac{25}{50} = \mathbf{375\text{ kV}}$.
* **(c)** $30 = \dfrac{300}{50 - r_1}\cdot\dfrac{50}{r_1} \implies r_1^2 - 50r_1 + 500 = 0$:
  $$\begin{aligned} r_A &= \frac{50 - \sqrt{500}}{2} = \mathbf{13{,}82\text{ cm}}\ \left(\frac{r_A}{r_2} = \mathbf{0{,}276}\right) \\ r_B &= \frac{50 + \sqrt{500}}{2} = \mathbf{36{,}18\text{ cm}}\ \left(\frac{r_B}{r_2} = \mathbf{0{,}724}\right) \end{aligned}$$
  $300\text{ kV}$'ta yalnızca $0{,}276 < r_1/r_2 < 0{,}724$ aralığında sağlıklı çalışma mümkündür.

#### 📌 Uygulama Örneği 3.4: Delinme Gerilimi Eğrisi (r₁/r₂) Üzerinde Çok Aşamalı Yorum

Bir $U_d$–$(r_1/r_2)$ parabolü $U_1$ gerilimini $r_1/r_2 = 0{,}2$ (nokta II) ve $r_1/r_2 = 0{,}8$ (nokta III) noktalarında kesmektedir. (a) $E_d = 30\text{ kV/cm}$ ve $r_2 = 10\text{ cm}$ için $U_1$'i bulunuz. (b) Aynı yalıtkanda $r_1 = 0{,}3\text{ cm}$, $r_2 = 3\text{ cm}$ ve $U = 10\text{ kV}$ uygulanırsa ne olur?

**Basit Çözüm:**

* **(a)** $U_1 = 30\times (10 - 2)\times 0{,}2 = \mathbf{48\text{ kV}}$.
* **(b)** $U_d = 30\times 2{,}7\times 0{,}1 = \mathbf{8{,}1\text{ kV}} < 10 < U_{d,\max} = \mathbf{22{,}5\text{ kV}}$ ve $p = 10 > 2$ → **Kısmi deşarj.**

**Çözüm:**

* **(a)** Nokta II'de $r_1 = 0{,}2\times 10 = 2\text{ cm}$:
  $$U_1 = E_d(r_2 - r_1)\frac{r_1}{r_2} = 30 \times (10 - 2) \times 0{,}2 = \mathbf{48\text{ kV}}$$
  *(Kontrol — Nokta III: $r_1 = 8\text{ cm} \Rightarrow U_1 = 30 \times 2 \times 0{,}8 = 48\text{ kV}$.)*
* **(b)** $r_1 = 0{,}3\text{ cm},\; r_2 = 3\text{ cm}$ için:
  $$U_d = 30 \times (3 - 0{,}3) \times \frac{0{,}3}{3} = \mathbf{8{,}1\text{ kV}}, \qquad U_{d,\max} = \frac{30\times 3}{4} = \mathbf{22{,}5\text{ kV}}$$
  $8{,}1 < U = 10 < 22{,}5\text{ kV}$ ve $p = r_2/r_1 = 10 > 2$ ($r_1/r_2 = 0{,}1 < 0{,}5$) olduğundan **kısmi deşarj** oluşur.

#### 📌 Uygulama Örneği 3.5: Elektriksel (p = 2) vs Ekonomik (p = 1,8) Optimum Karşılaştırması

$E_d = 100\text{ kV/cm}$ ve $r_1 = 10\text{ cm}$ için elektriksel ve ekonomik optimum tasarımların $U_d$ ve yalıtkan hacmi (maliyet) yüzdelerini karşılaştırınız.

**Basit Çözüm:**

* **$p = 2$ ($r_2 = 20\text{ cm}$):** $U_d = \mathbf{500\text{ kV}}$, $V_{\text{el}} = \mathbf{29\,322\text{ cm}^3}$.
* **$p = 1{,}8$ ($r_2 = 18\text{ cm}$):** $U_d = \mathbf{444{,}4\text{ kV}}$, $V_{\text{ek}} = \mathbf{20\,240\text{ cm}^3}$.
* **Fark:** Hacim **$\approx \%31$ azalır**, $U_d$ **$\approx \%11{,}1$ düşer**.

**Çözüm:**

* **Elektriksel optimum ($p = 2$):** $r_2 = 20\text{ cm}$, $U_d = 100(20-10)\dfrac{10}{20} = \mathbf{500\text{ kV}}$, $V_{\text{el}} = \dfrac{4}{3}\pi(20^3 - 10^3) = \mathbf{29\,322\text{ cm}^3}$.
* **Ekonomik optimum ($p = 1{,}8$):** $r_2 = 18\text{ cm}$, $U_d = 100(18-10)\dfrac{10}{18} = \mathbf{444{,}4\text{ kV}}$, $V_{\text{ek}} = \dfrac{4}{3}\pi(18^3 - 10^3) = \mathbf{20\,240\text{ cm}^3}$.
* **Karşılaştırma (sabit $r_1 = 10\text{ cm}$ için):** Yalıtkan hacmi/maliyeti **$\approx \%31$ azalırken** ($\frac{29322-20240}{29322}$), delinme gerilimi **$\approx \%11{,}1$** düşer. *(Not: Aynı $U_d$ sabit tutulduğunda $p = 2$'den $p \approx 1{,}839$'a geçmek hacmi yalnızca $\approx \%1{,}85$ azaltır.)*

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
  $$\begin{aligned} a &= r_2 - r_1, & \alpha &= r_1\ln\frac{r_2}{r_1}, & p &= q = \frac{r_2}{r_1} \\ \eta &= \frac{\alpha}{a} = \frac{\ln p}{p - 1}, & U_d &= E_d\cdot r_1\ln\frac{r_2}{r_1} = E_d\,\eta\,a \end{aligned}$$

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
> **Kaynak Notu:** İçi boş iletken tasarımı temel konuyu bütünlemek amacıyla **ek kaynaklardan** eklenmiştir.

Yüksek gerilim kablolarında akım taşıma kesiti örneğin $S_{\text{akım}} = 350\text{ mm}^2$ iken, elektriksel delinme optimumu ($r_1 = U_d/E_d$) $S_{\text{opt}} = 803{,}8\text{ mm}^2$ gibi çok daha büyük bir dış iletken yarıçapı gerektirebilir. İletken içinde elektrik alan **sıfır** ($E = 0$) olduğundan, ortadaki fazla bakır yerine boşluk (yağ soğutma kanalı) bırakılarak **içi boş (hollow-core) kablo** üretilir; böylece hem delinme dayanımı sağlanır hem de bakır ağırlığı/maliyeti ve deri olayı kayıpları düşürülür.

<!-- LMS_EXTRA_END: Bölüm 4.2 Bitti -->

#### 📌 Uygulama Örneği 4.1: 240 mm² Elektriksel Optimum Kablo ve p = 3 Durumu

İletken kesiti $S = 240\text{ mm}^2$, $E_d = 200\text{ kV/cm}$ ve $\varepsilon_r = 6$ olan kablo için (a) elektriksel optimumda $r_1$, $r_2$, $U_d$ ve birim uzunluk kapasitesini ($C/l$); (b) aynı $r_1$ ile $p = 3$ yapıldığında $U_d$ aşılırsa ne olacağını belirleyiniz.

**Basit Çözüm:**

* **(a)** $r_1 = \sqrt{240/\pi} = \mathbf{0{,}874\text{ cm}}$, $r_2 = e r_1 = \mathbf{2{,}376\text{ cm}}$, $U_d = 200\times 0{,}874\times 1 = \mathbf{174{,}8\text{ kV}}$, $C/l = 2\pi\varepsilon_0(6)/1 = \mathbf{334\text{ pF/m}}$.
* **(b)** $r_1/r_2 = 1/3 = 0{,}333 < 0{,}368$ → **I. Bölge (kısmi deşarj).**

**Çözüm:**

* **(a)** $\pi r_1^2 = 240\text{ mm}^2 \implies r_1 = 8{,}74\text{ mm} = \mathbf{0{,}874\text{ cm}}$; $r_2 = e\cdot r_1 = \mathbf{2{,}376\text{ cm}}$.
  $$U_d = 200 \times 0{,}874 \times \ln e = \mathbf{174{,}8\text{ kV}}, \qquad \frac{C}{l} = \frac{2\pi\times 8{,}854\times 10^{-12}\times 6}{\ln e} = \mathbf{334\text{ pF/m}}$$
* **(b)** $p = 3 > e$ yani $r_1/r_2 = 0{,}333 < 1/e = 0{,}368$ olduğundan nokta **I. Bölgededir**; $U_d$ aşılırsa **kısmi deşarj** oluşur.

#### 📌 Uygulama Örneği 4.2: Silindirsel Sistemde Elektriksel vs Ekonomik Optimum

$E_d = 100\text{ kV/cm}$, $l = 100\text{ m}$ ($10\,000\text{ cm}$) ve $r_1 = 10\text{ cm}$ için $p = 2{,}718$ (elektriksel) ve $p = 2{,}21$ (ekonomik) tasarımlarını karşılaştırınız.

**Basit Çözüm:**

* **$p = 2{,}718$ ($r_2 = 27{,}18\text{ cm}$):** $U_d = \mathbf{1000\text{ kV}}$, $V = \mathbf{20{,}07\times 10^6\text{ cm}^3}$.
* **$p = 2{,}21$ ($r_2 = 22{,}1\text{ cm}$):** $U_d = \mathbf{793\text{ kV}}$, $V = \mathbf{12{,}20\times 10^6\text{ cm}^3}$.
* **Fark:** Hacim **$\%39$ azalır**, $U_d$ **$\%20{,}7$ düşer**.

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

**Basit Çözüm:**

* $A = \frac{\ln 3}{2{,}2} + \frac{\ln(8/6)}{3{,}1} = 0{,}5922 \implies E_{1\max} = \mathbf{59{,}10} > 50$ (T1'de deşarj), $E_{2\max} = \mathbf{13{,}98} < 80$.
* $r_{1,\text{opt}} = \frac{6}{e}(8/6)^{2{,}2/3{,}1} = \mathbf{2{,}7072\text{ cm}}$, $A_{\text{opt}} = 0{,}4545 \implies (E_{1\max})_{\min} = \mathbf{56{,}89} > 50$ (T1 tam delinir).
* Kalan T2: $E_{2\max}' = \frac{154}{6\ln(8/6)} = \mathbf{89{,}2} > 80$ ve $6/8 = 0{,}75 > 0{,}368$ (III. Bölge) → **TAM DELİNME.**

**Çözüm:**

1. **Adım 1 (2 tabaka):** $A = \dfrac{1}{2{,}2}\ln\dfrac{6}{2} + \dfrac{1}{3{,}1}\ln\dfrac{8}{6} = 0{,}5922$.
   * $U_1 = \dfrac{\ln 3}{2{,}2}\cdot\dfrac{154}{0{,}5922} = 129{,}87\text{ kV}$, $\;U_2 = 24{,}13\text{ kV}$ *(toplam: $154{,}00\text{ kV}$)*.
   * $E_{1\max} = \dfrac{129{,}87}{2\ln 3} = \mathbf{59{,}10\text{ kV/cm}} > 50 \implies$ **Tabaka 1'de deşarj başlar!**
   * $E_{2\max} = \dfrac{24{,}13}{6\ln(8/6)} = \mathbf{13{,}98\text{ kV/cm}} < 80$ (sağlam).

2. **Adım 2 (Tabaka 1 kısmi mi, tam mı?):**
   $$r_{1,\text{opt}} = \frac{6}{e}\left(\frac{8}{6}\right)^{2{,}2/3{,}1} = \mathbf{2{,}7072\text{ cm}}$$
   Tam $U = 154\text{ kV}$ denklemiyle bu noktadaki minimum alan (toplam $A_{\text{opt}}$ ile):
   $$\begin{aligned} A_{\text{opt}} &= \frac{1}{2{,}2}\ln\frac{6}{2{,}7072} + \frac{1}{3{,}1}\ln\frac{8}{6} = \frac{1}{\varepsilon_1} = 0{,}4545 \\ (E_{1\max})_{\min} &= \frac{154}{2{,}2\times 2{,}7072\times 0{,}4545} = \mathbf{56{,}89\text{ kV/cm}} > 50 \end{aligned}$$
   *(Fiziksel açıklama: İç yarıçap $2 \to 2{,}7072\text{ cm}$ büyüdüğünde $U_1$ gerilimi $129{,}87\text{ kV}$'tan $122{,}56\text{ kV}$'a düşer; bu da $E_{1\max}$'ı $59{,}10$'dan en fazla $56{,}89\text{ kV/cm}$'e indirebilir.)* Minimum değer hâlâ $E_{d1} = 50$'yi aştığı için **Tabaka 1 tam delinerek kısa devre olur**.

3. **Adım 3 (yalnızca Tabaka 2: $r_1' = 6\text{ cm},\; r_2' = 8\text{ cm}$):**
   $$E_{2\max}' = \frac{154}{6\ln(8/6)} = \mathbf{89{,}2\text{ kV/cm}} > 80, \qquad (E_{2\max}')_{\min} = \frac{154}{(8/e)\ln e} = 52{,}33\text{ kV/cm} < 80$$
   $r_1'/r_2' = 6/8 = 0{,}75 > 1/e = 0{,}368$ olduğundan **III. Bölgededir** ⇒ **TAM DELİNME!**

#### 📌 Uygulama Örneği 4.4: Yağ – Sert Kağıt – Yağ Paravanalı Sistem

$U = 22\text{ kV}$, $r_1 = 2\text{ cm}$, $r_2 = 2{,}4\text{ cm}$, $r_3 = 2{,}6\text{ cm}$, $R = 3{,}2\text{ cm}$; yağ ($\varepsilon_1 = \varepsilon_3 = 2{,}2$), sert kağıt paravana ($\varepsilon_2 = 4$). Paravanalı ve paravanasız $E_{\max}$ değerlerini karşılaştırınız.

**Basit Çözüm:**

$$\begin{aligned}
A &= \frac{\ln(2{,}4/2)}{2{,}2} + \frac{\ln(2{,}6/2{,}4)}{4} + \frac{\ln(3{,}2/2{,}6)}{2{,}2} = 0{,}1973 \implies E_{1\max} = \mathbf{25{,}34\text{ kV/cm}} \\
E_{\text{paravanasız}} &= \frac{22}{2\ln(3{,}2/2)} = \mathbf{23{,}4\text{ kV/cm}}, \quad \text{Oran} = \frac{25{,}34}{23{,}4} = \mathbf{1{,}083}\ (+\%8{,}3)
\end{aligned}$$

**Çözüm:**

* **Paravanalı:**
  $$A = \frac{1}{2{,}2}\ln\frac{2{,}4}{2} + \frac{1}{4}\ln\frac{2{,}6}{2{,}4} + \frac{1}{2{,}2}\ln\frac{3{,}2}{2{,}6} = 0{,}1973$$
  $$E_{1\max} = \frac{22}{2{,}2\times 2\times 0{,}1973} = \mathbf{25{,}34\text{ kV/cm}}, \quad E_{2\max} = \mathbf{11{,}61\text{ kV/cm}}, \quad E_{3\max} = \mathbf{19{,}50\text{ kV/cm}}$$
* **Paravanasız (yalnızca yağ):** $E_{\max} = \dfrac{22}{2\ln(3{,}2/2)} = \mathbf{23{,}4\text{ kV/cm}}$.
* **Oran:** $25{,}34 / 23{,}4 = \mathbf{1{,}083}$ (yağdaki alan $\%8{,}3$ artmıştır; köprüleşmeyi önlemek için kabul edilebilir bir bedeldir).

#### 📌 Uygulama Örneği 4.5: Yüksek-ε İç Katman ile Yağlı Kabloda Alan Düşürme

$S = 350\text{ mm}^2$, $U = 220\text{ kV}$, $p = 2{,}5$, $\varepsilon_{\text{yağ}} = 2{,}2$. (a) Tek tabakalı yağlı kabloda $E_{\max}$'ı; (b) iletken üstüne $0{,}5\text{ cm}$ kalınlığında $\varepsilon_1 = 5$ katı yalıtkan konulduğunda yağdaki yeni $E_{2\max}$ ve iç katmanın gereken $E_{d1}$ değerini bulunuz.

**Basit Çözüm:**

* **(a)** $r_1 = 1{,}0555\text{ cm}$, $R = 2{,}6388\text{ cm} \implies E_{\max} = \dfrac{220}{1{,}0555\ln 2{,}5} = \mathbf{227{,}47\text{ kV/cm}}$.
* **(b)** $r_2 = 1{,}5555\text{ cm}$, $A = \frac{\ln(1{,}5555/1{,}0555)}{5} + \frac{\ln(2{,}6388/1{,}5555)}{2{,}2} = 0{,}3178 \implies E_{2\max} = \mathbf{202{,}30\text{ kV/cm}}$, $E_{d1} \ge \mathbf{131{,}18\text{ kV/cm}}$.

**Çözüm:**

* **(a)** $r_1 = \sqrt{350/\pi}\text{ mm} = 10{,}555\text{ mm} \approx 1{,}056\text{ cm}$, $R = 2{,}5\,r_1 = 2{,}639\text{ cm}$:
  $$E_{\max} = \frac{220}{1{,}0555\ln 2{,}5} = \mathbf{227{,}47\text{ kV/cm}}$$
* **(b)** $r_2 = 1{,}0555 + 0{,}5 = 1{,}5555\text{ cm}$:
  $$A = \frac{1}{5}\ln\frac{1{,}5555}{1{,}0555} + \frac{1}{2{,}2}\ln\frac{2{,}6388}{1{,}5555} = 0{,}3178$$
  $$U_2 = 166{,}31\text{ kV}, \quad E_{2\max} = \frac{166{,}31}{1{,}5555\ln(2{,}6388/1{,}5555)} = \mathbf{202{,}30\text{ kV/cm}}\ (\text{düştü!})$$
  $$U_1 = 53{,}69\text{ kV} \implies E_{d1} \ge \frac{53{,}69}{1{,}0555\ln(1{,}5555/1{,}0555)} = \mathbf{131{,}18\text{ kV/cm}}$$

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

İçten dışa doğru $r_i$ büyüdüğü için geçirgenlik **kademeli olarak azaltılmalıdır** ($\varepsilon_1 > \varepsilon_2 > \dots > \varepsilon_n$). Eşit $a = (R - r_1)/n$ kalınlıklı $n$ tabakalı bir kablonun ideal limitinde ($n \to \infty$, $a \ll r_1$ iken $\ln(1 + a/r_1) \approx a/r_1$ ve $U_i \approx U/n$; sonlu $n$'de $U_1 < U_2 < \dots < U_n$), tek tabakalı optimum ($R/r_1 = e$) kabloyla karşılaştırması:

$$\frac{E_{2\max}}{E_{\max}} \approx \frac{\ln(R/r_1)}{(R - r_1)/r_1} = \frac{1}{e - 1} = \mathbf{0{,}582}\quad (\mathbf{\%41{,}8\text{ alan azalması}})$$
$$\frac{U_{d2}}{U_d} \approx e - 1 = \mathbf{1{,}718}\quad (\text{aynı } E_d\text{'de delinme gerilimi }\mathbf{1{,}718\text{ kat}})$$

![Tek Tabakalı Optimum Kablo vs Düzgün Zorlanmalı Kablo](images/b5_duzgun_zorlanmali_kablo.svg)

<!-- LMS_EXTRA_START: Bölüm 5.2 — Düzgün Zorlanmalı Kabloda Hacim Tasarrufu -->

> [!EXTRA]
> **Kaynak Notu:** Eşit delinme gerilimi altındaki hacim oranı karşılaştırması **ek başvuru kaynaklarından** eklenmiştir.

Aynı delinme gerilimi $U_d$, aynı $E_d$ ve aynı iç iletken yarıçapı $r_1$ için ($p_1 = R/r_1$), tek tabakalı optimum kablonun ($p_1 = e$) yalıtkan hacminin ($V_1$) düzgün zorlanmalı kablonun hacmine ($V_1'$) oranı:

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

**Basit Çözüm:**

$$\begin{aligned}
a &= \frac{200 - 50}{2\times 10} = 7{,}5\text{ mm}, \quad r_{10} = 92{,}5\text{ mm}, \quad l_{10}r_{10} = 23\,125\text{ mm}^2 \\
l_1 &= \frac{23\,125}{25} = \mathbf{925\text{ mm}}, \qquad l_2 = \frac{23\,125}{32{,}5} = \mathbf{711{,}54\text{ mm}}\ (\approx 712\text{ mm})
\end{aligned}$$

**Çözüm:**

Tabaka kalınlığı: $a = \dfrac{200 - 50}{2\times 10} = 7{,}5\text{ mm}$.
Yarıçaplar: $r_1 = 25,\; r_2 = 32{,}5,\; \dots,\; r_{10} = 92{,}5\text{ mm}$.
Sabit çarpım: $l_{10} r_{10} = 250 \times 92{,}5 = 23\,125\text{ mm}^2$.

$$l_1 = \frac{23\,125}{25} = \mathbf{925\text{ mm}}, \qquad l_2 = \frac{23\,125}{32{,}5} = \mathbf{711{,}54\text{ mm}}\ (\approx 712\text{ mm})$$

#### 📌 Uygulama Örneği 5.2: 200 kV, 3 Katmanlı Kondansatörlü Geçit İzolatörü

$\varepsilon_{r1} = \varepsilon_{r2} = \varepsilon_{r3} = 4$, $r_1 = 2{,}5\text{ cm}$, $r_2 = 3{,}25\text{ cm}$, $r_3 = 4\text{ cm}$, $R = 4{,}75\text{ cm}$, $l_3 = 20\text{ cm}$ ve $U = 200\text{ kV}$ için (a) $l_1, l_2$; (b) $C_1, C_2, C_3$ ve $C$; (c) $U_1, U_2, U_3$ ve (d) $E_{i,\max}$ değerlerini bulunuz.

**Basit Çözüm:**

* **(a)** $l_i r_i = 80\text{ cm}^2 \implies l_1 = \mathbf{32\text{ cm}}$, $l_2 = \mathbf{24{,}615\text{ cm}}$, $l_3 = \mathbf{20\text{ cm}}$.
* **(b)** $C_1 = \mathbf{271{,}4}$, $C_2 = \mathbf{263{,}8}$, $C_3 = \mathbf{259{,}0\text{ pF}} \implies C = \mathbf{88{,}2\text{ pF}}$.
* **(c)** $U_1 = \mathbf{65{,}0}$, $U_2 = \mathbf{66{,}9}$, $U_3 = \mathbf{68{,}1\text{ kV}}$.
* **(d)** $E_{1\max} = E_{2\max} = E_{3\max} = \mathbf{99{,}1\text{ kV/cm}}$.

**Çözüm:**

* **(a) Boylar:** $l_3 r_3 = 20 \times 4 = 80\text{ cm}^2$:
  $$l_1 = \frac{80}{2{,}5} = \mathbf{32\text{ cm}}, \qquad l_2 = \frac{80}{3{,}25} = \mathbf{24{,}615\text{ cm}}, \qquad l_3 = \mathbf{20\text{ cm}}$$
* **(b) Kapasiteler** ($C_i = \dfrac{2\pi\varepsilon_0\varepsilon_r l_i}{\ln(r_{i+1}/r_i)}$, $l_i$ metre olarak):
  $$\begin{aligned} C_1 &= \mathbf{271{,}4\text{ pF}}, \quad C_2 = \mathbf{263{,}8\text{ pF}}, \quad C_3 = \mathbf{259{,}0\text{ pF}} \\ C &= \left(\frac{1}{C_1}+\frac{1}{C_2}+\frac{1}{C_3}\right)^{-1} = \mathbf{88{,}2\text{ pF}} \end{aligned}$$
* **(c) Gerilim paylaşımı** ($U_i = U\cdot C/C_i$):
  $$\begin{aligned} U_1 &= \mathbf{65{,}0\text{ kV}}, \quad U_2 = \mathbf{66{,}9\text{ kV}}, \quad U_3 = \mathbf{68{,}1\text{ kV}} \\ &\quad (\text{Toplam} = 200\text{ kV}) \end{aligned}$$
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
* **Aynı $p$ oranında verim sırası:**
  $$\eta_{\text{düzlemsel}}\ (=1) > \eta_{\text{silindirsel}}\ \left(=\frac{\ln p}{p-1}\right) > \eta_{\text{küresel}}\ \left(=\frac{1}{p}\right)$$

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

**Basit Çözüm:**

$E_d = 0{,}9\cdot\dfrac{U_d}{a\text{ [cm]}}(1 + a\text{ [cm]})$ formülünden: $217{,}5;\; 229{,}2;\; 227{,}6;\; 215{,}6;\; 218{,}7;\; 211{,}1\text{ kV/cm}$.
$$E_{d,\min} = \mathbf{211{,}1\text{ kV/cm}}, \qquad E_{d,\text{ort}} = \mathbf{219{,}9\text{ kV/cm}}$$

**Çözüm:**

Formül: $E_d = 0{,}9\cdot\dfrac{U_d}{a\text{ [cm]}}\cdot\dfrac{1 + a\text{ [cm]}}{1}$.

| Numune | Açıklık $a$ (mm) | Delinme Gerilimi $U_d$ (kV) | Hesaplanan $E_d$ (kV/cm) |
| :---: | :---: | :---: | :---: |
| $1$ | $4{,}5$ | $75$ | $0{,}9\cdot\frac{75}{0{,}45}\cdot 1{,}45 = \mathbf{217{,}5}$ |
| $2$ | $5{,}1$ | $86$ | $\mathbf{229{,}2}$ |
| $3$ | $4{,}8$ | $82$ | $\mathbf{227{,}6}$ |
| $4$ | $5{,}5$ | $85$ | $\mathbf{215{,}6}$ |
| $5$ | $5{,}0$ | $81$ | $\mathbf{218{,}7}$ |
| $6$ | $4{,}7$ | $75$ | $\mathbf{211{,}1}$ |

* **Minimum dayanım:** $E_{d,\min} = \mathbf{211{,}1\text{ kV/cm}}$ (tasarım için güvenli referans).
* **Ortalama dayanım:** $E_{d,\text{ort}} = \mathbf{219{,}9\text{ kV/cm}}$.

#### 📌 Uygulama Örneği 6.2: 400 kV İletim Hattında Silindir – Silindir Alan Hesabı

Yarıçapları $r_1 = r_2 = 32\text{ mm} = 3{,}2\text{ cm}$, iletken yüzeyleri arası açıklık $a = 6\text{ m} = 600\text{ cm}$, hat gerilimi $U = 400\text{ kV}$ ve $k = 0{,}9$ için $E_{\max}$ değerini hesaplayınız.

**Basit Çözüm:**

$$E_{\max} = 0{,}9\cdot\frac{400/2}{3{,}2\ln\!\left(\frac{3{,}2+300}{3{,}2}\right)} = \mathbf{12{,}36\text{ kV/cm}}$$

**Çözüm:**

$$E_{\max} = 0{,}9\cdot\frac{400/2}{3{,}2\ln\!\left(\frac{3{,}2 + 300}{3{,}2}\right)} = 0{,}9\cdot\frac{200}{3{,}2\times 4{,}551} = \mathbf{12{,}36\text{ kV/cm}}$$

#### 📌 Uygulama Örneği 6.3: Bileşik Küre + Silindir Basınçlı Gaz Kondansatörü

$U = 300\text{ kV}$ için elektriksel olarak optimum ($p_{\text{küre}} = 2$, $p_{\text{sil}} = e$) tasarlanan basınçlı gaz kondansatöründe $E_d = 75\text{ kV/cm}$, $\varepsilon_r = 1$ ve silindir boyu $l = 2\text{ m}$'dir. (a) Yarıçapları ve toplam kapasiteyi; (b) iç yarıçaplar sabitken $U_d = 100\text{ kV}$ için gereken yeni dış yarıçapları bulunuz.

**Basit Çözüm:**

* **(a)** Küre: $r_{k1}=\mathbf{8}$, $r_{k2}=\mathbf{16\text{ cm}}$, $C_{\text{küre}}=\mathbf{17{,}80\text{ pF}}$. Silindir: $r_{s1}=\mathbf{4}$, $r_{s2}=\mathbf{10{,}87\text{ cm}}$, $C_{\text{sil}}=\mathbf{111{,}26\text{ pF}}$. Toplam: $C = \mathbf{129{,}06\text{ pF}}$.
* **(b)** $U_d = 100\text{ kV}$: $r_{k2} = \mathbf{9{,}6\text{ cm}}$, $r_{s2} = 4e^{1/3} = \mathbf{5{,}58\text{ cm}}$.

**Çözüm:**

* **(a) Optimum yarıçaplar ve kapasite:**
  * Küresel bölüm ($r_{k2} = 2r_{k1}$): $75 = \dfrac{300}{2r_{k1}-r_{k1}}\cdot 2 \implies r_{k1} = \mathbf{8\text{ cm}}$, $r_{k2} = \mathbf{16\text{ cm}}$.
  * Silindirsel bölüm ($r_{s2} = e\cdot r_{s1}$): $75 = \dfrac{300}{r_{s1}\ln e} \implies r_{s1} = \mathbf{4\text{ cm}}$, $r_{s2} = 4e = \mathbf{10{,}87\text{ cm}}$.
  * Paralel kapasiteler:
    $$\begin{aligned} C_{\text{küre}} &= \frac{4\pi\cdot 8{,}854\times 10^{-12}\cdot 0{,}08\cdot 0{,}16}{0{,}08} = \mathbf{17{,}80\text{ pF}} \\ C_{\text{sil}} &= \frac{2\pi\cdot 8{,}854\times 10^{-12}\cdot 2}{\ln e} = \mathbf{111{,}26\text{ pF}} \end{aligned}$$
    $$C_{\text{toplam}} = 17{,}80 + 111{,}26 = \mathbf{129{,}06\text{ pF}}$$
* **(b) $U_d = 100\text{ kV}$ için yeni dış yarıçaplar ($r_{k1}=8\text{ cm},\; r_{s1}=4\text{ cm}$ sabit):**
  * Küresel: $75 = \dfrac{100}{r_{k2} - 8}\cdot\dfrac{r_{k2}}{8} \implies r_{k2} = \mathbf{9{,}6\text{ cm}}$.
  * Silindirsel: $75 = \dfrac{100}{4\ln(r_{s2}/4)} \implies r_{s2} = 4e^{1/3} = \mathbf{5{,}58\text{ cm}}$.

#### 📌 Uygulama Örneği 6.4: 380 kV Havai Hatta Minimum Fazlar Arası Açıklık

İletken çapı $32\text{ mm}$ ($r = 1{,}6\text{ cm}$), $U = 380\text{ kV}$, $E_d = 30\text{ kV/cm}$ ve $k = 1$ için (a) boşalma olmaması adına minimum açıklık $a_{\min}$, (b) $a = 2\text{ m}$ için maksimum gerilim ve (c) $a = 4\text{ m}$ için $E_{\max}$'ı bulunuz.

**Basit Çözüm:**

* **(a)** $30 = \dfrac{190}{1{,}6\ln((1{,}6+a/2)/1{,}6)} \implies a_{\min} = \mathbf{164{,}4\text{ cm}}$.
* **(b)** $U = 2\times 30\times 1{,}6\ln(101{,}6/1{,}6) = \mathbf{398{,}5\text{ kV}}$.
* **(c)** $E_{\max} = \dfrac{190}{1{,}6\ln(201{,}6/1{,}6)} = \mathbf{24{,}55\text{ kV/cm}}$.

**Çözüm:**

* **(a)**
  $$30 = \frac{190}{1{,}6\ln((1{,}6 + a/2)/1{,}6)} \implies \ln\!\left(\frac{1{,}6+a/2}{1{,}6}\right) = 3{,}958 \implies a_{\min} = \mathbf{164{,}4\text{ cm}}$$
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
| **Kıvılcım Deşarjı (Spark)** | Yüksek ($\ge 1\text{ atm}$) | Düşük | Çok kısa süreli, ince ışıklı kanal; kaynak gerilimi hemen çöker. |
| **Ark Deşarjı (Arc)** | Yüksek ($\ge 1\text{ atm}$) | Yüksek | Sürekli, birkaç amperden çok yükseğe, aşırı ısınma ve kısa devre karakteristiği. |

* **Temel Parçacık Sabitleri:** Proton ($+1{,}602\times 10^{-19}\text{ C}$, $1{,}67\times 10^{-27}\text{ kg}$), nötron ($0\text{ C}$, $1{,}675\times 10^{-27}\text{ kg}$), elektron ($-1{,}602\times 10^{-19}\text{ C}$, $9{,}11\times 10^{-31}\text{ kg}$).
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

Çığ sırasında oluşan $e^{\alpha a} - 1$ adet pozitif iyon katoda geri çarpıp her bir çarpışmada **ikincil Townsend katsayısı $\gamma$** kadar yeni elektron koparırsa, kararlı durum toplam akım denklemi ve paydanın sıfır olduğu **Townsend kendi kendini besleme (delinme) kriteri** elde edilir:

$$i = \frac{i_0 e^{\alpha a}}{1 - \gamma(e^{\alpha a} - 1)}, \qquad \boldsymbol{\gamma}\mathbf{\left(e^{\alpha a} - 1\right) = 1} \implies \alpha a = \ln\!\left(1 + \frac{1}{\gamma}\right)$$

![Townsend Elektron Çığı Mekanizması](images/b7_townsend_elektron_cigi.svg)

Düzgün alanda $E = U_d / a$ yazılıp $\alpha = A p e^{-Bp/E}$ yukarıdaki kriterde yerine konduğunda **Paschen Yasası** elde edilir:

$$\mathbf{U_d = \frac{B \cdot p \cdot a}{\ln\!\left(\dfrac{A \cdot p \cdot a}{\ln(1 + 1/\gamma)}\right)}}, \qquad \frac{E_d}{p} = \frac{B}{\ln\!\left(\dfrac{A \cdot p \cdot a}{\ln(1 + 1/\gamma)}\right)}$$

**Hava için sabitler ($20^\circ\text{C}$):** $A = 14{,}6\text{ (cm}\cdot\text{mmHg)}^{-1}$, $B = 365\text{ V/(cm}\cdot\text{mmHg)}$, $\gamma \approx 1/500$ (genel aralık $1/50\text{–}1/5000$). *(Not: Bu doğrusal-bölge sabitleri teorik minimumu $U_{d,\min}\approx 422{,}5\text{ V}$ verirken, elektrot malzemesine bağlı deneysel hava Paschen minimumu yaklaşık $327\text{–}350\text{ V}$ düzeyindedir.)*

![Paschen Eğrisi: Minimum Delinme Gerilimi ve Fiziksel Bölgeler](images/b7_paschen_egrisi.svg)

* **Paschen Eğrisinin Fiziksel Yorumu:** Sabit gaz türü ve sıcaklıkta $U_d$ yalnızca **$p \cdot a$ çarpımına** bağlıdır. Hava için minimum delinme gerilimi yaklaşık **$U_{d,\min} \approx 350\text{ V}$**'tur.
  * *Sol bölge (küçük $p\cdot a$):* Gaz çok seyrek veya açıklık çok küçük olduğundan ortalama serbest yol $\bar{\lambda}_e$ büyüktür; elektronlar yeterince çarpışma yapamadan anoda ulaşır → delinme için $U_d$ yükselir.
  * *Sağ bölge (büyük $p\cdot a$):* Basınç yüksek veya açıklık büyük olduğundan $\bar{\lambda}_e$ çok kısadır; elektron iki çarpışma arasında yeterli iyonizasyon enerjisi toplayamaz → daha yüksek $E$ ve $U_d$ gerekir.

---

### 7.3. Havanın Ampirik Delinme Gerilimi, Bağıl Hava Yoğunluğu (δ), SF₆ ve Vakum

Atmosferik şartlardaki ($20^\circ\text{C}$, $p = 760\text{ mmHg}$) hava için ampirik delinme gerilimi ve sıcaklık–basınç düzeltmesi (**bağıl hava yoğunluğu $\delta$**):

$$\begin{aligned} U_d &= 6{,}72\sqrt{p \cdot a} + 24{,}36\cdot p \cdot a \quad (p\text{ [atm]},\; a\text{ [cm]},\; U_d\text{ [kV, tepe]}) \\ &(a = 1\text{ cm},\; p = 1\text{ atm} \Rightarrow U_d = \mathbf{31{,}08\text{ kV}},\; E_d = U_d/a \approx \mathbf{31{,}1\text{ kV/cm}}) \end{aligned}$$
$$\begin{aligned} \boldsymbol{\delta} &= \frac{p}{760\text{ mmHg}}\cdot\frac{273 + 20}{273 + T[^\circ\text{C}]} = 0{,}386\cdot\frac{p\text{ [mmHg]}}{273 + T[^\circ\text{C}]} \\ U_d(\delta) &= \delta \cdot U_d \end{aligned}$$

#### Yalıtkan Gazlarda Aranan Başlıca Özellikler

Yüksek dielektrik dayanım, yüksek ısı iletkenliği, yanıcı/patlayıcı ve zehirli olmama, düşük sıvılaşma sıcaklığı, kimyasal kararlılık, elektrotlarla reaksiyona girmeme, ark sonrası hızlı dielektrik toparlanma, kolay depolama, ucuzluk, düşük çevresel etki ve elektronegatiflik (serbest elektron yakalama).

#### SF₆ Gazı ve Vakum Karşılaştırması

* **$\text{SF}_6$ (Kükürt Hekzaflorür):** Güçlü **elektronegatif** bir gazdır; serbest elektronları yakalayarak ağır negatif iyonlar oluşturur ve çığ gelişimini baskılar. Dielektrik dayanımı **havanın yaklaşık $3$ katıdır**. GIS (gaz yalıtımlı şalt) sistemlerinde $2\text{–}5\text{ bar}$ basınçta kullanılır. *(Not: Basınç arttıkça faz değişim sıcaklığı yükselir; $1\text{ bar}$'da $\approx -63{,}8^\circ\text{C}$'de süblimleşirken $3{,}5\text{ bar}$'da $\approx -40^\circ\text{C}$'de sıvılaşır — bu nedenle çok soğuk iklimlerde ısıtma/karışım gaz önlemi gerekebilir.)*
* **Vakum ($10^{-5}\text{–}10^{-3}\text{ Pa}$):** Çarpışma yapacak gaz molekülü neredeyse yoktur; ark sonrası metal buharının hızla yayılması sayesinde olağanüstü hızlı toparlanma sağlar. Delinme gerilimi kontak açıklığıyla doğrusal artmaz (doyuma gider) ve **$52\text{ kV}$ üzerinde** tank/bakım maliyeti nedeniyle $\text{SF}_6$ tercih edilir.

| Özellik | Vakumlu Kesici | SF₆ Kesici |
| :--- | :--- | :--- |
| **Tipik Gerilim Sınıfı** | OG ($\le 52\text{ kV}$ yaygın) | YG / ÇYG ($72{,}5\text{ kV}$ – $800\text{ kV}+$) |
| **$U_d$ – Kontak Aralığı** | Doğrusal olmayan (doyumlu eğri) | Doğrusal artış (basınçla orantılı) |
| **Mekanik Ömür & Tahrik** | Çok yüksek ($\sim 100\,000$ işlem), düşük enerji | Orta–yüksek, daha yüksek tahrik enerjisi |
| **Öne Çıkan Avantaj** | Hızlı $di/dt$, $dv/dt$ kesme; gaz sızıntısı yok | En yüksek kısa devre akımı ve iyi ısı transferi |
| **Sınırlama** | Çok yüksek gerilimde maliyet ve yalıtım | Sera gazı etkisi; ark/koronada zehirli ayrışma ürünleri |

![SF6, Vakum, Yağ ve Hava Delinme Gerilimi Karşılaştırması](images/b7_sf6_vakum_karsilastirma.svg)

---

### 7.4. Streamer (Kanal) Deşarjı, Polarite Etkisi ve Sıvı/Katı Yalıtkanlar

<!-- LMS_EXTRA_START: Bölüm 7.4 — Streamer (Kanal) Teorisi, Polarite Etkisi ve Sıvı/Katı Yalıtkanlarda Delinme -->

> [!EXTRA]
> **Kaynak Notu:** Streamer (kanal) teorisi, polarite etkisi ve sıvı/katı yalıtkanlardaki delinme mekanizmaları temel konuyu bütünlemek üzere **ek kaynaklardan** derlenmiştir. Düzgün olmayan alanlarda boşalma davranışının kavramsal yorumunda doğrudan kullanılır.

* **Streamer (Kanal) Teorisi ($p\cdot a \ge 500\text{ mmHg}\cdot\text{cm}$):** Yüksek basınç veya büyük açıklıklarda deşarj, Townsend'in yavaş $\gamma$ döngüsü beklenmeden **$< 10^{-7}\text{ s}$** gibi çok kısa sürede gerçekleşir. Çığ başındaki uzay yükü kritik düzeye ulaştığında (**Raether kriteri:** $\alpha x \approx 18\text{–}20$, $N_c \approx 10^8$ taşıyıcı), yayılan fotonlar önde/arkada **foto-iyonizasyon** ile ikincil çığlar doğurur ve bunlar birleşerek iletken bir plazma kanalı (streamer) oluşturur.
* **Polarite Etkisi (Düzgün Olmayan Alan — Sivri / Çubuk – Düzlem):**
  * **Pozitif sivri ($+$) / Negatif düzlem ($-$):** Sivri uç yakınında kalan ağır pozitif uzay yükü, sivri ucu düzleme doğru *"uzatmış"* gibi davranarak karşı bölgedeki elektrik alanı **artırır** → **daha düşük** gerilimde delinme!
  * **Negatif sivri ($-$) / Pozitif düzlem ($+$):** Pozitif iyon bulutu sivri ucu hemen çevreleyip **perdeleyerek/yuvarlatarak** alan yoğunluğunu düşürür → **daha yüksek** gerilimde delinme!
  * **Delinme gerilimi sıralaması:**
    $$\begin{aligned} \text{DC: } & U_d(\text{çubuk}^-\text{–düzlem}^+) > U_d(\text{çubuk}^+\text{–çubuk}^-) > U_d(\text{çubuk}^+\text{–düzlem}^-) \\ \text{AC: } & U_d(\text{çubuk–çubuk}) > U_d(\text{çubuk–düzlem}) \end{aligned}$$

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

* **Örgülü İletken ve Hava Koşulu Kuralı:** Çok telli örgülü bir iletkenin dış çapı (boşluklar dahil) verilmişse bazı problemlerde etkin yarıçap **$0{,}81 \times r$** ile düzeltilir; ancak *"ortalama yarıçap"* zaten verilmişse veya tek/som iletkense $0{,}81$ **kullanılmaz**. Yağışlı/sisli havada toplam faktör $m = m_1 m_2$ alınabilir (yüzey $m_1$; hava durumu iyi hava $m_2 = 1{,}0$, yağışlı/sisli $m_2 \approx 0{,}8$).
* **Tek Fazlı ve Üç Fazlı Hatlar İçin $U_k$ ve $U_0$ Denklemleri (Temel Ders Tanımı):**
  * **1-fazlı hat:**
    $$U_k = 2\cdot 21{,}2\,m r\delta\left(1 + \frac{0{,}301}{\sqrt{r\delta}}\right)\ln\frac{a}{r}, \qquad U_0 = 2\cdot 21{,}2\,m r\ln\frac{a}{r}$$
  * **3-fazlı hat (faz-faz $\text{kV}_{\text{eff}}$):**
    $$U_k = \sqrt{3}\cdot 21{,}2\,m r\delta\left(1 + \frac{0{,}301}{\sqrt{r\delta}}\right)\ln\frac{a}{r}, \qquad U_0 = \sqrt{3}\cdot 21{,}2\,m r\ln\frac{a}{r}$$

> [!NOTE]
> **Tanım Notu:** Ders müfredatındaki temel tanımda $U_0$ ifadesi $\delta$ çarpanını dışarıda tutar; bu nedenle iki gerilim arasında doğrudan $\mathbf{U_k = U_0 \cdot \delta \cdot \left(1 + \dfrac{0{,}301}{\sqrt{r\delta}}\right)}$ bağıntısı kullanılır. *(Klasik Peek teorisinde ise $\delta$ doğrudan $U_0$'ın içine alınır; böylece çok düşük $\delta$ / yüksek rakım koşullarında dahi fiziksel olarak $U_k > U_0$ korunur.)*

---

### 8.3. Koronayı Azaltma Yöntemleri ve Demet İletkenler

Korona gerilimini yükseltmek için iletken yüzeyindeki $E_{\max}$ düşürülmelidir: (1) fazlar arası mesafe $a$'yı büyütmek (sınırlı etki), (2) daha büyük yarıçaplı veya **içi boş iletken** kullanmak, (3) **demet iletken** kullanmak ($220\text{ kV} \to 2$'li, $345\text{–}380\text{ kV} \to 3$'lü, $500\text{ kV} \to 4$'lü; alt iletken aralığı $d \approx 20\text{–}40\text{ cm}$). Demet iletken ayrıca hattın karakteristik empedansını ($Z_c = \sqrt{L/C}$) düşürerek enerji iletim kapasitesini artırır.

| Demet Sayısı ($n$) | Alt İletken Düzeni | Doğru Geometrik Ortalama Yarıçap ($\text{GMR}$) | Demet Sabiti ($A$) |
| :---: | :--- | :--- | :---: |
| **$n = 2$** | Doğrusal (aralık $d$) | $\text{GMR}_2 = \sqrt{r' \cdot d}$ | $1{,}00$ |
| **$n = 3$** | Eşkenar üçgen (kenar $d$) | $\text{GMR}_3 = \sqrt[3]{r' \cdot d^2}$ | $1{,}73$ |
| **$n = 4$** | Kare (kenar $d$, köşegen $d\sqrt{2}$) | $\text{GMR}_4 = 1{,}09\,\sqrt[4]{r' \cdot d^3}$ | $2{,}12$ |

* **2'li, 3'lü ve 4'lü Demet İletkenlerin Geometrik Ortalama Yarıçapı / Uzaklığı ($\text{GMR}$):**
  $$\begin{aligned}
  \text{2'li demet:}\quad \text{GMR}_2 &= \sqrt{r'\cdot d} \\
  \text{3'lü demet:}\quad \text{GMR}_3 &= \sqrt[3]{r'\cdot d^2} \\
  \text{4'lü demet:}\quad \text{GMR}_4 &= \sqrt[4]{r'\cdot d\cdot d\cdot(d\sqrt{2})} = 2^{1/8}\sqrt[4]{r'\cdot d^3} = \mathbf{1{,}09\,\sqrt[4]{r'\cdot d^3}}
  \end{aligned}$$
  *(Burada $r'$, tek alt iletkenin etkin yarıçapıdır: tek/som iletkende veya ortalama yarıçap verilmişse $r' = r$, dış çapı verilen örgülü iletkende ise $r' = 0{,}81\,r$ alınır.)*
* **Fazlar Arası Geometrik Ortalama Uzaklık ($\text{GMD} = a_{\text{eş}}$):** Üç fazlı hatta fazlar arası mesafeler ($a_{12}, a_{23}, a_{31}$) eşit değilse korona ve kapasite/endüktans formüllerindeki $a$ yerine geometrik ortalama uzaklık konur:
  $$a_{\text{eş}} = \text{GMD} = \sqrt[3]{a_{12}\cdot a_{23}\cdot a_{31}} \qquad (\text{yatay dizilim } a,a,2a \implies \text{GMD} = \sqrt[3]{2}\,a \approx 1{,}26\,a)$$

> [!CAUTION]
> **Yaygın Yazım Hatası Uyarısı:** Bazı notlarda 3'lü demet için yanlışlıkla $(d\cdot r'^2)^{1/3}$ yazılabilmektedir! Eşkenar üçgen geometride her iletkenin diğer iki iletkene uzaklığı $d$, kendi etkin yarıçapı $r'$ olduğundan doğru ifade **$\text{GMR}_3 = \sqrt[3]{r' \cdot d^2}$** biçimindedir.

* **Demet İletkenli Hatlarda Görünür Korona Gerilimi ($\text{kV}_{\text{eff}}$):**
  * **1-fazlı demet (fazlar arası $a$):**
    $$U_k = \frac{2 n r d}{d + A\cdot 2r}\,E_0 m\delta\left(1 + \frac{0{,}301}{\sqrt{r\delta}}\right)\ln\frac{a}{\text{GMR}}$$
  * **3-fazlı demet (fazlar arası $a$):**
    $$U_k = \frac{\sqrt{3}\, n r d}{d + A\cdot 2r}\,E_0 m\delta\left(1 + \frac{0{,}301}{\sqrt{r\delta}}\right)\ln\frac{a}{\text{GMR}}$$

![Korona I-U Karakteristiği, Peek ve Demet İletken GMR Bağıntıları](images/b8_korona_peek_demet.svg)

```mermaid
flowchart TD
    K1["Adım 1 — p ve T_hava ile δ hesapla"] --> K2["Adım 2 — Tek / Demet için U_k ve U_0 bul"]
    K2 --> K3{"U_işletme &gt; U_0 mı?"}
    K3 -- "Hayır" --> K4["Korona Kaybı Yok: P_k = 0"]
    K3 -- "Evet" --> K5["Adım 3 — Peek Formülü ile P_k hesapla"]
    K5 --> K6["Adım 4 — P_k yüksekse r büyüt veya Demet İletkene geç"]
```

---

### 8.4. Korona Güç Kaybı Hesabı (Peek)

* **Peek Kayıp Formülü:** Tipik iyi hava kayıpları $500\text{ kV}$'ta $0{,}3\text{–}1{,}7\text{ kW/(faz}\cdot\text{km)}$ iken yağışlı havalarda **$\ge 10$ kat** artar.
  * **1-fazlı (faz başına, faz-nötr $U_f, U_{f0}$):**
    $$P_{fk} = \frac{241}{\delta}(f + 25)\sqrt{\frac{r}{a}}\cdot 10^{-5}\cdot(U_f - U_{f0})^2\ \left[\frac{\text{kW}}{\text{km}\cdot\text{faz}}\right]$$
  * **3-fazlı toplam (faz-faz $U, U_0$):** *(3 ile çarpımda $3(U_f - U_{f0})^2 = (U - U_0)^2$ olduğundan)*
    $$P_k = \frac{241}{\delta}(f + 25)\sqrt{\frac{r}{a}}\cdot 10^{-5}\cdot(U - U_0)^2\ \left[\frac{\text{kW}}{\text{km}}\right], \qquad P_T = P_k \cdot l\ \text{[kW]}$$
  * **Eşdeğer korona direnci:**
    $$P_k = \frac{(U - U_0)^2}{R_k} \implies R_k = \frac{\delta}{241(f + 25)}\sqrt{\frac{a}{r}}\cdot 10^5\ [\text{k}\Omega\cdot\text{km}]$$

> [!NOTE]
> **Sınav Kapsamı Notu:** Bu nottaki korona güç kaybı hesaplarında temel yöntem olarak **Peek kayıp formülü** ($P_{fk}, P_k, R_k, P_T$) esas alınmıştır (Peterson formülü kapsam dışıdır).

---

### 8.5. Korona Çözümlü Uygulama Örnekleri

#### 📌 Uygulama Örneği 8.1: 400 kV, 200 km Tek İletkenli Hatta Korona Kaybı

3-fazlı, $U = 400\text{ kV}$, $l = 200\text{ km}$, $r = 16\text{ mm} = 1{,}6\text{ cm}$, $m = 0{,}98$, $a = 12\text{ m} = 1200\text{ cm}$, $p = 650\text{ mmHg}$, $T_{\text{hava}} = 25^\circ\text{C}$, $f = 50\text{ Hz}$ hattında (a) $U_k$ ve $U_0$'ı, (b) Peek korona kaybını hesaplayınız.

**Basit Çözüm:**

* **(a)** $\delta = 0{,}386\cdot\frac{650}{298} = \mathbf{0{,}84} \implies U_k = \mathbf{403{,}3\text{ kV}_{\text{eff}}}$, $U_0 = \mathbf{381{,}16\text{ kV}_{\text{eff}}}$.
* **(b)** $P_k = \frac{241}{0{,}84}(75)\sqrt{\frac{1{,}6}{1200}}\times 10^{-5}(400 - 381{,}16)^2 = \mathbf{2{,}8\text{ kW/km}}$, $P_T = 2{,}8\times 200 = \mathbf{560\text{ kW}}$.

**Çözüm:**

* **(a)** $\delta = 0{,}386\cdot\dfrac{650}{273 + 25} = \mathbf{0{,}84}$.
  $$U_k = \sqrt{3}\times 21{,}2\times 0{,}98\times 1{,}6\times 0{,}84\left(1 + \frac{0{,}301}{\sqrt{1{,}6\times 0{,}84}}\right)\ln\frac{1200}{1{,}6} = \mathbf{403{,}3\text{ kV}_{\text{eff}}}$$
  $$U_0 = \frac{U_k}{\delta\left(1 + \frac{0{,}301}{\sqrt{r\delta}}\right)} = \mathbf{381{,}16\text{ kV}_{\text{eff}}}$$
* **(b)** $U = 400\text{ kV} > U_0 = 381{,}16\text{ kV}$ olduğu için korona kaybı **oluşur**:
  $$P_k = \frac{241}{0{,}84}(50 + 25)\sqrt{\frac{1{,}6}{1200}}\times 10^{-5}\times (400 - 381{,}16)^2 = \mathbf{2{,}8\text{ kW/km}}$$
  $$P_T = 2{,}8 \times 200 = \mathbf{560\text{ kW}}$$

#### 📌 Uygulama Örneği 8.2: 400 kV Hattın 4'lü Demet İletkene Dönüştürülmesi

3-fazlı, $U = 400\text{ kV}$, $l = 300\text{ km}$, $r = 1{,}4\text{ cm}$ ($28\text{ mm}$ dış çap), $p = 750\text{ mmHg}$, $T_{\text{hava}} = 20^\circ\text{C}$, $a = 1200\text{ cm}$, $m = 0{,}98$, $f = 50\text{ Hz}$. Örgülü tek iletkenin etkin yarıçapıyla ($r_{\text{eff}} = 0{,}81\times 1{,}4 = 1{,}134\text{ cm}$) baz değerler $U_0 = 284\text{ kV}$, $U_k = 360\text{ kV}$ ve $P_T = 22{,}7\text{ MW}$'tır. Hat **$n = 4$**, $d = 24{,}5\text{ cm}$ ($A = 2{,}12$) demet iletkene çevriliyor. Yeni $U_k, U_0$ ve kayıp azalmasını bulunuz.

**Basit Çözüm:**

$$\begin{aligned}
\delta &= 0{,}386\cdot\frac{750}{293} = \mathbf{0{,}988}, \qquad \text{GMR} = 1{,}09\,\sqrt[4]{1{,}4\times 24{,}5^3} = \mathbf{13{,}057\text{ cm}} \\
U_k &= \mathbf{910{,}0\text{ kV}_{\text{eff}}}, \qquad U_0 = \mathbf{733{,}3\text{ kV}_{\text{eff}}} > 400\text{ kV} \implies \mathbf{P_k = 0\ (\%100\text{ azalma})}
\end{aligned}$$

**Çözüm:**

$$\delta = 0{,}386\cdot\frac{750}{273 + 20} = \mathbf{0{,}988}, \qquad \text{GMR} = 1{,}09\,\sqrt[4]{1{,}4\times 24{,}5^3} = \mathbf{13{,}057\text{ cm}}$$
$$U_k = \frac{\sqrt{3}\times 4\times 1{,}4\times 24{,}5}{24{,}5 + 2{,}12\times 2\times 1{,}4}\times 21{,}2\times 0{,}98\times 0{,}988\left(1 + \frac{0{,}301}{\sqrt{1{,}4\times 0{,}988}}\right)\ln\frac{1200}{13{,}057} = \mathbf{910{,}0\text{ kV}_{\text{eff}}}$$
$$U_0 = \frac{910{,}0}{0{,}988\left(1 + \frac{0{,}301}{\sqrt{1{,}4\times 0{,}988}}\right)} = \mathbf{733{,}3\text{ kV}_{\text{eff}}}$$
$U_0 = 733{,}3\text{ kV} > U_{\text{işletme}} = 400\text{ kV}$ olduğundan **$P_k = 0$** (**$\%100$ kayıp azalması!**). *(Not: Demet hesabında da ihtiyatlı şekilde $r_{\text{eff}} = 1{,}134\text{ cm}$ kullanılırsa $\text{GMR} = 12{,}387\text{ cm}$, $U_k = 791{,}9\text{ kV}$, $U_0 = 624{,}1\text{ kV} \gg 400\text{ kV}$ bulunur ve yine $P_k = 0$ elde edilir.)*

---

<!-- TOPIC_DIVIDER: 5 | 📚 | EK BÜTÜNLEME, HIZLI BAŞVURU VE ÇALIŞMA SETİ | Bölüm 9–11 • İzolatörler, Dielektrik Kayıplar, Aşırı Gerilimler, Master Formül Tablosu -->

## Bölüm 9: Ek Konular — İzolatörler, Dielektrik Kayıplar, Aşırı Gerilimler ve YG Ölçme

<!-- LMS_EXTRA_START: Bölüm 9 — Ek Konular ve Bütünleme Üniteleri -->

> [!EXTRA]
> **Kaynak Notu:** Bu bölüm, temel elektrostatik ve deşarj konularını bütünleyen **ek başvuru kaynaklarındaki** yüksek gerilim konularını teknik bütünlük amacıyla özetler.

### 9.1. YG İzolatörleri ve Zincir İzolatörde Gerilim Dağılımı

* **Malzeme kıyaslaması:** **Porselen** (sırlı, $E_d \approx 55\text{–}70\text{ kV/cm}$), **Cam** (saydam olduğu için çatlak kolay görülür, $E_d \approx 140\text{–}150\text{ kV/cm}$, termik genleşme düşük ancak nem yoğunlaşması/kirlilik hassas), **Epoksi reçine / Silikon** (hafif ve kirlenmeye dayanıklı).
* **Kullanım yerine göre:** Dahili tip, harici tip ve **ağır şartlar / sis tipi** (kirli, tozlu, deniz/sanayi yakınındaki bölgelerde uzun kaçak yollu etek yapısı).
* **Zincir izolatörde gerilim dağılımı:** Her elemanın öz kapasitesi ($C$) yanında toprak/direğe olan kaçak kapasitesi ($C_e$) bulunduğu için gerilim elemanlara **eşit dağılmaz**; en büyük zorlanma **iletkene en yakın** elemandadır. Zincir verimi $\eta_{\text{zincir}} = \dfrac{U}{n\cdot U_n}$ ($U$: toplam gerilim, $n$: eleman sayısı, $U_n$: iletkene en yakın $n$. eleman gerilimi) olarak tanımlanır ve **ark koruma çemberi (grading ring)** eklenerek iletken–eleman kapasiteleri ($C_x$) ile dağılım homojenleştirilir.

### 9.2. Dielektrik Kayıpları (tan δ) ve Schering Köprüsü

İdeal olmayan bir yalıtkanın paralel $R_x$–$C_x$ eşdeğer devresinde akım, ideal kapasitif akımdan bir **kayıp açısı $\delta$** kadar sapar:

$$\begin{aligned} \tan\delta &= \frac{I_R}{I_C} = \frac{1}{\omega C_x R_x}, \qquad P = \omega C U^2 \tan\delta = 2\pi f C U^2 \tan\delta \\ \varepsilon^* &= \varepsilon' - j\varepsilon'' \quad (\varepsilon'' = \varepsilon'\tan\delta) \end{aligned}$$

Yüksek gerilim yalıtkanlarının kapasite ve $\tan\delta$ değerleri **Schering Köprüsü** ile (etalon kondansatör $C_2$, ayarlı $R_3$, paralel $R_4$–$C_4$ ve sıfır aleti) ölçülür. Denge durumunda:

$$\tan\delta_x = \omega R_4 C_4, \qquad C_x = \frac{R_4 C_2}{R_3(1 + \omega^2 R_4^2 C_4^2)}$$

### 9.3. Aşırı Gerilimler, Yıldırım Koruması, Parafudrlar ve Darbe Üretimi

* **Aşırı gerilim kaynakları:** Hat arızaları, anahtarlama (açma-kapama) ve atmosferik olaylar (**yıldırım**).
* **Dalga empedansı ve doğal güç (SIL):** $Z_c = \sqrt{L'/C'}$, yayılma hızı $v = 1/\sqrt{L'C'} \approx 3\times 10^8\text{ m/s}$ (havai hatlarda), doğal güç $P_{\text{SIL}} = U^2 / Z_c$.
* **Koruma teli:** Havai hatlarda tipik koruma açısı **$\alpha \le 30^\circ$**. Faz iletkenine düşen yıldırımda yaklaşık $V = \frac{1}{2} I Z_c$ aşırı gerilimi doğar; direk tepesine düşmede topraklama direnci $R_d$ düşük tutulmazsa **geri atlama (back-flashover)** olur.
* **Parafudrlar:** Boynuzlu, valf tipi (SiC) veya metal oksit (ZnO) non-lineer dirençli yapılar; korunan teçhizatın **en yakınına** bağlanır ve atlama/koruma gerilimi teçhizatın darbe dayanım seviyesinden (BIL) küçük seçilir.
* **Darbe gerilimi üretimi (Marx üreteci):** Kondansatörler paralel şarj edilip atlama aralıklarıyla aynı anda seri boşaltılarak $n \cdot U_m$ düzeyinde yüksek yıldırım/anahtarlama darbe gerilimi üretilir.

### 9.4. Küresel Ölçü Elektrotları ile YG Tepe Değeri Ölçümü

Alternatif, DC ($\pm$) ve darbe gerilimlerinin **tepe değeri** standart ölçü küreleriyle ölçülür. Kaba boyut kuralı $D\text{ [mm]} \approx U_{\max}\text{ [kV]}$ (ör. $25\text{ cm}$ küre $\approx 250\text{ kV}$). Devreye seri **ön direnç** (atlama akımını ve küre aşınmasını sınırlar, rezonansı önler) konur. **$U \le 50\text{ kV}$ veya $D \le 12{,}5\text{ cm}$** için istatistiksel dağılımı azaltmak adına mor ötesi (UV) aydınlatma uygulanır; standart $20^\circ\text{C},\; 760\text{ mmHg}$ tablolarından okunan değer bağıl hava yoğunluğu $\delta$ kullanılarak $U = U_0 \cdot \delta$ ile düzeltilir.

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
| **Seri düzlemsel ($S$ sabit)** | $A = \sum \frac{a_k}{\varepsilon_k}$ · $C = \frac{S}{A}$ · $U_k = \frac{a_k}{\varepsilon_k}\frac{U}{A}$ · $E_k = \frac{1}{\varepsilon_k}\frac{U}{A}$ · $U_{\max} = \min_k(E_{dk}\varepsilon_k)A$ |
| **Paralel düzlemsel** | $C = \frac{\varepsilon_1 S_1 + \varepsilon_2 S_2}{a}$ · $E_1 = E_2 = \frac{U}{a}$ (arayüzde yüzeysel deşarj $10\text{–}15\text{ kV/cm}$) |
| **Seri silindirsel** | $A = \sum \frac{1}{\varepsilon_i}\ln\frac{r_{i+1}}{r_i}$ · $C = \frac{2\pi l}{A}$ · $E_{i,\max} = \frac{U}{\varepsilon_i r_i A}$ · $U_{\max} = \min_i(E_{di}\varepsilon_i r_i)A$ |
| **2 tabakalı silindirsel opt. $r_1$** | $r_{1,\text{opt}} = \frac{r_2}{e}\left(\frac{R}{r_2}\right)^{\varepsilon_1/\varepsilon_2}$ |
| **Düzgün zorlanma (genel)** | $\varepsilon_1 l_1 r_1 = \varepsilon_2 l_2 r_2 = \dots = \varepsilon_n l_n r_n$ (Kablo: $\varepsilon_i r_i = \text{sabit}$; Buşing: $l_i r_i = \text{sabit}$) |
| **Yaklaşık $E_{\max}$** | Küre–düzlem: $k\frac{U}{a}\frac{r+a}{r}$ · Küre–küre: $k\frac{U}{a}\frac{r+a/2}{r}$ · Sil–düzlem: $k\frac{U}{r\ln((r+a)/r)}$ · Sil–sil: $k\frac{U/2}{r\ln((r+a/2)/r)}$ |

### 10.3. Deşarj ve Korona Özet Tablosu

| Konu | Ana Bağıntı / Sabit |
| :--- | :--- |
| **Townsend & Paschen** | $\alpha = A p e^{-Bp/E}$ · $\gamma(e^{\alpha a}-1)=1$ · $U_d = \frac{Bpa}{\ln[Apa/\ln(1+1/\gamma)]}$ ($A=14{,}6$, $B=365$, $\gamma\approx 1/500$; $p\text{ [mmHg]}, a\text{ [cm]}, U_d\text{ [V]}$) |
| **Hava ampirik & $\delta$** | $U_d = 6{,}72\sqrt{pa} + 24{,}36\,pa$ ($p\text{ [atm]}, a\text{ [cm]}, U_d\text{ [kV]}$) · $\delta = 0{,}386\frac{p\text{ [mmHg]}}{273 + T[^\circ\text{C}]}$ · $U_d(\delta)=\delta U_d$ |
| **Peek korona alanı** | $E_k = 21{,}2\,m\,\delta\left(1 + \frac{0{,}301}{\sqrt{r\delta}}\right)\text{ kV}_{\text{eff}}/\text{cm}$ ($r$ [cm]) |
| **Korona gerilimleri** | $U_0 = \{2;\,\sqrt{3}\}E_0 m r\ln(a/r)$ (1-faz: $2$, 3-faz: $\sqrt{3}$) · $U_k = U_0\delta(1 + 0{,}301/\sqrt{r\delta})$ |
| **Demet GMR & GMD** | $n=2:\sqrt{r'd}$ · $n=3:\sqrt[3]{r' d^2}$ · $n=4:1{,}09\sqrt[4]{r' d^3}$ ($A$: $1,\; 1{,}73,\; 2{,}12$) · $\text{GMD}=\sqrt[3]{a_{12}a_{23}a_{31}}$ |
| **Peek 3-faz kaybı** | $P_k = \frac{241}{\delta}(f+25)\sqrt{\frac{r}{a}}\cdot 10^{-5}\cdot(U - U_0)^2\ \text{kW/km}$ |

### 10.4. Temel Sabitler ve Kritik Kontrol Listesi

* $\varepsilon_0 = 8{,}854\times 10^{-12}\text{ F/m}$, $E_{d,\text{hava}} \approx 30\text{ kV/cm}$ (tepe) / $21{,}2\text{ kV}_{\text{eff}}/\text{cm}$ (etkin). Kapasite $C$ hesabında $l, a, r$ **metre**, $S$ **metrekare ($\text{m}^2$)** cinsinden girilir; $E$ hesabında $U$ [kV] ve uzunluk [cm] kullanılırsa doğrudan `kV/cm` çıkar.
* **Ezber yerine türetim:** Açık hesap sorularında temel formülü doğrudan yazmak yerine 1B Laplace denkleminden ($\nabla^2 V = 0$) sınır koşullarıyla türetmek tam puan için esastır.
* **Sık yapılan tuzaklar:** (1) Tabakalı düzlemsel sistemde $S_1 \neq S_2$ verilirse $A$ kısayolunu değil $C_i$'leri kullan! (2) Düzlemsel $V(x), E(x)$ ve küresel $V(r), E(r)$ grafik şekillerini net çiz! (3) Örgülü iletkende dış çap verilirse $0{,}81r$ kuralını kontrol et! (4) 3'lü demet GMR ifadesi $(d\cdot r^2)^{1/3}$ **değil**, **$\sqrt[3]{r\cdot d^2}$**! (5) $\text{SF}_6$ vs vakumlu kesici farklarını ve Buchholz rölesi / basınç kontrol valfi / trafo yağı görevlerini eksiksiz özetle!

---

## Bölüm 11: Çalışma Soruları ve Uygulama Seti

> [!IMPORTANT]
> **Bu Bölüm Nasıl Hazırlandı?**
> Bu bölümde Yüksek Gerilim Tekniği müfredatındaki başlıca problem tipleri, uygulamalar ve sözel/grafik sorular konu bazında gruplandırılmıştır. Tekrarlayan yapılar birleştirilerek **tamamen özgün sayısal verilerle doğrulanmış 17 kapsamlı problem (`11.1`–`11.8`)**, **17 tam cevaplı sözel, kavramsal ve grafik çizim sorusu (`11.9`)** ve **5 ileri düzey problem ve türetim uygulaması (`11.10`)** sunulmuştur. Her çözümde **Çözüm Stratejisi + Adım Adım KaTeX Hesaplama + Kritik Tuzak** yer alır.
>
> **Etiket Rehberi:**
> * **`🎯 Temel Sınav Kalıbı`:** Müfredatın merkezinde yer alan ve uygulamalarda sıkça karşılaşılan temel soru kalıpları.
> * **`⚠️ Karma (Temel Sınav Kalıbı + Pekiştirme)`:** Ana gövdesi temel kalıp olup konuyu bütüncül pekiştirmek için ek alt şık içeren sorular.
> * **`📘 Pekiştirme`:** Konuyu derinleştirmek ve farklı senaryoları görmek için hazırlanan pekiştirici kalıplar.
> * **`⭐ İleri Düzey Uygulama`:** Ek türetim ve çok adımlı karşılaştırma içeren kapsamlı uygulama soruları (`11.10`).

---

### 11.0. Sınav Stratejisi: Hangi Konudan Ne Tip Sorular Çıkar?

| Konu Kategorisi | Vize Olasılığı | Final Olasılığı | Beklenen Soru Kalıbı | En Kritik Sınav Tuzağı |
| :--- | :---: | :---: | :--- | :--- |
| **Çok Tabakalı Düzlemsel Sistemler** | **Çok Yüksek (Garanti)** | **Çok Yüksek** | 3–4 seri tabakada $U_i, E_i, C_{\text{eş}}$, zincirleme delinme, $U_{\max}$, yalnızca 1. tabaka / 1. & 3. tabaka delinme aralığı; farklı $S_i$ tuzağı | İlk delinen tabaka kısa devre olur; kalan tabakalar için **$A'$ yeniden hesaplanır**; $S_1 \neq S_2$ iken $A = \sum a_i/\varepsilon_i$ çalışmaz |
| **Eş Merkezli Küresel Sistemler** | **Çok Yüksek (Garanti)** | **Çok Yüksek** | Optimum tasarım ($r_2 = 2r_1$), $U_d$–$(r_1/r_2)$ parabolü, $r_A/r_B$ kökleri, 3 bölge analizi, $C$'den $r_1$ bulma, hacim hesabı | $r_1/r_2 < r_A/r_2$ → kısmi deşarj, $r_1/r_2 > r_B/r_2$ → tam delinme ayrımı; $\text{cm} \leftrightarrow \text{m}$ dönüşümü |
| **Tek & Çok Tabakalı Silindirsel Sistemler** | **Orta–Yüksek** *(kapsama göre)* | **Çok Yüksek (Garanti)** | Laplace türetimi, optimum $p = e$, ekonomik $p = 2{,}21$, oyuk iletken, 3 tabakalı kablo zincirleme delinme ve $C$ | $\ln$ yerine $\log_{10}$ kullanmak; $C$'de $l$'yi cm yazmak; 3-fazda $U_{\text{faz}} = U_{\text{hat}}/\sqrt{3}$ unutmak |
| **Düzgün Zorlanmalı Kablo & Geçit İzolatörü** | **Düşük–Orta** | **Çok Yüksek (Garanti)** | Tek vs 2 tabakalı kablo ($E_{\max}, \eta, U_d$, hacim oranı); 2 tabakalı buşingde min. hava kalınlığı; kondansatörlü buşing $l_i, C_i, U_i, E_{\max}$ | 36 / 34,5 kV 3-fazlı buşingde **hat gerilimini $\sqrt{3}$'e bölmemek**; çap–yarıçap karışıklığı |
| **Yaklaşık $E_{\max}$ & Schwaiger $\eta$** | *Düşük* | **Çok Yüksek** | Silindir–düzlem / silindir–silindir çıkarım + sayısal $U_d$ veya $E_{\max}$; bileşik küre+silindir kondansatör | $k$ düzeltme katsayısını paydaya yazmak; çap (mm) verilip açıklığı (cm) vererek şaşırtmak |
| **Gazlarda Deşarj, Townsend, Paschen, SF₆ / Vakum** | *Düşük* | **Yüksek** | Townsend $\alpha,\gamma$ ve kendiliğinden deşarj, Paschen $U_d = f(p\cdot a)$ yorumu, $\delta$ düzeltmesi, $\text{SF}_6$ vs vakumlu kesici | Paschen minimumunun solunda/sağında zıt davranışı karıştırmak; $\delta$'da °C yerine K yazmayı unutmak |
| **Korona Deşarjı, Peek & Demet İletken** | *Vize Dışı* | **Çok Yüksek (Garanti)** | 3-fazlı hatta Peek $U_k, U_0, R_k, P_k, P_T$; 3'lü/4'lü demet iletkene dönüşüm ve GMR hesabı | Örgülü iletkende $0{,}81r$; 3'lü demette $\sqrt[3]{r d^2}$ (asla $\sqrt[3]{d r^2}$ değil!); 3~ Peek kaybını ikinci kez 3 ile çarpmak |
| **Sözel, Kavramsal & Grafik Çizimi** | **Çok Yüksek** | **Çok Yüksek** | Tek katmanlı düzlemsel/küresel $V$ ve $E$ grafiği; Buchholz/basınç valfi/trafo yağı; $\text{SF}_6$; yalıtkan yorumlama; mesnet izolatörü | İstenen açıklamaları eksik bırakmak; formülü çıkarmadan doğrudan ezbere yerine koymak |

> [!IMPORTANT]
> **Sınav Kapsamı, Düzeni ve Puanlama Kuralları:**
> * **Kümülatif Final Yapısı:** Final sınavı hem vize hem vize sonrası konuları kapsar (yaklaşık %50 vize + %50 final ağırlığında). Ayrıca çok tabakalı silindirsel ve geçit izolatörü soruları doğrudan vize temelini kullanır.
> * **Sayısal + Sözel Karma Format:** Sınavlarda genellikle 4–5 soru yer alır; sayısal hesapların yanında **grafik çizimi** ($V$ ve $E$ dağılımları) ve **kavramsal/sözel sorular** (10–25 puan bandında) mutlaka bulunur.
> * **Formül Bilgisi:** Deşarj ve korona formülleri karmaşık katsayılar içerdiğinden kaynaklarda/formül sayfalarında sıkça verilir; ancak **Laplace çıkarımı, $E, V, C$, optimum oranlar, çok tabakalı sistemler ve yaklaşık alan** bağıntılarının tamamı bilinmeli ve istendiğinde **sıfırdan türetilebilmelidir**.
> * **Sık Puan Kaybı Nedenleri (Değerlendirme Ölçütleri):** (1) *"İfadeyi çıkarınız"* denilen soruda türetim yapmadan doğrudan son formüle sayı koymak, (2) İstenen sözel açıklamaları eksik bırakmak, (3) Korona direncini ($R_k$) yanlış hesaplayıp kaybı zincirleme bozmak, (4) Sadece birkaç dağınık denklem yazıp soruyu yarım bırakmak. Çözümlerin sıralı ve temiz adımlarla sunulması esastır.

> [!WARNING]
> **Sınavlarda En Sık Yapılan 12 Kritik YGT Hatası ve Tuzağı:**
> 1. **$U_{\text{etkin}}$ (rms) ile $U_{\max} = \sqrt{2}\,U_{\text{etkin}}$ (Tepe Değer) Karışıklığı:** Delinme dayanımı $E_d$ çoğu kez tepe değerle verilirken şebeke gerilimleri etkin (rms) verilir; soruda hangi büyüklüğün istendiğini kontrol edin.
> 2. **3-Faz Hat Gerilimi ($\div\sqrt{3}$) Hatası:** Tek damarlı kablo, geçit izolatörü ve zincir izolatör hesaplarında her zaman **faz gerilimi** $U_{\text{faz}} = U_{\text{hat}}/\sqrt{3}$ kullanılır.
> 3. **Birim Dönüşümleri:** $\text{kV/cm} \leftrightarrow \text{kV/mm} \leftrightarrow \text{V/m}$, $\text{cm} \leftrightarrow \text{mm}$, $\text{pF/m} \leftrightarrow \text{nF/km}$ dönüşümlerini en başta sabitleyin. Kapasite $C$ hesabında $\varepsilon_0 = 8{,}854\times 10^{-12}\text{ F/m}$ kullanırken **tüm uzunlukları metreye**, alanları $\text{m}^2$'ye çevirin!
> 4. **Yarıçap ($r$) ile Çap ($d = 2r$) Karışıklığı:** Özellikle silindir–düzlem, geçit izolatörü ve korona sorularında sıklıkla **çap** (mm/cm) verilir; formüle mutlaka **yarıçap $r = d/2$** yazın.
> 5. **Seri Delinme Zinciri Yanılgısı:** Çok tabakalı sistemde ilk delinen tabaka **iletken (kısa devre)** olur ve gerilimin tamamı kalan tabakalara biner! *"Tek tabaka delindi, sistem bitti"* demek veya kalan tabakaları $A'$ ile yeniden hesaplamamak en ağır puan kaybıdır.
> 6. **$\varepsilon_r E = \text{sbt}$ ve En Zayıf Tabaka Tuzağı:** En büyük elektrik alan $E$ en küçük $\varepsilon_r$ tabakasında oluşur; ancak ilk delinen tabaka $E_i$ büyüğüne göre değil, **$E_i / E_{di}$ oranı en büyük (veya $E_{di}\varepsilon_{ri}$ çarpımı en küçük)** tabakaya göre belirlenir!
> 7. **Farklı Yüzey Alanları ($S_1 \neq S_2 \neq S_3$) Tuzağı:** Seri düzlemsel tabakaların alanları farklıysa $A = \sum a_i/\varepsilon_{ri}$ **geçersizdir**; mutlaka $C_i = \varepsilon_0\varepsilon_{ri}S_i/a_i$ ve $A_S = \sum \frac{a_i}{\varepsilon_{ri}S_i}$ kullanın.
> 8. **$\ln$ (Doğal Logaritma) ile $\log_{10}$ Karışıklığı:** Eş eksenli silindirsel elektrot, yaklaşık silindir ve Peek korona formüllerinin tamamında **doğal logaritma ($\ln$)** vardır ($\ln 10 \approx 2{,}3026$!).
> 9. **Optimum Boyutlandırma Oranları:** Küresel sistemde $r_1/r_2 = 1/2 = 0{,}5$ ($p = 2$), ekonomik $p \approx 1{,}8$; silindirsel sistemde $r_1/r_2 = 1/e \approx 0{,}368$ ($p = e \approx 2{,}718$), ekonomik $p \approx 2{,}21$ değerlerini karıştırmayın.
> 10. **Schwaiger Parametreleri:** $p = \dfrac{r_1 + a}{r_1} = \dfrac{r_2}{r_1}$, $q = \dfrac{r_1 + a}{r_2}$ (eş merkezli/eş eksenlide $p = q = r_2/r_1$) ve yararlanma faktörü $\eta = \dfrac{\alpha}{a} = \dfrac{E_{\text{ort}}}{E_{\max}}$ tanımlarını koruyun.
> 11. **Paschen Eğrisi Sol/Sağ Bölge ve $\delta$ Sıcaklık Birimi:** Minimumun solunda ($p\cdot a$ küçük) serbest yol çok uzun olduğu için çarpışma azdır; sağında ($p\cdot a$ büyük) serbest yol çok kısa olduğu için enerji birikmez — her iki yönde de $U_d$ artar! Bağıl hava yoğunluğu $\delta = 0{,}386\dfrac{p\text{ [mmHg]}}{273 + T[^\circ\text{C}]}$ formülünde $T$'nin Kelvin karşılığı ($273 + T$) kullanılır.
> 12. **Korona Yüzey Faktörü ($m_1, m_2$), Örgülü Katsayı ($0{,}81$) ve 3'lü Demet GMR:** Örgülü iletkende dış çap verilirse $r' = 0{,}81r$; $n=3$ demet iletkende doğru ifade **$\text{GMR}_3 = \sqrt[3]{r'\,d^2}$**'dir (asla $\sqrt[3]{d\,r'^2}$ değil!). 3-fazlı Peek kaybında faz-faz $(U - U_0)^2$ kullanıyorsanız **tekrar $3$ ile çarpmayın**!

---

### 11.1. Çok Tabakalı Düzlemsel Sistemler ve Sınır Yüzeyde Kırılma

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * 3 veya 4 seri tabakalı düzlemsel sistemde $U_i, E_i, C_{\text{eş}}$, adım adım zincirleme delinme analizi, hiçbir tabaka delinmeden $U_{\max}$ ve **yalnızca 1. tabakanın (veya 1. ve 3. tabakanın)** delinmesi için gerilim aralığı.
> * Farklı yüzey alanlı ($S_1 \neq S_2 \neq S_3$) seri tabakalar ve karma seri–paralel düzen.
> * Eğik gelen elektrik alanın iki dielektrik sınırında kırılması (**yatayla** verilen açıyı $90^\circ - \theta$ ile normale çevirme tuzağı!).

#### Soru 1.1: Dört Tabakalı Seri Düzlemsel Sistemde Zincirleme Delinme ve Yalnızca 1. Tabaka Aralığı

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

Yüzey alanı $S = 500\text{ cm}^2 = 0{,}05\text{ m}^2$ olan 4 tabakalı seri düzlemsel sisteme $U = 420\text{ kV}$ uygulanmıştır ($\varepsilon_0 = 8{,}854\times 10^{-12}\text{ F/m}$):
* T1 (Hava): $a_1 = 0{,}15\text{ cm},\; \varepsilon_{r1} = 1,\; E_{d1} = 30\text{ kV/cm}$
* T2 (Yağ): $a_2 = 0{,}6\text{ cm},\; \varepsilon_{r2} = 2{,}4,\; E_{d2} = 200\text{ kV/cm}$
* T3 (Kağıt): $a_3 = 1{,}2\text{ cm},\; \varepsilon_{r3} = 4,\; E_{d3} = 150\text{ kV/cm}$
* T4 (Porselen): $a_4 = 1{,}8\text{ cm},\; \varepsilon_{r4} = 6,\; E_{d4} = 120\text{ kV/cm}$

**(a)** Tabaka gerilimleri ($U_i$) ve elektrik alanlarını ($E_i$), **(b)** eşdeğer kapasiteyi ($C_{\text{eş}}$), **(c)** $420\text{ kV}$'ta zincirleme delinme incelemesini, **(d)** hiçbir tabaka delinmeden uygulanabilecek maksimum gerilimi ($U_{\max}$), **(e)** yalnızca 1. tabakanın delinip diğerlerinin sağlam kalması için gerilim aralığını bulunuz.

![Soru 1.1 — Dört Tabakalı Seri Düzlemsel Sistem ve Kısmi Delinme Aralığı](images/q1_dort_tabakali_duzlemsel.svg)

##### Basit Çözüm

* **(a)** $A = \frac{0{,}15}{1} + \frac{0{,}6}{2{,}4} + \frac{1{,}2}{4} + \frac{1{,}8}{6} = \mathbf{1{,}00\text{ cm}}$; $E_i = \frac{420}{\varepsilon_{ri} A}$, $U_i = E_i a_i$:
  * T1: $\mathbf{420\text{ kV/cm}},\; \mathbf{63\text{ kV}}$ · T2: $\mathbf{175\text{ kV/cm}},\; \mathbf{105\text{ kV}}$ · T3: $\mathbf{105\text{ kV/cm}},\; \mathbf{126\text{ kV}}$ · T4: $\mathbf{70\text{ kV/cm}},\; \mathbf{126\text{ kV}}$.
* **(b)** $C_{\text{eş}} = \dfrac{8{,}854\times 10^{-12}\times 0{,}05}{0{,}01} = \mathbf{44{,}27\text{ pF}}$.
* **(c)** $E_1=420>30$ (T1 delinir) $\to A'=0{,}85 \implies E_2'=205{,}88>200$ (T2 delinir) $\to A''=0{,}60 \implies E_3''=175{,}0>150$ (T3 delinir) $\to E_4'''=420/1{,}8=233{,}33>120$ (**TAM DELİNME**).
* **(d)** $\min(E_{di}\varepsilon_{ri}) = 30 \implies U_{\max} = 30\times 1{,}00 = \mathbf{30\text{ kV}}$.
* **(e)** T1 sonrası $A' = 0{,}85 \implies U_{d2}' = 480\times 0{,}85 = \mathbf{408\text{ kV}} \implies \mathbf{30\text{ kV} < U < 408\text{ kV}}$.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Eşit alanlı seri tabakalarda önce $A = \sum a_i/\varepsilon_{ri}$ hesaplanır. Delinme zincirinde her kırılan tabaka devreden çıkarılır (kısa devre edilir) ve **kalan tabakalarla yeni $A'$** hesaplanır.

1. **(a) Tabaka gerilimleri ve elektrik alanları:**
   $$A = \frac{0{,}15}{1} + \frac{0{,}6}{2{,}4} + \frac{1{,}2}{4} + \frac{1{,}8}{6} = 0{,}15 + 0{,}25 + 0{,}30 + 0{,}30 = \mathbf{1{,}00\text{ cm}}$$
   $E_i = \dfrac{U}{\varepsilon_{ri}A}$ ve $U_i = E_i a_i$:
   * **T1:** $E_1 = \dfrac{420}{1\times 1} = \mathbf{420\text{ kV/cm}}$, $\;U_1 = \mathbf{63\text{ kV}}$
   * **T2:** $E_2 = \dfrac{420}{2{,}4\times 1} = \mathbf{175\text{ kV/cm}}$, $\;U_2 = \mathbf{105\text{ kV}}$
   * **T3:** $E_3 = \dfrac{420}{4\times 1} = \mathbf{105\text{ kV/cm}}$, $\;U_3 = \mathbf{126\text{ kV}}$
   * **T4:** $E_4 = \dfrac{420}{6\times 1} = \mathbf{70\text{ kV/cm}}$, $\;U_4 = \mathbf{126\text{ kV}}$ *(Kontrol: $63+105+126+126 = 420\text{ kV}\;\checkmark$)*

2. **(b) Eşdeğer kapasite ($A = 0{,}01\text{ m}$):**
   $$C_{\text{eş}} = \frac{\varepsilon_0 S}{A} = \frac{8{,}854\times 10^{-12}\times 0{,}05}{0{,}01} = \mathbf{44{,}27\text{ pF}}$$
   *(Tekil kapasiteler: $C_1 = 295{,}13,\; C_2 = 177{,}08,\; C_3 = 147{,}57,\; C_4 = 147{,}57\text{ pF}$.)*

3. **(c) $420\text{ kV}$'ta zincirleme delinme analizi:**
   * **Adım 1:** $E_1 = 420 > 30$ → **T1 delinir (kısa devre)**. Diğerleri başlangıçta sağlam ($175 < 200$, $105 < 150$, $70 < 120$).
   * **Adım 2 (T2, T3, T4 kaldı):** $A' = 0{,}25 + 0{,}30 + 0{,}30 = \mathbf{0{,}85\text{ cm}}$.
     $$E_2' = \frac{420}{2{,}4\times 0{,}85} = \mathbf{205{,}88} > 200\ (\text{T2 delinir!}), \quad E_3' = 123{,}53 < 150, \quad E_4' = 82{,}35 < 120$$
   * **Adım 3 (T3, T4 kaldı):** $A'' = 0{,}30 + 0{,}30 = \mathbf{0{,}60\text{ cm}}$.
     $$E_3'' = \frac{420}{4\times 0{,}60} = \mathbf{175{,}0} > 150\ (\text{T3 delinir!}), \quad E_4'' = 116{,}67 < 120$$
   * **Adım 4 (yalnız T4 kaldı):** $E_4''' = \dfrac{420}{1{,}8} = \mathbf{233{,}33} > 120 \implies$ **T4 de delinir ⇒ TAM DELİNME!**

4. **(d) Hiçbir tabakanın delinmemesi için $U_{\max}$:**
   $E_{di}\varepsilon_{ri}$ çarpımları: T1 = **$30$** (en küçük), T2 = $480$, T3 = $600$, T4 = $720$.
   $$U_{\max} = 30 \times A = 30 \times 1{,}00 = \mathbf{30\text{ kV}} \implies U < 30\text{ kV}$$

5. **(e) Yalnızca T1'in delinmesi için gerilim aralığı:**
   * **Alt sınır:** T1'in delinmesi için $U > 30\text{ kV}$.
   * **Üst sınır:** T1 kısa devre olduktan sonra ($A' = 0{,}85$) kalanların delinme sınırları:
     $$U_{d2}' = 480\times 0{,}85 = \mathbf{408\text{ kV}}, \quad U_{d3}' = 600\times 0{,}85 = 510\text{ kV}, \quad U_{d4}' = 720\times 0{,}85 = 612\text{ kV}$$
     En küçük sınır **$408\text{ kV}$**'tur. Sonuç: **$\mathbf{30\text{ kV} < U < 408\text{ kV}}$**.

> [!WARNING]
> **Kritik Tuzak:** (e) şıkkında üst sınırı ilk $A = 1{,}00$ ile $480\text{ kV}$ hesaplamak büyük hatadır! T1 zaten delinip iletken olduğu için T2'nin dayanım sınırı **$A' = 0{,}85$** ile **$408\text{ kV}$** olarak düşer.

---

#### Soru 1.2: Farklı Yüzey Alanlı 3 Tabaka ve Seçilmiş Kısmi Delinme Aralığı

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

* **Bölüm A (Farklı Yüzey Alanları):** $U = 120\text{ kV}$ gerilim uygulanan 3 tabakalı seri düzlemsel sistemde:
  * T1: $a_1 = 2\text{ cm},\; \varepsilon_{r1} = 2{,}5,\; S_1 = 4\text{ cm}^2,\; E_{d1} = 25\text{ kV/cm}$
  * T2: $a_2 = 3\text{ cm},\; \varepsilon_{r2} = 5,\; S_2 = 6\text{ cm}^2,\; E_{d2} = 60\text{ kV/cm}$
  * T3: $a_3 = 4\text{ cm},\; \varepsilon_{r3} = 2,\; S_3 = 5\text{ cm}^2,\; E_{d3} = 35\text{ kV/cm}$
  $A_S$ ifadesini çıkararak $E_i, U_i, C_{\text{eş}}$, delinme kontrolünü ve $U_{\max}$'ı bulunuz.
* **Bölüm B (T1 ve T3 Delinirken T2 Sağlam Kalsın):** Eşit alanlı 3 tabakalı seri sistemde T1 ($a_1 = 4\text{ mm},\; \varepsilon_{r1} = 6,\; E_{d1} = 85\text{ kV/cm}$), T2 ($a_2 = 10\text{ mm},\; \varepsilon_{r2} = 3,\; E_{d2} = 280\text{ kV/cm}$) ve T3 ($a_3 = 2\text{ mm},\; \varepsilon_{r3} = 1,\; E_{d3} = 30\text{ kV/cm}$) veriliyor. Yalnızca T1 ve T3'ün delinip T2'nin sağlam kalması için gerilim aralığını bulunuz.

##### Basit Çözüm

* **Bölüm A:** $A_S = \frac{2}{10} + \frac{3}{30} + \frac{4}{10} = \mathbf{0{,}70\text{ cm}^{-1}}$ ($70\text{ m}^{-1}$).
  * T1: $\mathbf{17{,}14\text{ kV/cm}},\; \mathbf{34{,}29\text{ kV}}$ · T2: $\mathbf{5{,}71\text{ kV/cm}},\; \mathbf{17{,}14\text{ kV}}$ · T3: $\mathbf{17{,}14\text{ kV/cm}},\; \mathbf{68{,}57\text{ kV}}$ (hepsi sağlam).
  * $C_{\text{eş}} = \dfrac{8{,}854\times 10^{-12}}{70} = \mathbf{0{,}126\text{ pF}}$, $U_{\max} = \min(E_{di}\varepsilon_{ri}S_i)\cdot A_S = 250\times 0{,}70 = \mathbf{175\text{ kV}}$.
* **Bölüm B:** Sıra T3 ($30$) → T1 ($510$) → T2 ($840$). T3 sonrası $A' = \frac{0{,}4}{6} + \frac{1{,}0}{3} = 0{,}40\text{ cm} \implies U > 85\times 6\times 0{,}40 = \mathbf{204\text{ kV}}$ ve $U < 280\times 1{,}0 = \mathbf{280\text{ kV}}$ → **$\mathbf{204\text{ kV} < U < 280\text{ kV}}$**.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Seri bağlı kapasitörlerde $Q_1 = Q_2 = Q_3 = U C_{\text{eş}}$ eşitliği **alanlar farklı olsa da** geçerlidir. Ancak $C_i = \varepsilon_0\varepsilon_{ri}S_i/a_i$ içinde $S_i$ sadeleşmez!

1. **Bölüm A — Farklı Yüzey Alanlı Türetim ve Hesap:**
   $$\frac{1}{C_{\text{eş}}} = \frac{1}{\varepsilon_0}\sum_{i=1}^{3}\frac{a_i}{\varepsilon_{ri}S_i} = \frac{A_S}{\varepsilon_0} \implies E_i = \frac{U_i}{a_i} = \frac{U}{\varepsilon_{ri}S_i A_S}$$
   $$A_S = \frac{2}{2{,}5\times 4} + \frac{3}{5\times 6} + \frac{4}{2\times 5} = 0{,}20 + 0{,}10 + 0{,}40 = \mathbf{0{,}70\text{ cm}^{-1}}$$
   * **Alan ve gerilimler ($U = 120\text{ kV}$):**
     * T1: $E_1 = \dfrac{120}{10\times 0{,}70} = \mathbf{17{,}14\text{ kV/cm}}$, $\;U_1 = \mathbf{34{,}29\text{ kV}}$ ($< 25$, sağlam)
     * T2: $E_2 = \dfrac{120}{30\times 0{,}70} = \mathbf{5{,}71\text{ kV/cm}}$, $\;U_2 = \mathbf{17{,}14\text{ kV}}$ ($< 60$, sağlam)
     * T3: $E_3 = \dfrac{120}{10\times 0{,}70} = \mathbf{17{,}14\text{ kV/cm}}$, $\;U_3 = \mathbf{68{,}57\text{ kV}}$ ($< 35$, sağlam)
   * **Kapasite ($A_S = 70\text{ m}^{-1}$):** $C_{\text{eş}} = \dfrac{8{,}854\times 10^{-12}}{70} = \mathbf{0{,}126\text{ pF}}$.
   * **Maksimum güvenli gerilim:** $E_{di}\varepsilon_{ri}S_i$ çarpımları T1 = **$250$** (en küçük), T2 = $1800$, T3 = $350$:
     $$U_{\max} = \min_i(E_{di}\varepsilon_{ri}S_i)\cdot A_S = 250 \times 0{,}70 = \mathbf{175\text{ kV}}$$

2. **Bölüm B — T1 ve T3 Delinip T2 Sağlam Kalsın:**
   * Delinme sırası ($E_{di}\varepsilon_{ri}$): **T3 ($30$)** → **T1 ($510$)** → **T2 ($840$)**.
   * **Alt sınır:** T3 ilk delindikten sonra kalan T1–T2 ikilisinde $A' = \dfrac{0{,}4}{6} + \dfrac{1{,}0}{3} = \mathbf{0{,}40\text{ cm}}$. T1'in de delinmesi için:
     $$U > E_{d1}\varepsilon_{r1}A' = 85\times 6\times 0{,}40 = \mathbf{204\text{ kV}}$$
   * **Üst sınır:** Hem T1 hem T3 kısa devre olduğunda tüm gerilim T2'ye biner:
     $$U < E_{d2}\cdot a_2 = 280 \times 1{,}0 = \mathbf{280\text{ kV}}$$
   * **Cevap:** **$\mathbf{204\text{ kV} < U < 280\text{ kV}}$**.

> [!WARNING]
> **Kritik Tuzak:** Bölüm B'de alt sınırı T3'ü çıkarmadan ilk $A$ ile bulmak yanlış sonuç verir; önce **en zayıf T3** kısa devre edilip yeni $A' = 0{,}40$ ile T1'in delinme eşiği hesaplanmalıdır.

---

#### Soru 1.3: Karma Seri–Paralel Düzlemsel Sistem ve Eğik Sınır Yüzeyde Kırılma

> **Sınav Etiketi:** ⚠️ Karma — Bölüm B **🎯 Temel Sınav Kalıbı**; Bölüm A **📘 Pekiştirme**

* **Bölüm A (Karma Seri–Paralel):** $U = 150\text{ kV}$, $S_1 = S_2 = S_3 = 12\text{ cm}^2$. Sol kolda seri T1 ($a_1 = 1{,}0\text{ cm},\; \varepsilon_{r1} = 1,\; E_{d1} = 30$) ve T2 ($a_2 = 2{,}0\text{ cm},\; \varepsilon_{r2} = 4,\; E_{d2} = 110$); sağ kolda paralel T3 ($a_3 = 3{,}0\text{ cm},\; \varepsilon_{r3} = 3,\; E_{d3} = 65$). $U_i, E_i, C_{\text{eş}}$, delinme analizi ve $U_{\max}$'ı bulunuz.
* **Bölüm B (Eğik Sınır Yüzeyde Kırılma):** Trafo yağından ($\varepsilon_{r1} = 2{,}4$) porselene ($\varepsilon_{r2} = 4{,}8,\; E_{d2} = 55\text{ kV/cm}$) geçen elektrik alan çizgisi **yatayla $35^\circ$** açı yaparak $E_1 = 90\text{ kV/cm}$ şiddetinde gelmektedir. $\alpha_2$, $E_{t2}$, $E_{n2}$, bileşke $|E_2|$ değerlerini bularak delinme yorumu yapınız.

![Soru 1.3 — Karma Seri–Paralel Düzlemsel Sistem ve Eğik Sınır Yüzeyde Kırılma](images/q2_karma_duzlemsel_kirilma.svg)

##### Basit Çözüm

* **Bölüm A:** $A_{\text{sol}} = 1{,}5\text{ cm} \implies U_1 = \mathbf{100}$, $U_2 = \mathbf{50}$, $U_3 = \mathbf{150\text{ kV}}$; $E_1 = \mathbf{100}$, $E_2 = \mathbf{25}$, $E_3 = \mathbf{50\text{ kV/cm}}$; $C_{\text{eş}} = 0{,}708 + 1{,}062 = \mathbf{1{,}771\text{ pF}}$. T1 delinir ($100>30$), $E_2'=75<110$, $E_3=50<65$ (**kısmi deşarj**); $U_{\max} = \mathbf{45\text{ kV}}$.
* **Bölüm B:** $\alpha_1 = 90^\circ - 35^\circ = \mathbf{55^\circ}$, $E_{t2} = 90\sin 55^\circ = \mathbf{73{,}72\text{ kV/cm}}$, $E_{n2} = 90\cos 55^\circ\cdot\frac{2{,}4}{4{,}8} = \mathbf{25{,}81\text{ kV/cm}}$, $\tan\alpha_2 = 2\tan 55^\circ \implies \alpha_2 = \mathbf{70{,}7^\circ}$, $|E_2| = \sqrt{73{,}72^2 + 25{,}81^2} = \mathbf{78{,}11\text{ kV/cm}}$ (yüzeysel atlama riski).

##### Konu Anlatımlı Çözüm

1. **Bölüm A — Karma Seri–Paralel Sistem:**
   * Sol kol ($A_{\text{sol}} = \frac{1}{1} + \frac{2}{4} = 1{,}5\text{ cm}$):
     $$U_1 = \frac{1{,}0}{1{,}5}\times 150 = \mathbf{100\text{ kV}}, \quad U_2 = \mathbf{50\text{ kV}}, \quad E_1 = \mathbf{100\text{ kV/cm}}, \quad E_2 = \mathbf{25\text{ kV/cm}}$$
   * Sağ kol (paralel): $U_3 = \mathbf{150\text{ kV}}$, $E_3 = 150/3 = \mathbf{50\text{ kV/cm}}$.
   * Eşdeğer kapasite ($S = 12\times 10^{-4}\text{ m}^2$):
     $$C_{\text{sol}} = \frac{\varepsilon_0 S}{0{,}015} = 0{,}708\text{ pF}, \quad C_3 = \frac{3\varepsilon_0 S}{0{,}03} = 1{,}062\text{ pF} \implies C_{\text{eş}} = \mathbf{1{,}771\text{ pF}}$$
   * **Delinme analizi:** $E_1 = 100 > 30 \implies$ **T1 delinir!** T1 kısa devre olunca $E_2' = 150/2 = 75 < 110$ (T2 sağlam) ve $E_3 = 50 < 65$ (T3 sağlam) → **kısmi deşarjda kalır**.
   * **Güvenli sınır $U_{\max}$:** T1 → $30\times 1\times 1{,}5 = \mathbf{45\text{ kV}}$, T2 → $660\text{ kV}$, T3 → $195\text{ kV}$ $\implies U_{\max} = \mathbf{45\text{ kV}}$.

2. **Bölüm B — Eğik Sınır Yüzeyde Kırılma:**
   * **Normalle yapılan açı:** Yatayla $35^\circ \implies \alpha_1 = 90^\circ - 35^\circ = \mathbf{55^\circ}$.
   * Teğetsel ve normal bileşenler:
     $$E_{t2} = E_{t1} = 90\sin 55^\circ = \mathbf{73{,}72\text{ kV/cm}}$$
     $$E_{n1} = 90\cos 55^\circ = \mathbf{51{,}62\text{ kV/cm}} \implies E_{n2} = E_{n1}\frac{\varepsilon_{r1}}{\varepsilon_{r2}} = 51{,}62\times\frac{2{,}4}{4{,}8} = \mathbf{25{,}81\text{ kV/cm}}$$
   * Kırılma açısı ve bileşke alan:
     $$\tan\alpha_2 = \frac{4{,}8}{2{,}4}\tan 55^\circ = 2{,}8563 \implies \alpha_2 = \mathbf{70{,}7^\circ}$$
     $$|E_2| = \sqrt{73{,}72^2 + 25{,}81^2} = \mathbf{78{,}11\text{ kV/cm}}$$
   * **Delinme yorumu:** Tabaka kalınlığı boyunca **normal bileşen** kıyaslandığında $E_{n2} = 25{,}81 < 55\text{ kV/cm}$ (iç delinme olmaz); ancak **bileşke alan** $|E_2| = 78{,}11 > 55\text{ kV/cm}$ ve özellikle teğet bileşen $E_{t2} = 73{,}72\text{ kV/cm}$ çok yüksek olduğundan sınır yüzey boyunca **yüzeysel boşalma / atlama** tehlikesi oluşur!

> [!WARNING]
> **Kritik Tuzak:** Sınav sorularında açı çoğunlukla **normalle değil, yatay sınır yüzeyiyle** verilir. $35^\circ$'yi doğrudan $\sin/\cos$ içine yazmak tüm çözümü ters çevirir.

---

### 11.2. Eş Merkezli Küresel Elektrot Sistemleri

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * Emniyet katsayılı optimum tasarım ($E_{\max} = 0{,}6 E_d$), yalıtkan hacmi ve sabit $r_2$'de güvenli $r_1$ aralığı.
> * $U_d$–$(r_1/r_2)$ parabolü üzerinde nokta gerilimleri, $r_A, r_B$ kökleri, I/II/III bölge tespiti.
> * Verilen kapasiteden ($C$) iç yarıçap $r_1$'i geri çözmek ve ekonomik ($p = 1{,}8$) kıyaslama.

#### Soru 2.1: Emniyetli Küresel Optimum Tasarım, Yalıtkan Hacmi ve 3 Bölge Analizi

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

Hava yalıtımlı ($\varepsilon_r = 1,\; E_d = 70\text{ kV/cm}$) eş merkezli küresel sistem $U = 140\text{ kV}$ altında elektriksel optimumda ($r_2 = 2r_1$) ve **$E_{\max} = 0{,}6\,E_d$** emniyet sınırında tasarlanacaktır. **(a)** $r_1, r_2$, **(b)** $E_{\min}, \alpha, \eta$, **(c)** $C$ ve yalıtkan hacmi $V$, **(d)** bulunan $r_2$ sabitken $U = 140\text{ kV}$ ve $E_d = 70\text{ kV/cm}$ için güvenli $r_1$ aralığı ve $r_1 = 1{,}5,\; 5,\; 12\text{ cm}$ için deşarj türünü belirleyiniz.

##### Basit Çözüm

* **(a)** $E_{\max} = 0{,}6\times 70 = 42 \implies r_1 = \frac{2\times 140}{42} = \mathbf{6{,}667\text{ cm}}$, $r_2 = \mathbf{13{,}333\text{ cm}}$.
* **(b)** $E_{\min} = \mathbf{10{,}5\text{ kV/cm}}$, $\alpha = \mathbf{3{,}333\text{ cm}}$, $\eta = \mathbf{0{,}50}$.
* **(c)** $C = 4\pi\varepsilon_0(4/30) = \mathbf{14{,}84\text{ pF}}$, $V = \frac{4}{3}\pi(13{,}333^3 - 6{,}667^3) = \mathbf{8\,687{,}9\text{ cm}^3}$.
* **(d)** $r_1^2 - 13{,}333\,r_1 + 26{,}667 = 0 \implies \mathbf{2{,}45\text{ cm} < r_1 < 10{,}88\text{ cm}}$ ($1{,}5$: I. kısmi, $5$: II. sağlıklı, $12$: III. tam delinme).

##### Konu Anlatımlı Çözüm

1. **(a)** Tasarım sınırı: $E_{\max} = 0{,}6\times 70 = 42\text{ kV/cm}$. Optimumda ($E_{\max} = 2U/r_1$):
   $$r_1 = \frac{2\times 140}{42} = \mathbf{6{,}667\text{ cm}}, \qquad r_2 = 2r_1 = \mathbf{13{,}333\text{ cm}}$$
2. **(b)** $E_{\min} = \dfrac{140}{13{,}333 - 6{,}667}\cdot\dfrac{1}{2} = \mathbf{10{,}5\text{ kV/cm}}$, $\;\alpha = \dfrac{140}{42} = \mathbf{3{,}333\text{ cm}}$, $\;\eta = \dfrac{3{,}333}{6{,}667} = \mathbf{0{,}50}$.
3. **(c)** Kapasite ve hacim (optimumda $r_2 = 2r_1$ olduğundan $r_2 - r_1 = r_1$ sadeleşir):
   $$C = 4\pi(8{,}854\times 10^{-12})\frac{0{,}06667\times 0{,}13333}{0{,}06667} = 4\pi\varepsilon_0\left(\frac{4}{30}\right) = \mathbf{14{,}84\text{ pF}}$$
   $$V = \frac{4}{3}\pi(13{,}333^3 - 6{,}667^3) = \mathbf{8\,687{,}9\text{ cm}^3}$$
4. **(d)** Güvenli $r_1$ sınırları ($70 = \dfrac{140\times 13{,}333}{r_1(13{,}333 - r_1)}$):
   $$r_1^2 - 13{,}333\,r_1 + 26{,}667 = 0 \implies \Delta = 177{,}78 - 106{,}67 = 71{,}11$$
   $$r_A = \mathbf{2{,}45\text{ cm}}, \qquad r_B = \mathbf{10{,}88\text{ cm}} \implies \mathbf{2{,}45\text{ cm} < r_1 < 10{,}88\text{ cm}}$$
   * $r_1 = 1{,}5\text{ cm} < 2{,}45\text{ cm}$ → **I. Bölge (Kısmi deşarj / korona)**.
   * $r_1 = 5\text{ cm}$ → **II. Bölge (Sağlıklı / deşarj yok)**.
   * $r_1 = 12\text{ cm} > 10{,}88\text{ cm}$ → **III. Bölge (Tam delinme)**.

> [!WARNING]
> **Kritik Tuzak:** Optimum eş merkezli kürede $r_2 = 2r_1$ olduğu için kapasite formülü $C = 4\pi\varepsilon_0 \cdot 2r_1 = 4\pi\varepsilon_0 r_2$'ye sadeleşir; ayrıca **$r_1$'in metreye çevrilmesini** asla atlamayın!

---

#### Soru 2.2: Küresel Delinme Parabolü, Kapasiteden r₁ Hesabı ve Ekonomik Optimum

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

Hava yalıtımlı ($\varepsilon_r = 1,\; E_d = 30\text{ kV/cm}$) eş merkezli küresel sistemde $r_2 = 36\text{ cm}$'dir. **(a)** $U_d$–$(r_1/r_2)$ parabolü üzerinde $r_1/r_2 = 0{,}25$ (Nokta 1), $0{,}50$ (Nokta 2) ve $0{,}75$ (Nokta 3) gerilimlerini bulunuz. **(b)** $U = 180\text{ kV}$ için sınır yarıçapları ($r_A, r_B$). **(c)** Aynı dış küreyle $C = 80\text{ pF}$ veren $r_1$'i hesaplayınız. **(d)** $r_1 = 12\text{ cm}$ için elektriksel ($p = 2$) ve ekonomik ($p = 1{,}8$) tasarımları hacim ve $U_d$ açısından karşılaştırınız.

![Soru 2.2 — Küresel Delinme Parabolü](images/q3_kuresel_delinme_parabolu.svg)

##### Basit Çözüm

* **(a)** $U_d(x) = 1080x(1-x) \implies U_1 = \mathbf{202{,}5}$, $U_2 = \mathbf{270}$, $U_3 = \mathbf{202{,}5\text{ kV}}$.
* **(b)** $r_1^2 - 36r_1 + 216 = 0 \implies r_A = \mathbf{7{,}61\text{ cm}}$, $r_B = \mathbf{28{,}39\text{ cm}}$.
* **(c)** $r_1 = \dfrac{Cr_2}{4\pi\varepsilon_0 r_2 + C} = \mathbf{23{,}99\text{ cm}}$.
* **(d)** $p=2$: $U_d=\mathbf{180\text{ kV}},\; V=\mathbf{50\,667{,}6\text{ cm}^3}$; $p=1{,}8$: $U_d=\mathbf{160\text{ kV}},\; V=\mathbf{34\,975{,}1\text{ cm}^3}$ (hacim **$-\%30{,}97$**, $U_d$ **$-\%11{,}11$**).

##### Konu Anlatımlı Çözüm

1. **(a)** $U_d(x) = E_d r_2 x(1 - x) = 30\times 36\,x(1-x) = 1080\,x(1-x)\text{ kV}$:
   $$U_1(0{,}25) = \mathbf{202{,}5\text{ kV}}, \qquad U_2(0{,}50) = \mathbf{270\text{ kV}}\ (U_{\max}), \qquad U_3(0{,}75) = \mathbf{202{,}5\text{ kV}}$$
2. **(b)** $180 = \dfrac{30\,r_1(36 - r_1)}{36} \implies r_1^2 - 36r_1 + 216 = 0 \implies \Delta = 432$:
   $$r_A = \frac{36 - \sqrt{432}}{2} = \mathbf{7{,}61\text{ cm}}, \qquad r_B = \frac{36 + \sqrt{432}}{2} = \mathbf{28{,}39\text{ cm}}$$
3. **(c)** $C = 4\pi\varepsilon_0\dfrac{r_1 r_2}{r_2 - r_1} \implies r_1 = \dfrac{C r_2}{4\pi\varepsilon_0 r_2 + C}$ ($r_2 = 0{,}36\text{ m}$, $C = 80\times 10^{-12}\text{ F}$):
   $$r_1 = \frac{80\times 10^{-12}\times 0{,}36}{1{,}1126\times 10^{-10}\times 0{,}36 + 80\times 10^{-12}} = \mathbf{0{,}2399\text{ m}} = \mathbf{23{,}99\text{ cm}}$$
4. **(d)** $r_1 = 12\text{ cm}$ için:
   * **Elektriksel ($p = 2,\; r_2 = 24\text{ cm}$):** $U_d = \mathbf{180\text{ kV}}$, $V_{\text{el}} = \dfrac{4}{3}\pi(24^3 - 12^3) = \mathbf{50\,667{,}6\text{ cm}^3}$.
   * **Ekonomik ($p = 1{,}8,\; r_2 = 21{,}6\text{ cm}$):** $U_d = \mathbf{160\text{ kV}}$, $V_{\text{ek}} = \dfrac{4}{3}\pi(21{,}6^3 - 12^3) = \mathbf{34\,975{,}1\text{ cm}^3}$.
   * **Fark:** Hacim **$\%30{,}97$ azalır**, delinme gerilimi yalnızca **$\%11{,}11$** düşer.

---

### 11.3. Tek ve Çok Tabakalı Eş Eksenli Silindirsel Elektrot Sistemleri

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * 3-fazlı tek damarlı kabloda oyuk (içi boş) iletken boyutlandırması ve ekonomik $p = 2{,}21$ kıyası.
> * 3 tabakalı koaksiyel kabloda $A_0, U_i, E_{i,\max}$, zincirleme delinme, $U_{\max}$, $C$ ve düzgün zorlanma kontrolü.
> * Paravanalı yağ–sert kağıt sistemi ve 2 tabakalı $r_{1,\text{opt}}$ kontrolü.

#### Soru 3.1: 154 kV 3-Fazlı Oyuk İletkenli Kablo ve Ekonomik Tasarım

> **Sınav Etiketi:** ⚠️ Karma — (a) **🎯 Temel Sınav Kalıbı**; (b) **📘 Pekiştirme**

3-fazlı, $U_{\text{hat}} = 154\text{ kV}$ tek damarlı kabloda akım kesiti $S_{\text{akım}} = 300\text{ mm}^2$, $E_d = 75\text{ kV/cm}$ ve $\varepsilon_r = 3{,}5$'tir. **(a)** Elektriksel optimumda ($p = e$) $r_1, r_2$, oyuk iç yarıçapı $r_{\text{iç}}$ ve $C/l$ değerini bulunuz. **(b)** Aynı $r_1$'de ekonomik optimum ($p = 2{,}21$) seçilirse $r_2, U_{d,\text{faz}}$ ve hacim tasarrufu ne olur?

##### Basit Çözüm

* **(a)** $U_{\text{faz}} = 154/\sqrt{3} = \mathbf{88{,}912\text{ kV}} \implies r_1 = 88{,}912/75 = \mathbf{1{,}185\text{ cm}}$, $r_2 = e r_1 = \mathbf{3{,}223\text{ cm}}$, $r_{\text{iç}} = \sqrt{(\pi\cdot 11{,}85^2 - 300)/\pi} = \mathbf{6{,}71\text{ mm}}$, $C/l = \mathbf{194{,}71\text{ pF/m}}$.
* **(b)** $r_2 = 2{,}21\times 1{,}185 = \mathbf{2{,}620\text{ cm}}$, $U_{d,\text{faz}} = \mathbf{70{,}51\text{ kV}}$, hacim tasarrufu **$\mathbf{\%39{,}21}$**.

##### Konu Anlatımlı Çözüm

1. **(a) Elektriksel Optimum ($p = e$):** Faz gerilimi $U_{\text{faz}} = \dfrac{154}{\sqrt{3}} = \mathbf{88{,}912\text{ kV}}$.
   $$r_1 = \frac{U_{\text{faz}}}{E_d} = \frac{88{,}912}{75} = \mathbf{1{,}185\text{ cm}} = \mathbf{11{,}85\text{ mm}}, \qquad r_2 = e\cdot r_1 = \mathbf{3{,}223\text{ cm}}$$
   * Gereken dış daire alanı: $A_{\text{opt}} = \pi(11{,}85)^2 = 441{,}52\text{ mm}^2 > 300\text{ mm}^2 \implies$ oyuk iç yarıçapı:
     $$r_{\text{iç}} = \sqrt{\frac{441{,}52 - 300}{\pi}} = \mathbf{6{,}71\text{ mm}}$$
   * Birim kapasite: $\dfrac{C}{l} = \dfrac{2\pi(8{,}854\times 10^{-12})(3{,}5)}{\ln e} = \mathbf{194{,}71\text{ pF/m}} = \mathbf{194{,}71\text{ nF/km}}$.
2. **(b) Ekonomik Optimum ($p = 2{,}21$):**
   $$r_2 = 2{,}21\times 1{,}185 = \mathbf{2{,}620\text{ cm}}, \qquad U_{d,\text{faz}} = 75\times 1{,}185\times\ln(2{,}21) = \mathbf{70{,}51\text{ kV}}$$
   $$\text{Hacim tasarrufu} = \frac{(3{,}223^2 - 1{,}185^2) - (2{,}620^2 - 1{,}185^2)}{3{,}223^2 - 1{,}185^2}\times 100 = \mathbf{\%39{,}21}$$

---

#### Soru 3.2: Üç Tabakalı Eş Eksenli Kablo — Tam Sınav Paketi

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

Uzunluğu $l = 80\text{ m}$, iç yarıçapı $r_1 = 1{,}0\text{ cm}$, her tabaka kalınlığı $0{,}5\text{ cm}$ ($r_2 = 1{,}5,\; r_3 = 2{,}0,\; R = 2{,}5\text{ cm}$) olan 3 tabakalı koaksiyel kabloya $U = 160\text{ kV}$ uygulanmıştır. Tabakalar: $\varepsilon_{r1} = 2{,}5,\; E_{d1} = 95$; $\varepsilon_{r2} = 4,\; E_{d2} = 60$; $\varepsilon_{r3} = 5,\; E_{d3} = 70\text{ kV/cm}$. **(a)** $A_0, U_i, E_{i,\max}$, **(b)** zincirleme delinme incelemesi, **(c)** hiçbir tabaka delinmeden $U_{\max}$, **(d)** toplam kapasite $C$ [nF], **(e)** düzgün zorlanma kontrolü yapınız.

![Soru 3.2 — Üç Tabakalı Eş Eksenli Silindirsel Kablo](images/q4_uc_tabakali_silindir_kablo.svg)

##### Basit Çözüm

* **(a)** $A_0 = \frac{\ln 1{,}5}{2{,}5} + \frac{\ln(2/1{,}5)}{4} + \frac{\ln(2{,}5/2)}{5} = \mathbf{0{,}27874}$.
  * T1: $\mathbf{93{,}10\text{ kV}},\; \mathbf{229{,}61\text{ kV/cm}}$ · T2: $\mathbf{41{,}28\text{ kV}},\; \mathbf{95{,}67\text{ kV/cm}}$ · T3: $\mathbf{25{,}62\text{ kV}},\; \mathbf{57{,}40\text{ kV/cm}}$.
* **(b)** T1 ve T2 delinir $\to E_{3\max}'' = \dfrac{160}{2\ln(2{,}5/2)} = \mathbf{358{,}51} > 70$ (**TAM DELİNME**).
* **(c)** $U_{\max} = \min(E_{di}\varepsilon_{ri}r_i)\cdot A_0 = 237{,}5\times 0{,}27874 = \mathbf{66{,}20\text{ kV}}$.
* **(d)** $C = \dfrac{2\pi\varepsilon_0(80)}{0{,}27874} = \mathbf{15{,}967\text{ nF}}$.
* **(e)** $\varepsilon_{ri}r_i = (2{,}5;\; 6{,}0;\; 10{,}0)$ → **Eşit değil** (düzgün zorlanmalı değil).

##### Konu Anlatımlı Çözüm

1. **(a)**
   $$A_0 = \frac{\ln(1{,}5/1{,}0)}{2{,}5} + \frac{\ln(2{,}0/1{,}5)}{4} + \frac{\ln(2{,}5/2{,}0)}{5} = \mathbf{0{,}27874}$$
   * T1: $U_1 = \mathbf{93{,}10\text{ kV}}$, $E_{1\max} = \mathbf{229{,}61\text{ kV/cm}}$ ($> 95$)
   * T2: $U_2 = \mathbf{41{,}28\text{ kV}}$, $E_{2\max} = \mathbf{95{,}67\text{ kV/cm}}$ ($> 60$)
   * T3: $U_3 = \mathbf{25{,}62\text{ kV}}$, $E_{3\max} = \mathbf{57{,}40\text{ kV/cm}}$ ($< 70$)
2. **(b) Delinme zinciri:** Başlangıçta **T1 ve T2 delinir**. Gerilimin tamamı T3'e biner:
   $$E_{3\max}'' = \frac{160}{2{,}0\ln(2{,}5/2{,}0)} = \mathbf{358{,}51\text{ kV/cm}} > 70 \implies \textbf{TAM DELİNME!}$$
3. **(c) Güvenli maksimum gerilim:** $E_{di}\varepsilon_{ri}r_i$ çarpımları: T1 = **$237{,}5$** (en küçük), T2 = $360$, T3 = $700$:
   $$U_{\max} = \min_i(E_{di}\varepsilon_{ri}r_i)\cdot A_0 = 237{,}5 \times 0{,}27874 = \mathbf{66{,}20\text{ kV}}$$
4. **(d) Kapasite ($l = 80\text{ m}$):** $C = \dfrac{2\pi\varepsilon_0 l}{A_0} = \dfrac{2\pi(8{,}854\times 10^{-12})(80)}{0{,}27874} = \mathbf{15{,}967\text{ nF}}$.
5. **(e) Düzgün zorlanma kontrolü:** $\varepsilon_{r1}r_1 = 2{,}5$, $\varepsilon_{r2}r_2 = 6{,}0$, $\varepsilon_{r3}r_3 = 10{,}0$ — **eşit değildir**; kablo düzgün zorlanmalı değildir!

---

#### Soru 3.3: Paravanalı Sistem ve İki Tabakalı r₁,opt Kısmi/Tam Delinme Kontrolü

> **Sınav Etiketi:** ⚠️ Karma — (a) **🎯 Temel Sınav Kalıbı**; (b) **📘 Pekiştirme**

* **Bölüm A (Paravanalı):** $U = 35\text{ kV}$, $r_1 = 2{,}5,\; r_2 = 3{,}0,\; r_3 = 3{,}3,\; R = 4{,}0\text{ cm}$; yağ ($\varepsilon_1 = \varepsilon_3 = 2{,}2$), sert kağıt paravana ($\varepsilon_2 = 4{,}2$). Paravanalı ve paravanasız yağdaki $E_{\max}$ artış yüzdesini bulunuz.
* **Bölüm B (2 Tabakalı $r_{1,\text{opt}}$ Testi):** $r_1 = 1{,}5,\; r_2 = 4{,}5,\; R = 6{,}5\text{ cm}$, $\varepsilon_1 = 2{,}4,\; \varepsilon_2 = 3{,}6$, $E_{d1} = 55,\; E_{d2} = 90\text{ kV/cm}$, $U = 130\text{ kV}$. Tabaka 1'de kısmi mi tam delinme mi olduğunu belirleyiniz.

##### Basit Çözüm

* **Bölüm A:** $A = \frac{\ln(3/2{,}5)}{2{,}2} + \frac{\ln(3{,}3/3)}{4{,}2} + \frac{\ln(4/3{,}3)}{2{,}2} = \mathbf{0{,}19301} \implies E_{1\max} = \mathbf{32{,}97}$, $E_{\text{paravanasız}} = \mathbf{29{,}79\text{ kV/cm}}$ (**$+\%10{,}69$**).
* **Bölüm B:** $A = \mathbf{0{,}5599} \implies E_{1\max} = \mathbf{64{,}50} > 55$, $E_{2\max} = \mathbf{14{,}33} < 90$; $r_{1,\text{opt}} = \mathbf{2{,}115\text{ cm}} \implies (E_{1\max})_{\min} = \mathbf{61{,}46} > 55$ (T1 tam delinir); $E_{2\max}' = \mathbf{78{,}56} < 90$ (**kısmi deşarj**).

##### Konu Anlatımlı Çözüm

1. **Bölüm A:**
   $$A = \frac{\ln(3{,}0/2{,}5)}{2{,}2} + \frac{\ln(3{,}3/3{,}0)}{4{,}2} + \frac{\ln(4{,}0/3{,}3)}{2{,}2} = \mathbf{0{,}19301}$$
   $$E_{1\max} = \frac{35}{2{,}2\times 2{,}5\times 0{,}19301} = \mathbf{32{,}97\text{ kV/cm}}, \quad E_{\text{paravanasız}} = \frac{35}{2{,}5\ln(4{,}0/2{,}5)} = \mathbf{29{,}79\text{ kV/cm}}$$
   Artış oranı: $(32{,}97 / 29{,}79 - 1)\times 100 = \mathbf{+\%10{,}69}$.
2. **Bölüm B:** $A = \dfrac{\ln(4{,}5/1{,}5)}{2{,}4} + \dfrac{\ln(6{,}5/4{,}5)}{3{,}6} = \mathbf{0{,}5599}$.
   $$E_{1\max} = \frac{130}{2{,}4\times 1{,}5\times 0{,}5599} = \mathbf{64{,}50} > 55\ (\text{T1'de deşarj!}), \qquad E_{2\max} = \mathbf{14{,}33} < 90$$
   $$r_{1,\text{opt}} = \frac{4{,}5}{e}\left(\frac{6{,}5}{4{,}5}\right)^{2{,}4/3{,}6} = \mathbf{2{,}115\text{ cm}} \implies A_{\text{opt}} = 0{,}41667 \implies (E_{1\max})_{\min} = \mathbf{61{,}46} > 55$$
   Minimum alan $E_{d1}$'den büyük olduğu için **T1 tam delinir**! T2 tek başına kaldığında:
   $$E_{2\max}' = \frac{130}{4{,}5\ln(6{,}5/4{,}5)} = \mathbf{78{,}56\text{ kV/cm}} < 90$$
   **Sonuç:** **Kısmi deşarjda kalır (tam delinme yok).**


---

### 11.4. Düzgün Zorlanmalı Kablolar ve Kondansatörlü Geçit İzolatörleri

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * Tek tabakalı XLPE kablo ile 2 tabakalı düzgün zorlanmalı ($\varepsilon_1 r_1 = \varepsilon_2 r_2$) kablonun $E_{\max}, \eta, U_d$ ve eşit $U_d$ hacim kıyaslaması.
> * 3-fazlı hatta 2 tabakalı geçit izolatöründe boşalma olmaması için **minimum hava tabakası kalınlığı $a_{1,\min}$** (hat gerilimini $\sqrt{3}$'e bölme tuzağı!) ve radyal düzgün zorlanma boyu $l_1$.
> * 3 tabakalı kondansatörlü geçit izolatöründe $l_i, C_i, C_{\text{eş}}, U_i$ ve eşit $E_{\max}$ doğrulaması.

#### Soru 4.1: Tek Tabakalı Kablo vs İki Tabakalı Düzgün Zorlanmalı Kablo Kıyaslaması

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

3-fazlı, $U_{\text{hat}} = 66\text{ kV}$ bir hatta kullanılan $S = 300\text{ mm}^2$ kesitli, $R = 30\text{ mm}$ ($3{,}0\text{ cm}$), $l = 500\text{ m}$ uzunluğundaki tek damarlı kablo ($E_d = 220\text{ kV/cm}$) iki şekilde tasarlanıyor: **Kablo A** tek tabakalı ($\varepsilon_r = 2{,}5$), **Kablo B** 2 tabakalı düzgün zorlanmalı ($\varepsilon_{r1} = 4{,}5,\; \varepsilon_{r2} = 2{,}5$). **(a)** $r_1, r_2$, tabaka kalınlıkları, **(b)** $U_{\text{faz}}$ ile $E_{A,\max}, E_{B,\max}, \eta_A, \eta_B$, **(c)** $U_{dA}, U_{dB}$, **(d)** aynı $U_d$'de hacim oranı $V_A/V_B$ değerlerini bulunuz.

##### Basit Çözüm

* **(a)** $U_{\text{faz}} = 66/\sqrt{3} = \mathbf{38{,}105\text{ kV}}$, $r_1 = \mathbf{0{,}977\text{ cm}}$, $r_2 = \mathbf{1{,}759\text{ cm}}$ ($a_1 = 0{,}782$, $a_2 = 1{,}241$, $a_{\text{top}} = 2{,}023\text{ cm}$).
* **(b)** $E_{A,\max} = \mathbf{34{,}76}$, $\eta_A = \mathbf{0{,}5419}$; $A_B = 0{,}34417 \implies E_{B,\max} = \mathbf{25{,}18}$, $\eta_B = \mathbf{0{,}7482}$ ($C_A = 62{,}00$, $C_B = 80{,}82\text{ nF}$).
* **(c)** $U_{dA} = \mathbf{241{,}14\text{ kV}}$, $U_{dB} = \mathbf{332{,}96\text{ kV}}$ ($+\%38{,}1$).
* **(d)** Sabit $\eta_B$: $R_{B,\text{eş}} = 2{,}442\text{ cm} \implies V_A/V_B = \mathbf{1{,}606}$ ($-\%37{,}7$; kesin: $2{,}366\text{ cm}$, $1{,}732$, $-\%42{,}3$).

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Faz gerilimi $U_{\text{faz}} = 66/\sqrt{3} = \mathbf{38{,}105\text{ kV}}$. Kablo B'de düzgün zorlanma $\varepsilon_{r1}r_1 = \varepsilon_{r2}r_2$ bağıntısını sağlar.

1. **(a) Yarıçaplar ve kalınlıklar:**
   $$r_1 = \sqrt{\frac{300}{\pi}} = 9{,}772\text{ mm} = \mathbf{0{,}977\text{ cm}}, \qquad r_2 = \frac{4{,}5}{2{,}5}\times 0{,}977 = \mathbf{1{,}759\text{ cm}}$$
   $$a_1 = 0{,}782\text{ cm}, \qquad a_2 = 1{,}241\text{ cm}, \qquad a_{\text{top}} = R - r_1 = 2{,}023\text{ cm}$$
2. **(b) Maksimum alanlar ve yararlanma faktörleri:**
   * **Kablo A:** $E_{A,\max} = \dfrac{38{,}105}{0{,}977\ln(3{,}0/0{,}977)} = \mathbf{34{,}76\text{ kV/cm}}$, $\;\eta_A = \dfrac{38{,}105 / 2{,}023}{34{,}76} = \mathbf{0{,}5419}$.
   * **Kablo B:** $A_B = \dfrac{\ln(1{,}759/0{,}977)}{4{,}5} + \dfrac{\ln(3{,}0/1{,}759)}{2{,}5} = \mathbf{0{,}34417}$:
     $$U_{1B} = \mathbf{14{,}46\text{ kV}}, \quad U_{2B} = \mathbf{23{,}64\text{ kV}}, \quad E_{B,\max} = \frac{38{,}105}{4{,}5\times 0{,}977\times 0{,}34417} = \mathbf{25{,}18\text{ kV/cm}}$$
     $$\eta_B = \frac{38{,}105 / 2{,}023}{25{,}18} = \mathbf{0{,}7482}$$
   *(Kapasiteler: $C_A = 62{,}00\text{ nF}$, $C_B = 80{,}82\text{ nF}$.)*
3. **(c) Delinme gerilimleri:**
   $$U_{dA} = 220\times 0{,}5419\times 2{,}023 = \mathbf{241{,}14\text{ kV}}, \qquad U_{dB} = 220\times 0{,}7482\times 2{,}023 = \mathbf{332{,}96\text{ kV}}\ (+\%38{,}1!)$$
4. **(d) Eşit $U_d$'de yalıtkan hacim oranı (sabit $\eta_B$ doğrusal yaklaşımı):** $a_{B,\text{eş}} = a_{\text{top}}\dfrac{\eta_A}{\eta_B} = 1{,}465\text{ cm} \implies R_{B,\text{eş}} = 2{,}442\text{ cm}$:
   $$\frac{V_A}{V_B} = \frac{3{,}0^2 - 0{,}977^2}{2{,}442^2 - 0{,}977^2} = \mathbf{1{,}606}\quad (\text{Kablo B \%37,7 daha az hacim!})$$
   *(Not: $R_B$'nin küçülmesiyle $\eta_B$'nin de artmasını içeren tam logaritmik çözümde $R_{B,\text{kesin}} = 2{,}366\text{ cm}$ ve $V_A/V_B = 1{,}732$, yani $\%42{,}3$ hacim azalması elde edilir.)*

---

#### Soru 4.2: İki Tabakalı Geçit İzolatörü (Min. Hava Kalınlığı) ve Üç Tabakalı Kondansatörlü Buşing

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

* **Bölüm A (2 Tabakalı Geçit İzolatörü):** 3-fazlı $U_{\text{hat}} = 34{,}5\text{ kV}$ tesiste kullanılan 2 tabakalı geçit izolatöründe iletken **çapı** $24\text{ mm}$, flanş **çapı** $180\text{ mm}$, $\varepsilon_{r1} = 1$ (hava, $E_{d1} = 30\text{ kV/cm}$), $\varepsilon_{r2} = 5$ (porselen) ve flanş boyu $l_2 = 5\text{ cm}$'dir. Boşalma olmaması için minimum hava tabakası kalınlığını ($a_{1,\min}$) ve radyal düzgün zorlanma için iletken boyunu ($l_1$) bulunuz.
* **Bölüm B (3 Tabakalı Kondansatörlü Buşing):** $r_1 = 2\text{ cm},\; r_2 = 3\text{ cm},\; r_3 = 4\text{ cm},\; R = 5\text{ cm}$, tüm tabakalarda $\varepsilon_r = 4$, $l_3 = 24\text{ cm}$ ve $U = 180\text{ kV}$ için $l_1, l_2$, $C_1, C_2, C_3, C_{\text{eş}}$, $U_1, U_2, U_3$ ve $E_{i,\max}$ değerlerini bulunuz.

![Soru 4.2 — İki Tabakalı Geçit İzolatörü ve Üç Tabakalı Kondansatörlü Buşing](images/q5_gecit_izolatoru_soru.svg)

##### Basit Çözüm

* **Bölüm A:** $r_1 = 1{,}2\text{ cm}$, $R = 9{,}0\text{ cm}$, $U_{\text{faz,rms}} = \mathbf{19{,}919\text{ kV}}$ ($U_{\text{tepe}} = \mathbf{28{,}169\text{ kV}}$).
  * $A_0 = 0{,}8\ln r_2 - \ln 1{,}2 + 0{,}2\ln 9 \implies$ rms: $a_{1,\min} = \mathbf{2{,}48\text{ mm}}$; tepe: $a_{1,\min} = \mathbf{7{,}28\text{ mm}}$.
  * $l_1 = \dfrac{5\times 9{,}0\times 5}{1\times 1{,}2} = \mathbf{187{,}5\text{ cm}}$.
* **Bölüm B:** $l_i r_i = 96 \implies l = (\mathbf{48;\; 32;\; 24\text{ cm}})$; $C = (\mathbf{263{,}43;\; 247{,}52;\; 239{,}34\text{ pF}}) \implies C_{\text{eş}} = \mathbf{83{,}23\text{ pF}}$; $U = (\mathbf{56{,}87;\; 60{,}53;\; 62{,}60\text{ kV}})$; $E_{i,\max} = \mathbf{70{,}13\text{ kV/cm}}$.

##### Konu Anlatımlı Çözüm

1. **Bölüm A — Minimum Hava Tabakası ve Radyal Boy:**
   * **Yarıçaplar:** $r_1 = 24/2 = 12\text{ mm} = \mathbf{1{,}2\text{ cm}}$, $R = 180/2 = 90\text{ mm} = \mathbf{9{,}0\text{ cm}}$.
   * **Faz gerilimi:** $U_{\text{faz,rms}} = \dfrac{34{,}5}{\sqrt{3}} = \mathbf{19{,}919\text{ kV}}$ *(tepe değer: $U_{\text{tepe}} = \sqrt{2}\times 19{,}919 = \mathbf{28{,}169\text{ kV}}$)*.
   * $E_{1\max} = \dfrac{U}{\varepsilon_{r1}r_1 A_0} \le E_{d1} \implies A_0 \ge \dfrac{U}{1\times 1{,}2\times 30}$ ve *(eşit tabaka boyu $l_1 = l_2$ varsayımıyla)*:
     $$A_0 = \ln\frac{r_2}{1{,}2} + \frac{1}{5}\ln\frac{9{,}0}{r_2} = 0{,}8\ln r_2 - \ln 1{,}2 + 0{,}2\ln 9$$
     * **$U_{\text{faz,rms}} = 19{,}919\text{ kV}$ için:** $A_{\text{ger}} = 0{,}5533 \implies r_2 \ge \mathbf{1{,}448\text{ cm}} \implies a_{1,\min} = r_2 - r_1 = \mathbf{2{,}48\text{ mm}}$.
     * **$U_{\text{faz,tepe}} = 28{,}169\text{ kV}$ için:** $A_{\text{ger}} = 0{,}7825 \implies r_2 \ge \mathbf{1{,}928\text{ cm}} \implies a_{1,\min} = \mathbf{7{,}28\text{ mm}}$.
   * **Bağımsız model — Radyal düzgün zorlanma boyu** (iletken yüzeyi $r_1$ ile flanş yüzeyi $R$ alanlarını eşitleyen sürekli profil: $\varepsilon_{r1}r_1 l_1 = \varepsilon_{r2} R l_2$):
     $$l_1 = \frac{5\times 9{,}0\times 5}{1\times 1{,}2} = \mathbf{187{,}5\text{ cm}}$$

2. **Bölüm B — Kondansatörlü Geçit İzolatörü:**
   * $l_i r_i = l_3 r_3 = 24\times 4 = 96\text{ cm}^2 \implies l_1 = \dfrac{96}{2} = \mathbf{48\text{ cm}}$, $l_2 = \dfrac{96}{3} = \mathbf{32\text{ cm}}$, $l_3 = \mathbf{24\text{ cm}}$.
   * Kapasiteler ($C_i = \dfrac{2\pi\varepsilon_0\varepsilon_r l_i}{\ln(r_{i+1}/r_i)}$, $l_i$ **metre**!):
     $$C_1 = \mathbf{263{,}43\text{ pF}}, \quad C_2 = \mathbf{247{,}52\text{ pF}}, \quad C_3 = \mathbf{239{,}34\text{ pF}} \implies C_{\text{eş}} = \mathbf{83{,}23\text{ pF}}$$
   * Gerilimler ($U_i = U\cdot C_{\text{eş}}/C_i$):
     $$U_1 = \mathbf{56{,}87\text{ kV}}, \quad U_2 = \mathbf{60{,}53\text{ kV}}, \quad U_3 = \mathbf{62{,}60\text{ kV}}\quad (\text{Toplam} = 180\text{ kV}\;\checkmark)$$
   * Maksimum elektrik alan: $E_{1\max} = E_{2\max} = E_{3\max} = \mathbf{70{,}13\text{ kV/cm}}$ (tam düzgün zorlanma doğrulandı!).

> [!WARNING]
> **Kritik Tuzak:** 3-fazlı geçit izolatöründe gerilimi $\sqrt{3}$'e bölmeden $34{,}5\text{ kV}$ kullanmak, verilen **çapları** yarıçap sanmak ve $a_{1,\min} = r_2 - r_1$ çıkarmasını unutup yalnızca $r_2$'yi yazmak en sık görülen üç hatadır!

---

### 11.5. Yaklaşık Alan Hesabı ve Schwaiger Yararlanma Faktörü

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * Silindir–düzlem ve paralel silindir–silindir sistemlerde $E_{\max}$ çıkarımı + sayısal $U_d$ / $E_{\max}$ hesabı.
> * Simetrik küre–küre ve küre–düzlemde Schwaiger $\eta = E_{\text{ort}}/E_{\max}$ hesabı.
> * Bileşik küre + silindir basınçlı gaz kondansatörü optimum yarıçap ve toplam kapasite tasarımı.

#### Soru 5.1: Silindir–Düzlem ve Paralel Silindir–Silindir Yaklaşık Alan Hesabı

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

* **Bölüm A (Silindir–Düzlem):** Hayali eş eksenli silindir ($K'$, $r_2 = r + a$) yaklaşımıyla $E_{\max}$ ifadesini yazınız. Silindir **çapı** $28\text{ mm}$, açıklık $a = 18\text{ cm}$, havanın delinme dayanımı $E_d = 30\text{ kV/cm}$ ve $k = 0{,}90$ ise delinme gerilimi $U_d$'yi bulunuz.
* **Bölüm B (Silindir–Silindir):** İki paralel iletkenin yarıçapları $r_1 = r_2 = 36\text{ mm}$, eksenler arası açıklık $a = 5{,}5\text{ m}$, gerilim $U = 345\text{ kV}$ ve $k = 0{,}90$ ise $E_{\max}$ değerini hesaplayınız.

#### Soru 5.2: Simetrik Küre–Küre, Schwaiger η ve Bileşik Gaz Kondansatörü

> **Sınav Etiketi:** ⚠️ Karma — Bölüm B **🎯 Temel Sınav Kalıbı**; Bölüm A **📘 Pekiştirme**

* **Bölüm A:** Çapı $d = 20\text{ cm}$ olan iki özdeş küre $a = 15\text{ cm}$ açıklıkta $U = 280\text{ kV}$ ile zorlanıyor ($k = 0{,}92$). $E_{\max}$ ve Schwaiger yararlanma faktörü $\eta$'yı bulunuz.
* **Bölüm B:** $U = 240\text{ kV}$ için elektriksel optimum ($p_{\text{küre}} = 2,\; p_{\text{sil}} = e$) tasarlanan basınçlı gaz kondansatöründe $E_d = 80\text{ kV/cm}$, $\varepsilon_r = 1$ ve silindir boyu $l = 1{,}8\text{ m}$'dir. Tüm yarıçapları ve toplam kapasiteyi bulunuz.

![Soru 5.1 ve 5.2 — Yaklaşık Elektrot Sistemleri ve Bileşik Gaz Kondansatörü](images/q6_yaklasik_schwaiger_soru.svg)

##### Basit Çözüm

* **5.1(a):** $U_d = \dfrac{30\times 1{,}4\ln(19{,}4/1{,}4)}{0{,}90} = \mathbf{122{,}68\text{ kV}}$.
* **5.1(b):** $E_{\max} = 0{,}90\cdot\dfrac{172{,}5}{3{,}6\ln(278{,}6/3{,}6)} = \mathbf{9{,}92\text{ kV/cm}}$.
* **5.2(a):** $E_{\max} = 0{,}92\cdot\frac{280}{15}\cdot\frac{17{,}5}{10} = \mathbf{30{,}05\text{ kV/cm}}$, $E_{\text{ort}} = 18{,}67$, $\eta = \mathbf{0{,}6211}$.
* **5.2(b):** Küre: $r_{k1}=\mathbf{6}$, $r_{k2}=\mathbf{12\text{ cm}}$, $C_k=\mathbf{13{,}35\text{ pF}}$. Silindir: $r_{s1}=\mathbf{3}$, $r_{s2}=\mathbf{8{,}155\text{ cm}}$, $C_s=\mathbf{100{,}14\text{ pF}}$. Toplam: $\mathbf{113{,}49\text{ pF}}$.

##### Konu Anlatımlı Çözüm (Soru 5.1 & 5.2)

1. **Soru 5.1(a) — Silindir–Düzlem ($r = 28/2 = 14\text{ mm} = 1{,}4\text{ cm}$):**
   $$E_{\max} = k\cdot\frac{U}{r\ln\!\left(\frac{r + a}{r}\right)} \implies U_d = \frac{E_d\cdot r\cdot\ln\!\left(\frac{r + a}{r}\right)}{k} = \frac{30\times 1{,}4\times\ln(19{,}4/1{,}4)}{0{,}90} = \mathbf{122{,}68\text{ kV}}$$
2. **Soru 5.1(b) — Silindir–Silindir ($r = 3{,}6\text{ cm},\; a = 550\text{ cm}$):**
   $$E_{\max} = k\cdot\frac{U/2}{r\ln\!\left(\frac{r + a/2}{r}\right)} = 0{,}90\cdot\frac{172{,}5}{3{,}6\ln\!\left(\frac{278{,}6}{3{,}6}\right)} = \mathbf{9{,}92\text{ kV/cm}}$$
3. **Soru 5.2(a) — Simetrik Küre–Küre ($r = 10\text{ cm},\; a = 15\text{ cm}$):**
   $$E_{\max} = 0{,}92\cdot\frac{280}{15}\cdot\frac{10 + 7{,}5}{10} = \mathbf{30{,}05\text{ kV/cm}}, \qquad E_{\text{ort}} = \frac{280}{15} = 18{,}67\text{ kV/cm}, \qquad \eta = \frac{18{,}67}{30{,}05} = \mathbf{0{,}6211}$$
4. **Soru 5.2(b) — Bileşik Gaz Kondansatörü:**
   * Küresel: $80 = \dfrac{240}{r_{k1}}\cdot 2 \implies r_{k1} = \mathbf{6\text{ cm}},\; r_{k2} = \mathbf{12\text{ cm}} \implies C_{\text{küre}} = 4\pi\varepsilon_0(0{,}12) = \mathbf{13{,}35\text{ pF}}$.
   * Silindirsel: $80 = \dfrac{240}{r_{s1}\ln e} \implies r_{s1} = \mathbf{3\text{ cm}},\; r_{s2} = 3e = \mathbf{8{,}155\text{ cm}} \implies C_{\text{sil}} = \dfrac{2\pi\varepsilon_0(1{,}8)}{1} = \mathbf{100{,}14\text{ pF}}$.
   * Paralel toplam: $C_{\text{toplam}} = 13{,}35 + 100{,}14 = \mathbf{113{,}49\text{ pF}}$.

---

### 11.6. Gazlarda Deşarj, Townsend, Paschen ve Bağıl Hava Yoğunluğu (δ)

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * Townsend $\gamma(e^{\alpha a}-1)=1$ kriterinden Paschen eğrisinin minimum noktasının ve sol/sağ bölge değerlerinin hesabı.
> * Yüksek rakım / yaz–kış sıcaklık değişiminde $\delta$ hesabı ve ampirik hava delinme geriliminin düzeltilmesi.

#### Soru 6.1: Townsend Kendi Kendini Besleme ve Paschen Eğrisi Sayısal Analizi

> **Sınav Etiketi:** 📘 Pekiştirme

Hava için $A = 14{,}6\text{ (cm}\cdot\text{mmHg)}^{-1}$, $B = 365\text{ V/(cm}\cdot\text{mmHg)}$ ve $\gamma = 1/500$ veriliyor. **(a)** Kendi kendini besleme koşulu $\alpha a$ değerini, **(b)** analitik minimum $(p\cdot a)_{\min}$ ve $U_{d,\min}$ değerlerini, **(c)** $p\cdot a = 0{,}5,\; 1{,}0,\; 10,\; 100\text{ mmHg}\cdot\text{cm}$ noktalarındaki $U_d$ değerlerini hesaplayıp yorumlayınız.

#### Soru 6.2: Yüksek Rakımda Bağıl Hava Yoğunluğu (δ) ve Mevsimsel Dayanım Değişimi

> **Sınav Etiketi:** 📘 Pekiştirme

Açıklığı $a = 2{,}5\text{ cm}$ olan düzgün hava aralığında **(a)** normal şartlardaki ($p = 1\text{ atm}$, $20^\circ\text{C}$) ampirik delinme gerilimini, **(b)** yazın $p = 640\text{ mmHg}$, $T = 35^\circ\text{C}$'deki $\delta$ ve $U_d(\delta)$ değerini, **(c)** kışın $p = 720\text{ mmHg}$, $T = -10^\circ\text{C}$'ye göre yaz–kış dayanım artış yüzdesini bulunuz.

![Soru 6.1 ve 7.2 — Paschen Hesap Noktaları ve Demet İletken Kıyaslaması](images/q7_paschen_korona_soru.svg)

##### Basit Çözüm

* **6.1:** $\alpha a = \ln 501 = \mathbf{6{,}2166}$; $(pa)_{\min} = \frac{e\cdot 6{,}2166}{14{,}6} = \mathbf{1{,}157\text{ mmHg}\cdot\text{cm}}$, $U_{d,\min} = \mathbf{422{,}5\text{ V}}$.
  * $pa = (0{,}5;\; 1{,}0;\; 10;\; 100) \implies U_d = (\mathbf{1\,136{,}0;\; 427{,}5;\; 1\,156{,}4;\; 6\,686{,}2\text{ V}})$.
* **6.2:** $U_{d0} = \mathbf{71{,}53\text{ kV}}$; $\delta_{\text{yaz}} = \mathbf{0{,}8021} \implies U_{d,\text{yaz}} = \mathbf{57{,}37\text{ kV}}$; $\delta_{\text{kış}} = \mathbf{1{,}0567} \implies U_{d,\text{kış}} = \mathbf{75{,}58\text{ kV}}$ (**$+\%31{,}75$**).

##### Konu Anlatımlı Çözüm (Soru 6.1 & 6.2)

1. **Soru 6.1(a):** $\alpha a = \ln(1 + 1/\gamma) = \ln(501) = \mathbf{6{,}2166}$.
2. **Soru 6.1(b):** $dU_d/d(pa) = 0$ şartından $\ln\!\left(\dfrac{A(pa)_{\min}}{\alpha a}\right) = 1$:
   $$(pa)_{\min} = \frac{e\cdot 6{,}2166}{14{,}6} = \mathbf{1{,}157\text{ mmHg}\cdot\text{cm}}, \qquad U_{d,\min} = B\cdot(pa)_{\min} = 365\times 1{,}157 = \mathbf{422{,}5\text{ V}}$$
3. **Soru 6.1(c):** $U_d = \dfrac{365\cdot(pa)}{\ln(14{,}6\cdot pa / 6{,}2166)}$:
   * $pa = 0{,}5 \implies U_d = \mathbf{1\,136{,}0\text{ V}}$ *(minimumun **solu** — seyrek gaz, az çarpışma)*
   * $pa = 1{,}0 \implies U_d = \mathbf{427{,}5\text{ V}}$ *(minimuma çok yakın)*
   * $pa = 10 \implies U_d = \mathbf{1\,156{,}4\text{ V}}$ *(minimumun **sağı** — sık çarpışma)*
   * $pa = 100 \implies U_d = \mathbf{6\,686{,}2\text{ V}}$ *(yüksek basınç / büyük açıklık)*
4. **Soru 6.2:**
   * **(a)** $U_{d0} = 6{,}72\sqrt{1\times 2{,}5} + 24{,}36\times(1\times 2{,}5) = 10{,}63 + 60{,}90 = \mathbf{71{,}53\text{ kV}}$.
   * **(b)** $\delta_{\text{yaz}} = 0{,}386\times\dfrac{640}{273 + 35} = \mathbf{0{,}8021} \implies U_{d,\text{yaz}} = 0{,}8021\times 71{,}53 = \mathbf{57{,}37\text{ kV}}$.
   * **(c)** $\delta_{\text{kış}} = 0{,}386\times\dfrac{720}{273 - 10} = \mathbf{1{,}0567} \implies U_{d,\text{kış}} = 1{,}0567\times 71{,}53 = \mathbf{75{,}58\text{ kV}}$ → **$\mathbf{+\%31{,}75}$ artış!**

---

### 11.7. Korona Deşarjı, Peek Kaybı ve Demet İletken Tasarımı

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * 3-fazlı iletim hattında Peek $U_k$, $U_0$, korona direnci $R_k$, $P_k$ [kW/km] ve toplam hat kaybı $P_T$ [MW].
> * 3'lü veya 4'lü demet iletkene geçişte örgülü yarıçap düzeltmesi ($0{,}81r$), doğru **GMR**, $U_k, U_0$ ve korona kaybının sıfırlanmasının kanıtı.

#### Soru 7.1: 345 kV, 180 km Üç Fazlı Hatta Peek Korona ve Toplam Kayıp

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

$l = 180\text{ km}$, 3-fazlı, $U = 345\text{ kV}$, $f = 50\text{ Hz}$ hatta iletken **çapı** $26\text{ mm}$, $m = 0{,}85$, fazlar arası açıklık $a = 8\text{ m}$, ortalama basınç $p = 710\text{ mmHg}$ ve hava sıcaklığı $T = 22^\circ\text{C}$'dir. $\delta$, $U_k$, $U_0$, $R_k$, $P_k$ ve toplam kayıp $P_T$'yi bulunuz.

##### Basit Çözüm

* $r = 1{,}3\text{ cm}$, $a = 800\text{ cm}$, $\delta = 0{,}386\cdot\frac{710}{295} = \mathbf{0{,}9290}$, $1 + \frac{0{,}301}{\sqrt{1{,}3\cdot 0{,}9290}} = \mathbf{1{,}2739}$.
* $U_0 = \mathbf{260{,}58\text{ kV}_{\text{eff}}}$, $U_k = U_0\delta(1{,}2739) = \mathbf{308{,}39\text{ kV}_{\text{eff}}}$ *(klasik $U_{0,\text{kl}} = \mathbf{242{,}09\text{ kV}}$)*.
* $R_k = \mathbf{127{,}50\text{ k}\Omega\cdot\text{km}} \implies P_k = \dfrac{(345 - 260{,}58)^2}{127{,}50} = \mathbf{55{,}89\text{ kW/km}}$, $P_T = \mathbf{10{,}06\text{ MW}}$ *(kl.: $83{,}07\text{ kW/km}$, $14{,}95\text{ MW}$)*.

##### Konu Anlatımlı Çözüm

1. $r = 26/2 = 13\text{ mm} = \mathbf{1{,}3\text{ cm}}$, $a = \mathbf{800\text{ cm}}$.
2. Bağıl hava yoğunluğu ve Peek çarpanı:
   $$\delta = 0{,}386\times\frac{710}{273 + 22} = \mathbf{0{,}9290}, \qquad 1 + \frac{0{,}301}{\sqrt{1{,}3\times 0{,}9290}} = \mathbf{1{,}2739}$$
3. Korona başlangıç ve görünür korona gerilimleri (temel ders tanımı):
   $$U_0 = \sqrt{3}\times 21{,}2\times 0{,}85\times 1{,}3\times\ln\!\left(\frac{800}{1{,}3}\right) = \mathbf{260{,}58\text{ kV}_{\text{eff}}}$$
   $$U_k = U_0\times\delta\times 1{,}2739 = \mathbf{308{,}39\text{ kV}_{\text{eff}}}$$
   *(Not: Klasik $\delta$'lı tanımda $U_{0,\text{klasik}} = \delta\cdot U_0 = \mathbf{242{,}09\text{ kV}}$ alınır.)*
4. Eşdeğer korona direnci ve kayıp ($U = 345 > U_0$ olduğundan korona vardır!):
   $$R_k = \frac{0{,}9290}{241(50 + 25)}\sqrt{\frac{800}{1{,}3}}\times 10^5 = \mathbf{127{,}50\text{ k}\Omega/\text{km}}$$
   $$P_k = \frac{(345 - 260{,}58)^2}{127{,}50} = \mathbf{55{,}89\text{ kW/km}} \implies P_T = 55{,}89\times 180 = \mathbf{10{,}06\text{ MW}}$$
   *(Klasik $U_{0,\text{klasik}} = 242{,}09\text{ kV}$ ile: $P_k = 83{,}07\text{ kW/km}$, $P_T = 14{,}95\text{ MW}$.)*

> [!WARNING]
> **Kritik Tuzak:** $P_k$ formülünde zaten faz-faz gerilimler $(U - U_0)^2$ kullanıldığı için sonucu **tekrar $3$ ile çarpmayın**! Ayrıca verilen $26\text{ mm}$ değeri **çap**tır ($r = 1{,}3\text{ cm}$).

---

#### Soru 7.2: 380 kV Hatta Örgülü İletkenli 3'lü ve 4'lü Demet Dönüşümü

> **Sınav Etiketi:** 🎯 Temel Sınav Kalıbı

3-fazlı $U = 380\text{ kV}$, $l = 250\text{ km}$, $f = 50\text{ Hz}$ hatta dış çapı $30\text{ mm}$ olan örgülü iletkenler ($0{,}81$ düzeltme katsayısıyla), $a = 10\text{ m}$ ($1000\text{ cm}$), $p = 740\text{ mmHg}$, $T = 20^\circ\text{C}$, $m = 0{,}90$ ve alt iletken aralığı $d = 30\text{ cm}$ kullanılacaktır. **(a)** 3'lü demet ($A = 1{,}73$) ve **(b)** 4'lü demet ($A = 2{,}12$) için $\text{GMR}$, $U_k$, $U_0$ ve korona kaybı durumunu karşılaştırınız.

##### Basit Çözüm

* $r' = 0{,}81\times 1{,}5 = \mathbf{1{,}215\text{ cm}}$, $\delta = 0{,}386\cdot\frac{740}{293} = \mathbf{0{,}9749}$, çarpan $= \mathbf{1{,}2766}$.
* **(a) 3'lü ($A=1{,}73$):** $\text{GMR}_3 = \sqrt[3]{1{,}215\cdot 30^2} = \mathbf{10{,}302\text{ cm}}$, $U_{k3} = \mathbf{601{,}60}$, $U_{03} = \mathbf{483{,}40\text{ kV}_{\text{eff}}} > 380 \implies \mathbf{P_k = 0}$.
* **(b) 4'lü ($A=2{,}12$):** $\text{GMR}_4 = 1{,}09\sqrt[4]{1{,}215\cdot 30^3} = \mathbf{14{,}669\text{ cm}}$, $U_{k4} = \mathbf{720{,}22}$, $U_{04} = \mathbf{578{,}72\text{ kV}_{\text{eff}}} > 380 \implies \mathbf{P_k = 0}$ (**$+\%19{,}7$**).

##### Konu Anlatımlı Çözüm

1. Ortak değerler: $r = 1{,}5\text{ cm} \implies r' = 0{,}81\times 1{,}5 = \mathbf{1{,}215\text{ cm}}$; $\delta = 0{,}386\times\dfrac{740}{293} = \mathbf{0{,}9749}$; $1 + \dfrac{0{,}301}{\sqrt{1{,}215\times 0{,}9749}} = \mathbf{1{,}2766}$.
2. **(a) 3'lü Demet ($n = 3,\; A = 1{,}73$):**
   $$\text{GMR}_3 = \sqrt[3]{r'\,d^2} = \sqrt[3]{1{,}215\times 30^2} = \mathbf{10{,}302\text{ cm}}$$
   $$U_{k3} = \frac{\sqrt{3}\times 3\times 1{,}215\times 30}{30 + 1{,}73\times 2\times 1{,}215}\times 21{,}2\times 0{,}90\times 0{,}9749\times 1{,}2766\times\ln\!\left(\frac{1000}{10{,}302}\right) = \mathbf{601{,}60\text{ kV}_{\text{eff}}}$$
   $$U_{03} = \frac{601{,}60}{0{,}9749\times 1{,}2766} = \mathbf{483{,}40\text{ kV}_{\text{eff}}} > 380\text{ kV} \implies \mathbf{P_k = 0}$$
3. **(b) 4'lü Demet ($n = 4,\; A = 2{,}12$):**
   $$\text{GMR}_4 = 1{,}09\,\sqrt[4]{r'\,d^3} = 1{,}09\,\sqrt[4]{1{,}215\times 30^3} = \mathbf{14{,}669\text{ cm}}$$
   $$U_{k4} = \frac{\sqrt{3}\times 4\times 1{,}215\times 30}{30 + 2{,}12\times 2\times 1{,}215}\times 21{,}2\times 0{,}90\times 0{,}9749\times 1{,}2766\times\ln\!\left(\frac{1000}{14{,}669}\right) = \mathbf{720{,}22\text{ kV}_{\text{eff}}}$$
   $$U_{04} = \frac{720{,}22}{0{,}9749\times 1{,}2766} = \mathbf{578{,}72\text{ kV}_{\text{eff}}} > 380\text{ kV} \implies \mathbf{P_k = 0}$$
   *(4'lü demet, 3'lü demete göre korona başlangıç gerilimini **$\%19{,}7$ daha yukarı** taşır ve daha geniş güvenlik payı sağlar.)*

---

### 11.8. Ek Kaynak — Zincir İzolatör Gerilim Dağılımı ve Schering Köprüsü

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * 4 elemanlı zincir izolatörde ($C_0$, $C_e$, $k = C_e/C_0$) faz gerilimi üzerinden her bir izolatörün gerilimi ve zincir verimi $\eta_{\text{zincir}}$.
> * Schering köprüsü denge denklemleriyle $\tan\delta_x$, $C_x$ ve dielektrik güç kaybı $P_d$.

#### Soru 8.1: 4 Elemanlı Zincir İzolatör Dağılımı ve Schering Köprüsü Ölçümü

> **Sınav Etiketi:** ⚠️ Karma — Bölüm A **🎯 Temel Sınav Kalıbı**; Bölüm B **📘 Pekiştirme**

* **Bölüm A (Zincir İzolatör):** 3-fazlı $U_{\text{hat}} = 34{,}5\text{ kV}$ hatta 4 elemanlı zincir izolatörün öz kapasitesi $C_0 = 50\text{ pF}$ ve direğe göre kaçak kapasitesi $C_e = 5\text{ pF}$'dir ($k = 0{,}1$). Her elemanın gerilimini ve zincir verimini bulunuz.
* **Bölüm B (Schering Köprüsü):** $f = 50\text{ Hz}$, $U = 20\text{ kV}$ altında $C_2 = 100\text{ pF}$, $R_3 = 500\,\Omega$, $R_4 = 3183\,\Omega$, $C_4 = 0{,}02\,\mu\text{F}$ değerlerinde köprü dengededir. $\tan\delta_x$, $C_x$ ve $P_d$'yi hesaplayınız.

##### Basit Çözüm

* **Bölüm A:** $U_f = 34{,}5/\sqrt{3} = \mathbf{19{,}919\text{ kV}}$, $k = 0{,}1$; $5{,}061\,V_1 = 19{,}919 \implies V = (\mathbf{3{,}936;\; 4{,}329;\; 5{,}156;\; 6{,}498\text{ kV}})$, $\eta_{\text{zincir}} = \dfrac{19{,}919}{4\times 6{,}498} = \mathbf{\%76{,}64}$.
* **Bölüm B:** $\omega = 314{,}16\text{ rad/s} \implies \tan\delta_x = \omega R_4 C_4 = \mathbf{0{,}0200}$, $C_x = \dfrac{R_4 C_2}{R_3(1+\tan^2\delta_x)} = \mathbf{636{,}35\text{ pF}}$, $P_d = \omega C_x U^2\tan\delta_x = \mathbf{1{,}60\text{ W}}$.

##### Konu Anlatımlı Çözüm

1. **Bölüm A — 4 Elemanlı Zincir İzolatör:**
   * Faz gerilimi: $U_f = \dfrac{34{,}5}{\sqrt{3}} = \mathbf{19{,}919\text{ kV}}$.
   * Direk tepesinden iletkene doğru düğüm denklemleri ($k = C_e/C_0 = 0{,}1$):
     $$V_2 = (1 + k)V_1 = 1{,}1\,V_1, \quad V_3 = (1 + 3k + k^2)V_1 = 1{,}31\,V_1, \quad V_4 = (1 + 6k + 5k^2 + k^3)V_1 = 1{,}651\,V_1$$
   * Toplam:
     $$(1 + 1{,}1 + 1{,}31 + 1{,}651)V_1 = 5{,}061\,V_1 = 19{,}919 \implies V_1 = \mathbf{3{,}936\text{ kV}}$$
   * Diğer elemanlar: $V_2 = \mathbf{4{,}329\text{ kV}}$, $V_3 = \mathbf{5{,}156\text{ kV}}$, **$V_4 = \mathbf{6{,}498\text{ kV}}$** *(iletkene en yakın ünite en çok zorlanır!)*.
   * Zincir verimi:
     $$\eta_{\text{zincir}} = \frac{U_f}{4 V_4}\times 100 = \frac{19{,}919}{4\times 6{,}498}\times 100 = \mathbf{\%76{,}64}$$
2. **Bölüm B — Schering Köprüsü ($\omega = 2\pi\times 50 = 314{,}16\text{ rad/s}$):**
   $$\tan\delta_x = \omega R_4 C_4 = 314{,}16\times 3183\times 0{,}02\times 10^{-6} = \mathbf{0{,}0200}$$
   $$C_x = \frac{R_4 C_2}{R_3(1 + \tan^2\delta_x)} = \frac{3183\times 100}{500\times 1{,}0004} = \mathbf{636{,}35\text{ pF}}$$
   $$P_d = \omega C_x U^2 \tan\delta_x = 314{,}16\times 636{,}35\times 10^{-12}\times (20\,000)^2\times 0{,}02 = \mathbf{1{,}60\text{ W}}$$

---

### 11.9. Sözel, Kavramsal ve Grafik Çizim Soruları Bankası (17 Tam Cevaplı Soru)

> [!TIP]
> **🎯 Bu Alt Bölümün Amacı:** Yüksek Gerilim Tekniği sınavlarında sayısal sorular kadar yüksek puan ağırlığına sahip olan sözel, kavramsal, donanım ve grafik çizim sorularını eksiksiz cevaplarıyla toplar.

1. **`🎯 Temel Sınav Kalıbı` Buchholz rölesi, basınç kontrol valfi ve transformatör yağı ne amaçla kullanılır?**
   * **Cevap:** **Transformatör yağı** sargılar arasında yalıtım sağlar, kayıp ısısını radyatörlere taşıyarak soğutma yapar ve nem/hava temasını keser. **Buchholz rölesi** ana kazan–genleşme tankı arasındaki eğimli boruda bulunur; hafif iç arızada biriken gazla **alarm**, ağır iç arızada ani yağ akışıyla **açma** sinyali üretir. **Basınç kontrol valfi** ise şiddetli iç ark/kısa devrede doğan ani basıncı tahliye ederek kazanın patlamasını önler.

2. **`🎯 Temel Sınav Kalıbı` Tek katmanlı düzlemsel ve eş merkezli küresel sistemlerin $V$ ve $E$ grafiklerini nasıl çizersiniz?**
   * **Cevap:** **Düzlemselde** $V(x) = (U/a)x$ orijinden $(a, U)$ noktasına giden **doğru**, $E(x) = U/a$ ise yatay **sabit doğru**dur. **Küreselde** $V(r)$ değeri $r_1$'de $U$'dan $r_2$'de $0$'a **$1/r$ ile içbükey azalan eğri**, $E(r)$ ise $r_1$'de $E_{\max}$'tan $r_2$'de $E_{\min}$'e **$1/r^2$ ile çok daha dik içbükey azalan eğri** olarak çizilir (iç küre içinde $E = 0$, $V = U$).

3. **`🎯 Temel Sınav Kalıbı` Statik alan denklemlerini elde etmede kullanılan 1. deneyi açıklayınız; elektrik alanını tanımlayınız.**
   * **Cevap:** Yüklü bir $Q$ cisminin çevresindeki küçük bir $q$ test yüküne uyguladığı itme/çekme kuvveti ($\vec{F}$) gözlemlenir. Bu deney sonucunda elektrik alanı; (i) yüklerin birbirine kuvvet uyguladığı bölge, (ii) birim pozitif yüke etkiyen elektriksel kuvvet vektörü ($\vec{E} = \vec{F}/q$) olarak tanımlanır.

4. **`🎯 Temel Sınav Kalıbı` Elektrik alanı ifadesini elde ederken rotasyonel ve gradyant operatörlerinin kullanım amacı nedir?**
   * **Cevap:** Statik alanda $\oint \vec{E}\cdot d\vec{l} = 0$ olduğu için Stokes teoreminden $\nabla\times\vec{E} = 0$ (**rotasyonel sıfır**, irrotasyonel alan) çıkar; bu özellik $\vec{E}$'nin bir skaler potansiyel $V$'nin negatif **gradyantı** olarak ($\vec{E} = -\nabla V$) yazılabileceğini garanti eder.

5. **`🎯 Temel Sınav Kalıbı` Geçit izolatörlerinin kondansatörlü geçit izolatörü olarak tasarlanmasının amacı nedir?**
   * **Cevap:** Yüksek gerilimlerde ($> 25\text{–}60\text{ kV}$) düz/tek tabakalı geçit izolatörü çok kalın ve pahalı hâle gelir. Yalıtkan içine eş merkezli alüminyum folyolar sarılarak seri kapasiteler oluşturulur ($l_i r_i = \text{sbt}$); böylece hem **radyal** hem **eksenel** alan dağılımı düzgünleştirilir, delinme/yüzeysel atlama gerilimi artarken izolatör çapı ve maliyeti küçülür. *(Not: Eksenel zorlanma $E_{\text{eks}} \propto r^2$ nedeniyle en çok flanşta yoğunlaşır; eksenel düzeltme radyal dengeyi kısmen bozar.)*

6. **`🎯 Temel Sınav Kalıbı` Yere montajlı dâhili tip mesnet izolatörleri hangi elektrot düzeneğine göre tasarlanır; boşalma nerede başlar ve hangi önlemler alınır?**
   * **Cevap:** **Çubuk–düzlem (rod–plane)** elektrot düzeneğine göre tasarlanır. Bu düzende delinme gerilimi **pozitif polaritede** en düşüktür ve boşalma ilk olarak **üst başlık (çubuk)** tarafında başlar. Pozitif boşalma gerilimini artırmak için üst başlığın iç boşluğuna gömülü elektrot/çıkıntı eklenir; ancak bu çıkıntı kritik boyu aşarsa boşalma alt elektroda kayar — bunu önlemek için izolatörün **alt bölümü dolu porselen** yapılır.

7. **`🎯 Temel Sınav Kalıbı` Tek tabakalı optimum YG kablosu ile çok tabakalı düzgün zorlanmalı kablo arasındaki farkları yorumlayınız.**
   * **Cevap:** Aynı $r_1, R$ ve $R/r_1 = e$ için düzgün zorlanmalı kabloda ($\varepsilon_i r_i = \text{sbt}$) maksimum elektrik alan **$\%41{,}8$ düşer** ($E_{2\max}/E_{\max} = 0{,}582$), aynı $E_d$'de delinme gerilimi **$1{,}718$ kat artar**; aynı $U_d$ hedeflenirse yalıtkan hacmi **$\%53$ küçülür** ($V_1'/V_1 = 0{,}47$).

8. **`🎯 Temel Sınav Kalıbı` Düzgün olmayan alanlarda elektrot türüne göre boşalma olaylarını ve DC/AC delinme gerilimlerini karşılaştırınız.**
   * **Cevap:** Küçük eğrilik yarıçaplı elektrotlarda $E_{\max} \ge E_d$ olunca önce **ön boşalma (korona)** oluşur; gerilim artarsa kanal (streamer) tam delinmeye gider. Sivri–düzlemde polarite etkisi nedeniyle:
     $$\begin{aligned} \text{DC: } & U_d(\text{çubuk}^-\text{–düzlem}^+) > U_d(\text{çubuk}^+\text{–çubuk}^-) > U_d(\text{çubuk}^+\text{–düzlem}^-) \\ \text{AC: } & U_d(\text{çubuk–çubuk}) > U_d(\text{çubuk–düzlem}) \end{aligned}$$

9. **`🎯 Temel Sınav Kalıbı` Standart izolatör kodları (VHD-15, VHD-35, K1, K2, K3) neyi ifade eder?**
   * **Cevap:** **VHD-15** ve **VHD-35**, sırasıyla $15\text{ kV}$ ve $35\text{ kV}$ sınıflarındaki harici tip mesnet/hava hattı izolatör serileridir. **K1, K2, K3** ise askı/gergi **zincir izolatör** mekanik kopma yükü sınıflarını belirtir: **K1** ($\approx 40\text{ kN}$), **K2** ($\approx 60\text{ kN}$), **K3** ($\approx 100\text{ kN}$).

10. **`🎯 Temel Sınav Kalıbı` $\text{SF}_6$ gazı ve vakumlu kesicileri temel mühendislik özellikleri açısından karşılaştırınız.**
    * **Cevap:** **Vakumlu kesici** OG'de ($\le 52\text{ kV}$), $\sim 100\,000$ açma–kapama ömrü, yüksek $di/dt$–$dv/dt$ kesme kabiliyeti, düşük tahrik enerjisi ve gaz sızıntısı olmamasıyla öne çıkar; ancak $U_d$'si kontak aralığıyla doğrusal artmaz. **$\text{SF}_6$ kesici** elektronegatifliği sayesinde havadan $\sim 3\times$ yüksek dayanıma, doğrusal $U_d$–aralık karakteristiğine, yüksek nominal gerilim/kısa devre kapasitesine ve iyi ısı transferine sahiptir; sınırlaması sera gazı etkisi ve ayrışma riskidir.

11. **`🎯 Temel Sınav Kalıbı` YG hatlarında demet iletken kullanımının amaçlarını ve $n = 2, 3, 4$ için GMR bağıntılarını yazınız.**
    * **Cevap:** Eşdeğer yarıçapı büyüterek yüzey elektrik alanını ve **korona kayıplarını/parazitlerini düşürmek**, karakteristik empedansı ($Z_c = \sqrt{L/C}$) azaltıp **hattın iletim kapasitesini artırmak** için kullanılır. Doğru bağıntılar: $n=2 \Rightarrow \sqrt{r d}$, $n=3 \Rightarrow \sqrt[3]{r d^2}$, $n=4 \Rightarrow 1{,}09\sqrt[4]{r d^3}$.

12. **`📘 Pekiştirme` Townsend $\alpha$ ve $\gamma$ katsayılarının anlamı ve kendiliğinden deşarj şartı nedir?**
    * **Cevap:** $\alpha$, bir elektronun alan yönünde birim uzunlukta çarpma ile oluşturduğu elektron–pozitif iyon çifti sayısıdır. $\gamma$, katoda çarpan her pozitif iyonun metalden kopardığı ikincil elektron sayısıdır. Dış kaynak kesildiğinde deşarjın kendi kendini sürdürmesi için **$\gamma(e^{\alpha a} - 1) = 1$** sağlanmalıdır.

13. **`📘 Pekiştirme` Paschen kanunu ne söyler; minimumun solunda (vakuma doğru) ve sağında (yüksek basınç) $U_d$ neden yükselir?**
    * **Cevap:** Sabit gaz ve sıcaklıkta $U_d$ yalnızca $p\cdot a$ çarpımının fonksiyonudur. **Sol bölgede** (düşük $p$/küçük $a$) moleküller çok seyrek olduğundan elektron çarpışma yapmadan anoda ulaşır. **Sağ bölgede** (yüksek $p$/büyük $a$) serbest yol çok kısaldığından elektron iki çarpışma arasında yeterli iyonizasyon enerjisi toplayamaz; her iki yönde de $U_d$ yükselir.

14. **`📘 Pekiştirme` Streamer (kanal) deşarjı mekanizması Townsend'den nasıl ayrılır?**
    * **Cevap:** Büyük $p\cdot a$ ($\ge 500\text{ mmHg}\cdot\text{cm}$) şartlarında deşarj, yavaş pozitif iyon göçü ($\gamma$) beklenmeden $< 10^{-7}\text{ s}$ içinde ilerler. Çığ başındaki uzay yükü kritik düzeye ulaştığında (**Raether kriteri:** $\alpha x \approx 18\text{–}20$) yayılan fotonlar ikincil çığlar doğurarak iletken plazma kanalı oluşturur.

15. **`📘 Pekiştirme` Korona deşarjının oluşum şartı, olumlu/olumsuz etkileri nelerdir?**
    * **Cevap:** $r \ll a$ olan düzgün olmayan alanlarda $E_{\max} \ge E_d$ olduğunda iletken çevresinde kararlı kısmi boşalma olarak başlar. Olumsuz etkileri: güç kaybı, radyo/TV paraziti, gürültü, $\text{O}_3/\text{HNO}_3$ korozyonu, 3. harmonik ve $\text{SF}_6$'da zehirli ayrışma. Tek sınırlı olumlu/tasarım etkisi: aşırı gerilim darbelerini kısmen sönümlemesi ve küre/silindirde I. bölgede tam delinmeyi geciktirmesi.

16. **`📘 Pekiştirme` Sıvı (trafo yağı) ve katı yalıtkanlarda delinme mekanizmaları ve paravana amacı nedir?**
    * **Cevap:** Sıvıda nem/lifli parçacıkların yüksek alana çekilerek **köprü kurması** ve **gaz kabarcığı** oluşumu; katıda elektriksel delinme, **ısıl kaçma** ve iç boşluklarda kısmi deşarj/ağaçlanma (treeing) görülür. **Paravana** yağ içindeki yabancı madde köprüsünü fiziksel olarak keser; yağdaki $E_{\max}$'ı çok artırmaması için ince tutulur.

17. **`📘 Pekiştirme` Schwaiger yararlanma faktörü ($\eta$) nedir ve elektrot şekillendirme ile nasıl artırılır?**
    * **Cevap:** $\eta = \alpha/a = E_{\text{ort}}/E_{\max}$ oranı alanın düzgünlüğünü ölçer ($\eta = 1$ tam düzgün). Keskin köşe ve küçük yarıçapların yuvarlatılması, korona/dengeleme halkası eklenmesi ve optimum oranların ($p_{\text{küre}}=2$, $p_{\text{sil}}=e$) seçilmesi $\eta$'yı yükselterek delinme gerilimini artırır.

---

### 11.10. Ek İleri Düzey Problem ve Türetim Uygulamaları (5 Tam Çözümlü Soru)

> [!TIP]
> **⭐ İleri Düzey Uygulama Notu:** Aşağıdaki 5 soru, önceki temel konu problemlerinden farklı olarak özel türetim, optimizasyon, istatistiksel ölçüm ve mikroskobik alan analizi içeren tamamen özgün uygulamalardır.

#### Soru S1: Elektriksel Optimum Küresel vs Silindirsel Elektrot Hacim Kıyaslaması

> **Etiket:** ⭐ İleri Düzey Uygulama — 🎯 Temel Sınav Kalıbı

$U_d = 180\text{ kV}$ ve $E_d = 75\text{ kV/cm}$ değerleri için elektriksel optimumda tasarlanan eş merkezli küresel ($p = 2$) ve $l = 1{,}5\text{ m}$ ($150\text{ cm}$) boyundaki eş eksenli silindirsel ($p = e$) sistemlerin yarıçaplarını ve yalıtkan hacimlerini karşılaştırınız.

##### Basit Çözüm

* **Küresel ($p=2$):** $r_1 = \dfrac{2(180)}{75} = \mathbf{4{,}8\text{ cm}}$, $r_2 = \mathbf{9{,}6\text{ cm}}$, $V_{\text{küre}} = \dfrac{4}{3}\pi(9{,}6^3 - 4{,}8^3) = \mathbf{3\,242{,}7\text{ cm}^3}$.
* **Silindirsel ($p=e$):** $r_1 = \dfrac{180}{75} = \mathbf{2{,}4\text{ cm}}$, $r_2 = 2{,}4e = \mathbf{6{,}524\text{ cm}}$, $V_{\text{sil}} = 150\pi(6{,}524^2 - 2{,}4^2) = \mathbf{17\,342{,}1\text{ cm}^3}$.

##### Konu Anlatımlı Çözüm

* **Küresel sistem ($p = 2 \implies r_2 = 2r_1$):**
  Optimumda $(E_{\max})_{\min} = \dfrac{2U_d}{r_1} = E_d$ olduğundan:
  $$r_1 = \frac{2U_d}{E_d} = \frac{2\times 180}{75} = \mathbf{4{,}8\text{ cm}}, \qquad r_2 = 2r_1 = \mathbf{9{,}6\text{ cm}}$$
  $$V_{\text{küre}} = \frac{4}{3}\pi(r_2^3 - r_1^3) = \frac{4}{3}\pi(9{,}6^3 - 4{,}8^3) = \mathbf{3\,242{,}73\text{ cm}^3}$$
* **Silindirsel sistem ($p = e \implies r_2 = e r_1$, $l = 150\text{ cm}$):**
  Optimumda $(E_{\max})_{\min} = \dfrac{U_d}{r_1} = E_d$ olduğundan:
  $$r_1 = \frac{U_d}{E_d} = \frac{180}{75} = \mathbf{2{,}4\text{ cm}}, \qquad r_2 = 2{,}4\,e = \mathbf{6{,}5239\text{ cm}}$$
  $$V_{\text{sil}} = \pi l(r_2^2 - r_1^2) = \pi(150)(6{,}5239^2 - 2{,}4^2) = \mathbf{17\,342{,}05\text{ cm}^3}$$
* **Karşılaştırma:** Aynı $U_d$ ve $E_d$ için $1{,}5\text{ m}$ boyundaki silindirsel kabuğun yalıtkan hacmi, küresel kabuğunkinin **$5{,}35$ katıdır**.

#### Soru S2: Silindirsel Sistemde Laplace Türetimi, p = e, εᵢrᵢ = sbt İspatı ve Sayısal Doğrulama

> **Etiket:** ⭐ İleri Düzey Uygulama — 🎯 Temel Sınav Kalıbı

**(a)** Tek tabakalı eş eksenli silindirsel sistemde $V(r)$, $E(r)$ ve $r_2/r_1 = e$ sonucunu Laplace denkleminden çıkarınız; ardından çok tabakalı sistemde $\varepsilon_i r_i = \text{sabit}$ koşulunu ispatlayınız.
**(b)** Bulduğunuz koşulu $r_1 = 1{,}5\text{ cm}$, $r_2 = 2{,}5\text{ cm}$, $R = 4{,}0\text{ cm}$, $\varepsilon_{r1} = 5{,}0$ ve $U = 150\text{ kV}$ olan iki tabakalı düzgün zorlanmalı kabloda $\varepsilon_{r2}$, $U_1$, $U_2$ ve $E_{1\max} = E_{2\max}$ değerlerini hesaplayarak sayısal olarak doğrulayınız.

##### Basit Çözüm

* **(a)**
  $$\begin{aligned}
  \frac{d^2V}{dr^2} + \frac{1}{r}\frac{dV}{dr} &= 0 \implies E(r) = \frac{U}{r\ln(r_2/r_1)},\quad V(r) = \frac{U\ln(r_2/r)}{\ln(r_2/r_1)} \\
  \frac{dE_{\max}}{dr_1} &= 0 \implies \mathbf{\frac{r_2}{r_1} = e}, \qquad E_{i,\max} = \frac{UC}{2\pi l\,\varepsilon_i r_i} = \text{sbt} \implies \mathbf{\varepsilon_i r_i = \text{sbt}}
  \end{aligned}$$
* **(b)** $\varepsilon_{r2} = \frac{5{,}0\times 1{,}5}{2{,}5} = \mathbf{3{,}0}$, $A = \mathbf{0{,}25883}$, $U_1 = \mathbf{59{,}21\text{ kV}}$, $U_2 = \mathbf{90{,}79\text{ kV}}$, $E_{1\max} = E_{2\max} = \mathbf{77{,}27\text{ kV/cm}}$.

##### Konu Anlatımlı Çözüm

1. **(a) Analitik türetim ve ispat:**
   $$\frac{d^2V}{dr^2} + \frac{1}{r}\frac{dV}{dr} = 0 \implies \frac{dE}{dr} + \frac{E}{r} = 0 \implies E = \frac{A}{r} \implies V = -A\ln r + K$$
   $V(r_1) = U,\; V(r_2) = 0$ sınır koşullarından $A = \dfrac{U}{\ln(r_2/r_1)} \implies E(r) = \dfrac{U}{r\ln(r_2/r_1)}$ ve $E_{\max} = \dfrac{U}{r_1\ln(r_2/r_1)}$.
   Optimum şartı:
   $$\frac{dE_{\max}}{dr_1} = 0 \implies \ln\frac{r_2}{r_1} - 1 = 0 \implies \mathbf{\frac{r_2}{r_1} = e \approx 2{,}718}$$
   Çok tabakalı sistemde $U_i = U(C/C_i)$ ve $C_i = \dfrac{2\pi\varepsilon_i l}{\ln(r_{i+1}/r_i)}$ ifadesi $E_{i,\max} = \dfrac{U_i}{r_i\ln(r_{i+1}/r_i)}$ içine yazılırsa $\ln(r_{i+1}/r_i)$ sadeleşir:
   $$E_{i,\max} = \frac{U C}{2\pi l\,\varepsilon_i r_i} = \text{sabit} \implies \mathbf{\varepsilon_1 r_1 = \varepsilon_2 r_2 = \dots = \varepsilon_n r_n}$$
2. **(b) Sayısal doğrulama:**
   $$\varepsilon_{r2} = \frac{\varepsilon_{r1} r_1}{r_2} = \frac{5{,}0\times 1{,}5}{2{,}5} = \mathbf{3{,}0}$$
   $$A = \frac{1}{5{,}0}\ln\frac{2{,}5}{1{,}5} + \frac{1}{3{,}0}\ln\frac{4{,}0}{2{,}5} = 0{,}10217 + 0{,}15667 = \mathbf{0{,}25883}$$
   $$U_1 = \frac{0{,}10217}{0{,}25883}\times 150 = \mathbf{59{,}21\text{ kV}}, \qquad U_2 = 150 - 59{,}21 = \mathbf{90{,}79\text{ kV}}$$
   $$E_{1\max} = \frac{150}{5{,}0\times 1{,}5\times 0{,}25883} = \mathbf{77{,}27\text{ kV/cm}}, \qquad E_{2\max} = \frac{150}{3{,}0\times 2{,}5\times 0{,}25883} = \mathbf{77{,}27\text{ kV/cm}}$$
   Her iki tabakanın maksimum alan şiddeti birebir eşitlenmiştir.

#### Soru S3: Ölçü Transformatöründe Optimum Yağ – Prespan Paylaşımı

> **Etiket:** ⭐ İleri Düzey Uygulama — 🎯 Temel Sınav Kalıbı

3 tabakalı ölçü trafosu yalıtımında porselen sabittir ($a_1 = 1{,}6\text{ cm},\; \varepsilon_{r1} = 5{,}5,\; E_{d1} = 240\text{ kV/cm}$). Kalan $3{,}4\text{ cm}$ açıklık trafo yağı ($a_2 = 3{,}4 - x,\; \varepsilon_{r2} = 2{,}3,\; E_{d2} = 150\text{ kV/cm}$) ve prespan ($a_3 = x,\; \varepsilon_{r3} = 3{,}6,\; E_{d3} = 210\text{ kV/cm}$) arasında paylaştırılacaktır. $U_{\max}$'ı maksimize eden $x$ değerini bulunuz.

##### Basit Çözüm

$$\begin{aligned}
\min(E_{di}\varepsilon_{ri}) &= 345\ (\text{T2}), \qquad A(x) = \frac{1{,}6}{5{,}5} + \frac{3{,}4 - x}{2{,}3} + \frac{x}{3{,}6} = 1{,}7692 - 0{,}1570\,x \\
0 \le x < 3{,}4\text{ cm} &\implies \mathbf{x = 0\text{ cm}}:\; U_{\max}(0) = 345\times 1{,}7692 = \mathbf{610{,}36\text{ kV}}
\end{aligned}$$
*(Yağ tamamen kaldırılırsa $x=3{,}4\text{ cm}$'de $U_{\max} = 756\times 1{,}2354 = \mathbf{933{,}93\text{ kV}}$.)*

##### Konu Anlatımlı Çözüm

$E_{di}\varepsilon_{ri}$ çarpımları: T1 = $5{,}5\times 240 = 1320$, **T2 = $2{,}3\times 150 = 345$** (sınırlayıcı!), T3 = $3{,}6\times 210 = 756$. Yağ tabakasının bulunması koşuluyla ($0 \le x < 3{,}4\text{ cm}$, $a_2 > 0$) $U_{\max}(x) = 345\,A(x)$:
$$A(x) = \frac{1{,}6}{5{,}5} + \frac{3{,}4 - x}{2{,}3} + \frac{x}{3{,}6} = 1{,}7692 - 0{,}1570\,x$$
$A(x)$ doğrusal **azalan** olduğu için bu aralıkta maksimum değer **$x = 0\text{ cm}$** (kalan alanın tamamı yağ) seçildiğinde alınır:
* $x = 0$: $A = 1{,}7692 \implies U_{\max} = 345\times 1{,}7692 = \mathbf{610{,}36\text{ kV}}$.
* *(Kıyas: İnce yağ filmi kaldığı limit durumda $x \to 3{,}4^-\text{ cm}$, $A \to 1{,}2354$ iken $U_{\max} \to \mathbf{426{,}20\text{ kV}}$'a düşer; yağ tabakası tamamen kaldırılırsa $x = 3{,}4\text{ cm},\; a_2 = 0$ olur, sınırlayıcı tabaka prespana ($756$) geçer ve $U_{\max} = 756\times 1{,}2354 = \mathbf{933{,}93\text{ kV}}$'a sıçrar.)*

#### Soru S4: Küre–Düzlem Elektrot ile 6 Numuneli İstatistiksel Delinme Deneyi

> **Etiket:** ⭐ İleri Düzey Uygulama — 🎯 Temel Sınav Kalıbı

Yarıçapı $r = 1{,}5\text{ cm}$ ($k = 0{,}92$) küre–düzlem düzeneğiyle 6 numunede ölçülen $(a\text{ [cm]},\; U_d\text{ [kV]})$ verileri için $E_{d,\min}$ ve $E_{d,\text{ort}}$ değerlerini bulunuz: $(0{,}38;\,72)$, $(0{,}44;\,82)$, $(0{,}40;\,75)$, $(0{,}47;\,86)$, $(0{,}43;\,79)$, $(0{,}46;\,84)$.

##### Basit Çözüm

$E_d = 0{,}92\cdot\dfrac{U_d}{a}\cdot\dfrac{1{,}5 + a}{1{,}5}$ formülünden: $218{,}48;\; 221{,}75;\; 218{,}50;\; 221{,}09;\; 217{,}48;\; 219{,}52\text{ kV/cm}$.
$$E_{d,\min} = \mathbf{217{,}48\text{ kV/cm}}, \qquad E_{d,\text{ort}} = \mathbf{219{,}47\text{ kV/cm}}$$

##### Konu Anlatımlı Çözüm

Formül: $E_d = 0{,}92\cdot\dfrac{U_d}{a}\cdot\dfrac{1{,}5 + a}{1{,}5}$.

| Numune | $a$ (cm) | $U_d$ (kV) | $E_d$ (kV/cm) |
| :---: | :---: | :---: | :---: |
| $1$ | $0{,}38$ | $72$ | $\mathbf{218{,}48}$ |
| $2$ | $0{,}44$ | $82$ | $\mathbf{221{,}75}$ |
| $3$ | $0{,}40$ | $75$ | $\mathbf{218{,}50}$ |
| $4$ | $0{,}47$ | $86$ | $\mathbf{221{,}09}$ |
| $5$ | $0{,}43$ | $79$ | $\mathbf{217{,}48}$ |
| $6$ | $0{,}46$ | $84$ | $\mathbf{219{,}52}$ |

* **En düşük dayanım:** $E_{d,\min} = \mathbf{217{,}48\text{ kV/cm}}$ (güvenli tasarım değeri).
* **Ortalama dayanım:** $E_{d,\text{ort}} = \mathbf{219{,}47\text{ kV/cm}}$.

#### Soru S5: Sentetik Ester Yağı İçindeki Küresel Gaz Kabarcığı ve Su Damlacığı

> **Etiket:** ⭐ İleri Düzey Uygulama — 📘 Pekiştirme

Düzgün $E_0 = 45\text{ kV/cm}$ elektrik alan altındaki sentetik ester yağı ($\varepsilon_{r1} = 3{,}1$) içinde **(a)** küresel gaz kabarcığı ($\varepsilon_{r2} = 1{,}0$) içindeki alanı ($E_{\text{iç}}$) ve **(b)** küresel su damlacığı ($\varepsilon_{r2} = 80$) sınırındaki yağ tepe alanını ($E_{1,\max}$) hesaplayıp yorumlayınız.

##### Basit Çözüm

* **(a) Gaz kabarcığı ($\varepsilon_{r2}=1{,}0$):** $E_{\text{iç}} = \dfrac{3(3{,}1)}{6{,}2 + 1{,}0}\times 45 = \mathbf{58{,}13\text{ kV/cm}} > 30$ (kısmi boşalma başlar).
* **(b) Su damlacığı ($\varepsilon_{r2}=80$):** $E_{1,\max} = \dfrac{3(80)}{6{,}2 + 80}\times 45 = \mathbf{125{,}29\text{ kV/cm}}$ ($2{,}78\times$ artış).

##### Konu Anlatımlı Çözüm

Küresel inklüzyon için klasik elektrostatik bağıntılar:
$$E_{\text{iç}} = \frac{3\varepsilon_{r1}}{2\varepsilon_{r1} + \varepsilon_{r2}}\,E_0, \qquad E_{1,\max} = \frac{3\varepsilon_{r2}}{2\varepsilon_{r1} + \varepsilon_{r2}}\,E_0$$

* **(a) Gaz kabarcığı ($\varepsilon_{r2} = 1{,}0$):**
  $$E_{\text{iç}} = \frac{3\times 3{,}1}{6{,}2 + 1{,}0}\times 45 = \mathbf{58{,}13\text{ kV/cm}} > E_{d,\text{hava}} \approx 30\text{ kV/cm}$$
  Yağın kendisi sağlamken **kabarcığın içinde kısmi boşalma başlar!**
* **(b) Su damlacığı ($\varepsilon_{r2} = 80$):**
  $$E_{1,\max} = \frac{3\times 80}{6{,}2 + 80}\times 45 = \mathbf{125{,}29\text{ kV/cm}}$$
  Su damlacığının kutuplarında yağdaki elektrik alan **$2{,}78$ katına** fırlar; bu yüzden çok az nem bile yalıtım yağının delinme gerilimini dramatik biçimde düşürür.
