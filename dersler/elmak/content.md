# ⚡ ELEKTRİK MAKİNALARI I — EKSİKSİZ KONU ANLATIMLI DERS NOTU

![Güç Transformatörü (Buşingler, Genleşme Tankı ve Soğutma Radyatörleri)](images/trafo_guc_sogutma.jpg)

> [!IMPORTANT]
> **📌 Kapsam ve İçerik Notu:**
> * Bu çalışma notu; manyetik devrelerden transformatörlere, ölçüm transformatörlerinden doğru akım makinalarının motor ve generatör analizlerine kadar **Elektrik Makinaları I** müfredatının tüm konularını kapsayan eksiksiz konu anlatımı ve çözümlü örnek rehberidir.
> * İçerik yalnızca teorik konu anlatımlarını, devre modellerini ve çözümlü uygulama örneklerini (`📌 Uygulama Örneği`) içerir.
> * **✈️ Telegram Arşivi Ek İçeriği (LMS Dışı)** çerçevesiyle işaretlenen bölüm, örnek ve görseller; LMS sistemine yüklenen temel ders dokümanlarında yer almayıp **Telegram ders arşivindeki** notlardan konuyu bütünleştirmek amacıyla derlenmiştir.

---

## 📑 İçindekiler

1. [Bölüm 1: Manyetik Alan, Manyetik Devreler ve Temel Elektromanyetik İlkeler](#bölüm-1-manyetik-alan-manyetik-devreler-ve-temel-elektromanyetik-ilkeler)
2. [Bölüm 2: Transformatörler (Yapı, İdeal Model, Güç ve Empedans İndirgemesi)](#bölüm-2-transformatörler)
3. [Bölüm 3: İdeal Olmayan Transformatörler (Tam Eşdeğer Devreler)](#bölüm-3-ideal-olmayan-transformatörler)
4. [Bölüm 4: İdeal Olmayan Transformatörler — Yaklaşık Eşdeğer Devreler, Fazör Diyagramları, Gerilim Regülasyonu ve Maksimum Verim Kriteri](#bölüm-4-ideal-olmayan-transformatörler-yaklaşık-eşdeğer-devreler-fazör-diyagramları-gerilim-regülasyonu-ve-maksimum-verim-kriteri)
5. [Bölüm 5: Transformatör Parametrelerinin Belirlenmesi ve Ototransformatörler](#bölüm-5-transformatör-parametrelerinin-belirlenmesi-ve-ototransformatörler)
6. [Bölüm 6: Üç Fazlı Transformatörler](#bölüm-6-üç-fazlı-transformatörler)
7. [Bölüm 7: Ölçüm Transformatörleri ve Doğru Akım (DC) Makinalarına Giriş](#bölüm-7-ölçüm-transformatörleri-ve-doğru-akım-dc-makinalarına-giriş)
8. [Bölüm 8: DA Motorlar ve Generatörler](#bölüm-8-da-motorlar-ve-generatörler)
9. [Bölüm 9: Şönt DA Motorlarının Hız Kontrolü, Kalıcı Mıknatıslı DA Motorlar ve Seri DA Motorlar](#bölüm-9-şönt-da-motorlarının-hız-kontrolü-kalıcı-mıknatıslı-da-motorlar-ve-seri-da-motorlar)
10. [Bölüm 10: Kompunt DA Motorlar ve DA Motor Verim Hesaplamaları](#bölüm-10-kompunt-da-motorlar-ve-da-motor-verim-hesaplamaları)
11. [Bölüm 11: Doğru Akım (DA) Generatörleri](#bölüm-11-doğru-akım-da-generatörleri)
12. [Bölüm 12: Tüm Dönem Hızlı Başvuru Formül ve Kavram Özeti](#bölüm-12-tüm-dönem-hızlı-başvuru-formül-ve-kavram-özeti)
13. [Bölüm 13: Çalışma Soruları ve Uygulama Seti](#bölüm-13-çalışma-soruları-ve-uygulama-seti)

---

## Bölüm 1: Manyetik Alan, Manyetik Devreler ve Temel Elektromanyetik İlkeler

<!-- LMS_EXTRA_START: Bölüm 1.0 — Dairesel Hareket, Moment ve Mekanik Güç -->

### 1.0. Dairesel Hareket, Moment, Newton Kanunu ve Mekanik Güç (LMS Dışı • Telegram)

> [!EXTRA]
> Bu giriş bölümü LMS'de yer almamaktadır; Telegram ders arşivindeki notlardan dönen elektrik makinalarında mekanik hız, moment ve güç temellerini bütünleştirmek amacıyla derlenmiştir.

Hemen hemen tüm elektrik makinaları (motorlar ve generatörler) sabit bir **mil ekseni** etrafında döner. Makinaların çalışmasında saat ibresinin dönüş yönünün tersi (**CCW**) pozitif ($+$), saat ibresi dönüş yönü (**CW**) negatif ($-$) kabul edilir.

- **Açısal Pozisyon ($\theta$):** Bir noktanın keyfi bir referans eksenine göre ölçülen açısıdır ($\text{rad}$ veya derece). Doğrusal hareketteki konum ($r$) kavramına karşılık gelir.
- **Açısal Hız ($\omega_m$):** Birim zamandaki açısal yer değiştirme hızıdır ($\omega_m = \dfrac{d\theta}{dt}$, $\text{rad/s}$). Mühendislik uygulamalarında ayrıca devir/saniye ($f_m$) ve devir/dakika ($n_m$, $\text{d/d}$) sık kullanılır:
  $$n_m = 60 f_m, \qquad f_m = \frac{\omega_m}{2\pi} \quad \Longleftrightarrow \quad \omega_m = \frac{2\pi n_m}{60}$$
- **Açısal İvme ($\alpha$):** Birim zamandaki açısal hız değişimidir:
  $$\alpha = \frac{d\omega}{dt} \quad (\text{rad/s}^2)$$
- **Moment ($\tau$):** Cisme dönme eğilimi kazandıran *"bükme kuvveti"* etkisidir. Kuvvetin büyüklüğü $F$, dönme ekseninden uygulama noktasına olan konum vektörü $r$ ve ikisi arasındaki açı $\theta$ olmak üzere:
  $$\tau = (\text{kuvvet}) \times (\text{dik mesafe}) = r F \sin\theta \quad (\text{N}\cdot\text{m})$$

![Dairesel Hareket ve Moment Kolu Diyagramı (LMS Dışı • Telegram)](images/b1_dairesel_hareket_moment.svg)

- **Newton'un Dönme Kanunu:** Doğrusal $F = ma$ yasasının dönme hareketindeki karşılığıdır ($J$: cismin atalet momenti, $\text{kg}\cdot\text{m}^2$):
  $$\tau = J \alpha$$
- **İş ($W$) ve Mekanik Güç ($P$):** Belli bir açı boyunca sabit bir moment uygulandığında yapılan iş $W = \int \tau\,d\theta = \tau\theta$ ($\text{J}$); birim zamanda yapılan iş ise **mekanik mil gücüdür**:
  $$P = \frac{dW}{dt} = \tau \frac{d\theta}{dt} = \tau \omega_m \quad (\text{W})$$

| Büyüklük Sistemi | Güç ($P$) | Moment ($\tau$) | Hız | Birim Dönüşüm Bağıntısı |
| :--- | :---: | :---: | :---: | :--- |
| **SI Birim Sistemi** | $\text{Watt (W)}$ | $\text{N}\cdot\text{m}$ | $\omega_m\ (\text{rad/s})$ | $P = \tau\omega_m = \tau \cdot \dfrac{2\pi n_m}{60}$ |
| **İngiliz Birim Sistemi** | $\text{Watt (W)}$ | $\text{lb}\cdot\text{ft}$ | $n_m\ (\text{d/d})$ | $P(\text{W}) = \dfrac{\tau(\text{lb}\cdot\text{ft})\,n_m}{7.04}$ |
| **Beygir Gücü (hp)** | $\text{hp}$ ($1\text{ hp} = 746\text{ W}$) | $\text{lb}\cdot\text{ft}$ | $n_m\ (\text{d/d})$ | $P(\text{hp}) = \dfrac{\tau(\text{lb}\cdot\text{ft})\,n_m}{5252}$ |

<!-- LMS_EXTRA_END: Bölüm 1.0 Bitti → 1.1 itibarıyla LMS ders notu devam eder -->

---

### 1.1. Elektrik Makinelerinde Dört Temel Manyetik Alan İlkesi

Elektrik makinelerinin (motor, jeneratör ve transformatörlerin) çalışma prensipleri dört temel elektromanyetik ilkeye dayanır:

1. **Biot-Savart Yasası (Manyetik Alan Üretimi):** Akım taşıyan bir iletken etrafında manyetik alan oluşur.
2. **Lorentz Kuvvet Yasası (Motor Çalışma):** Manyetik alan içerisinde bulunan ve içinden akım geçen bir iletkene mekanik bir kuvvet etki eder.
3. **Faraday Yasası (Transformatör Çalışma):** Zamanla değeri değişen bir manyetik alanın etkisinde kalan bobinde bir gerilim indüklenir.
4. **Faraday'ın Elektromanyetik İndüksiyon Yasası (Jeneratör Çalışma):** Manyetik alanda hareket eden bir sargıda gerilim indüklenir.

---

### 1.2. Manyetik Alanın Üretilmesi ve Temel Büyüklükler

Elektrik makinelerinde enerji dönüşümü doğrudan manyetik alan aracılığıyla gerçekleştiği için manyetik devrenin doğru modellenmesi hayati önem taşır.

- **Elektrik makinelerinde manyetik alanın kaynağı nedir?** Sargılardan geçirilen elektrik akımı (elektromıknatıslar) veya kalıcı mıknatıslardır.
- **Basit bir manyetik devre hangi parametrelerden oluşur?** Manyetomotor kuvvet ($\mathcal{F} = Ni$), manyetik akı ($\phi$), manyetik direnç yani relüktans ($\mathcal{R}$), malzemenin manyetik geçirgenliği ($\mu$), ortalama akı yolu uzunluğu ($l_c$) ve nüve kesit alanıdır ($A$).
- **Manyetik devre niçin önemlidir?** Makinede üretilecek akı miktarı, doyum sınırı, indüklenecek gerilim/moment büyüklüğü ve çekirdek kayıpları doğrudan manyetik devrenin geometrisine ve malzemesine bağlıdır.

#### Ampere Yasası

**Ampere Yasası:** Bir kapalı yol boyunca manyetik alan şiddetinin çizgisel integrali, o kapalı yolun içinden geçen toplam net akım ile orantılıdır:

$$\oint \mathbf{H} \cdot d\mathbf{l} = I_{\text{net}}$$

Ortalama akı yolu uzunluğu $l_c$ olan, üzerine $N$ sarımlı ($N\ \text{turns}$) bir bobin sarılmış ve içinden $i$ akımı geçen homojen bir ferromanyetik çekirdek için kapalı yol integrali şu biçime sadeleşir:

$$H l_c = N i$$

Buradan **manyetik alan şiddeti ($H$)**:

$$H = \frac{N i}{l_c}$$

olarak elde edilir (birimi $\text{A}\cdot\text{sarım/m}$ veya $\text{A}\cdot\text{turns/m}$).

#### Manyetik Akı Yoğunluğu, Geçirgenlik ve Manyetik Akı

Manyetik alan şiddeti $\mathbf{H}$ ile manyetik akı yoğunluğu $\mathbf{B}$ arasındaki ilişki ortamın **manyetik geçirgenliği ($\mu$)** üzerinden kurulur:

$$\mathbf{B} = \mu \mathbf{H}$$

- **Boşluğun manyetik geçirgenliği:**

$$\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$$

- **Bağıl manyetik geçirgenlik ($\mu_r$):** Bir malzemenin geçirgenliğinin boşluğun geçirgenliğine oranıdır (boyutsuzdur):

$$\mu_r = \frac{\mu}{\mu_0} \implies \mu = \mu_r \mu_0$$

Bu ifadeler birleştirildiğinde nüve içindeki **akı yoğunluğu ($B$)** (birimi Tesla, $\text{T} = \text{Wb/m}^2$):

$$B = \mu H = \frac{\mu N i}{l_c}$$

**Manyetik akı ($\phi$)** (birimi Weber, $\text{Wb}$), akı yoğunluğunun kesit alanı boyunca yüzey integralidir. Akı yoğunluğu $A$ kesit alanına dik ve kesit boyunca düzgün dağılımlı kabul edildiğinde integral basit çarpıma dönüşür:

$$\phi = \int_A \mathbf{B} \cdot d\mathbf{A} \quad \Longleftrightarrow \quad \phi = B A$$

Dolayısıyla basit bir nüvede üretilen toplam manyetik akı:

$$\phi = B A = \frac{\mu N i A}{l_c}$$

---

### 1.3. Manyetik Devreler ve Elektrik Devresi Analojisi

Karmaşık geometrili elektrik makinelerinde akı dağılımını kolayca çözebilmek için manyetik devreler ile doğru akım elektrik devreleri arasında birebir matematiksel benzerlik (analoji) kurulur:

| Elektrik Devresi Büyüklüğü | Sembol / Bağıntı | Manyetik Devre Karşılığı | Sembol / Bağıntı |
| :--- | :--- | :--- | :--- |
| Gerilim (EMK) | $V = I R$ | Manyetomotor Kuvvet (MMK) | $\mathcal{F} = N i = \phi \mathcal{R}$ |
| Akım | $I = \dfrac{V}{R}$ | Manyetik Akı | $\phi = \dfrac{\mathcal{F}}{\mathcal{R}}$ |
| Elektriksel Direnç | $R$ | Manyetik Direnç (Relüktans) | $\mathcal{R} = \dfrac{l_c}{\mu A}$ |
| İletkenlik (Kondüktans) | $G = \dfrac{1}{R}$ | Manyetik İletkenlik (Permeans) | $\mathcal{P} = \dfrac{1}{\mathcal{R}} = \dfrac{\mu A}{l_c}$ |

Akı ifadesi relüktans ve permeans cinsinden yeniden düzenlenirse:

$$\phi = B A = \frac{\mu N i A}{l_c} = N i \left(\frac{\mu A}{l_c}\right) = \mathcal{F} \left(\frac{\mu A}{l_c}\right)$$

Buradan:

$$\mathcal{F} = \phi \mathcal{R} \quad \Longleftrightarrow \quad \mathcal{R} = \frac{l_c}{\mu A}$$

$$\phi = \mathcal{F} \mathcal{P} \quad \Longleftrightarrow \quad \mathcal{P} = \frac{1}{\mathcal{R}}$$

#### Seri ve Paralel Relüktans Bağlantıları

Elektrik devrelerindeki direnç birleştirme kuralları relüktanslar için de aynen geçerlidir:

- **Seri bağlı relüktanslar** (aynı akının geçtiği ardışık nüve kolları ve hava aralıkları):

$$\mathcal{R}_{\text{eq}} = \mathcal{R}_1 + \mathcal{R}_2 + \mathcal{R}_3 + \cdots$$

- **Paralel bağlı relüktanslar** (akının kollara ayrıldığı paralel yollar):

$$\frac{1}{\mathcal{R}_{\text{eq}}} = \frac{1}{\mathcal{R}_1} + \frac{1}{\mathcal{R}_2} + \frac{1}{\mathcal{R}_3} + \cdots$$

> [!TIP]
> **Sağ El Kuralı (Akı ve MMK Yönünün Belirlenmesi):** Sağ elin dört parmağı, bobin sarımlarından geçen $i$ akımının yönünde nüveyi kavrayacak şekilde tutulursa, açılan başparmak nüve içindeki manyetik akı ($\phi$) yönünü ve eşdeğer manyetik devredeki $\mathcal{F}$ kaynağının pozitif ($+$) kutbunu gösterir.

<!-- LMS_EXTRA_START: Bölüm 1.3 Ek Görsel — Basit Manyetik Devre ve Analoji -->

> [!EXTRA]
> Bu görsel LMS sunumlarında yer almamaktadır; konuyu görselleştirmek amacıyla Telegram ders arşivindeki notlardan uyarlanarak eklenmiştir.

![Basit Ferromanyetik Devre, Sağ El Kuralı ve Elektrik Devresi Analojisi (LMS Dışı • Telegram)](images/b1_basit_manyetik_devre_analoji.svg)

<!-- LMS_EXTRA_END: Bölüm 1.3 Ek Görsel Bitti → LMS ders notu devam eder -->

#### Manyetik Devrede Gerçekleşen İdeal Olmayan Durumlar ve Varsayımlar

Gerçek bir manyetik devrede hesaplamalar yapılırken ideal olmayan şu fiziksel etkiler dikkate alınmalıdır:

1. **Kaçak Akılar:** Manyetik devrede akının tamamı ferromanyetik nüve içinde kalmaz; bir kısmı çevre havadan devresini tamamlayarak **kaçak akı** oluşturur.
2. **Nüve Şekli:** Manyetik nüvenin geometrisi (köşe bölgeleri, kesit değişimleri ve ortalama akı yolu uzunluğu $l_c$) manyetik devre hesabında önemlidir.
3. **Değişken Geçirgenlik (Doğrusal Olmama):** Manyetik nüvenin geçirgenliği ($\mu$) sabit değildir; içinden geçen akının değerine (dolayısıyla akım ve yüke) bağlı olarak değişir (**histerezis eğrisi ve doyum**).
4. **Hava Aralığında Saçaklanma (Fringing):** Manyetik devrede akı hava aralığından geçerken yanlara doğru taşar; bu nedenle hava aralığının etkin kesit alanı nüve kesit alanından daha büyük olur.
5. **Varsayımlara Dayalı Analiz:** İdeal olmayan bu nedenlerden dolayı manyetik devrede nüve akısı hesabı belirli mühendislik varsayımlarına (düzgün akı dağılımı, ortalama yol uzunluğu, ihmal edilen kaçak akı veya sabit $\mu_r$ gibi) dayanır.

<!-- LMS_EXTRA_START: Bölüm 1.3 Ek Görsel — Hava Aralığı Saçaklanma Etkisi -->

> [!EXTRA]
> Bu görsel LMS sunumlarında yer almamaktadır; hava aralığı saçaklanma etkisini görselleştirmek amacıyla Telegram ders arşivindeki notlardan uyarlanarak eklenmiştir.

![Hava Aralığında Manyetik Akı Saçaklanma Etkisi (LMS Dışı • Telegram)](images/b1_hava_araligi_sacaklanma.svg)

<!-- LMS_EXTRA_END: Bölüm 1.3 Ek Görsel Bitti → Uygulama Örneği 1 (LMS) devam eder -->

---

#### 📌 Uygulama Örneği 1: Değişken Kesitli Ferromanyetik Çekirdek

**Verilenler:**
- Ferromanyetik çekirdeğin üç kolunun kesiti eşit, dördüncü (sağ) kolu biraz daha incedir.
- Çekirdeğin derinliği: $10\ \text{cm}$.
- Boyutlar:
  - Sol bacak genişliği: $15\ \text{cm}$, orta pencere genişliği: $30\ \text{cm}$, ince sağ bacak genişliği: $10\ \text{cm}$.
  - Üst kol yüksekliği: $15\ \text{cm}$, orta pencere yüksekliği: $30\ \text{cm}$, alt kol yüksekliği: $15\ \text{cm}$.
- Sol bacağa sarılı bobin sarım sayısı: $N = 200\ \text{turns}$.
- Giriş akımı: $i = 1.0\ \text{A}$.
- Çekirdeğin bağıl geçirgenliği: $\mu_r = 2500$.

> [!NOTE]
> **Soru Varsayımı:** Ferromanyetik malzemenin manyetik geçirgenliği sabit kabul edilmiştir!

**İstenen:** $1\ \text{A}$ giriş akımıyla çekirdekte ne kadar manyetik akı ($\phi$) üretileceğini bulunuz.

**Basit Çözüm:**

* $l_1 = 0.45\ \text{m},\; A_1 = 0.01\ \text{m}^2 \implies \mathcal{R}_1 = \dfrac{0.45}{2500 \cdot 4\pi \times 10^{-7} \cdot 0.01} = 14\,300\ \text{At/Wb}$
* $l_2 = 1.3\ \text{m},\; A_2 = 0.015\ \text{m}^2 \implies \mathcal{R}_2 = \dfrac{1.3}{2500 \cdot 4\pi \times 10^{-7} \cdot 0.015} = 27\,600\ \text{At/Wb}$
* $\mathcal{R}_{\text{eq}} = \mathcal{R}_1 + \mathcal{R}_2 = 14\,300 + 27\,600 = 41\,900\ \text{At/Wb}$
* $\mathcal{F} = N i = 200 \times 1.0 = 200\ \text{At} \implies \phi = \dfrac{\mathcal{F}}{\mathcal{R}_{\text{eq}}} = \dfrac{200}{41\,900} = \mathbf{0.0048\ \text{Wb}}$

**Çözüm:**

1. **Ortalama akı yolları ve kesit alanlarının belirlenmesi:**
   Çekirdek iki seri bölgeden oluşmaktadır:
   - İnce sağ bacak ($1$. bölge):
     $$l_1 = 30 + \frac{15}{2} + \frac{15}{2} = 45\ \text{cm} = 0.45\ \text{m}$$
     $$A_1 = 10\ \text{cm} \times 10\ \text{cm} = 100\ \text{cm}^2 = 0.01\ \text{m}^2$$
   - Kalın olan diğer üç kenar (üst kol + sol bacak + alt kol, $2$. bölge):
     $$l_2 = \left(\frac{15}{2} + 30 + \frac{10}{2}\right) + \left(\frac{15}{2} + 30 + \frac{15}{2}\right) + \left(\frac{15}{2} + 30 + \frac{10}{2}\right) = 42.5 + 45 + 42.5 = 130\ \text{cm} = 1.3\ \text{m}$$
     $$A_2 = 15\ \text{cm} \times 10\ \text{cm} = 150\ \text{cm}^2 = 0.015\ \text{m}^2$$

2. **Bölgelerin relüktanslarının hesaplanması:**
   $$\mathcal{R}_1 = \frac{l_1}{\mu A_1} = \frac{l_1}{\mu_r \mu_0 A_1} = \frac{0.45\ \text{m}}{(2500)(4\pi \times 10^{-7})(0.01\ \text{m}^2)} = 14\,300\ \text{A}\cdot\text{turns/Wb}$$

   $$\mathcal{R}_2 = \frac{l_2}{\mu A_2} = \frac{l_2}{\mu_r \mu_0 A_2} = \frac{1.3\ \text{m}}{(2500)(4\pi \times 10^{-7})(0.015\ \text{m}^2)} = 27\,600\ \text{A}\cdot\text{turns/Wb}$$

3. **Eşdeğer (toplam) relüktans (seri devre):**
   $$\mathcal{R}_{\text{eq}} = \mathcal{R}_1 + \mathcal{R}_2 = 14\,300\ \text{A}\cdot\text{turns/Wb} + 27\,600\ \text{A}\cdot\text{turns/Wb} = 41\,900\ \text{A}\cdot\text{turns/Wb}$$

4. **MMK ve manyetik akının bulunması:**
   $$\mathcal{F} = N i = (200\ \text{turns})(1.0\ \text{A}) = 200\ \text{A}\cdot\text{turns}$$

   $$\phi = \frac{\mathcal{F}}{\mathcal{R}} = \frac{200\ \text{A}\cdot\text{turns}}{41\,900\ \text{A}\cdot\text{turns/Wb}} = 0.0048\ \text{Wb}$$

---

#### 📌 Uygulama Örneği 2: Hava Aralıklı Ferromanyetik Çekirdek ve Saçaklanma Etkisi

**Verilenler:**
- Ferromanyetik çekirdeğin ortalama akı yolu uzunluğu: $l_c = 40\ \text{cm} = 0.4\ \text{m}$.
- Sağ bacakta yer alan hava aralığı genişliği: $l_a = 0.05\ \text{cm} = 0.0005\ \text{m}$.
- Çekirdeğin kesit alanı: $A_c = 12\ \text{cm}^2 = 0.0012\ \text{m}^2$.
- Çekirdeğin bağıl geçirgenliği: $\mu_r = 4000$.
- Bobin sarım sayısı: $N = 400\ \text{turns}$.
- Hava boşluğundaki saçaklanma, hava boşluğunun etkin kesit alanını $\%5$ artırmaktadır.

> [!NOTE]
> **Soru Varsayımı:** Ferromanyetik malzemenin manyetik geçirgenliği sabit kabul edilmiştir!

**İstenenler:**
- **(a)** Akı yolunun (nüve $+$ hava boşluğu) toplam relüktansını bulunuz.
- **(b)** Hava boşluğunda $0.5\ \text{T}$'lik bir akı yoğunluğu elde etmek için gereken bobin akımını bulunuz.

**Basit Çözüm:**

* **(a)** $\mathcal{R}_c = \dfrac{0.4}{4000 \cdot 4\pi \times 10^{-7} \cdot 0.0012} = 66\,300\ \text{At/Wb}$, $\;A_a = 1.05 \times 0.0012 = 0.00126\ \text{m}^2$
* $\mathcal{R}_a = \dfrac{0.0005}{4\pi \times 10^{-7} \cdot 0.00126} = 316\,000\ \text{At/Wb} \implies \mathcal{R}_{\text{eq}} = 66\,300 + 316\,000 = \mathbf{382\,300\ \text{At/Wb}}$
* **(b)** $i = \dfrac{B A_a \mathcal{R}_{\text{eq}}}{N} = \dfrac{0.5 \times 0.00126 \times 382\,300}{400} = \mathbf{0.602\ \text{A}}$

**Çözüm:**

**(a) Toplam relüktansın hesaplanması:**

Nüve ($\mathcal{R}_c$) ve hava aralığı ($\mathcal{R}_a$) aynı akıyı taşıdığı için eşdeğer manyetik devrede birbirine **seri** bağlıdır.

- **Nüve relüktansı:**
  $$\mathcal{R}_c = \frac{l_c}{\mu A_c} = \frac{l_c}{\mu_r \mu_0 A_c} = \frac{0.4\ \text{m}}{(4000)(4\pi \times 10^{-7})(0.0012\ \text{m}^2)} = 66\,300\ \text{A}\cdot\text{turns/Wb}$$

- **Hava aralığı manyetik saçaklanma etkisi (etkin kesit alanı):**
  $$A_a = 1.05 \times 12\ \text{cm}^2 = 12.6\ \text{cm}^2 = 0.00126\ \text{m}^2$$

- **Hava aralığı relüktansı ($\mu_r = 1$):**
  $$\mathcal{R}_a = \frac{l_a}{\mu_0 A_a} = \frac{0.0005\ \text{m}}{(4\pi \times 10^{-7})(0.00126\ \text{m}^2)} = 316\,000\ \text{A}\cdot\text{turns/Wb}$$

> [!IMPORTANT]
> **Hava Aralığı Relüktansının Etkisi:** Yalnızca $0.05\ \text{cm}$ uzunluğundaki hava aralığının relüktansı ($316\,000\ \text{A}\cdot\text{turns/Wb}$), $40\ \text{cm}$ uzunluğundaki demir nüvenin relüktansından ($66\,300\ \text{A}\cdot\text{turns/Wb}$) yaklaşık $4.8$ kat daha büyüktür ve toplam relüktansın $\%82.7$'sini oluşturur.

- **Toplam (eşdeğer) relüktans:**
  $$\mathcal{R}_{\text{eq}} = \mathcal{R}_c + \mathcal{R}_a = 66\,300\ \text{A}\cdot\text{turns/Wb} + 316\,000\ \text{A}\cdot\text{turns/Wb} = 382\,300\ \text{A}\cdot\text{turns/Wb}$$

**(b) Gereken bobin akımının hesaplanması:**

Hava boşluğunda $B = 0.5\ \text{T}$ elde etmek için gereken akı $\phi = B A_a$ olur:

$$\mathcal{F} = \phi \mathcal{R} \implies N i = B A_a \mathcal{R}_{\text{eq}}$$

$$i = \frac{B A_a \mathcal{R}_{\text{eq}}}{N} = \frac{(0.5\ \text{T})(0.00126\ \text{m}^2)(382\,300\ \text{A}\cdot\text{turns/Wb})}{400\ \text{turns}} = 0.602\ \text{A}$$

---

#### 📌 Uygulama Örneği 3: Basitleştirilmiş DA Motoru Rotor ve Stator Manyetik Devresi

**Verilenler:**
- Stator ortalama akı yolu uzunluğu: $l_s = 50\ \text{cm} = 0.5\ \text{m}$, stator kesit alanı: $A_s = 12\ \text{cm}^2 = 0.0012\ \text{m}^2$.
- Rotor ortalama akı yolu uzunluğu: $l_r = 5\ \text{cm} = 0.05\ \text{m}$, rotor kesit alanı: $A_r = 12\ \text{cm}^2 = 0.0012\ \text{m}^2$.
- Rotor ile stator arasındaki iki adet hava boşluğunun her birinin genişliği: $l_a = l_g = 0.05\ \text{cm} = 0.0005\ \text{m}$.
- Her hava boşluğunun etkin kesit alanı (saçaklanma dahil): $A_a = 14\ \text{cm}^2 = 0.0014\ \text{m}^2$.
- Demirin bağıl geçirgenliği: $\mu_r = 2000$.
- Sarım sayısı: $N = 200\ \text{turns}$, bobin akımı: $i = 1.0\ \text{A}$.

> [!NOTE]
> **Soru Varsayımı:** Ferromanyetik malzemenin manyetik geçirgenliği sabit kabul edilmiştir!

**İstenen:** Hava boşluklarındaki manyetik akı yoğunluğunu ($B$) bulunuz.

**Basit Çözüm:**

* $\mathcal{R}_s = \dfrac{0.5}{2000 \cdot 4\pi \times 10^{-7} \cdot 0.0012} = 166\,000\ \text{At/Wb}$, $\;\mathcal{R}_r = \dfrac{0.05}{2000 \cdot 4\pi \times 10^{-7} \cdot 0.0012} = 16\,600\ \text{At/Wb}$
* $\mathcal{R}_a = \dfrac{0.0005}{4\pi \times 10^{-7} \cdot 0.0014} = 284\,000\ \text{At/Wb} \implies \mathcal{R}_{\text{eq}} = 166\,000 + 16\,600 + 2(284\,000) = 751\,000\ \text{At/Wb}$
* $\mathcal{F} = 200 \times 1.0 = 200\ \text{At} \implies \phi = \dfrac{200}{751\,000} = 0.000266\ \text{Wb} \implies B = \dfrac{\phi}{A_a} = \dfrac{0.000266}{0.0014} = \mathbf{0.19\ \text{T}}$

**Çözüm:**

1. **Eşdeğer manyetik devre:**
   Akı sırasıyla statordan, $1$. hava aralığından, rotordan ve $2$. hava aralığından geçtiği için dört relüktans birbirine **seri** bağlıdır:
   $$\mathcal{R}_{\text{eq}} = \mathcal{R}_s + \mathcal{R}_{a1} + \mathcal{R}_r + \mathcal{R}_{a2}$$

2. **Bileşen relüktanslarının hesaplanması:**
   - Stator relüktansı:
     $$\mathcal{R}_s = \frac{l_s}{\mu_r \mu_0 A_s} = \frac{0.5\ \text{m}}{(2000)(4\pi \times 10^{-7})(0.0012\ \text{m}^2)} = 166\,000\ \text{A}\cdot\text{turns/Wb}$$
   - Rotor relüktansı:
     $$\mathcal{R}_r = \frac{l_r}{\mu_r \mu_0 A_r} = \frac{0.05\ \text{m}}{(2000)(4\pi \times 10^{-7})(0.0012\ \text{m}^2)} = 16\,600\ \text{A}\cdot\text{turns/Wb}$$
   - Tek bir hava aralığının relüktansı ($\mu_r = 1$):
     $$\mathcal{R}_a = \frac{l_a}{\mu_r \mu_0 A_a} = \frac{0.0005\ \text{m}}{(1)(4\pi \times 10^{-7})(0.0014\ \text{m}^2)} = 284\,000\ \text{A}\cdot\text{turns/Wb}$$

3. **Toplam relüktans:**
   $$\mathcal{R}_{\text{eq}} = 166\,000 + 284\,000 + 16\,600 + 284\,000 = 751\,000\ \text{A}\cdot\text{turns/Wb}$$

4. **MMK, manyetik akı ve hava boşluğu akı yoğunluğu:**
   $$\mathcal{F} = N i = (200\ \text{turns})(1.0\ \text{A}) = 200\ \text{A}\cdot\text{turns}$$

   $$\phi = \frac{\mathcal{F}}{\mathcal{R}} = \frac{200\ \text{A}\cdot\text{turns}}{751\,000\ \text{A}\cdot\text{turns/Wb}} = 0.000266\ \text{Wb}$$

   $$B = \frac{\phi}{A} = \frac{0.000266\ \text{Wb}}{0.0014\ \text{m}^2} = 0.19\ \text{T}$$

---

### 1.4. Ferromanyetik Malzemelerin Manyetik Davranışı (B = μH)

İlk örneklerde kolaylık adına $\mu_r$ sabit kabul edilmiş olsa da gerçek ferromanyetik malzemelerde bu durum geçerli değildir:

- **Hava boşluğu için manyetik geçirgenlik sabittir** ($\mu = \mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$).
- **Demir ve diğer ferromanyetik malzemelerin manyetik geçirgenlikleri sabit değildir.**
- **Ferromanyetik malzemelerin manyetik geçirgenlikleri malzemeye uygulanan MMK ($\mathcal{F}$ veya $H$) değerine bağlıdır.**

#### Mıknatıslanma Eğrisinin (φ–F ve B–H) Bölgeleri

Ferromanyetik bir çekirdeğe uygulanacak manyetomotor kuvvet artırıldıkça çekirdek akısı başlangıçta hızla artar, ardından bir dirsek bölgesinden geçerek neredeyse sabitlenir:

1. **Lineer Bölge:** Eğrinin başlangıcından dirsek (bükülme) noktasına kadar uzanan dik bölgedir. Bu bölgede $B$, $H$ ile yaklaşık doğrusal olarak artar ve geçirgenlik $\mu$ yüksektir.
2. **Doyma Bölgesi:** Dirsek noktasından sonraki yataya yakınlaşan bölgedir. Bu bölgede $H$ (yani uyarma akımı) çok fazla artırılsa bile $B$ akı yoğunluğundaki artış çok küçük kalır; malzemenin manyetik geçirgenliği $\mu_r$ hızla düşer.
3. **Elektrik makinesi hangi bölgede çalıştırılmalıdır?** Elektrik makineleri genellikle lineer bölgenin üst sınırı olan **dirsek bölgesi civarında (doyma sınırının hemen altında)** çalıştırılır. Böylece hem birim hacimden yüksek manyetik akı yoğunluğu elde edilir hem de aşırı uyarma akımı, çekirdek ısınması ve dalga şekli bozulmaları önlenir.

#### φ–F ve B–H Eğrileri Arasındaki Dönüşüm ve Ölçeklendirme

Aynı malzeme için çekirdek boyutlarından bağımsız olan $B - H$ eğrisi ile belirli bir nüveye ait $\phi - \mathcal{F}$ eğrisi birebir aynı şekle sahiptir; eksenler yalnızca geometrik boyutlarla ölçeklenir:

- Dikey eksen dönüşümü: $\phi = B A$
- Yatay eksen dönüşümü: $H = \dfrac{N i}{l_c} = \dfrac{\mathcal{F}}{l_c}$

> [!WARNING]
> **Uyarılma Türü ve Logaritmik Skala:**
> 1. **Doğru gerilimle uyarılma:** Tek hatlı bu mıknatıslanma ($B - H$) eğrisi, çekirdeğin sıfırdan artan doğru akımla uyarılmasıyla elde edilir.
> 2. **Logaritmik skala!** Standart $B - H$ ve $\mu_r - H$ grafiklerinde yatay eksen ($H$, $\text{A}\cdot\text{turns/m}$) çok geniş bir aralığı ($10$'dan $5000$'e kadar) gösterebilmek amacıyla **logaritmik skala** ile çizilir; dikey eksenler ($B$ ve $\mu_r$) ise lineerdir. Grafik okurken ara değerlerin logaritmik aralıklarına dikkat edilmelidir.

Bağıl geçirgenliğin ($\mu_r$) $H$ ile değişimi incelendiğinde, $\mu_r$ değeri düşük $H$ değerlerinde hızla yükselip $H \approx 90\text{–}100\ \text{A}\cdot\text{turns/m}$ civarında tepe değerine ($\mu_r \approx 6000$) ulaşır; ardından doyuma gidildikçe $H$ arttıkça $\mu_r$ sürekli olarak düşer.

<!-- LMS_EXTRA_START: Bölüm 1.4 Ek Görsel — B–H ve μᵣ–H Eğrileri -->

> [!EXTRA]
> Bu grafik LMS sunumlarında yer almamaktadır; $B-H$ ve $\mu_r-H$ davranışını görselleştirmek amacıyla Telegram ders arşivindeki notlardan uyarlanarak eklenmiştir.

![Ferromanyetik Malzemelerde B-H ve μᵣ-H Eğrileri (LMS Dışı • Telegram)](images/b1_bh_mur_egrileri.svg)

<!-- LMS_EXTRA_END: Bölüm 1.4 Ek Görsel Bitti → Uygulama Örneği 4 (LMS) devam eder -->

---

#### 📌 Uygulama Örneği 4: Mıknatıslanma Eğrisinden Bağıl Geçirgenlik (μᵣ) Bulma

**Verilenler:** Standart bir ferromanyetik malzemenin $B - H$ mıknatıslanma eğrisine göre dört farklı manyetik alan şiddeti değeri:
(a) $H = 50$, (b) $H = 100$, (c) $H = 500$ ve (d) $H = 1000\ \text{A}\cdot\text{turns/m}$.

**İstenen:** Her bir $H$ noktasında malzemenin bağıl geçirgenliğini ($\mu_r$) bulunuz ve $\mu_r$'nin grafiğini çiziniz.

**Basit Çözüm:**

* $\mu = B/H$, $\;\mu_r = \mu / \mu_0$ ($\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$):
* **(a)** $H = 50,\; B = 0.25 \implies \mu = 0.0050 \implies \mu_r = \mathbf{3980}$
* **(b)** $H = 100,\; B = 0.72 \implies \mu = 0.0072 \implies \mu_r = \mathbf{5730}$
* **(c)** $H = 500,\; B = 1.40 \implies \mu = 0.0028 \implies \mu_r = \mathbf{2230}$
* **(d)** $H = 1000,\; B = 1.51 \implies \mu = 0.00151 \implies \mu_r = \mathbf{1200}$

**Çözüm:**

Temel bağıntılar:
$$\mu = \frac{B}{H}, \qquad \mu_r = \frac{\mu}{\mu_0}$$

- **(a)** $H = 50\ \text{A}\cdot\text{turns/m}$ için grafikten $B = 0.25\ \text{T}$ okunur:
  $$\mu = \frac{B}{H} = \frac{0.25\ \text{T}}{50\ \text{A}\cdot\text{turns/m}} = 0.0050\ \text{H/m}$$
  $$\mu_r = \frac{\mu}{\mu_0} = \frac{0.0050\ \text{H/m}}{4\pi \times 10^{-7}\ \text{H/m}} = 3980$$

- **(b)** $H = 100\ \text{A}\cdot\text{turns/m}$ için grafikten $B = 0.72\ \text{T}$ okunur:
  $$\mu = \frac{B}{H} = \frac{0.72\ \text{T}}{100\ \text{A}\cdot\text{turns/m}} = 0.0072\ \text{H/m}$$
  $$\mu_r = \frac{\mu}{\mu_0} = \frac{0.0072\ \text{H/m}}{4\pi \times 10^{-7}\ \text{H/m}} = 5730$$

- **(c)** $H = 500\ \text{A}\cdot\text{turns/m}$ için grafikten $B = 1.40\ \text{T}$ okunur:
  $$\mu = \frac{B}{H} = \frac{1.40\ \text{T}}{500\ \text{A}\cdot\text{turns/m}} = 0.0028\ \text{H/m}$$
  $$\mu_r = \frac{\mu}{\mu_0} = \frac{0.0028\ \text{H/m}}{4\pi \times 10^{-7}\ \text{H/m}} = 2230$$

- **(d)** $H = 1000\ \text{A}\cdot\text{turns/m}$ için grafikten $B = 1.51\ \text{T}$ okunur:
  $$\mu = \frac{B}{H} = \frac{1.51\ \text{T}}{1000\ \text{A}\cdot\text{turns/m}} = 0.00151\ \text{H/m}$$
  $$\mu_r = \frac{\mu}{\mu_0} = \frac{0.00151\ \text{H/m}}{4\pi \times 10^{-7}\ \text{H/m}} = 1200$$

*(Not: Elde edilen bu değerlerle $\mu_r - H$ grafiği çizildiğinde tipik $\mu_r - H$ karakteristik eğrisi elde edilir; $\mu_r$'nin doyuma gidildikçe $5730$'dan $1200$'e düştüğü açıkça görülür.)*

---

#### 📌 Uygulama Örneği 5: B–H Eğrisi Kullanarak Akım, Geçirgenlik ve Relüktans Hesabı

**Verilenler:**
- Kare manyetik çekirdeğin ortalama akı yolu uzunluğu: $l_c = 55\ \text{cm} = 0.55\ \text{m}$.
- Kesit alanı: $A = 150\ \text{cm}^2 = 0.015\ \text{m}^2$.
- Sarım sayısı: $N = 200\ \text{turns}$.
- Çekirdek malzemesi Uygulama Örneği 4'teki ferromanyetik malzeme ile aynı $B - H$ mıknatıslanma eğrisine sahiptir.
- Hedeflenen manyetik akı: $\phi = 0.012\ \text{Wb}$.

**İstenenler:**
- **(a)** Çekirdekte $0.012\ \text{Wb}$ akı üretmek için gereken akımı,
- **(b)** (a) şıkkındaki akım seviyesinde çekirdeğin bağıl geçirgenliğini,
- **(c)** Çekirdeğin relüktansını bulunuz.

**Basit Çözüm:**

* **(a)** $B = \dfrac{\phi}{A} = \dfrac{0.012}{0.015} = 0.8\ \text{T} \xrightarrow{\text{eğri}} H = 115\ \text{At/m} \implies \mathcal{F} = 115 \times 0.55 = 63.25\ \text{At} \implies i = \dfrac{63.25}{200} = \mathbf{0.316\ \text{A}}$
* **(b)** $\mu = \dfrac{0.8}{115} = 0.00696\ \text{H/m} \implies \mu_r = \dfrac{0.00696}{4\pi \times 10^{-7}} = \mathbf{5540}$
* **(c)** $\mathcal{R} = \dfrac{\mathcal{F}}{\phi} = \dfrac{63.25}{0.012} = \mathbf{5270\ \text{At/Wb}}$

**Çözüm:**

- **(a) Gereken akımın hesaplanması:**
  Önce çekirdekteki akı yoğunluğu bulunur:
  $$B = \frac{\phi}{A} = \frac{0.012\ \text{Wb}}{0.015\ \text{m}^2} = 0.8\ \text{T}$$

  $B - H$ eğrisinden $B = 0.8\ \text{T}$ değerine karşılık gelen manyetik alan şiddeti okunur *(Manyetik alan şiddeti $H$, $B-H$ eğrisinden okunmuştur.)*:
  $$H = 115\ \text{A}\cdot\text{turns/m}$$

  Buradan gereken MMK ve akım:
  $$\mathcal{F} = N i = H l_c = (115\ \text{A}\cdot\text{turns/m})(0.55\ \text{m}) = 63.25\ \text{A}\cdot\text{turns}$$

  $$i = \frac{\mathcal{F}}{N} = \frac{63.25\ \text{A}\cdot\text{turns}}{200\ \text{turns}} = 0.316\ \text{A}$$

- **(b) Bu çalışma noktasındaki bağıl geçirgenlik:**
  $$\mu = \frac{B}{H} = \frac{0.8\ \text{T}}{115\ \text{A}\cdot\text{turns/m}} = 0.00696\ \text{H/m}$$

  $$\mu_r = \frac{\mu}{\mu_0} = \frac{0.00696\ \text{H/m}}{4\pi \times 10^{-7}\ \text{H/m}} = 5540$$

- **(c) Çekirdeğin relüktansı:**
  $$\mathcal{R} = \frac{\mathcal{F}}{\phi} = \frac{63.25\ \text{A}\cdot\text{turns}}{0.012\ \text{Wb}} = 5270\ \text{A}\cdot\text{turns/Wb}$$

---

### 1.5. Ferromanyetik Çekirdekte Oluşan Enerji Kaybı (Çekirdek / Demir Kayıpları)

Alternatif akımla (AA) uyarılan ferromanyetik çekirdeklerde toplam enerji kaybı ($P_i$, demir veya çekirdek kaybı), **histerezis kaybı ($P_h$)** ve **girdap akım kaybı ($P_e$)** olmak üzere iki bileşenden oluşur.

#### Histerezis Olgusu, Kalıcı Akı ve Zorlayıcı MMK

- **Histerezis Nedir?** Çekirdekte bulunan akı miktarı sadece çekirdeğin sargılarına uygulanan akım miktarına değil, aynı zamanda çekirdekteki akının **önceki geçmişine** de bağlıdır. Önceki akı geçmişine olan bu bağımlılık ve bunun sonucunda akı yollarının yeniden izlenememesi **histerezis** olarak adlandırılır.
- **Histerezis Eğrisi (Döngüsü):** Çekirdeğe sinüzoidal bir $i(t)$ alternatif akımı uygulandığında:
  - Mıknatıslanmamış çekirdekte ilk akım artışıyla $a \to b$ **ilk mıknatıslanma eğrisi** izlenir ($b$ pozitif doyum).
  - Akım (MMK) azaltılıp sıfıra getirildiğinde akı $a$'ya dönmez, $c$ noktasına gelir. $\mathcal{F} = 0$ iken çekirdekte kalan bu akıya **kalıcı akı (residual flux, $\phi_{\text{res}}$)** denir.
  - Kalıcı akıyı tamamen sıfırlamak için ters yönde uygulanması gereken manyetomotor kuvvete **zorlayıcı MMK (coercive mmf, $\mathcal{F}_c$)** denir.
  - Negatif doyuma ($d$) ve tekrar pozitif doyuma ($b$) gidilmesiyle kapalı **histerezis döngüsü** ($b \to c \to d \to e \to b$) tamamlanır.

#### Manyetik Domenler ve Mıknatıslığın Bozulması

Ferromanyetik malzemeler mikroskobik ölçekte atomik manyetik dipollerin oluşturduğu **manyetik domenlerden** meydana gelir:
- Dış manyetik alan yokken domen içindeki dipoller rastgele yönelimlidir ve net dış akı sıfırdır.
- Dış MMK uygulandığında dipoller uygulanan alan yönünde hizalanır.
- **Kalıcı mıknatısta düşme, ısınma (Curie Sıcaklığı) veya bir darbeye maruz kalma ile domen içindeki dipollerin dizilişi nasıl değişir?** Mekanik darbe/düşme veya malzemenin **Curie sıcaklığına** kadar ısıtılması, hizalanmış domenlerin enerji kazanarak yeniden rastgele dizilime geçmesine neden olur ve kalıcı mıknatıslık zayıflar veya tamamen kaybolur.

<!-- LMS_EXTRA_START: Bölüm 1.5 Ek Görsel — Histerezis Çevrimi ve Domenler -->

> [!EXTRA]
> Bu görsel LMS sunumlarında yer almamaktadır; histerezis çevrimi ve manyetik domen davranışını görselleştirmek amacıyla Telegram ders arşivindeki notlardan uyarlanarak eklenmiştir.

![Histerezis Çevrimi ve Manyetik Domenlerin Hizalanması (LMS Dışı • Telegram)](images/b1_histerezis_ve_domenler.svg)

<!-- LMS_EXTRA_END: Bölüm 1.5 Ek Görsel Bitti → Histerezis Kaybı (LMS) devam eder -->

#### Histerezis Kaybı (Pₕ)

- Çekirdekteki domenlerin her alternatif akım çevriminde farklı bir yöne döndürülmesi mekanik/termal sürtünmeye benzer biçimde enerji gerektirir ve bu enerji ısıya dönüşerek kayba yol açar.
- **Bir demir çekirdekteki histerezis kaybı, çekirdeğe uygulanan alternatif akımın her döngüsü sırasında alanların (domenlerin) yeniden yönlendirilmesini gerçekleştirmek için gereken enerjidir.**
- **Histerezis döngüsünün çevrelediği alan, belirli bir AA çevriminde kaybedilen enerji ile doğru orantılıdır** ($\text{Alan} \propto \text{histerezis kaybı}$).
- Çekirdeğe uygulanan manyetomotor kuvvet sapmaları ne kadar küçük olursa, ortaya çıkan histerezis döngüsünün alanı o kadar küçük olur ve dolayısıyla ortaya çıkan kayıplar da o kadar küçük olur.

#### Girdap (Eddy / Fuko) Akım Kaybı (Pₑ) ve Laminasyon

- **Girdap Akım Kaybı Nedir?** Zamanla değişen manyetik akı, iletken olan demir çekirdeğin kendi gövdesi içinde de kapalı devreler hâlinde dönen gerilimler ve akımlar (**girdap akımları**) indükler. Bu akımlar çekirdek direnci üzerinde $I^2 R$ ısınmasına (enerji kaybına) yol açar.
- **Laminasyon Nedir?** Girdap akımlarını azaltmak için ferromanyetik çekirdeğin tek parça (masif) döküm yerine, birbirinden yalıtılmış (verniklenmiş/oksitlenmiş) çok ince **silisli sac levhalar** hâlinde dilimlenip paketlenerek üretilmesine **laminasyon** denir. Bu sayede girdap akımlarının akış yolu daraltılır ve eşdeğer direnç artırılır.

> [!IMPORTANT]
> **Girdap Akım Kaybında Kalınlık Karesi Kuralı:** Girdap akım kaybı, **laminasyon kalınlığının ($t$) karesi ile orantılıdır!** Bu nedenle sac kalınlığının yarıya düşürülmesi, girdap akım kaybını dörtte birine ($1/4$) indirir.

#### Toplam Çekirdek (Demir) Kaybı Formülü

Toplam demir kaybı ifadesi:

$$P_i = P_h + P_e$$

$$P_i = \eta B_m^{1.6} f V + K_e B_m^2 f^2 t^2 V$$

Burada:
- $P_i$: Demir veya çekirdek kaybı (*Iron or Core loss*, $\text{W}$)
- $P_h$: Histerezis kaybı (*Hysteresis loss*, $\text{W}$)
- $P_e$: Girdap akım kaybı (*Eddy current loss*, $\text{W}$)
- $\eta$: Steinmetz katsayısı (*Steinmetz coefficient*)
- $K_e$: Girdap akımı katsayısı (*Eddy current constant*)
- $B_m$: Maksimum manyetik akı yoğunluğu (*Max. flux density*, $\text{Wb/m}^2$ veya $\text{T}$)
- $f$: Manyetik tersinme frekansı (*frequency of magnetic reversal*, $\text{Hz}$)
- $V$: Malzeme hacmi (*Volume of material*, $\text{m}^3$)
- $t$: Laminasyon (sac) kalınlığı (*Thickness of laminations*, $\text{m}$)

---

### 1.6. Faraday Kanunu ve Lenz Kanunu

- **Faraday Kanunu:** Zamanla değişen bir manyetik akının içinden geçtiği bir iletken bobinde, akının zamana göre değişim hızıyla orantılı bir gerilim indüklenir.
- **Lenz Kanunu:** İndüklenen gerilimin polaritesi (ve kapalı devre oluşturulduğunda akıtacağı akımın yönü), kendisini doğuran manyetik akı değişimine **karşı koyacak** yönde bir karşı akı üretecek şekildedir. Formüldeki eksi ($-$) işareti Lenz Kanunu'nu temsil eder:

Tek bir sarım için:

$$e_{\text{ind}} = - \frac{d\phi}{dt}$$

$N$ sarımlı bir bobin için:

$$e_{\text{ind}} = - N \frac{d\phi}{dt}$$

> [!NOTE]
> **Kutupluluk Notu:** Bir nüveye sarılı bobinde yukarı yönlü $\phi$ akısı artarken, Lenz Kanunu gereği bu artışı engellemek için bobin **aşağı yönlü** bir karşı akı üretmek isteyecektir. Sağ el kuralına göre aşağı yönlü karşı akıyı üretecek akım ($i$) bobinin üst ucundan dışarı doğru akmalıdır; dolayısıyla indüklenen gerilimin ($e_{\text{ind}}$) üst ucu pozitif ($+$), alt ucu negatif ($-$) polariteli olur.

#### Her Bir Sarımı Kesen Akı ve Akı Halkalanması (λ)

- **Elektrik makinesindeki her bir sargıyı kesen akı miktarı aynı mıdır?** Gerçek bir bobinde kaçak akılar ve sargıların uzamsal yerleşimi nedeniyle her bir sarımı ($i = 1, 2, \dots, N$) kesen $\phi_i$ akısı birbirine tam olarak eşit olmayabilir.

Bu durumda her bir sarımda indüklenen gerilim $e_i = \dfrac{d(\phi_i)}{dt}$ olur ve toplam indüklenen gerilim tüm sarımlardaki gerilimlerin toplamıdır:

$$e_{\text{ind}} = \sum_{i=1}^{N} e_i = \sum_{i=1}^{N} \frac{d(\phi_i)}{dt} = \frac{d}{dt}\left(\sum_{i=1}^{N} \phi_i\right)$$

Toplam **akı halkalanması ($\lambda$)** $\lambda = \sum_{i=1}^{N} \phi_i$ şeklinde tanımlandığında Faraday Kanunu en genel hâliyle şu şekilde yazılır:

$$\lambda = \sum_{i=1}^{N} \phi_i \implies e_{\text{ind}} = \frac{d\lambda}{dt}$$

---

#### 📌 Uygulama Örneği 6: Sinüzoidal Akı Altında İndüklenen Gerilim ve Polarite

**Verilenler:**
- Demir çekirdek etrafına sarılı bobin sarım sayısı: $N = 100\ \text{turns}$.
- Çekirdekteki zamana bağlı akı: $\phi = 0.05 \sin 377 t\ \text{Wb}$ (kaçak akı sıfır varsayılıyor).

**İstenenler:**
1. Bobinin uçlarında üretilen gerilim kaç volttur?
2. Bobin içinden yukarı doğru olan referans yönünde akı artarken gerilim hangi polaritededir?

**Basit Çözüm:**

* $e_{\text{ind}} = N\dfrac{d\phi}{dt} = 100 \cdot \dfrac{d}{dt}(0.05\sin 377t) = \mathbf{1885\cos 377t\ \text{V}} = \mathbf{1885\sin(377t + 90^\circ)\ \text{V}}$
* Polarite: Yukarı akı artarken karşı akı aşağı yönlü $\implies$ sağ el kuralıyla **üst uç $+$, alt uç $-$**.

**Çözüm:**

1. **İndüklenen gerilimin bulunması:**
   Kaçak akı sıfır olduğundan her sarımı aynı $\phi$ akısı keser:
   $$e_{\text{ind}} = N \frac{d\phi}{dt} = (100\ \text{turns}) \frac{d}{dt}(0.05 \sin 377 t) = 1885 \cos 377 t\ \text{V}$$

   Sinüzoidal faz ilişkisi açısından:
   $$\phi = 0.05 \sin 377 t\ \text{Wb} \quad \longleftrightarrow \quad e_{\text{ind}} = 1885 \sin(377 t + 90^\circ)\ \text{V}$$

2. **Polaritenin belirlenmesi:**
   Bobin içinden yukarı doğru olan referans yönünde akı $\phi$ artarken, Lenz Kanunu gereği bu artışı engelleyecek karşı akı aşağı yönde olmalıdır. Sağ el kuralına göre aşağı yönde akı üretecek akım ($i$) bobinin üst terminalinden dışarı doğru akmalıdır. Bu nedenle üst uç **pozitif ($+$)**, alt uç **negatif ($-$)** polaritededir.

> [!TIP]
> **Faz Gösterimi Notu:** Gerilim $\sin$ veya $\cos$ olarak gösterilebilir: Yani $1885 \cos 377 t\ \text{V}$ ve $1885 \sin(377 t + 90^\circ)\ \text{V}$ ifadeleri özdeştir ve indüklenen gerilimin akıdan $90^\circ$ ileri fazda olduğunu gösterir.

---

### 1.7. Bir İletkende Kuvvet İndüklenmesi (Lorentz Kuvveti)

Manyetik alan içerisinde bulunan ve içinden akım geçen düz bir iletkene etkiyen mekanik kuvvet (motor çalışmanın temeli):

$$\mathbf{F} = i (\mathbf{l} \times \mathbf{B})$$

Kuvvetin skaler büyüklüğü:

$$F = i l B \sin\theta$$

Burada:
- $i$: İletkenden geçen akım ($\text{A}$),
- $\mathbf{l}$: İletkenin uzunluğu büyüklüğünde ve akım yönünde olan vektör ($\text{m}$),
- $\mathbf{B}$: Manyetik akı yoğunluğu vektörü ($\text{T}$),
- $\theta$: $\mathbf{l}$ ile $\mathbf{B}$ vektörleri arasındaki açıdır.

Kuvvetin yönü sağ el kuralıyla $(\mathbf{l} \times \mathbf{B})$ vektörel çarpımı yönünde belirlenir.

---

#### 📌 Uygulama Örneği 7: Akım Taşıyan İletkene Etkiyen Kuvvet

**Verilenler:**
- Sayfa düzleminden içeri doğru ($\times$) düzgün manyetik akı yoğunluğu: $B = 0.25\ \text{T}$.
- İletken uzunluğu: $l = 1.0\ \text{m}$ (düşey konumda).
- İletkenden aşağı yönde geçen akım: $i = 0.5\ \text{A}$.

**İstenen:** Tel üzerindeki kuvvetin büyüklüğünü ve yönünü bulunuz.

**Basit Çözüm:**

* $F = i l B \sin\theta = (0.5)(1.0)(0.25)\sin 90^\circ = \mathbf{0.125\ \text{N}}$
* Yön ($\mathbf{l} \times \mathbf{B}$): Aşağı $\times$ içeri $\implies$ **sağa doğru**.

**Çözüm:**

- **$\theta$ açısı neresidir?** $\theta$, akım yönündeki iletken vektörü $\mathbf{l}$ (sayfa düzleminde düşey aşağı) ile manyetik alan vektörü $\mathbf{B}$ (sayfa düzleminden dik içeri) arasındaki açıdır. Bu iki vektör birbirine dik olduğundan $\theta = 90^\circ$'dir.

$$F = i l B \sin\theta = (0.5\ \text{A})(1.0\ \text{m})(0.25\ \text{T}) \sin 90^\circ = 0.125\ \text{N}$$

- **Yön:** Sağ el kuralı ile $\mathbf{l}$ (aşağı) $\times$ $\mathbf{B}$ (içeri) çarpımı **sağa doğru** verir:
  $$\mathbf{F} = 0.125\ \text{N}$$

---

### 1.8. Manyetik Alanda Hareket Eden Bir İletkende Gerilim İndüklenmesi

Düzgün dağılımlı bir manyetik alan içerisinde bir iletken hareket ettirilirse, iletkenin uçları arasında gerilim indüklenir (jeneratör çalışmanın temeli):

$$e_{\text{ind}} = (\mathbf{v} \times \mathbf{B}) \cdot \mathbf{l}$$

Burada:
- $\mathbf{v}$: İletkenin hareket hızı vektörü ($\text{m/s}$),
- $\mathbf{B}$: Manyetik akı yoğunluğu vektörü ($\text{T}$),
- $\mathbf{l}$: İletken boyunca uzanan uzunluk vektörüdür ($\text{m}$).

$(\mathbf{v} \times \mathbf{B})$ vektörünün gösterdiği yön, iletken içindeki pozitif yüklerin birikeceği ucu, yani indüklenen gerilimin **pozitif ($+$) polaritesini** belirler.

---

#### 📌 Uygulama Örneği 8: Manyetik Alana Dik Hareket Eden İletkende Gerilim

**Verilenler:**
- İletken uzunluğu: $l = 1.0\ \text{m}$ (düşey konumda).
- İletkenin sağa doğru hareket hızı: $v = 5.0\ \text{m/s}$.
- Sayfa düzleminden içeri doğru ($\times$) manyetik akı yoğunluğu: $B = 0.5\ \text{T}$.

**İstenen:** İndüklenen gerilimin büyüklüğünü ve polaritesini bulunuz.

**Basit Çözüm:**

* $e_{\text{ind}} = v B l \sin 90^\circ \cos 0^\circ = (5.0)(0.5)(1.0) = \mathbf{2.5\ \text{V}}$
* Polarite ($\mathbf{v} \times \mathbf{B}$): Sağa $\times$ içeri = yukarı $\implies$ **üst uç $+$, alt uç $-$**.

**Çözüm:**

- **$\sin 90^\circ$ ve $\cos 0^\circ$ neresidir?**
  - $\sin 90^\circ$: Hız vektörü $\mathbf{v}$ (sağa) ile manyetik akı yoğunluğu $\mathbf{B}$ (sayfa düzleminden içeri) arasındaki $90^\circ$'lik açıdan gelir.
  - $\cos 0^\circ$: $(\mathbf{v} \times \mathbf{B})$ vektörü (sağ el kuralıyla **yukarı** yönlü) ile iletken uzunluk vektörü $\mathbf{l}$ (yukarı yönlü seçildiğinde) arasındaki $0^\circ$'lik açıdan gelir.

$$e_{\text{ind}} = (\mathbf{v} \times \mathbf{B}) \cdot \mathbf{l} = (v B \sin 90^\circ)\, l \cos 0^\circ = v B l$$

$$e_{\text{ind}} = (5.0\ \text{m/s})(0.5\ \text{T})(1.0\ \text{m}) = 2.5\ \text{V}$$

- **Polarite:** $\mathbf{v} \times \mathbf{B}$ yönü yukarı doğru olduğu için pozitif yükler ($+++$) üst uçta, negatif yükler ($---$) alt uçta toplanır; yani **üst uç $+$, alt uç $-$** polaritelidir.

---

#### 📌 Uygulama Örneği 9: Manyetik Alanda 30° Eğik Hareket Eden İletkende Gerilim

**Verilenler:**
- Düşeyle $30^\circ$ açı yapacak şekilde eğik duran iletkenin uzunluğu: $l = 1.0\ \text{m}$.
- İletkenin sağa doğru hareket hızı: $v = 10.0\ \text{m/s}$.
- Sayfa düzleminden **dışarı** doğru ($\cdot$) manyetik akı yoğunluğu: $B = 0.5\ \text{T}$.

**İstenen:** İndüklenen gerilimin büyüklüğünü ve polaritesini bulunuz.

**Basit Çözüm:**

* $e_{\text{ind}} = v B l \sin 90^\circ \cos 30^\circ = (10.0)(0.5)(1.0)\cos 30^\circ = \mathbf{4.33\ \text{V}}$
* Polarite ($\mathbf{v} \times \mathbf{B}$): Sağa $\times$ dışarı = aşağı $\implies$ **alt uç $+$, üst uç $-$**.

**Çözüm:**

- **$\sin 90^\circ$ ve $\cos 30^\circ$ neresidir?**
  - $\sin 90^\circ$: Hız vektörü $\mathbf{v}$ (sağa) ile manyetik akı yoğunluğu $\mathbf{B}$ (sayfa düzleminden dışarı, $\cdot$) arasındaki $90^\circ$'lik açıdan gelir.
  - $\mathbf{v} \times \mathbf{B}$ yönü: $\mathbf{v}$ sağa, $\mathbf{B}$ sayfa düzleminden dışarı olduğundan sağ el kuralıyla $(\mathbf{v} \times \mathbf{B})$ vektörü **düşey aşağı** yönlüdür.
  - $\cos 30^\circ$: Düşey aşağı yönlü $(\mathbf{v} \times \mathbf{B})$ vektörü ile eğik iletken boyunca aşağı yönlü seçilen $\mathbf{l}$ vektörü arasındaki $30^\circ$'lik açıdan gelir.

$$e_{\text{ind}} = (\mathbf{v} \times \mathbf{B}) \cdot \mathbf{l} = (v B \sin 90^\circ)\, l \cos 30^\circ$$

$$e_{\text{ind}} = (10.0\ \text{m/s})(0.5\ \text{T})(1.0\ \text{m}) \cos 30^\circ = 4.33\ \text{V}$$

- **Polarite:** $\mathbf{v} \times \mathbf{B}$ vektörü aşağı yönlü olduğu için pozitif yükler ($+++$) alt uçta, negatif yükler ($---$) üst uçta toplanır; yani **alt uç $+$, üst uç $-$** polaritelidir.

<!-- LMS_EXTRA_START: Bölüm 1.8 Ek Görsel — Lenz Polaritesi, Lorentz ve Hareketli İletken -->

> [!EXTRA]
> Bu görsel LMS sunumlarında yer almamaktadır; Lenz polaritesi, Lorentz kuvveti ve hareketli iletkende gerilim indüklenmesini özetlemek amacıyla Telegram ders arşivindeki notlardan uyarlanarak eklenmiştir.

![Lenz Polaritesi, Lorentz Kuvveti ve Hareketli İletken Şeması (LMS Dışı • Telegram)](images/b1_lenz_polarite_ve_lorentz.svg)

<!-- LMS_EXTRA_END: Bölüm 1.8 Ek Görsel Bitti → Bölüm 2 (LMS) başlar -->

---

## Bölüm 2: Transformatörler

### 2.1. Transformatörün Tanımı ve Manyetik Kuplaj İlkesi

**Transformatör**, aralarında doğrudan elektriksel bağlantı bulunmaksızın manyetik olarak birbirine bağlı (**kuplajlı**) bobinler içeren statik bir elektrik makinesidir. Transformatörün çalışma verimi, sargılar arasındaki manyetik akı bağlantısının (kuplajın) kalitesine doğrudan bağlıdır:

* **Gevşek Kuplaj:** Bir bobin tarafından üretilen manyetik akının yalnızca bir kısmı diğer bobine bağlanıyorsa (diğer bobini kavrıyorsa), bobinler **gevşek kuplajlıdır**. Bu durumda sargılar arasında enerji aktarımı zayıflar ve transformatörün çalışması çok verimli değildir.
* **Çekirdek Kullanımı ve Sıkı Kuplaj:** Bobinler arasındaki manyetik kuplajı artırmak için sargılar ortak bir çekirdek (nüve) üzerine sarılır. Çekirdek malzemesine göre transformatörler iki ana gruba ayrılır:
  1. **Hava Çekirdekli Transformatör:** Çekirdek, manyetik olmayan bir malzemeden (örneğin hava veya yalıtkan karkas) yapıldığında bu adı alır.
  2. **Demir Çekirdekli Transformatör:** Çekirdek, nispeten yüksek manyetik geçirgenliğe ($\mu$) sahip ferromanyetik bir malzemeden yapıldığında bu adı alır.

Yüksek manyetik geçirgenliğe sahip ferromanyetik bir çekirdek kullanılması iki temel fiziksel avantaj sağlar:

1. **Tam Akı Bağlantısı:** Bir bobin tarafından oluşturulan manyetik akının neredeyse tamamının diğer bobine bağlanmasını sağlar.
2. **Düşük Relüktans:** Manyetik yolun relüktansının ($\mathcal{R}$) düşük olmasını sağlar. Bu durum, transformatörün en verimli şekilde çalışmasını mümkün kılar.

---

### 2.2. Temel Özellikler, İzolasyon ve Kullanım Alanları

#### Transformatör Hakkında Bilinmesi Gereken 5 Temel İlke

1. Alternatif akım (AA) gerilimini (veya akımını) **aynı frekansta** farklı seviyede bir AA gerilime (veya akıma) dönüştüren elektrik makinesidir.
2. Birbirlerinden elektriksel olarak yalıtılmış birden fazla sargıdan oluşur. *(İstisna: **Ototransformatörlerde** sargılar arasında elektriksel bağlantı da bulunur.)*
3. Sargılar arası enerji ve bilgi ilişkisi nüvedeki manyetik akı yoluyla sağlanır. *(**Ototransformatörlerde** ise enerji hem manyetik akı hem de doğrudan elektriksel iletim yoluyla aktarılır.)*
4. **Birincil (primer / primary)** sargı enerji kaynağına bağlıdır; **ikincil (sekonder / secondary)** sargı yüke bağlıdır. Bazı transformatörlerde bulunan **üçüncül (tersiyer / tertiary)** sargı ise farklı amaçlarla (örneğin yardımcı besleme, üçüncü harmonik bastırma veya ölçme) kullanılır.
5. **Bir fazlı ($1\sim$)** veya **üç fazlı ($3\sim$)** olabilirler.

#### 1:1 Oranlı İzolasyon Transformatörü ve Galvanik İzolasyon

Primer gerilimi sekonder EMK'sına eşit olan transformatör **$1:1$ oranlıdır**. Temel amacı gerilim seviyesini değiştirmek değil, sekonder tarafı primer taraftan elektriksel olarak ayırmaktır; bu nedenle **izolasyon transformatörü** olarak adlandırılır.

* **DA (Doğru Akım) İzolasyonu:** Transformatörler yalnızca zamanla değişen manyetik akı ($\frac{d\Phi}{dt} \neq 0$) ile gerilim indükleyebilir. Bu özellik sayesinde $1:1$ transformatör **DA izolasyonu** için kullanılabilir: Primer gerilimi hem DA hem de AA bileşenlerinden oluşuyorsa, DA bileşeni sekondere aktarılmaz ve sekonder gerilimi **tamamen AA** olur.
* **Galvanik İzolasyon:** Giriş ve çıkış sargıları arasında doğrudan elektriksel (iletken) temas yoktur; enerji yalnızca manyetik alan vasıtasıyla aktarılır. Bu sayede girişteki ani gerilim darbeleri (*spike*) çıkışta büyük ölçüde bastırılır (*reduced spike*).

![Galvanik İzolasyonlu 1:1 Transformatör](images/trafo_izolasyon_galvanik.jpg)

**İzolasyon Transformatörlerinin Başlıca Kullanım Alanları:**

* **Tıbbi Cihazlar:** Hasta ve operatör için kaçak akım koruması sağlamak.
* **Endüstriyel Otomasyon:** Toprak döngüsü (*ground loop*) oluşumunu engellemek.
* **Hassas Ölçüm Sistemleri:** Şebeke gürültüsü ile elektromanyetik/radyo frekansı girişimlerini (**EMI/RFI**) süzmek.
* **Gömülü Sistem Testleri:** Yüksek gerilim hatlarından mikrodenetleyici (**MCU**) ve kontrol devrelerini korumak.

---

### 2.3. Elektrik Enerji Sistemlerindeki Önemi ve Güç Transformatörü Çeşitleri

Üretilen ilk doğru akım (DA) sistemlerinde enerji iletimi verimli değildi; çünkü elektrik enerjisinin iletim hatlarında minimum kayıpla ($P_{\text{kayıp}} = I^2 R$) taşınabilmesi veya dağıtılabilmesi için **düşük akım** ve dolayısıyla **yüksek gerilim** gereklidir. AA sistemlerinde transformatörler gerilimi kolayca yükseltip düşürebildiği için modern güç şebekelerinin temel taşını oluşturur.

Günümüzde santrallerde **$12\text{ kV} - 25\text{ kV}$** aralığında üretilen elektrik enerjisi, şebeke katmanlarına göre farklı gerilim seviyelerinde taşınır ve dağıtılır:

* **Yüksek Gerilim (YG) İletim Hattı:** $110\text{ kV} - 1000\text{ kV}$
* **Orta Gerilim (OG) Dağıtım Hattı:** $12\text{ kV} - 34.5\text{ kV}$
* **Alçak Gerilim (AG) Dağıtım Hattı:** $120\text{ V} - 220\text{ V}$

Güç transformatörleri sistemdeki konumlarına ve görevlerine göre üç farklı isim alır:

| Şebeke Konumu | Transformatör Adı | Temel Görevi |
| :--- | :--- | :--- |
| Jeneratör – YG İletim Hattı arasında | **Birim Transformatörü** | Üretim gerilimini uzun mesafe iletimi için YG seviyesine yükseltir. |
| YG İletim Hattı – OG Dağıtım Hattı arasında | **Alt İstasyon Dağıtım Transformatörü** | İletim hattı gerilimini bölgesel dağıtım için OG seviyesine düşürür. |
| OG Dağıtım Hattı – AG Dağıtım Hattı arasında | **Dağıtım Transformatörü** | OG seviyesini son kullanıcıların kullanımına uygun AG seviyesine düşürür. |

![Elektrik Güç Sisteminde Transformatör Türleri](images/guc_sistemi_trafo_turleri.jpg)

> [!NOTE]
> **Ölçü ve Empedans Transformatörleri:** Güç sistemlerinde yalnızca enerji aktarımı için değil; gerilim örnekleme (**gerilim transformatörü**), akım örnekleme (**akım transformatörü**) ve **empedans dönüşümleri** için de özel transformatörler kullanılır. **Güç transformatörü ile gerilim ölçü transformatörü arasındaki temel fark akım taşıma kapasitesidir** (gerilim transformatörleri yalnızca ölçü aletlerinin çekeceği çok küçük akımları taşır).

---

### 2.4. Transformatörlerin Yapısal Özellikleri, İmalatı ve Soğutma

#### Çekirdek Laminasyonu ve Yalıtımı

Çekirdek (nüve) kayıplarını en aza indirmek için transformatör çekirdeği, **silikon sac çelik** gibi yüksek geçirgenliğe sahip ferromanyetik malzemeden üretilmiş **ince laminasyonlardan** (sac paketlerden) oluşturulur.

* **Laminasyon Kalınlığı:** $0.014 - 0.024\text{ inç}$ arasında değişir.
* **Ara Laminasyon Yalıtımı:** Saclar arasında yüksek elektriksel direnç sağlamak ve girdap (fuko) akımlarının komşu saclara geçmesini önlemek amacıyla her laminasyonun her iki yüzeyine **ince bir vernik kaplaması** uygulanır.

![Lamine Transformatör Nüvesi Sac Paketleme](images/nuve_sac_paketleme.jpg)

#### Laminasyonların Kesilmesi ve Tavlama İşlemi (*Annealing*)

Laminasyonların uygun boyutlarda kesilmesi ve delinmesi, çekirdeğin manyetik özelliklerini bozarak kayıpları artıran mekanik iç gerilmelere yol açar. Bu olumsuz etkiyi ortadan kaldırmak için üç aşamalı bir ısıl işlem süreci uygulanır:

1. **Laminasyonların Kesilmesi (Delme / Kesme):** Rulo halindeki sacdan veya büyük sac levhalardan çekirdek tasarımına uygun parçalar kesilir. Bu esnada delme ve kesme kuvvetleri malzemede mekanik gerilmeler oluşturur.
2. **Tavlama İşlemi (*Annealing*):** Kesme ve delme sonrası oluşan iç gerilmeleri gidermek için laminasyonlar fırınlarda belirli bir süre yüksek sıcaklıklarda (örnek tavlama sıcaklığı: **$700\text{–}850\,^\circ\text{C}$**) bekletilip ardından kontrollü biçimde soğutulur ($\text{Kesim / Delme} \rightarrow \text{Tavlama (Isıtma)} \rightarrow \text{Soğutma}$).
3. **Gerilmelerin Giderilmesi:** Tavlama sonrası malzeme içindeki mekanik gerilmeler azalır veya tamamen kaybolur; kristal yapı daha homojen hale gelir, manyetik özellikler iyileşir ve **çekirdek kaybı önemli ölçüde düşer**.

![Laminasyonların Kesilmesi ve Tavlama İşlemi](images/nuve_uretim_tavlama.jpg)

> [!WARNING]
> **Kesme ve Delme İşleminin Riski:** Tavlama öncesinde sac yapısında oluşan delme/kesme gerilmeleri, mikro çatlaklara ve kristal yapı distorsiyonlarına neden olur. Tavlama yapılmadan kullanılırsa bu gerilmeler transformatörün manyetik (çekirdek) kayıplarını belirgin biçimde artırır.

#### Nüve Geometrisi: Çekirdek Tipi vs. Mantel Tipi

Transformatörler fiziksel nüve ve sargı yerleşimine göre iki temel yapıda imal edilir:

* **Çekirdek (*Core*) Tipi Transformatör:** **Sargıların nüveyi çevrelemesinden** dolayı bu ismi alır. Tek bir kapalı dikdörtgen çerçeveden oluşan nüvenin bacakları üzerine primer ($N_P$) ve sekonder ($N_S$) sargılar sarılır.
* **Mantel (*Shell*) Tipi Transformatör:** **Nüvenin sargıları çevrelemesinden** dolayı bu ismi alır. Üç bacaklı (örneğin E-I kesitli) bir nüvenin orta bacağına $N_P$ ve $N_S$ sargıları yerleştirilir; yan bacaklar sargıları dışarıdan çevreleyerek manyetik akıya iki paralel dönüş yolu sunar.

![Çekirdek Tipi ve Mantel Tipi Nüve Yapıları](images/cekirdek_ve_mantel_tipi_nuve.jpg)

![Çekirdek ve Mantel Tipi Transformatör Sargı Kesiti](images/cekirdek_ve_mantel_sargi_kesit.png)

#### Bobinaj (Sargı) Yerleşimi

Transformatör sargılarının bobinajında **düşük gerilim (AG) sargısı en içte (nüveye en yakın) kalacak şekilde** yüksek gerilim (YG) sargısı ile üst üste (eşmerkezli olarak) sarılır. Bu tasarımın iki kritik amacı vardır:

1. **İzolasyon Kolaylığı:** Yüksek gerilimli sargı nüveden daha uzakta tutularak nüvenin yüksek gerilime karşı elektriksel izolasyonu kolaylaştırılır ve yalıtım maliyeti azaltılır.
2. **Kaçak Akının Azaltılması:** Primer ve sekonder sargıların aynı bacak üzerinde iç içe sarılması manyetik kuplajı güçlendirir ve **kaçak akı miktarını azaltır**.

#### Soğutma Yöntemleri

Transformatördeki bakır ve çekirdek kayıpları ısı üretir ve çalışma sıcaklığını yükseltir. Isıl sınırların aşılmaması için güç seviyesine göre kademeli soğutma yöntemleri uygulanır:

1. **Doğal Hava Sirkülasyonu:** Düşük güç uygulamalarında ortam havasının doğal konveksiyonu soğutma için yeterli olabilir.
2. **Zorlanmış Hava Sirkülasyonu:** Sıcaklık artışı doğal hava sirkülasyonu ile kontrol edilemiyorsa, çekirdek ve sargılar üzerinden fanlar yardımıyla sürekli hava geçirilerek soğutma yapılır.
3. **Yağ Tankı ve Yüzey Artırıcı Yapılar:** Zorlanmış hava sirkülasyonunun da yetersiz kaldığı yüksek güçlü transformatörlerde çekirdek ve sargılar **yağ tankına** daldırılır. Yağ hem ısı transferini iyileştirir hem de dielektrik yalıtımı artırır. Tankın dış ortama ısı aktaran soğutma yüzeyini büyütmek için tanka **soğutma kanatçıkları (radyatörler)** kaynaklanır veya tank **oluklu sacdan** imal edilir.

![Güç Transformatörü Dış Yapısı ve Soğutma Sistemi](images/trafo_guc_sogutma.jpg)

---

### 2.5. İdeal Transformatör ve Temel Denklemleri

**İdeal transformatör**, gerçek fiziksel kayıpların ve kusurların sıfır kabul edildiği teorik modeldir:

* **Kayıp sıfırdır:** Sargı dirençleri ihmal edilir ($R = 0$), çekirdek kayıpları sıfırdır; dolayısıyla giriş gücü çıkış gücüne eşittir ($P_{\text{in}} = P_{\text{out}}$).
* **Kaçak akı yoktur** ve çekirdeğin manyetik geçirgenliği sonsuzdur ($\mu \to \infty$, $\mathcal{R} = 0$).

#### Polarite ve Nokta Gösterimi

Transformatör sargılarının sarım yönlerinden kaynaklanan bağıl gerilim fazlarını belirtmek için **nokta gösterimi** kullanılır:

* Primer ve sekonder sargılardaki **noktalı uçlar, birbirine göre aynı anda pozitif polariteye sahip olan uçlardır** (gerilim kaynağı olarak pozitif kabul edilir).
* Standart güç akışı gösteriminde, **primer sargıda akım noktalı uca girerken, sekonder sargıda akım noktalı uçtan çıkar**.

![İdeal transformatör temel denklemleri ve polarite gösterimi](images/ideal_trafo_temel.jpg)

#### Zaman ve Fazör Domeni Bağıntıları

Faraday yasası uyarınca nüvedeki ortak manyetik akının ($\Phi$) zamana göre değişimi her iki sargıda da EMK indükler:

$$e_1 = N_1 \frac{d\Phi}{dt}, \qquad e_2 = N_2 \frac{d\Phi}{dt}$$

Primer sarım sayısı $N_P$ (veya $N_1$) ve sekonder sarım sayısı $N_S$ (veya $N_2$) olmak üzere **sarım (dönüştürme) oranı $a$** şu şekilde tanımlanır:

$$a = \frac{N_P}{N_S}$$

İdeal koşullarda sargı direnci ve kaçak reaktans sıfır olduğundan uç gerilimleri indüklenen EMK'lara eşittir ($v_P = e_1$, $v_S = e_2$). Buna göre anlık ve fazör gerilim oranları:

$$\frac{v_P(t)}{v_S(t)} = \frac{N_P}{N_S} = a \qquad \Longleftrightarrow \qquad \frac{\mathbf{V}_P}{\mathbf{V}_S} = a$$

Akım ilişkisi ise manyetomotor kuvvet (MMK) dengesinden elde edilir:

$$N_P i_P(t) = N_S i_S(t) \implies \frac{i_P(t)}{i_S(t)} = \frac{N_S}{N_P} = \frac{1}{a} \qquad \Longleftrightarrow \qquad \frac{\mathbf{I}_P}{\mathbf{I}_S} = \frac{1}{a}$$

#### Sinüzoidal Uyarım Altında Akı ve EMK Denklemi

Primer sargıya uygulanan sinüzoidal gerilim altında nüvedeki manyetik akı da ideal koşullarda sinüzoidal olarak değişir. Çekirdekteki akı herhangi bir $t$ anında şu formdadır:

$$\Phi = \Phi_m \sin \omega t, \qquad \omega = 2\pi f$$

Burada $\Phi_m$ maksimum (tepe) akı değerini, $f$ şebeke frekansını ve $\omega$ açısal frekansı gösterir. Faraday yasası uygulandığında:

$$e_1 = N_1 \frac{d\Phi}{dt} = N_1 \omega \Phi_m \cos \omega t$$

Bu ifadenin etkin (RMS) değer ve fazör karşılığı ($\frac{2\pi}{\sqrt{2}} \approx 4.44$):

$$\mathbf{E}_1 = \frac{1}{\sqrt{2}} N_1 \omega \Phi_m \angle 0^\circ = 4.44 f N_1 \Phi_m \angle 0^\circ$$

Benzer şekilde sekonder sargı için indüklenen EMK fazörü:

$$\mathbf{E}_2 = 4.44 f N_2 \Phi_m \angle 0^\circ$$

Sonuç olarak tüm temel büyüklükler tek bir orantı zincirinde birleşir:

$$\frac{v_1}{v_2} = \frac{e_1}{e_2} = \frac{N_1}{N_2} \qquad \text{ve} \qquad \frac{\mathbf{V}_1}{\mathbf{V}_2} = \frac{\mathbf{E}_1}{\mathbf{E}_2} = \frac{N_1}{N_2} = a \quad \Longleftrightarrow \quad \frac{\mathbf{I}_2}{\mathbf{I}_1} = \frac{N_1}{N_2} = a$$

![İdeal transformatör nüve akısı ve sinüzoidal çalışma şeması](images/ideal_trafo_aki_sema.png)

#### Sekonder Akımının Fiziksel Mekanizması ve MMK Dengesi

Sekonder terminallerine bir yük bağlandığında devreden bir sekonder akımı ($i_2$) akar:

1. Sekonder akımı $i_2$'nin büyüklüğü yük empedansına bağlıdır.
2. Yönü ise Lenz yasası gereği nüve akısı $\Phi$'yi **zayıflatma** ve dolayısıyla primer indüklenen EMK'sını ($e_1$) **azaltma** eğilimindedir.
3. Ancak ideal bir transformatörde primer uçlarına sabit bir $v_1$ kaynağı bağlı olduğundan $e_1$ her zaman $v_1$'e eşit kalmak zorundadır. Bu durum, nüvedeki akının her zaman orijinal yüksüz değerine eşit kalmasını gerektirir.
4. Nüvedeki akıyı orijinal yüksüz değerine geri döndürmek için $v_1$ kaynağı primer sargıda bir $i_1$ akımı oluşturur.
5. Böylece primer MMK'sı ($N_1 i_1$) sekonder MMK'sına ($N_2 i_2$) **eşit büyüklükte ve zıt yönlü** olur ($N_1 i_1 = N_2 i_2$).

---

### 2.6. İdeal Bir Transformatörde Güç ve Empedans İndirgemesi

#### Güç İlişkileri ve Güç Faktörünün Korunumu

Sekondere yük bağlandığında kaynaktan yüke sürekli güç akışı gerçekleşir. Primer (giriş) ve sekonder (çıkış) aktif güçleri:

$$P_{\text{in}} = V_P I_P \cos \theta_P \quad (\text{Transformatör giriş gücü / primer güç})$$

$$P_{\text{out}} = V_S I_S \cos \theta_S \quad (\text{Transformatör çıkış gücü / sekonder güç})$$

İdeal transformatörde giriş gerilimi ile çıkış gerilimi aynı fazda ($\mathbf{V}_P = a \mathbf{V}_S$), giriş akımı ile çıkış akımı da aynı fazda ($\mathbf{I}_P = \mathbf{I}_S / a$) olduğu için **giriş güç faktörü ile çıkış güç faktörü birbirine eşittir** ($\theta_P = \theta_S = \theta$). Çıkış gücüne dönüştürme oranları yerleştirildiğinde:

$$P_{\text{out}} = V_S I_S \cos \theta = \left(\frac{V_P}{a}\right)(a I_P) \cos \theta = V_P I_P \cos \theta = P_{\text{in}}$$

Benzer biçimde reaktif güç ($Q$) ve görünür güç ($S$) de kayıpsız olarak korunur:

$$Q_{\text{in}} = V_P I_P \sin \theta = V_S I_S \sin \theta = Q_{\text{out}}$$

$$S_{\text{in}} = V_P I_P = V_S I_S = S_{\text{out}}$$

#### Empedans İndirgemesi

Bir yükün kendi uçlarındaki empedansı $Z_L = \frac{\mathbf{V}_L}{\mathbf{I}_L}$ iken, bu yük ideal transformatörün sekonderine bağlandığında $Z_L = \frac{\mathbf{V}_S}{\mathbf{I}_S}$ olur. Primer devrenin kaynak tarafından gördüğü **görünür empedans** ($Z_L'$) ise şu şekilde hesaplanır:

![Transformatörde empedans indirgemesi devre şeması](images/empedans_indirgeme.png)

$$Z_L' = \frac{\mathbf{V}_P}{\mathbf{I}_P}$$

$\mathbf{V}_P = a\mathbf{V}_S$ ve $\mathbf{I}_P = \frac{\mathbf{I}_S}{a}$ bağıntıları yerine yazıldığında:

$$Z_L' = \frac{a \mathbf{V}_S}{\mathbf{I}_S / a} = a^2 \frac{\mathbf{V}_S}{\mathbf{I}_S} \implies Z_L' = a^2 Z_L$$

> [!IMPORTANT]
> **Empedans İndirgeme Kuralı:** Sekonder taraftaki bir empedans primer tarafa indirgenirken sarım oranının karesi ($a^2$) ile **çarpılır** ($Z' = a^2 Z$); primer taraftaki bir empedans sekonder tarafa indirgenirken ise $a^2$'ye **bölünür**.

---

### 2.7. Transformatör Anma (Etiket) Değerleri

Bir transformatörün etiketi, her bir sargının görünür güç ($S$) ve gerilim kapasitesi ($V_1 / V_2$) hakkında temel işletme sınırlarını verir.

**Örnek Etiket Analizi:** Etiketinde **$5\text{ kVA}$, $500/250\text{ V}$** yazılı bir **düşürücü** transformatör için:

* **Tam yük (nominal) görünür gücü:** $S = 5\text{ kVA} = 5000\text{ VA}$
* **Nominal primer ve sekonder gerilimleri:** $V_1 = 500\text{ V}$, $V_2 = 250\text{ V}$
* **Tam yükte nominal primer ve sekonder akımları:**
  $$I_1 = \frac{S}{V_1} = \frac{5000}{500} = 10\text{ A}, \qquad I_2 = \frac{S}{V_2} = \frac{5000}{250} = 20\text{ A}$$
* **Sarım oranı:**
  $$a = \frac{V_1}{V_2} = \frac{500}{250} = 2$$

---

### 2.8. Uygulama Örnekleri

#### 📌 Uygulama Örneği 1: Yamuk Şekilli Manyetik Akı Değişimi ile EMK Hesabı

**Soru:** Şekilde gösterildiği gibi iki sargılı bir ideal transformatörün çekirdeği zamanla değişen bir manyetik akıya ($\Phi$) maruz kalmaktadır. Her bir sargıda ($e_{ab}$ ve $e_{cd}$) indüklenen EMK nedir?

![Yamuk manyetik akı değişimi örnek soru şeması](images/ornek_yamuk_aki_soru.png)

**Verilenler:**

* Sol sargı sarım sayısı: $N_{ab} = 200$ ($b$ ucu noktalı ve `(-)` işaretli, $a$ ucu `(+)` işaretli; gerilim yönü $e_{ab} = v_a - v_b$).
* Sağ sargı sarım sayısı: $N_{cd} = 500$ ($c$ ucu noktalı ve `(+)` işaretli, $d$ ucu `(-)` işaretli; gerilim yönü $e_{cd} = v_c - v_d$).
* Çekirdek akısının zamanla değişimi:
  * $0 \le t \le 0.06\text{ s}$ aralığında $\Phi$, $0$'dan $0.009\text{ Wb}$'ye doğrusal olarak artmaktadır:
    $$\frac{d\Phi}{dt} = \frac{0.009 - 0}{0.06 - 0} = 0.15\text{ Wb/s}$$
  * $0.06 \le t \le 0.1\text{ s}$ aralığında $\Phi = 0.009\text{ Wb}$ sabit kalmaktadır:
    $$\frac{d\Phi}{dt} = 0\text{ Wb/s}$$
  * $0.1 \le t \le 0.12\text{ s}$ aralığında $\Phi$, $0.009\text{ Wb}$'den $0$'a doğrusal olarak azalmaktadır:
    $$\frac{d\Phi}{dt} = \frac{0 - 0.009}{0.12 - 0.1} = -0.45\text{ Wb/s}$$

**Basit Çözüm:**

* $e_{ab} = -N_{ab}\dfrac{d\Phi}{dt}$ ve $e_{cd} = +N_{cd}\dfrac{d\Phi}{dt}$ ($N_{ab}=200,\; N_{cd}=500$):
* $0 \le t \le 0.06\text{ s}$: $e_{ab} = -200(0.15) = \mathbf{-30\text{ V}}$, $\;e_{cd} = 500(0.15) = \mathbf{75\text{ V}}$
* $0.06 \le t \le 0.1\text{ s}$: $e_{ab} = \mathbf{0\text{ V}}$, $\;e_{cd} = \mathbf{0\text{ V}}$
* $0.1 \le t \le 0.12\text{ s}$: $e_{ab} = -200(-0.45) = \mathbf{90\text{ V}}$, $\;e_{cd} = 500(-0.45) = \mathbf{-225\text{ V}}$

**Çözüm:**

Sargılarda işaretlenen kutupsal gösterime (nokta kuralına) göre **$b$ ve $c$ sargı uçları benzerdir** (sağa doğru olan akı artarken hem $b$ hem $c$ ucu pozitif polarite kazanır).

1. **Sol Sargı ($a-b$) Gerilimi ($e_{ab}$):**
   $b$ ucu pozitif kutup olduğundan ve $e_{ab}$ gerilimi $a(+)$, $b(-)$ olarak tanımlandığından işaret ters döner ($e_{ab} = -e_{ba} = -N_{ab}\frac{d\Phi}{dt}$):
   * $0 \le t \le 0.06\text{ s}$ için:
     $$e_{ab} = -e_{ba} = -N_{ab} \frac{d\Phi}{dt} = -200 \times 0.15 = -30\text{ V}$$
   * $0.06 \le t \le 0.1\text{ s}$ için:
     $$e_{ab} = -200 \times 0 = 0\text{ V}$$
   * $0.1 \le t \le 0.12\text{ s}$ için:
     $$e_{ab} = -200 \times (-0.45) = 90\text{ V}$$

2. **Sağ Sargı ($c-d$) Gerilimi ($e_{cd}$):**
   $c$ ucu pozitif kutup ve $e_{cd}$ gerilimi de $c(+)$, $d(-)$ yönünde tanımlı olduğundan işaret pozitiftir ($e_{cd} = N_{cd}\frac{d\Phi}{dt}$):
   * $0 \le t \le 0.06\text{ s}$ için:
     $$e_{cd} = N_{cd} \frac{d\Phi}{dt} = 500 \times 0.15 = 75\text{ V}$$
   * $0.06 \le t \le 0.1\text{ s}$ için:
     $$e_{cd} = 500 \times 0 = 0\text{ V}$$
   * $0.1 \le t \le 0.12\text{ s}$ için:
     $$e_{cd} = 500 \times (-0.45) = -225\text{ V}$$

![Yamuk manyetik akı örneği indüklenen EMK grafikleri](images/ornek_yamuk_aki_cozum.png)

---

#### 📌 Uygulama Örneği 2: Sinüzoidal Kaynaklı İdeal Transformatör Hesabı

**Soru:** İdeal bir transformatör $150$ turluk bir primer ve $750$ turluk bir sekonderden oluşmaktadır. Primer, $240\text{ V}$, $50\text{ Hz}$'lik bir kaynağa bağlıdır. Sekonder sargı $0.8$'lik geri güç faktöründe $4\text{ A}$'lik bir yük akımı sağlar.

* **a)** Sarım oranı $a$'yı,
* **b)** Primer akımını,
* **c)** Yüke sağlanan gücü,
* **d)** Çekirdekteki maksimum akıyı belirleyin.

**Verilenler:** $N_1 = 150$, $N_2 = 750$, $V_1 = 240\text{ V}$, $f = 50\text{ Hz}$, $I_2 = 4\text{ A}$, $\cos\theta = 0.8\text{ (geri)}$.

**Basit Çözüm:**

* **a)** $a = \dfrac{N_1}{N_2} = \dfrac{150}{750} = \mathbf{0.2}$
* **b)** $I_1 = \dfrac{I_2}{a} = \dfrac{4}{0.2} = \mathbf{20\text{ A}}$
* **c)** $V_2 = \dfrac{V_1}{a} = \dfrac{240}{0.2} = 1200\text{ V} \implies P_L = V_2 I_2 \cos\theta = 1200 \times 4 \times 0.8 = \mathbf{3840\text{ W}}$
* **d)** $\Phi_m = \dfrac{V_1}{4.44 f N_1} = \dfrac{240}{4.44 \times 50 \times 150} = \mathbf{7.21\text{ mWb}}$

**Çözüm:**

* **a) Sarım oranı:**
  $$a = \frac{N_1}{N_2} = \frac{150}{750} = 0.2$$
* **b) Primer akımı:**
  $$I_1 = \frac{I_2}{a} = \frac{4}{0.2} = 20\text{ A}$$
* **c) Yükün gücü:**
  Önce sekonder gerilimi bulunur:
  $$V_2 = \frac{V_1}{a} = \frac{240}{0.2} = 1200\text{ V}$$
  Yüke aktarılan aktif güç:
  $$P_L = V_2 I_2 \cos \theta = 1200 \times 4 \times 0.8 = 3840\text{ W}$$
* **d) Nüve akısı ($\Phi_m$):**
  İdeal transformatörde $E_1 = V_1$ olduğundan:
  $$\Phi_m = \frac{E_1}{4.44 f N_1} = \frac{V_1}{4.44 f N_1} = \frac{240}{4.44 \times 50 \times 150} = 7.21\text{ mWb}$$

---

#### 📌 Uygulama Örneği 3: İdeal Transformatör İçeren Güç İletim Devresinin Analizi

**Soru:** Tek fazlı bir güç sistemi, $Z_{\text{line}} = (0.18 + j0.24)\ \Omega$ empedanslı bir iletim hattı üzerinden $Z_{\text{load}} = (4 + j3)\ \Omega$ yükünü besleyen $\mathbf{V} = 480 \angle 0^\circ\text{ V}$, $60\text{ Hz}$'lik bir jeneratörden oluşmaktadır.

* **a)** Doğrudan bağlantılı (trafosuz) güç sisteminde yük gerilimi nedir? İletim hattı kayıpları ne olur?
* **b)** İletim hattının jeneratör ucuna $1:10$ yükseltici ($T_1$) ve hattın yük ucuna $10:1$ düşürücü ($T_2$) birer ideal transformatör yerleştirildiğini varsayalım. Buna göre yük gerilimi nedir? İletim hattı kayıpları ne olur?

**Basit Çözüm:**

* **a) Trafosuz:** $\mathbf{I}_{\text{line}} = \dfrac{480\angle 0^\circ}{(0.18+4)+j(0.24+3)} = 90.8\angle -37.8^\circ\text{ A}$
  * $\mathbf{V}_{\text{load}} = (90.8\angle -37.8^\circ)(5\angle 36.9^\circ) = \mathbf{454\angle -0.9^\circ\text{ V}}$, $\;P_{\text{loss}} = 90.8^2 \times 0.18 = \mathbf{1484\text{ W}}$
* **b) Trafolu ($a_1 = 1/10,\; a_2 = 10$):** $Z'_{\text{eq}} = \left(\dfrac{1}{10}\right)^2\big[(0.18+j0.24) + 10^2(4+j3)\big] = 5.003\angle 36.88^\circ\ \Omega$
  * $\mathbf{I}_G = \dfrac{480\angle 0^\circ}{5.003\angle 36.88^\circ} = 95.94\angle -36.88^\circ\text{ A} \implies \mathbf{I}_{\text{line}} = 9.594\angle -36.88^\circ\text{ A},\; \mathbf{I}_{\text{load}} = 95.94\angle -36.88^\circ\text{ A}$
  * $\mathbf{V}_{\text{load}} = (95.94\angle -36.88^\circ)(5\angle 36.87^\circ) = \mathbf{479.7\angle -0.01^\circ\text{ V}}$, $\;P_{\text{loss}} = 9.594^2 \times 0.18 = \mathbf{16.6\text{ W}}$

**Çözüm:**

##### a) Transformatörsüz Sistem Analizi

![Trafosuz iletim hattı devresi](images/iletim_hatti_trafosuz.png)

Bu durumda jeneratör, iletim hattı ve yük birbirine seri bağlıdır ($\mathbf{I}_G = \mathbf{I}_{\text{line}} = \mathbf{I}_{\text{load}}$).

* **Hat akımı ($\mathbf{I}_{\text{line}}$):**
  $$\mathbf{I}_{\text{line}} = \frac{\mathbf{V}}{Z_{\text{line}} + Z_{\text{load}}} = \frac{480 \angle 0^\circ\text{ V}}{(0.18\ \Omega + j0.24\ \Omega) + (4\ \Omega + j3\ \Omega)} = \frac{480 \angle 0^\circ}{4.18 + j3.24} = \frac{480 \angle 0^\circ}{5.29 \angle 37.8^\circ} = 90.8 \angle -37.8^\circ\text{ A}$$
* **Yük gerilimi ($\mathbf{V}_{\text{load}}$):**
  $$\mathbf{V}_{\text{load}} = \mathbf{I}_{\text{line}} Z_{\text{load}} = (90.8 \angle -37.8^\circ\text{ A})(4\ \Omega + j3\ \Omega) = (90.8 \angle -37.8^\circ\text{ A})(5 \angle 36.9^\circ\ \Omega) = 454 \angle -0.9^\circ\text{ V}$$
* **İletim hattı kaybı ($P_{\text{loss}}$):**
  $$P_{\text{loss}} = (I_{\text{line}})^2 R_{\text{line}} = (90.8\text{ A})^2 (0.18\ \Omega) = 1484\text{ W}$$

##### b) Yükseltici ve Düşürücü Transformatörlü Sistem Analizi

![Yükseltici ve düşürücü transformatörlü iletim hattı devresi](images/hat_kaybi_karsilastirma_devre.png)

> [!IMPORTANT]
> **Temel Devre Analizi Kuralı:** Birden fazla gerilim seviyesine ve transformatöre sahip bir sistemi analiz etmek için tüm empedanslar **ortak bir gerilim seviyesine dönüştürülmelidir (indirgenmelidir)**.

1. **Adım 1 – Yük Empedansının İletim Hattı Seviyesine İndirgenmesi ($T_2$ Üzerinden):**
   $T_2$ transformatörü $10:1$ oranlı ($a_2 = 10/1$) olduğundan yük empedansı hat tarafına şöyle yansır:
   $$Z'_{\text{load}} = a_2^2 Z_{\text{load}} = \left(\frac{10}{1}\right)^2 (4\ \Omega + j3\ \Omega) = 400\ \Omega + j300\ \Omega$$
   İletim hattı seviyesindeki toplam eşdeğer empedans:
   $$Z_{\text{eq}} = Z_{\text{line}} + Z'_{\text{load}} = (400.18 + j300.24)\ \Omega = 500.3 \angle 36.88^\circ\ \Omega$$

2. **Adım 2 – Tüm Sistemin Jeneratör Seviyesine İndirgenmesi ($T_1$ Üzerinden):**
   $T_1$ transformatörü $1:10$ oranlı ($a_1 = 1/10$) olduğundan $Z_{\text{eq}}$ jeneratör tarafına indirgenir:
   $$Z'_{\text{eq}} = a_1^2 Z_{\text{eq}} = a_1^2 (Z_{\text{line}} + Z'_{\text{load}}) = \left(\frac{1}{10}\right)^2 (0.18\ \Omega + j0.24\ \Omega + 400\ \Omega + j300\ \Omega)$$
   $$Z'_{\text{eq}} = (0.0018\ \Omega + j0.0024\ \Omega + 4\ \Omega + j3\ \Omega) = 5.003 \angle 36.88^\circ\ \Omega$$

   ![Ortak gerilim seviyesine indirgenmiş iletim hattı eşdeğer devresi](images/iletim_hatti_indirgenmis.png)

   Jeneratörden çekilen akım:
   $$\mathbf{I}_G = \frac{480 \angle 0^\circ\text{ V}}{5.003 \angle 36.88^\circ\ \Omega} = 95.94 \angle -36.88^\circ\text{ A}$$

3. **Adım 3 – Gerçek Hat Akımı, Yük Gerilimi ve Hat Kaybının Hesaplanması:**
   * İletim hattı akımı ($N_{P1}\mathbf{I}_G = N_{S1}\mathbf{I}_{\text{line}}$):
     $$\mathbf{I}_{\text{line}} = \frac{N_{P1}}{N_{S1}} \mathbf{I}_G = \frac{1}{10}(95.94 \angle -36.88^\circ\text{ A}) = 9.594 \angle -36.88^\circ\text{ A}$$
   * Yük akımı ($N_{P2}\mathbf{I}_{\text{line}} = N_{S2}\mathbf{I}_{\text{load}}$):
     $$\mathbf{I}_{\text{load}} = \frac{N_{P2}}{N_{S2}} \mathbf{I}_{\text{line}} = \frac{10}{1}(9.594 \angle -36.88^\circ\text{ A}) = 95.94 \angle -36.88^\circ\text{ A}$$
   * Yük gerilimi ($\mathbf{V}_{\text{load}}$):
     $$\mathbf{V}_{\text{load}} = \mathbf{I}_{\text{load}} Z_{\text{load}} = (95.94 \angle -36.88^\circ\text{ A})(5 \angle 36.87^\circ\ \Omega) = 479.7 \angle -0.01^\circ\text{ V}$$
   * İletim hattı kaybı ($P_{\text{loss}}$):
     $$P_{\text{loss}} = (I_{\text{line}})^2 R_{\text{line}} = (9.594\text{ A})^2 (0.18\ \Omega) = 16.6\text{ W}$$

##### Sonuç ve Değerlendirme

| Karşılaştırma Ölçütü | Transformatörsüz Sistem (a) | Transformatörlü Sistem (b) | Değişim / Sonuç |
| :--- | :---: | :---: | :--- |
| **İletim Hattı Akımı ($I_{\text{line}}$)** | $90.8\text{ A}$ | $9.594\text{ A}$ | Akım $10$ kat mertebesinde azaldı |
| **Yük Uç Gerilimi ($V_{\text{load}}$)** | $454\text{ V}$ | $479.7\text{ V}$ | Gerilim düşümü büyük ölçüde azaldı |
| **İletim Hattı Kaybı ($P_{\text{loss}}$)** | $1484\text{ W}$ | $16.6\text{ W}$ | Hat kaybı yaklaşık $90$ kat azaldı |

Transformatör kullanıldığında:

1. İletim hattı kayıpları ve dolayısıyla sistemin toplam güç kaybı dramatik biçimde azalır.
2. Yük uçlarındaki gerilim daha yüksek ve anma değerine çok yakın seviyede kalır (gerilim düşümü azalır).

> [!CAUTION]
> **Gerçek Devre vs. Eşdeğer Devre Farkı:** **Gerçek devre çalışması ve elektriksel eşdeğer devre analizi birbirinden farklıdır!** İndirgenmiş eşdeğer devre yalnızca hesaplama kolaylığı için tüm elemanları ortak bir gerilim seviyesine taşıyan matematiksel bir modeldir. Fiziksel devrede ise her bölgede kendi gerçek gerilim ve akım değerleri geçerlidir; kayıp veya gerçek büyüklük hesabında fiziksel akım ile fiziksel direncin (veya her ikisinin de aynı tarafa indirgenmiş değerlerinin) tutarlı kullanılmasına dikkat edilmelidir.

---

## Bölüm 3: İdeal Olmayan Transformatörler

> [!NOTE]
> **Bölüm Özeti:** Bu bölümde, ideal transformatör kabullerinde ihmal edilen fiziksel etkilerin (sargı dirençleri, kaçak akılar ve sonlu manyetik geçirgenlik ile demir kayıpları) adım adım modele dahil edilmesi ve gerçek bir transformatörün tam eşdeğer devresinin elde edilmesi incelenmektedir.

İdeal transformatör analizinde sargı dirençlerinin sıfır olduğu, tüm manyetik akının nüve içinde kaldığı (kaçak akıların olmadığı) ve nüvenin sonsuz manyetik geçirgenliğe ($\mu \to \infty$) ve sıfır çekirdek kaybına sahip olduğu varsayılmıştı. Gerçek (ideal olmayan) bir transformatörde ise bu üç fiziksel olgu ihmal edilemez ve her biri eşdeğer devre üzerinde ayrı bir devre parametresiyle modellenir:

1. **Sargı Dirençleri ($R_1, R_2$):** İletken sargıların ohmik dirençleri.
2. **Kaçak Akılar ($X_1, X_2$):** Yolunu hava üzerinden tamamlayan akıların oluşturduğu kaçak reaktanslar.
3. **Sonlu Geçirgenlik ve Demir Kaybı ($R_{c1}, X_{m1}$):** Nüveyi mıknatıslamak için gereken akım ve çekirdekteki histerezis ile girdap akımı kayıpları.

---

### 3.1. Sargı Dirençleri

Gerçek bir transformatörde kullanılan bakır veya alüminyum sargılar, küçük de olsa belirli bir ohmik dirence sahiptir. Primer ve sekonder sargılarının toplam dirençleri, ideal transformatörün giriş ve çıkış uçlarına seri bağlı toplu (lumped) dirençler olarak modellenir:

- **$R_1$:** Primer sargı direnci ($\Omega$)
- **$R_2$:** Sekonder sargı direnci ($\Omega$)

![Sargı Dirençlerinin İdeal Transformatöre Eklenmesi](images/sargi_direncleri_modeli.png)

**Sargı dirençlerinin modele eklenmesinin fiziksel sonuçları:**

- Her iki sargıdan akım geçtiğinde $I_1^2 R_1$ ve $I_2^2 R_2$ şeklinde bakır (Joule) kayıpları oluşur; dolayısıyla **giriş gücü, çıkış gücünden daha büyük olur** ($P_{in} > P_{out}$).
- Sekonder sargı direnci $R_2$ üzerinde $\tilde{I}_2 R_2$ kadar gerilim düşümü meydana geldiğinden, **sekonder sargıda indüklenen emk, yük/çıkış gerilimine eşit değildir** ($E_2 > V_2$). Benzer şekilde primerde de kaynak gerilimi indüklenen emk'dan farklıdır.
- Aktif güç kayıpları nedeniyle **ideal olmayan transformatörün verimi $\%100$'den azdır** ($\eta < \%100$).

$$E_2 > V_2, \qquad P_{in} > P_{out}, \qquad \eta < \%100$$

---

### 3.2. Kaçak Akılar ve Kaçak Reaktanslar

İdeal transformatörde sargıların ürettiği tüm manyetik akının yüksek geçirgenlikli nüve içinde kaldığı kabul edilirdi. Gerçekte ise bir sargı tarafından üretilen akının tamamı manyetik nüve içerisinde kalmaz:

- **Karşılıklı Akı / Ortak Akı ($\Phi_m$, Mutual Flux):** Çekirdek içinde dolaşan ve her iki sargı ($N_1$ ve $N_2$) ile de bağlantı kuran ortak akıdır. Enerji aktarımını sağlayan ana akıdır.
- **Kaçak Akılar ($\Phi_{l1}, \Phi_{l2}$, Leakage Fluxes):** Yolunun bir kısmını veya tamamını hava üzerinden tamamlayan ve yalnızca kendisini üreten sargıyı halkalayan akılardır. Transformatörün iki sargısı da akım taşıdığında, her bir sargı kendi kaçak akısını ($\Phi_{l1}$ primerde, $\Phi_{l2}$ sekonderde) oluşturur.

![Kaçak Akılar ve Karşılıklı Akı](images/kacak_ve_ortak_aki.jpg)

Kaçak akı, sargıda üretilen toplam akının küçük bir kısmını oluştursa da transformatörün gerilim regülasyonu ve güç aktarımı performansını doğrudan etkiler. Bu etkinin modellenebilmesi için her bir sargı iki varsayımsal sargıdan oluşacak şekilde düşünülür:

1. **Kaçak Akı Sargısı:** Hava üzerinden kapanan kaçak akının ($\Phi_{l1}$ veya $\Phi_{l2}$) oluşmasından sorumlu sargı kısmıdır.
2. **İdeal Sargı:** Manyetik nüveye sarılı olan ve yalnızca ortak akı ($\Phi_m$) ile etkileşerek ideal transformatör şartlarını sağlayan sargı kısmıdır.

Her bir sargıda oluşan kaçak akıdan dolayı o sargıda endüktif bir gerilim düşümü meydana gelir. Hava yolunun manyetik relüktansı sabit (lineer) kabul edilebildiğinden, kaçak akıdan dolayı oluşan bu gerilim düşümü sabit değerli **kaçak reaktans** ($X_1$ ve $X_2$) elemanları ile ifade edilebilir:

- **$X_1$:** Primer sargısı kaçak reaktansı ($\Omega$)
- **$X_2$:** Sekonder sargısı kaçak reaktansı ($\Omega$)

Böylece gerçek bir transformatör; primer ve sekonder uçlarına seri bağlanan sargı dirençleri ($R_1, R_2$) ile kaçak reaktanslar ($jX_1, jX_2$) eklenerek bir ideal transformatör üzerinden modellenebilir.

![Sargı Dirençleri ve Kaçak Reaktanslarla İdeal Olmayan Transformatör Modeli](images/kacak_reaktans_modeli.png)

Bu modelde ideal transformatör kısmı için temel dönüştürme bağıntıları geçerliliğini korur:

$$\frac{\tilde{E}_1}{\tilde{E}_2} = \frac{\tilde{I}_2}{\tilde{I}_1} = \frac{N_1}{N_2} = a$$

Primer ve sekonder devreleri için Çevre (Kirchhoff Gerilimler) Yasası yazıldığında uç gerilimleri ile indüklenen emk'lar arasındaki bağıntılar elde edilir:

$$\tilde{V}_1 = \tilde{E}_1 + (R_1 + jX_1)\tilde{I}_1 = \tilde{E}_1 + \hat{Z}_1 \tilde{I}_1$$

$$\tilde{V}_2 = \tilde{E}_2 - (R_2 + jX_2)\tilde{I}_2 = \tilde{E}_2 - \hat{Z}_2 \tilde{I}_2 \quad \Longleftrightarrow \quad \tilde{E}_2 = \tilde{V}_2 + (R_2 + jX_2)\tilde{I}_2$$

> [!IMPORTANT]
> İdeal olmayan bir transformatörde sargı dirençleri ve kaçak reaktanslar üzerinde oluşan gerilim düşümleri nedeniyle:
> $$\tilde{V}_1 \neq \tilde{E}_1 \quad \text{ve} \quad \tilde{V}_2 \neq \tilde{E}_2$$
> olduğuna kesinlikle dikkat edilmelidir. Dönüştürme oranı $a = N_1/N_2$ uç gerilimleri ($\tilde{V}_1, \tilde{V}_2$) arasında değil, ideal sargı uçlarındaki **indüklenen emk'lar** ($\tilde{E}_1, \tilde{E}_2$) arasında geçerlidir.

---

#### 📌 Uygulama Örneği 1 — Sargı Direnci ve Kaçak Reaktanslı Transformatörde Verim Hesabı

**Soru:**
$23\text{ kVA}$, $2300/230\text{ V}$, $60\text{ Hz}$ değerlerine sahip gerilim düşürücü bir transformatör aşağıdaki direnç ve kaçak reaktans değerlerine sahiptir:
$$R_1 = 4\ \Omega, \quad R_2 = 0.04\ \Omega, \quad X_1 = 12\ \Omega, \quad X_2 = 0.12\ \Omega$$
Transformatör anma gücünün $\%75$'inde çalışmaktadır. Yükün güç faktörünün $0.866$ ileri (kapasitif / leading) olması durumunda, transformatörün verimini bulunuz. *(Bu örnekte uyartım kolu / demir kayıpları henüz modele eklenmemiştir.)*

**Basit Çözüm:**

* $a = \dfrac{2300}{230} = 10$, $\;\tilde{V}_2 = 230\angle 0^\circ\text{ V}$, $\;\tilde{I}_2 = \dfrac{23000}{230}(0.75)\angle 30^\circ = 75\angle 30^\circ\text{ A}$
* $\tilde{E}_2 = 230 + (75\angle 30^\circ)(0.04+j0.12) = 228.287\angle 2.33^\circ\text{ V} \implies \tilde{E}_1 = 2282.87\angle 2.33^\circ\text{ V}$, $\;\tilde{I}_1 = 7.5\angle 30^\circ\text{ A}$
* $\tilde{V}_1 = 2282.87\angle 2.33^\circ + (7.5\angle 30^\circ)(4+j12) = 2269.578\angle 4.7^\circ\text{ V}$
* $P_o = 230 \times 75 \cos(-30^\circ) = 14938.94\text{ W}$, $\;P_{in} = 2269.578 \times 7.5 \cos(4.7^\circ - 30^\circ) = 15389.14\text{ W}$
* $\eta = \dfrac{14938.94}{15389.14} = \mathbf{0.971\;(\%97.1)}$

**Çözüm:**

**1. Adım — Sekonder akımının etkin değeri ve fazör formu:**
Transformatör anma yükünün $\%75$'inde çalıştığından sekonder sargı akımının etkin değeri:
$$I_2 = \frac{S_{\text{anma}}}{V_{2,\text{anma}}} \times 0.75 = \frac{23000}{230} \times 0.75 = 75\text{ A}$$

Yük gerilimi referans kabul edildiğinde ($\tilde{V}_2 = 230\angle 0^\circ\text{ V}$), $0.866$ **ileri (kapasitif)** güç faktöründe faz açısı $\arccos(0.866) = 30^\circ$ olup akım gerilimin $30^\circ$ önündedir. Dolayısıyla yük akımı fazör formda:
$$\tilde{I}_2 = 75\angle 30^\circ\text{ A}$$

**2. Adım — Sekonder sargı empedansı ve sekonderde indüklenen emk:**
$$\hat{Z}_2 = R_2 + jX_2 = 0.04 + j0.12\ \Omega$$

Sekonder sargıda indüklenen emk:
$$\tilde{E}_2 = \tilde{V}_2 + \tilde{I}_2 \hat{Z}_2 = 230 + (75\angle 30^\circ)(0.04 + j0.12) = 228.287\angle 2.33^\circ\text{ V}$$

**3. Adım — Dönüştürme oranı, primerde indüklenen emk ve primer akımı:**
$$a = \frac{2300}{230} = 10$$

İdeal transformatör bağıntılarından primer tarafta indüklenen emk ve akım:
$$\tilde{E}_1 = a\tilde{E}_2 = 10 \times 228.287\angle 2.33^\circ = 2282.87\angle 2.33^\circ\text{ V}$$
$$\tilde{I}_1 = \frac{\tilde{I}_2}{a} = \frac{75\angle 30^\circ}{10} = 7.5\angle 30^\circ\text{ A}$$

**4. Adım — Primer sargı empedansı ve kaynak (besleme) gerilimi:**
$$\hat{Z}_1 = R_1 + jX_1 = 4 + j12\ \Omega$$

Buradan kaynak (besleme) gerilimi:
$$\tilde{V}_1 = \tilde{E}_1 + \tilde{I}_1 \hat{Z}_1 = 2282.87\angle 2.33^\circ + (7.5\angle 30^\circ)(4 + j12) = 2269.578\angle 4.7^\circ\text{ V}$$

**5. Adım — Yüke aktarılan çıkış aktif gücü ($P_o$):**
- **1. Yol (Fazör çarpımı ile):**
  $$P_o = \operatorname{Re}\!\left[\tilde{V}_2 \tilde{I}_2^*\right] = \operatorname{Re}\!\left[230 \times 75\angle -30^\circ\right] = 14938.94\text{ W}$$
- **2. Yol (Faz açısı farkı ile):**
  $$\varphi_2 = \theta_{V2} - \theta_{I2} = 0^\circ - 30^\circ = -30^\circ$$
  $$P_o = V_2 \cdot I_2 \cdot \cos\varphi_2 = 230 \cdot 75 \cdot \cos(0^\circ - 30^\circ) = 230 \cdot 75 \cdot 0.866025 \approx 14938.94\text{ W}$$

**6. Adım — Girişin aktif gücü ($P_{in}$):**
- **1. Yol (Fazör çarpımı ile):**
  $$P_{in} = \operatorname{Re}\!\left[\tilde{V}_1 \tilde{I}_1^*\right] = \operatorname{Re}\!\left[(2269.578\angle 4.7^\circ)(7.5\angle -30^\circ)\right] = 15389.14\text{ W}$$
- **2. Yol (Faz açısı farkı ile):**
  $$\varphi_1 = \theta_{V1} - \theta_{I1} = 4.7^\circ - 30^\circ = -25.3^\circ, \qquad \cos\varphi_1 = \cos(-25.3^\circ) \approx 0.90408$$
  $$P_{in} = 2269.578 \cdot 7.5 \cdot \cos(-25.3^\circ) = 17021.835 \cdot 0.90408 = 15389.14\text{ W}$$

**7. Adım — Transformatörün verimi ($\eta$):**
$$\eta = \frac{P_o}{P_{in}} = \frac{14938.94}{15389.14} = 0.971 \quad \text{veya} \quad \%97.1$$

---

### 3.3. Sonlu Geçirgenlik, Demir Kaybı ve Uyartım Akımı

İdeal olmayan bir transformatörün manyetik nüvesi **sonlu bir manyetik geçirgenliğe (permeabilite)** sahiptir ve alternatif akı altında nüvede **demir kaybı** (çekirdek kaybı) oluşur. Bu nedenle transformatörün sekonderi açık devre yapıldığında ($\tilde{I}_2 = 0$), primer sargısı kaynaktan yine de sıfırdan farklı bir akım çeker. Bu akım **uyartım akımı** ($\tilde{I}_\phi$) olarak adlandırılır.

Uyartım akımı iki ortogonal bileşenin fazör toplamından oluşur:

$$\tilde{I}_\phi = \tilde{I}_c + \tilde{I}_m$$

Burada:
- **$\tilde{I}_c$ (Demir kaybı akımı):** Uyartım akımının aktif (gerilimle aynı fazlı) bileşenidir. Transformatörün nüvesindeki manyetik kayıpları (**histerezis kaybı** ve **girdap/Foucault akımı kaybı**) temsil eder. Primer tarafta indüklenen emk $\tilde{E}_1$ ve eşdeğer demir kaybı direnci $R_{c1}$ olmak üzere:
  $$\tilde{I}_c = \frac{\tilde{E}_1}{R_{c1}}$$
- **$\tilde{I}_m$ (Mıknatıslanma akımı):** Uyartım akımının reaktif ($\tilde{E}_1$'den $90^\circ$ geri fazlı) bileşenidir. Nüvedeki ortak akının ($\Phi_m$) oluşturulmasından sorumludur. Akım taşıyan sargı bir bobin yapısı oluşturduğundan, mıknatıslanma akımı $\tilde{I}_m$, **mıknatıslanma reaktansı** $X_{m1}$'in kullanılmasını gerektirir:
  $$X_{m1} = \frac{\tilde{E}_1}{j\tilde{I}_m} \quad \Longleftrightarrow \quad \tilde{I}_m = \frac{\tilde{E}_1}{jX_{m1}}$$
- **$\tilde{I}_\phi$ (Uyartım / Uyarma akımı):** Nüve etkilerini temsil eden toplam şönt kol akımıdır.

<!-- LMS_EXTRA_START: Bölüm 3.3.1 — Mıknatıslanma Akımı Dalga Şekli ve Harmonikler -->

#### 3.3.1. Gerçek Transformatörde Mıknatıslanma Akımı Dalga Şekli ve Harmonikler (LMS Dışı • Telegram)

> [!EXTRA]
> Bu alt başlık ve dalga şekli grafiği LMS sunumlarında yer almamaktadır; gerçek transformatör uyartım akımının harmonikli yapısını açıklamak için Telegram ders arşivinden derlenmiştir.

Transformatörün primerine sinüzoidal bir $v_1(t)$ gerilimi uygulandığında nüvedeki manyetik akı $\phi(t)$ ve indüklenen EMK $e(t)$ de **sinüzoidal** olur; ancak ferromanyetik çekirdeğin **$B-H$ (ve $\phi-\mathcal{F}$) eğrisi doğrusal olmadığı** için uyartım akımı sinüzoidal **olamaz**:

1. **Mıknatıslanma akımı $i_m(t)$:** Manyetik doyuma girilen tepe akı bölgelerinde aynı akı artışını sağlamak için çok daha büyük MMK gerektiğinden $i_m(t)$ dalgası **sivri tepeli (non-sinüzoidal)** bir biçim alır. Fourier açılımında baskın olan bileşen **3. harmoniktir** (temel bileşeni gerilimden $90^\circ$ geridedir ve akı ile aynı fazdadır).
2. **Çekirdek kaybı akımı $i_{h+e}(t)$:** Histerezis ve girdap akımı kayıplarını karşılayan bu aktif bileşen, indüklenen gerilim $e(t)$ ile aynı fazda olup akının sıfır geçişlerinde ($d\phi/dt$ maksimumken) tepe değerine ulaşır.
3. **Toplam uyartım akımı $i_{ex}(t)$:** Bu iki bileşenin toplamıdır ($i_{ex}(t) = i_m(t) + i_{h+e}(t)$). Kayıp akımı ile doyuma bağlı sivri mıknatıslanma akımının birleşimi nedeniyle toplam boşta akımı da simetrik olmayan, harmonik bileşenli bir dalga şekline sahiptir.

![Gerçek Transformatörde Mıknatıslanma, Kayıp ve Toplam Uyartım Akımı Dalga Şekilleri (LMS Dışı • Telegram)](images/b3_miknatislanma_akimi_dalga_sekli.svg)

<!-- LMS_EXTRA_END: Bölüm 3.3.1 Bitti → 3.4 (LMS) devam eder -->

---

### 3.4. Gerçek Transformatörün Tam Eşdeğer Devresi

Sargı dirençleri ($R_1, R_2$) ve kaçak reaktanslara ($jX_1, jX_2$) ek olarak, demir kaybı direnci ($R_{c1}$) ile mıknatıslanma reaktansının ($jX_{m1}$) $\tilde{E}_1$ uçlarına paralel olarak bağlanmasıyla gerçek bir transformatörün **tam eşdeğer devresi (exact equivalent circuit)** elde edilir.

![Nüveli Tam Eşdeğer Devre Modeli](images/tam_esdeger_devre_nuveli.png)

Pratikte transformatörün eşdeğer devresi çizilirken kapalı nüve çerçevesi nadiren gösterilir; bunun yerine iki sargı arasında manyetik nüvenin bulunduğunu belirtmek amacıyla sargılar arasına paralel çizgiler çizilir. Aşağıdaki şekilde kesikli dikdörtgen kutu içerisinde gösterilen kısım ideal transformatörü ifade etmektedir ve ideal transformatörlerle ilgili tüm bağıntılar doğrudan bu kısma uygulanabilir.

![Gerçek Transformatörün Tam Eşdeğer Devresi](images/tam_esdeger_devre.png)

Tam eşdeğer devrede akım ilişkileri şu şekildedir:
- Sekonder taraftaki yük akımı $\tilde{I}_2$'nin ideal transformatör üzerinden primer tarafa indirgenmiş/yansıtılmış yük bileşeni $\tilde{I}_p$ ile gösterilir:
  $$\tilde{I}_p = \frac{\tilde{I}_2}{a}$$
- Primer giriş akımı $\tilde{I}_1$, uyartım akımı $\tilde{I}_\phi$ ile primer tarafa yansıtılmış yük akımı $\tilde{I}_p$'nin toplamına eşittir:
  $$\tilde{I}_1 = \tilde{I}_\phi + \tilde{I}_p$$
- Buradan uyarma (uyartım) akımı $\tilde{I}_\phi$ şu şekilde de ifade edilebilir:
  $$\tilde{I}_\phi = \tilde{I}_1 - \tilde{I}_p = \tilde{I}_1 - \frac{\tilde{I}_2}{a}$$

---

### 3.5. İndirgenmiş Tam Eşdeğer Devreler

Bir transformatörü, devre analizini kolaylaştırmak amacıyla içinde ideal transformatör sembolü bulunmayan tek bir elektriksel eşdeğer devre ile göstermek mümkündür. Bu eşdeğer devreler sargılardan herhangi biri (primer veya sekonder) referans alınarak elde edilir.

#### 3.5.1. Primere İndirgenmiş Tam Eşdeğer Devre

Sekonder tarafta yer alan tüm devre elemanları, gerilimler ve akımlar dönüştürme oranı $a = N_1/N_2$ kullanılarak primer tarafa aktarılır (indirgenir).

![Primere İndirgenmiş Tam Eşdeğer Devre](images/primere_indirgenmis_tam_esdeger.png)

Primer taraftan bakıldığında sekonder büyüklüklerin indirgenme kuralları:
- **Sekonder sargı direnci:** $R'_2 = a^2 R_2$
- **Sekonder kaçak reaktansı:** $jX'_2 = j a^2 X_2$
- **Yük empedansı:** $\hat{Z}'_L = a^2 \hat{Z}_L$
- **Yük/çıkış gerilimi:** $\tilde{V}'_2 = a\tilde{V}_2$
- **Sekonder yük akımı:** $\tilde{I}_p = \tilde{I}'_2 = \dfrac{1}{a}\tilde{I}_2$

> [!NOTE]
> Primer taraftaki elemanlar ($R_1, jX_1, R_{c1}, jX_{m1}$) ve büyüklükler ($\tilde{V}_1, \tilde{I}_1, \tilde{I}_\phi, \tilde{I}_c, \tilde{I}_m$) zaten primer tarafta yer aldıkları için değerleri değişmeden kalır; yalnızca sekonder tarafta yer alan elemanlar primer tarafa indirgenir.

#### 3.5.2. Sekondere İndirgenmiş Tam Eşdeğer Devre

Aynı tam eşdeğer devre, sekonder taraf referans alınarak da çizilebilir. Bu durumda primer tarafta bulunan kaynak gerilimi, primer seri elemanları ve uyartım kolu elemanları sekonder tarafa indirgenir.

![Sekondere İndirgenmiş Tam Eşdeğer Devre](images/sekondere_indirgenmis_tam_esdeger.png)

Sekonder taraftan bakıldığında primer büyüklüklerin indirgenme kuralları:
- **Kaynak gerilimi:** $\tilde{V}'_1 = \dfrac{\tilde{V}_1}{a}$
- **Primer sargı direnci:** $R'_1 = \dfrac{R_1}{a^2}$
- **Primer kaçak reaktansı:** $jX'_1 = j\dfrac{X_1}{a^2}$
- **Demir kaybı direnci:** $R'_{c1} = \dfrac{R_{c1}}{a^2}$
- **Mıknatıslanma reaktansı:** $jX'_{m1} = j\dfrac{X_{m1}}{a^2}$
- **İndirgenmiş primer akımları:** $\tilde{I}'_1 = a\tilde{I}_1$, $\quad \tilde{I}'_\phi = a\tilde{I}_\phi$, $\quad \tilde{I}'_c = a\tilde{I}_c$, $\quad \tilde{I}'_m = a\tilde{I}_m$

Sekonder taraftaki $R_2, jX_2, \hat{Z}_L, \tilde{V}_2, \tilde{I}_2$ büyüklükleri ise doğrudan gerçek değerleriyle devrede yer alır.

---

#### 📌 Uygulama Örneği 2 — Tam Eşdeğer Devre ile Verim Hesabı

**Soru:**
Önceki örnekteki transformatörün ($23\text{ kVA}$, $2300/230\text{ V}$, $60\text{ Hz}$; $R_1 = 4\ \Omega$, $R_2 = 0.04\ \Omega$, $X_1 = 12\ \Omega$, $X_2 = 0.12\ \Omega$) primer tarafı için verilen eşdeğer demir kaybı direnci $R_{c1} = 20\text{ k}\Omega$ ve mıknatıslanma reaktansı $X_{m1} = 15\text{ k}\Omega$'dur. Transformatörün aynı yükte (anma gücünün $\%75$'inde, $0.866$ ileri güç faktöründe) çalışması durumunda verimini bulunuz.

**Basit Çözüm:**

* Önceki örnekten: $\tilde{E}_1 = 2282.87\angle 2.33^\circ\text{ V}$, $\;\tilde{I}_p = 7.5\angle 30^\circ\text{ A}$, $\;P_o = 14938.94\text{ W}$
* $\tilde{I}_c = \dfrac{2282.87\angle 2.33^\circ}{20000} = 0.114\angle 2.33^\circ\text{ A}$, $\;\tilde{I}_m = \dfrac{2282.87\angle 2.33^\circ}{j15000} = 0.152\angle -87.67^\circ\text{ A} \implies \tilde{I}_\phi = 0.19\angle -50.8^\circ\text{ A}$
* $\tilde{I}_1 = \tilde{I}_p + \tilde{I}_\phi = 7.53\angle 28.57^\circ\text{ A}$, $\;\tilde{V}_1 = \tilde{E}_1 + \tilde{I}_1(4+j12) = 2271.9\angle 4.71^\circ\text{ V}$
* $P_{in} = 2271.9 \times 7.53 \cos(4.71^\circ - 28.57^\circ) = 15645.35\text{ W} \implies \eta = \dfrac{14938.94}{15645.35} = \mathbf{0.955\;(\%95.5)}$

**Çözüm:**

**1. Adım — Önceki örnekten elde edilen değişmeyen sekonder ve ideal ara değerler:**
Yük uçlarındaki koşullar ($\tilde{V}_2, \tilde{I}_2$) ve sekonder empedansı değişmediği için sekonderden ideal transformatör primerine kadar olan büyüklükler aynı kalır:
$$\tilde{V}_2 = 230\angle 0^\circ\text{ V}, \qquad \tilde{I}_2 = 75\angle 30^\circ\text{ A}, \qquad \tilde{E}_2 = 228.287\angle 2.33^\circ\text{ V}$$
$$a = 10, \qquad \tilde{E}_1 = 2282.87\angle 2.33^\circ\text{ V}, \qquad \tilde{I}_p = 7.5\angle 30^\circ\text{ A}$$
$$P_o = 14938.94\text{ W}$$

**2. Adım — Demir kaybı, mıknatıslanma ve uyarma akımlarının hesabı:**
$$\tilde{I}_c = \frac{\tilde{E}_1}{R_{c1}} = \frac{2282.87\angle 2.33^\circ}{20000} = 0.114\angle 2.33^\circ\text{ A}$$

$$\tilde{I}_m = \frac{\tilde{E}_1}{jX_{m1}} = \frac{2282.87\angle 2.33^\circ}{j15000} = 0.152\angle -87.67^\circ\text{ A}$$

$$\tilde{I}_\phi = \tilde{I}_c + \tilde{I}_m = 0.114\angle 2.33^\circ + 0.152\angle -87.67^\circ = 0.19\angle -50.8^\circ\text{ A}$$

**3. Adım — Primer akımı ($\tilde{I}_1$) ve kaynak geriliminin ($\tilde{V}_1$) hesabı:**
$$\tilde{I}_1 = \tilde{I}_p + \tilde{I}_\phi = 7.5\angle 30^\circ + 0.19\angle -50.8^\circ = 7.53\angle 28.57^\circ\text{ A}$$

$$\tilde{V}_1 = \tilde{E}_1 + \tilde{I}_1 \hat{Z}_1 = 2282.87\angle 2.33^\circ + (7.53\angle 28.57^\circ)(4 + j12) = 2271.9\angle 4.71^\circ\text{ V}$$

**4. Adım — Giriş aktif gücünün ($P_{in}$) hesabı:**
- **1. Yol (Fazör çarpımı ile):**
  $$P_{in} = \operatorname{Re}\!\left[\tilde{V}_1 \tilde{I}_1^*\right] = 15645.35\text{ W}$$
- **2. Yol (Faz açısı farkı ile):**
  $$\tilde{V}_1 = 2271.9\angle 4.71^\circ\text{ V} \implies V_1 = 2271.9\text{ V}, \quad \theta_{V1} = 4.71^\circ$$
  $$\tilde{I}_1 = 7.53\angle 28.57^\circ\text{ A} \implies I_1 = 7.53\text{ A}, \quad \theta_{I1} = 28.57^\circ$$
  $$\varphi_1 = \theta_{V1} - \theta_{I1} = 4.71^\circ - 28.57^\circ = -23.86^\circ, \qquad \cos\varphi_1 = \cos(-23.86^\circ) \approx 0.91455$$
  $$P_{in} = V_1 \cdot I_1 \cdot \cos\varphi_1 = 2271.9 \cdot 7.53 \cdot \cos(-23.86^\circ) = 17107.41 \cdot 0.91455 \approx 15645.35\text{ W}$$

**5. Adım — Transformatörün verimi ($\eta$):**
Çıkış gücü $P_o = V_2 \cdot I_2 \cdot \cos\varphi_2 = 230 \cdot 75 \cdot \cos(0^\circ - 30^\circ) = 230 \cdot 75 \cdot 0.866025 \approx 14938.94\text{ W}$ olduğundan:
$$\eta = \frac{P_o}{P_{in}} = \frac{14938.94}{15645.35} = 0.955 \quad \text{veya} \quad \%95.5$$

> [!TIP]
> **İki Örnek Arasındaki Fiziksel Karşılaştırma:** Aynı yük koşullarında demir kaybı direnci $R_{c1}$ ve mıknatıslanma reaktansı $X_{m1}$ ihmal edildiğinde verim $\%97.1$ ($P_{in} = 15389.14\text{ W}$) olarak hesaplanırken, tam eşdeğer devrede nüve kayıpları ve uyartım akımının primer sargı üzerindeki ek kayıp etkisi de dahil edildiğinde giriş gücü $15645.35\text{ W}$'a yükselir ve gerçekçi verim $\%95.5$'e düşer.

---

## Bölüm 4: İdeal Olmayan Transformatörler — Yaklaşık Eşdeğer Devreler, Fazör Diyagramları, Gerilim Regülasyonu ve Maksimum Verim Kriteri

Bu bölümde ideal olmayan transformatörlerin **yaklaşık eşdeğer devreleri**, farklı yük tipleri için **fazör diyagramları**, **gerilim regülasyonu** tanımı ve hesaplanması ile **maksimum verim kriteri** tüm teorik türetmeleri ve çözümlü sayısal örnekleriyle ele alınmaktadır.

---

### 4.1. Yaklaşık Eşdeğer Devreler

İdeal olmayan bir transformatörün tam (kesin) eşdeğer devresinde uyartım kolu primer seri empedansı ile ideal transformatör arasında yer alır. Ancak pratik güç sistemleri analizinde aşağıdaki fiziksel gerçekler önemli bir sadeleştirmeye imkân tanır:

- İyi tasarlanmış bir transformatörde sargı dirençleri, kaçak reaktanslar ve demir kaybı mümkün olduğunca düşük tutulur.
- Demir kaybının düşük olması, eşdeğer devredeki demir kaybı direncinin ($R_{c1}$) **yüksek** bir direnç değerine sahip olması anlamına gelir.
- Nüvenin yüksek manyetik geçirgenliğe ($\mu$) sahip olması ise mıknatıslanma reaktansının ($X_{m1}$) **yüksek** olması demektir.
- Böylece primer tarafta paralel uyartım kolundaki empedans ($R_{c1} \parallel jX_{m1}$), seri empedans değerleri olan $\hat{Z}_1 = R_1 + jX_1$ ve $\hat{Z}_2 = R_2 + jX_2$'ye göre **çok yüksektir**.
- Paralel koldaki yüksek empedans, uyartım akımının ($\tilde{I}_\Phi$) düşük olmasına yol açar; yük akımıyla kıyaslandığında oldukça küçüktür.
- Karmaşık güç sistemlerinin analizinde, uyarma akımı ihmal edilerek önemli ölçüde basitleştirme sağlanabilir.
- $\hat{Z}_1$ seri empedansı düşük tutulduğundan, uygulanan gerilime ($\tilde{V}_1$) göre üzerindeki gerilim düşümü de düşüktür.
- Bu nedenle paralel kol üzerindeki gerilim düşümü, uygulanan primer gerilimine ($\tilde{V}_1$) eşit kabul edilebilir.
- Sonuç olarak paralel uyartım kolu, primer seri empedansının önünden alınarak **kaynak tarafına** doğru taşınabilir. Bu devre, **transformatörün yaklaşık eşdeğer devresi** olarak adlandırılır.

![İdeal Transformatör İçeren Yaklaşık Eşdeğer Devre](images/yaklasik_esdeger_devre_genel.png)

> [!NOTE]
> Yukarıdaki genel yaklaşık eşdeğer devrede, uyartım kolu ($R_{c1} \parallel jX_{m1}$) doğrudan $\tilde{V}_1$ giriş uçlarına paralel bağlanmıştır. Böylece $\tilde{I}_1$ giriş akımı, doğrudan uyartım akımı $\tilde{I}_\Phi = \tilde{I}_c + \tilde{I}_m$ ve ideal transformatörün primerine aktarılan yük bileşeni akımı $\tilde{I}_p$'nin toplamı hâline gelir.

#### 4.1.1. Primer Tarafa İndirgenmiş Yaklaşık Eşdeğer Devre

Genel yaklaşık eşdeğer devredeki ideal transformatör ($N_1 : N_2$, dönüştürme oranı $a = N_1 / N_2$) ortadan kaldırılıp tüm sekonder büyüklükler primer tarafa yansıtıldığında **primer tarafa indirgenmiş yaklaşık eşdeğer devre** elde edilir.

![Primer Tarafa İndirgenmiş Yaklaşık Eşdeğer Devre](images/primere_indirgenmis_yaklasik_esdeger.png)

Bu devrede indirgenmiş gerilim, akım, empedans ve Kirchhoff bağıntıları şu şekildedir:

$$\tilde{V}_2' = a\tilde{V}_2, \qquad \tilde{I}_p = \frac{\tilde{I}_2}{a}$$

$$\tilde{I}_\Phi = \tilde{I}_c + \tilde{I}_m, \qquad \tilde{I}_1 = \tilde{I}_\Phi + \tilde{I}_p$$

$$\tilde{V}_1 = \tilde{V}_2' + \tilde{I}_p \hat{Z}_{e1} = \tilde{V}_2' + \tilde{I}_p (R_{e1} + jX_{e1})$$

$$\tilde{V}_2' = \tilde{I}_p \cdot \left(a^2 \hat{Z}_L\right)$$

Primer tarafa indirgenmiş eşdeğer seri empedans parametreleri ise şöyle tanımlanır:

$$\hat{Z}_{e1} = R_{e1} + jX_{e1}$$

$$R_{e1} = R_1 + a^2 R_2$$

$$X_{e1} = X_1 + a^2 X_2$$

#### 4.1.2. Sekonder Tarafa İndirgenmiş Yaklaşık Eşdeğer Devre

Tüm primer büyüklükler ve paralel uyartım kolu elemanları sekonder tarafa yansıtıldığında **sekonder tarafa indirgenmiş yaklaşık eşdeğer devre** elde edilir.

![Sekonder Tarafa İndirgenmiş Yaklaşık Eşdeğer Devre](images/sekondere_indirgenmis_yaklasik_esdeger.png)

Bu devrede sekondere indirgenmiş gerilim, akım ve devre denklemleri:

$$\tilde{V}_1' = \frac{\tilde{V}_1}{a}, \qquad \tilde{I}_1' = a\tilde{I}_1, \qquad \tilde{I}_\Phi' = a\tilde{I}_\Phi$$

$$\tilde{I}_\Phi' = \tilde{I}_c' + \tilde{I}_m', \qquad \tilde{I}_1' = \tilde{I}_\Phi' + \tilde{I}_2$$

$$\tilde{V}_1' = \tilde{V}_2 + \tilde{I}_2 \hat{Z}_{e2} = \tilde{V}_2 + \tilde{I}_2 (R_{e2} + jX_{e2})$$

$$\tilde{V}_2 = \tilde{I}_2 \hat{Z}_L$$

Sekonder tarafa indirgenmiş eşdeğer seri empedans ve paralel kol parametreleri ise şöyle tanımlanır:

$$\hat{Z}_{e2} = R_{e2} + jX_{e2}$$

$$R_{e2} = R_2 + \frac{R_1}{a^2}, \qquad X_{e2} = X_2 + \frac{X_1}{a^2}$$

$$R_{c2} = \frac{R_{c1}}{a^2}, \qquad X_{m2} = \frac{X_{m1}}{a^2}$$

---

### 4.2. Transformatör Fazör Diyagramı

Bir transformatörün gerilim regülasyonunu belirlemek için transformatör içerisindeki gerilim düşümlerinin vektörel yapısını anlamak gereklidir:

- Transformatör gerilim regülasyonu analizinde uyartım kolunun etkileri ihmal edilebilir; böylece yalnızca seri empedansların göz önüne alınması yeterli olur. Yani analiz **yaklaşık eşdeğer devre** üzerinden yapılır.
- Bir transformatörün gerilim regülasyonu hem bu seri empedansların genliğine ($R_{e1}, X_{e1}$) hem de transformatörden akan yük akımının faz açısına ($\theta$) bağlıdır.
- Fazör diyagramlarının tümünde, yük gerilimi fazörü $\tilde{V}_2$ (primere indirgenmiş devrede $a\tilde{V}_2 = \tilde{V}_2'$) açısının **$0^\circ$** olduğu kabul edilir ve tüm gerilimler ile akımlar bu referansla karşılaştırılır.

Primere indirgenmiş bir transformatör için temel gerilim denklemi:

$$\tilde{V}_1 = a\tilde{V}_2 + \tilde{I}_p R_{e1} + j\tilde{I}_p X_{e1}$$

Bu denklem doğrultusunda farklı yük tipleri için fazör diyagramları aşağıda gösterilmiştir:

![Farklı Yük Tipleri İçin Primere İndirgenmiş Fazör Diyagramları](images/fazor_diyagramlari_yuk_tipleri.png)

1. **Endüktif Yükte (Geride Güç Faktörü):** Yük akımı $\tilde{I}_p$, referans gerilimi $a\tilde{V}_2$'nin gerisindedir ($\theta < 0$). Direnç gerilim düşümü $\tilde{I}_p R_{e1}$ akım ile aynı fazda, reaktans gerilim düşümü $j\tilde{I}_p X_{e1}$ ise akımdan $90^\circ$ ileridedir. Vektörel toplam sonucunda daima $V_1 > aV_2$ olur.
2. **Omik Yükte (Birim Güç Faktörü):** Yük akımı $\tilde{I}_p$, $a\tilde{V}_2$ ile aynı fazdadır ($\theta = 0^\circ$). $\tilde{I}_p R_{e1}$ yatay eksende $a\tilde{V}_2$'ye eklenir, $j\tilde{I}_p X_{e1}$ ise dikey eksende $+90^\circ$ yukarı uzanır. Sonuçta $V_1 > aV_2$ elde edilir.
3. **Kapasitif Yükte (İleri Güç Faktörü):** Yük akımı $\tilde{I}_p$, $a\tilde{V}_2$'den ileridedir ($\theta > 0$). $j\tilde{I}_p X_{e1}$ bileşeni $\tilde{I}_p$'den $90^\circ$ ileride olduğundan geriye doğru eğilir. Yükün kapasitif faz açısına bağlı olarak $V_1$ genliği $aV_2$'ye eşit veya ondan **küçük** ($V_1 < aV_2$) çıkabilir.

#### 📌 Uygulama Örneği 1: Yaklaşık Eşdeğer Devre ile Verim ve Fazör Diyagramı

**Soru:** Önceki örneklerde ele alınan $23\text{ kVA}$, $2300/230\text{ V}$, $60\text{ Hz}$ değerlerine sahip gerilim düşürücü bir transformatör aşağıdaki parametrelere sahiptir:
$$R_1 = 4\ \Omega, \quad R_2 = 0.04\ \Omega, \quad X_1 = 12\ \Omega, \quad X_2 = 0.12\ \Omega, \quad R_c = 20\text{ k}\Omega, \quad X_m = 15\text{ k}\Omega$$
Transformatör anma gücünün **%75'inde** çalışmaktadır. Yükün güç faktörünün **$0.866$ ileri (kapasitif / leading)** olması durumunda, primer tarafa indirgenmiş yaklaşık eşdeğer devreyi kullanarak transformatörün **verimini** bulunuz ve **fazör diyagramını** çiziniz.

**Basit Çözüm:**

* $a = 10$, $\;\tilde{V}_2' = 2300\angle 0^\circ\text{ V}$, $\;\tilde{I}_p = 7.5\angle 30^\circ\text{ A}$, $\;\hat{Z}_{e1} = (4+10^2\cdot 0.04) + j(12+10^2\cdot 0.12) = 8 + j24\ \Omega$
* $\tilde{V}_1 = 2300\angle 0^\circ + (7.5\angle 30^\circ)(8+j24) = 2269.59\angle 4.7^\circ\text{ V}$
* $\tilde{I}_c = \dfrac{\tilde{V}_1}{20000} = 0.113\angle 4.7^\circ\text{ A}$, $\;\tilde{I}_m = \dfrac{\tilde{V}_1}{j15000} = 0.151\angle -85.3^\circ\text{ A} \implies \tilde{I}_1 = \tilde{I}_p + \tilde{I}_c + \tilde{I}_m = 7.54\angle 28.6^\circ\text{ A}$
* $P_o = 2300 \times 7.5 \cos(-30^\circ) = 14938.94\text{ W}$, $\;P_{in} = 2269.59 \times 7.54 \cos(4.7^\circ - 28.6^\circ) = 15645.36\text{ W} \implies \eta = \mathbf{0.955\;(\%95.5)}$

**Çözüm:**

1. **Dönüştürme oranı ve primere indirgenmiş sekonder gerilimi:**
   $$a = \frac{2300}{230} = 10$$
   $$\tilde{V}_2' = a\tilde{V}_2 = 10 \times 230\angle 0^\circ = 2300\angle 0^\circ\text{ V}$$

2. **Primere indirgenmiş sekonder yük akımı ($\tilde{I}_p = \tilde{I}_2'$):**
   Anma yük akımı $I_{p,\text{anma}} = \frac{23000}{2300} = 10\text{ A}$ olup %75 yüklenmede akım genliği $I_p = 0.75 \times 10 = 7.5\text{ A}$'dir. Güç faktörü $\cos\theta = 0.866$ ileri olduğundan $\theta = +30^\circ$ alınır:
   $$\tilde{I}_p = 7.5\angle 30^\circ\text{ A}$$

3. **Primere indirgenmiş eşdeğer sargı direnci, reaktansı ve empedansı:**
   $$R_{e1} = R_1 + a^2 R_2 = 4 + (10^2)(0.04) = 8\ \Omega$$
   $$X_{e1} = X_1 + a^2 X_2 = 12 + (10^2)(0.12) = 24\ \Omega$$
   $$\hat{Z}_{e1} = R_{e1} + jX_{e1} = 8 + j24\ \Omega$$

4. **Primer giriş gerilimi ($\tilde{V}_1$):**
   $$\tilde{V}_1 = \tilde{V}_2' + \tilde{I}_p \hat{Z}_{e1} = 2300\angle 0^\circ + (7.5\angle 30^\circ)(8 + j24) = 2269.59\angle 4.7^\circ\text{ V}$$

5. **Çekirdek kaybı ($\tilde{I}_c$) ve mıknatıslanma ($\tilde{I}_m$) akımları:**
   $$\tilde{I}_c = \frac{2269.59\angle 4.7^\circ}{20000} = 0.113\angle 4.7^\circ\text{ A}$$
   $$\tilde{I}_m = \frac{2269.59\angle 4.7^\circ}{j15000} = 0.151\angle -85.3^\circ\text{ A}$$

6. **Primer toplam giriş akımı ($\tilde{I}_1$):**
   $$\tilde{I}_1 = \tilde{I}_p + \tilde{I}_c + \tilde{I}_m = 7.5\angle 30^\circ + 0.113\angle 4.7^\circ + 0.151\angle -85.3^\circ = 7.54\angle 28.6^\circ\text{ A}$$

7. **Çıkış gücü ($P_o$), giriş gücü ($P_{in}$) ve verim ($\eta$):**
   $$P_o = V_2' I_p \cos\theta_2 = (2300)(7.5)\cos(0^\circ - 30^\circ) = 14938.94\text{ W}$$
   $$P_{in} = V_1 I_1 \cos\theta_1 = (2269.59)(7.54)\cos(4.7^\circ - 28.6^\circ) = 15645.36\text{ W}$$
   $$\eta = \frac{P_o}{P_{in}} = \frac{14938.94}{15645.36} = 0.955 \quad (\%95.5)$$

8. **Fazör Diyagramı:**
   $a\tilde{V}_2 = 2300\angle 0^\circ\text{ V}$ referansına göre $\tilde{I}_p = 7.5\angle 30^\circ\text{ A}$ ileridedir. Seri direnç düşümü $I_p R_{e1} = 7.5 \times 8 = 60\text{ V}$ ve seri reaktans düşümü genliği $I_p X_{e1} = 7.5 \times 24 = 180\text{ V}$ eklendiğinde primer gerilimi $V_1 \cong 2270\text{ V}$ ($4.7^\circ$ açıda) olarak elde edilir:

![Kapasitif Yüklü Transformatör Örneği Fazör Diyagramı](images/fazor_diyagrami_ornek_kapasitif.png)

---

### 4.3. Transformatör Gerilim Regülasyonu

Primer sargı gerilimi ayarlanarak sekonder çıkış geriliminin anma değerinde ve anma gücünde bir yükün beslendiği durum ele alınsın. Eğer yük devreden çıkarsa (boşta çalışma), sargı dirençleri ve kaçak reaktanslardaki gerilim düşümleri ortadan kalkacağından sekonder çıkış gerilimi değişir.

- Aynı primer sargı gerilimi için, sekonder sargı geriliminin **açık devre (yüksüz)** durumundan **tam yük** durumuna net değişimi, transformatörler için önemli bir performans ölçütüdür.
- Bu değişim, tam yük (anma) geriliminin bir yüzdesi olarak ifade edilir ve transformatörün **gerilim regülasyonu ($VR\%$)** olarak tanımlanır:

$$VR\% = \frac{V_{2NL} - V_{2FL}}{V_{2FL}} \times 100$$

Burada:
- $V_{2NL}$: Sekonderde boşta çalışmadaki (No-Load) gerilimin etkin değeri,
- $V_{2FL}$: Sekonderde tam yükteki (Full-Load) gerilimin etkin değeridir.

> [!IMPORTANT]
> - **İdeal transformatörde** sargı direnci ve kaçak reaktans sıfır olduğundan gerilim regülasyonu **sıfırdır** ($VR\% = 0$).
> - Gerilim regülasyonu ne kadar **küçükse** transformatörün yük altındaki gerilim kararlılığı ve çalışması o kadar **iyidir**.

Primer ve sekonder taraftan görülen yaklaşık eşdeğer devreler kullanıldığında yüzde gerilim regülasyonu ifadeleri şu şekilde yazılır:

- **Primer tarafa indirgenmiş yaklaşık eşdeğer devrede:**
  $$VR\% = \frac{V_1 - aV_2}{aV_2} \times 100$$
- **Sekonder tarafa indirgenmiş yaklaşık eşdeğer devrede:**
  $$VR\% = \frac{\frac{V_1}{a} - V_2}{V_2} \times 100$$

Burada $V_1$ primer taraftaki tam yük geriliminin genliğini, $V_2$ ise sekonder taraftaki anma geriliminin genliğini ifade eder.

#### 📌 Uygulama Örneği 2: Verim ve Gerilim Regülasyonu Hesabı

**Soru:** $2.2\text{ kVA}$, $440/220\text{ V}$, $50\text{ Hz}$ gerilim düşürücü transformatörün primer tarafa indirgenmiş parametreleri aşağıda verilmiştir:
$$R_{e1} = 3\ \Omega, \quad X_{e1} = 4\ \Omega, \quad R_{c1} = 2.5\text{ k}\Omega, \quad X_{m1} = 2\text{ k}\Omega$$
Transformatör tam yükte **$0.707$ geride** güç faktöründe çalışmaktadır. Transformatörün **verimini** ve **gerilim regülasyonunu** bulunuz.

**Basit Çözüm:**

* $a = \dfrac{440}{220} = 2$, $\;\tilde{V}_2' = 440\angle 0^\circ\text{ V}$, $\;I_2 = \dfrac{2200}{220} = 10\text{ A} \implies \tilde{I}_p = 5\angle -45^\circ\text{ A}$
* $\tilde{V}_1 = 440 + (5\angle -45^\circ)(3+j4) = 464.762\angle 0.44^\circ\text{ V}$
* $\tilde{I}_c = \dfrac{\tilde{V}_1}{2500} = 0.186\angle 0.44^\circ\text{ A}$, $\;\tilde{I}_m = \dfrac{\tilde{V}_1}{j2000} = 0.232\angle -89.56^\circ\text{ A} \implies \tilde{I}_1 = 5.296\angle -45.33^\circ\text{ A}$
* $P_o = 440 \times 5 \cos 45^\circ = 1555.63\text{ W}$, $\;P_{in} = 464.762 \times 5.296 \cos(45.77^\circ) = 1716.91\text{ W} \implies \eta = \mathbf{\%90.6}$
* $VR\% = \dfrac{464.762 - 440}{440}\times 100 = \mathbf{\%5.63}$

**Çözüm:**

1. **Gerçek anma değerleri (primere indirgenmemiş büyüklükler):**
   $$a = \frac{440}{220} = 2, \qquad \tilde{V}_2 = 220\angle 0^\circ\text{ V}, \qquad S = 2200\text{ VA}, \qquad I_2 = \frac{2200}{220} = 10\text{ A}$$

   > [!NOTE]
   > Yukarıdaki $V_2$ ve $I_2$ değerleri sekonder taraftaki gerçek değerlerdir; primere indirgenmiş değerler değildir.

2. **Yük akımı fazörü:**
   $$\theta = -\cos^{-1}(0.707) = -45^\circ \text{ (geride)} \implies \tilde{I}_2 = 10\angle -45^\circ\text{ A}$$

3. **Primere indirgeme:**
   $$\tilde{I}_p = \frac{\tilde{I}_2}{a} = \frac{10\angle -45^\circ}{2} = 5\angle -45^\circ\text{ A}$$
   $$\tilde{V}_2' = a\tilde{V}_2 = 2 \times 220\angle 0^\circ = 440\angle 0^\circ\text{ V}$$

4. **Primer gerilimi ($\tilde{V}_1$):**
   $$\tilde{V}_1 = \tilde{V}_2' + \tilde{I}_p (R_{e1} + jX_{e1}) = 440 + (5\angle -45^\circ)(3 + j4) = 464.762\angle 0.44^\circ\text{ V}$$

5. **Çekirdek kaybı ve mıknatıslanma akımları:**
   $$\tilde{I}_c = \frac{464.762\angle 0.44^\circ}{2500} = 0.186\angle 0.44^\circ\text{ A}$$
   $$\tilde{I}_m = \frac{464.762\angle 0.44^\circ}{j2000} = 0.232\angle -89.56^\circ\text{ A}$$

6. **Kaynaktan çekilen primer akımı ($\tilde{I}_1$):**
   $$\tilde{I}_1 = \tilde{I}_p + \tilde{I}_c + \tilde{I}_m = 5\angle -45^\circ + 0.186\angle 0.44^\circ + 0.232\angle -89.56^\circ = 5.296\angle -45.33^\circ\text{ A}$$

7. **Çıkış gücü, giriş gücü ve verim:**
   $$P_o = V_2' I_p \cos\theta_2 = (440)(5)\cos\big(0^\circ - (-45^\circ)\big) = 1555.63\text{ W}$$
   $$P_{in} = V_1 I_1 \cos\theta_1 = (464.762)(5.296)\cos\big(0.44^\circ - (-45.33^\circ)\big) = 1716.91\text{ W}$$
   $$\eta = \frac{P_o}{P_{in}} = \frac{1555.63}{1716.91} = 0.906 \quad (\%90.6)$$

8. **Gerilim regülasyonu:**
   $$VR\% = \frac{V_{2NL} - V_{2FL}}{V_{2FL}} \times 100 = \frac{V_1 - aV_2}{aV_2} \times 100$$
   $$VR\% = \frac{464.762 - 440}{440} \times 100 = \%5.63$$

   > [!TIP]
   > Burada $V_{2NL}$ boşta çalışmadaki (primere indirgenmiş) sekonder geriliminin, $V_{2FL}$ ise tam yükteki geriliminin etkin değerleridir. Yük akımı $I_p = 0\text{ A}$ olduğunda seri empedans üzerinde gerilim düşümü olmayacağından $V_{2NL} = V_1 = 464.762\text{ V}$ olur.

---

### 4.4. Maksimum Verim Kriteri

Bir transformatörün verimi, çıkış gücünün giriş gücüne oranıdır:

$$\eta = \frac{P_{out}}{P_{in}}$$

Gerçek bir transformatörde bulunan **iki çeşit kayıptan** dolayı verim daima **%100'ün altındadır**:

1. **Demir (Manyetik / Nüve) Kaybı ($P_m$):**
   - **Histerezis kaybı** ve **girdap akımı (eddy current) kaybından** oluşur.
   - Herhangi bir akı yoğunluğunda ve çalışma frekansında, **girdap akımı kaybı** daha ince sac dilimleri (lamine çekirdek) kullanılarak azaltılabilir.
   - **Histerezis kaybı** ise manyetik nüve için kullanılan çelik malzeme çeşidinin manyetik karakteristiklerine bağlıdır.
   - Transformatörün nüvesindeki manyetik akı tüm yüklenme durumları için büyük ölçüde sabit olduğundan, demir kaybı da sabit kabul edilir. Bu nedenle demir kayıpları **sabit kayıplar** olarak adlandırılır.

2. **Bakır Kaybı ($P_{cu}$):**
   - $I^2 R$ kaybı veya elektrik güç kaybı olarak da bilinir; primer ve sekonder sargılarda harcanan toplam gücü içerir.
   - Her bir sargıdan geçen akımın karesiyle orantılıdır. Bu nedenle yük arttıkça bakır kaybı da parabolik olarak artar. Bundan dolayı bakır kaybı **değişken kayıp** olarak adlandırılır.

#### 4.4.1. Güç Akış Diyagramı

Çıkış gücü ($P_o$), giriş gücünden ($P_{in}$) demir kaybı ($P_m$) ve bakır kaybının ($P_{cu}$) çıkarılmasıyla elde edilir; tersine, giriş gücünü bulmak için çıkış gücüne kayıplar eklenir ($P_{in} = P_o + P_m + P_{cu}$). Giriş tarafından çıkışa doğru güç akışı aşağıdaki tek hat / güç akış diyagramı ile gösterilir:

![Transformatörde Güç Akış Diyagramı](images/guc_akis_diyagrami.png)

#### 4.4.2. Maksimum Verim Şartının Türetilmesi

Transformatörün verimi yüksüz çalışmada ($P_{out} = 0$) sıfırdır:
$$\eta = \frac{P_{out}}{P_{in}} = \frac{0}{P_{in}} = 0$$
Yükün artmasıyla birlikte verim yükselir ve belirli bir yük değerinde maksimuma ulaşır; yükte daha fazla artış ise bakır kayıplarının ($I_p^2 R_{e1}$) karesel büyümesi nedeniyle verimin düşmesine yol açar.

Primere indirgenmiş yaklaşık eşdeğer devre esas alındığında:
- Primerdeki eşdeğer yük akımı ve yük gerilimi: $I_p\angle\theta$ ve $aV_2$
- Çıkış gücü:
  $$P_o = a V_2 I_p \cos\theta$$
- Bakır kaybı:
  $$P_{cu} = I_p^2 R_{e1}$$
- Demir kaybı $P_m$ ile verildiğinde giriş gücü:
  $$P_{in} = a V_2 I_p \cos\theta + P_m + I_p^2 R_{e1}$$
- Transformatörün verimi:
  $$\eta = \frac{a V_2 I_p \cos\theta}{a V_2 I_p \cos\theta + P_m + I_p^2 R_{e1}}$$

Sabit gerilim ($aV_2$) ve sabit güç faktörü ($\cos\theta$) altında yukarıdaki denklemdeki tek değişken yük akımı $I_p$'dir. Verimin $I_p$'ye göre türevi alınıp sıfıra eşitlenirse ($\frac{d\eta}{dI_p} = 0$):

$$I_{p\eta}^2 R_{e1} = P_m \implies I_{p\eta} = \sqrt{\frac{P_m}{R_{e1}}}$$

Burada $I_{p\eta}$, maksimum verim anında primer tarafta görülen yük akımıdır. Bu sonuç, **bakır kaybı nüve (manyetik/demir) kaybına eşit olduğunda ($P_{cu} = P_m$) transformatör veriminin maksimum olduğunu** ifade eder. Grafiksel olarak maksimum verim, sabit demir kaybı doğrusu ile artan bakır kaybı eğrisinin kesiştiği noktada gerçekleşir:

![Transformatörde Kayıplar ve Maksimum Verim Noktası](images/maksimum_verim_kayip_grafigi.png)

Eğer $I_{pfl}$ primer taraftaki tam yük akımı ise, maksimum verim akımı tam yük büyüklükleri cinsinden şu şekilde de yazılabilir:

$$I_{p\eta} = I_{pfl} \sqrt{\frac{P_m}{I_{pfl}^2 R_{e1}}} \quad \text{veya} \quad I_{p\eta} = I_{pfl} \sqrt{\frac{P_m}{P_{cufl}}}$$

Burada tam yükteki bakır kaybı:
$$P_{cufl} = I_{pfl}^2 R_{e1}$$

Üstteki eşitliğin her iki tarafı primer tarafa indirgenmiş anma gerilimi ($aV_2$) ile çarpılırsa, transformatörün maksimum verimdeki görünür gücü (anma büyüklükleri cinsinden) elde edilir:

$$\text{VA}|_{\text{maks.\ verim}} = \text{VA}|_{\text{anma}} \sqrt{\frac{\text{demir kaybı}}{\text{tam yük bakır kaybı}}}$$

> [!IMPORTANT]
> **Maksimum Verim Kriteri Özeti:**
> 1. Değişken kayıp (bakır kaybı), sabit kayba (demir/nüve kaybı) eşit olduğunda verim maksimumdur: $P_{cu\eta} = P_m$.
> 2. Maksimum verimdeki yüklenme oranı $\sqrt{P_m / P_{cufl}}$ ile belirlenir.

#### 📌 Uygulama Örneği 3: Maksimum Verim Kriteri ve Kayıp Hesapları

**Soru:** $120\text{ kVA}$, $2400/240\text{ V}$ gerilim düşürücü bir transformatör aşağıdaki parametrelere sahiptir:
$$R_1 = 0.75\ \Omega, \quad X_1 = 0.8\ \Omega, \quad R_2 = 0.01\ \Omega, \quad X_2 = 0.02\ \Omega$$
Transformatör, anma gücünün **%70'inde** $0.8$ geride güç faktöründe **maksimum verimde** çalışacak şekilde tasarlanmıştır. Buna göre:

- **a)** Transformatörün maksimum verimdeki $\text{kVA}$ gücünü,
- **b)** Maksimum verim değerini,
- **c)** Tam yükte $0.8$ geride güç faktöründe verimini,
- **d)** Eşdeğer demir kaybı direncini (yüksüz çalışmada) bulunuz.

**Basit Çözüm:**

* $a = 10$, $\;I_p = \dfrac{120000}{2400} = 50\text{ A}$, $\;I_{p\eta} = 0.7 \times 50 = 35\text{ A}$, $\;R_{e1} = 0.75 + 10^2(0.01) = 1.75\ \Omega$
* **a)** $S_{\eta_{\max}} = 0.7 \times 120 = \mathbf{84\text{ kVA}}$
* **b)** $P_m = P_{cu\eta} = 35^2(1.75) = 2143.75\text{ W}$, $\;P_o = 2400 \times 35 \times 0.8 = 67200\text{ W} \implies \eta_{\max} = \dfrac{67200}{67200 + 2(2143.75)} = \mathbf{\%94}$
* **c)** $P_o = 2400 \times 50 \times 0.8 = 96000\text{ W}$, $\;P_{cu} = 50^2(1.75) = 4375\text{ W} \implies \eta = \dfrac{96000}{96000 + 4375 + 2143.75} = \mathbf{\%93.6}$
* **d)** $R_{c1} = \dfrac{V_1^2}{P_m} = \dfrac{2400^2}{2143.75} = \mathbf{2686.88\ \Omega}$

**Çözüm:**

- **Ön Hesaplar:**
  Primer taraftan görülen anma yük gerilimi $2400\text{ V}$'tur. Dönüştürme oranı ve indirgenmiş gerilim:
  $$a = \frac{2400}{240} = 10, \qquad V_2' = aV_2 = 10 \times 240 = 2400\text{ V}$$
  Anma yük akımı (primer tarafa yansıyan):
  $$I_p = \frac{S_{\text{anma}}}{V_2'} = \frac{S_{\text{anma}}}{aV_2} = \frac{120000}{2400} = 50\text{ A}$$
  Maksimum verim anındaki yük akımı (%70 yükte):
  $$I_{p\eta} = 0.7\,I_p = 0.7 \times 50 = 35\text{ A}$$

- **a) Maksimum verim anındaki transformatör $\text{kVA}$ değeri:**
  $$\text{kVA}|_{\text{maks.\ verim}} = \frac{35 \times 2400}{1000} = 84\text{ kVA} \qquad \big(\text{veya } \%70 \times S_n = (0.7)(120\text{ kVA}) = 84\text{ kVA}\big)$$

- **b) Maksimum verim değeri:**
  Önce maksimum verim anındaki bakır kaybı hesaplanır:
  $$P_{cu\eta} = I_{p\eta}^2 (R_1 + a^2 R_2) = 35^2 (0.75 + 10^2 \times 0.01) = 2143.75\text{ W}$$
  Maksimum verim şartında bakır kaybı nüve kaybına eşit olduğundan ($P_{cu\eta} = P_m$), sabit nüve (demir) kaybı:
  $$P_m = P_{cu\eta} = 2143.75\text{ W}$$
  Maksimum verimle çalışılan andaki çıkış gücü, giriş gücü ve verim:
  $$P_o = aV_2 \cdot I_{p\eta} \cdot \cos\varphi = 2400 \times 35 \times 0.8 = 67200\text{ W}$$
  $$P_{in} = P_o + P_m + P_{cu\eta} = 67200 + 2143.75 + 2143.75 = 71487.5\text{ W}$$
  $$\eta_{\max} = \frac{67200}{71487.5} = 0.94 \quad \text{veya} \quad \%94$$

- **c) Tam yükte ve $0.8$ geri güç katsayısındaki verim:**
  $$P_o = aV_2 \cdot I_{p,\text{anma}} \cdot \cos\varphi = 2400 \times 50 \times 0.8 = 96000\text{ W}$$
  $$P_{cu} = I_p^2 \cdot R_{e1} = I_{p,\text{anma}}^2 \cdot (R_1 + a^2 R_2) = 50^2 \times (0.75 + 10^2 \times 0.01) = 4375\text{ W}$$
  $$\eta = \frac{96000}{96000 + 4375 + 2143.75} = 0.936 \quad \text{veya} \quad \%93.6$$

- **d) Yüksüz durumdaki eşdeğer nüve (demir) kaybı direnci:**
  $$R_{c1} = \frac{V_1^2}{P_m} = \frac{2400^2}{2143.75} = 2686.88\ \Omega$$
  (Kayıp grafiği üzerinde bu transformatör için kesişim noktası **%70 yükte** ve $P_m = P_{cu} = 2143.75\text{ W}$ seviyesinde gerçekleşmektedir.)

---

<!-- LMS_EXTRA_START: Bölüm 4.4 Ek Örnek — 250 kVA Maksimum Verim Hesabı -->

#### 📌 Uygulama Örneği 4: 250 kVA Transformatörde Maksimum Verim Yük Gücü ve Verim Hesabı (LMS Dışı • Telegram)

> [!EXTRA]
> Bu uygulama örneği LMS sunumlarında yer almamaktadır; maksimum verim kriterini pekiştirmek amacıyla Telegram ders arşivindeki notlardan eklenmiştir.

**Soru:** $250\text{ kVA}$ gücünde bir transformatörün tam yükte bakır kayıpları $3\text{ kW}$, demir kayıpları $2\text{ kW}$ olarak verilmiştir.
* **a)** Transformatör veriminin maksimum olduğu durumdaki görünür ($\text{kVA}$) gücünü,
* **b)** Yükün güç faktörünün $0.8$ geride olması durumunda maksimum verim değerini bulunuz.

**Basit Çözüm:**

* **a)** $S_{\eta_{\max}} = S_n\sqrt{\dfrac{P_m}{P_{cu,\text{fl}}}} = 250\sqrt{\dfrac{2}{3}} = \mathbf{204.12\text{ kVA}}$
* **b)** $P_o = 204.1241 \times 0.8 = 163.30\text{ kW}$, $\;P_{\text{kayıp}} = P_m + P_{cu,\eta} = 2 + 2 = 4\text{ kW} \implies \eta_{\max} = \dfrac{163.30}{163.30 + 4}\times 100\% = \mathbf{97.61\%}$

**Çözüm:**

- **a) Maksimum verimdeki $\text{kVA}$ gücü:**
  Tam yükte bakır kaybı $P_{cu,\text{fl}} = I_{\text{fl}}^2 R_{eq} = 3\text{ kW}$, maksimum verim şartında ($P_{cu,\eta} = P_m$) bakır kaybı $I_{\eta}^2 R_{eq} = 2\text{ kW}$ olduğuna göre akım oranı:
  $$\left(\frac{I_\eta}{I_{\text{fl}}}\right)^2 = \frac{P_m}{P_{cu,\text{fl}}} = \frac{2}{3} \;\Longrightarrow\; I_\eta = \sqrt{\frac{2}{3}}\, I_{\text{fl}}$$
  Görünür güç akımla doğru orantılı olduğundan maksimum verimdeki yük kapasitesi:
  $$S_{\eta_{\max}} = S_n \sqrt{\frac{P_m}{P_{cu,\text{fl}}}} = 250 \times \sqrt{\frac{2}{3}} = \mathbf{204.12\text{ kVA}}$$

- **b) $\cos\varphi = 0.8$ geride yükte maksimum verim:**
  Maksimum verim anında bakır kaybı demir kaybına eşit olduğundan toplam kayıp:
  $$P_{\text{kayıp,top}} = P_m + P_{cu,\eta} = 2\text{ kW} + 2\text{ kW} = 4\text{ kW}$$
  Çıkış gücü, giriş gücü ve maksimum verim:
  $$P_o = S_{\eta_{\max}} \cos\varphi = 204.1241 \times 0.8 = 163.30\text{ kW}$$
  $$P_{in} = P_o + P_{\text{kayıp,top}} = 163.30 + 4 = 167.30\text{ kW}$$
  $$\eta_{\max} = \frac{163.30}{167.30} \times 100\% = \mathbf{97.61\%}$$

<!-- LMS_EXTRA_END: Bölüm 4.4 Ek Örnek Bitti → Bölüm 5 (LMS) başlar -->

---

## Bölüm 5: Transformatör Parametrelerinin Belirlenmesi ve Ototransformatörler

### 5.1. Transformatör Parametrelerinin Belirlenmesi

Bir transformatörün eşdeğer devre parametrelerinin deneysel olarak belirlenmesi için iki temel deney gerçekleştirilir:
1. **Açık devre (boşta çalışma) deneyi** (uyartım kolu parametreleri $R_c$ ve $X_m$'nin bulunması için),
2. **Kısa devre deneyi** (sargı dirençleri ve kaçak reaktanslardan oluşan seri kol parametreleri $R_e$ ve $X_e$'nin bulunması için).

---

### 5.2. Açık Devre (Boşta Çalışma) Deneyi

#### 5.2.1. Deneyin Amacı ve Bağlantı Prensibi

- Adından da anlaşılacağı üzere transformatörün **bir sargısı açık devre** bırakılırken, diğer sargısına **anma gerilimi** uygulanır.
- Uygulanan gerilimin frekansı, transformatörün **anma frekansına** eşit olmalıdır.
- Gerilim kaynağının transformatörün hangi tarafına uygulandığı teorik olarak önemli değildir; ancak **test kolaylığı ve güvenlik** açısından deneyin **düşük gerilim (alçak gerilim, AG) tarafından** yapılması daha uygundur.

![İki sargılı transformatörün açık devre deney bağlantısı](images/acik_devre_deneyi_baglantisi.png)

Yukarıdaki deney düzeneğinde, yüksek gerilim (YG) tarafı açık devre bırakılmış; ayarlanabilir gerilim kaynağı, ampermetre ($A$), voltmetre ($V$) ve wattmetre ($W$) alçak gerilim (AG) tarafına bağlanmıştır.

#### 5.2.2. Yaklaşık Eşdeğer Devre ve Fiziksel Yorum

Yüksüz çalışmada düşük gerilim sargısındaki seri kol güç kaybı ($I_{oc}^2 R_{eL}$) ihmal edilirse, transformatörün **düşük gerilim tarafına indirgenmiş (alçak gerilim tarafından görülen) yaklaşık eşdeğer devresi** aşağıdaki gibi elde edilir:

![Açık devre deneyinde alçak gerilim tarafına indirgenmiş yaklaşık eşdeğer devre](images/acik_devre_esdeger_ve_fazor.png)

- Şekilde görüldüğü gibi yüksüz çalışmada yalnızca paralel uyartım kolu üzerinden **uyartım akımı** ($\tilde{I}_{oc}$) kaynaktan beslenir; çıkış açık devre olduğu için seri koldan ($R_{eL} + jX_{eL}$) akım akmaz.
- Uyartım akımının bir kısmı nüvedeki **demir kaybını** karşılamak için ($\tilde{I}_c$), diğer kısmı ise manyetik nüvede gerekli akıyı oluşturmak (**mıknatıslanma akımı**, $\tilde{I}_m$) için kaynaktan çekilir.
- Devredeki tek aktif güç kaybı demir kaybı olduğundan, **wattmetre doğrudan transformatördeki demir kaybını ölçer**.

> [!IMPORTANT]
> Demir kaybı ve mıknatıslanma akımı değerlerinin doğru ölçülebilmesi için kaynak gerilimi dikkatli bir şekilde transformatörün **anma değerine** ($V_{oc} = V_{\text{anma}}$) ve **anma frekansına** ayarlanmalıdır.

#### 5.2.3. Fazör Diyagramı ve Matematiksel Bağıntılar

Uyartım akımının demir kaybı bileşeni ($\tilde{I}_c$) uygulanan gerilimle ($\tilde{V}_{oc}$) **aynı fazda** iken, mıknatıslanma akımı ($\tilde{I}_m$) uygulanan gerilimin **$90^\circ$ gerisindedir**.

![Açık devre deneyinin fazör diyagramı](images/acik_devre_fazor_diyagrami.png)

Deneyde ölçülen büyüklükler:
- $V_{oc}$: Alçak gerilim tarafına uygulanan anma gerilimi
- $I_{oc}$: Ampermetre tarafından ölçülen uyarma akımı (boşta çalışma akımı)
- $P_{oc}$: Wattmetrede okunan aktif güç (demir kaybı)

Bu ölçüm değerlerinden yararlanılarak paralel kol parametreleri aşağıdaki adımlarla hesaplanır:

1. **Yüksüz (açık devre) durumdaki görünür güç:**
   $$S_{oc} = V_{oc} I_{oc}$$

2. **Aktif güç ve geride güç faktörü açısı:**
   $$P_{oc} = S_{oc} \cos\phi_{oc} = V_{oc} I_{oc} \cos\phi_{oc}$$
   $$\phi_{oc} = \cos^{-1}\left[\frac{P_{oc}}{S_{oc}}\right]$$

3. **Demir kaybı akımı ($I_c$) ve mıknatıslanma akımı ($I_m$):**
   $$I_c = I_{oc} \cos(\phi_{oc})$$
   $$I_m = I_{oc} \sin(\phi_{oc})$$

4. **Yüksüz durumdaki reaktif güç ($Q_{oc}$):**
   $$Q_{oc} = \sqrt{S_{oc}^2 - P_{oc}^2}$$

5. **Düşük gerilim tarafından görülen demir kaybı direnci ($R_{cL}$) ve mıknatıslanma reaktansı ($X_{mL}$):**
   $$R_{cL} = \frac{V_{oc}}{I_c} = \frac{V_{oc}^2}{P_{oc}}$$
   $$X_{mL} = \frac{V_{oc}}{I_m} = \frac{V_{oc}^2}{Q_{oc}}$$

*(Eğer yüksek gerilim tarafından görülen değerler istenirse, dönüştürme oranı $a = N_H / N_L$ olmak üzere $R_{cH} = a^2 R_{cL}$ ve $X_{mH} = a^2 X_{mL}$ bağıntıları ile indirgeme yapılır.)*

---

### 5.3. Kısa Devre Deneyi

#### 5.3.1. Deneyin Amacı ve Bağlantı Prensibi

- Kısa devre deneyi, transformatörün **sargı dirençlerinin** ve **kaçak reaktanslarının** belirlenmesi için gerçekleştirilir.
- Sargılardan biri kısa devre edilir ve diğer sargıya transformatörün **anma frekansında** AC gerilim beslemesi uygulanır.
- Uygulanan gerilim, sargılar **anma akımını** taşıyacak şekilde dikkatlice ayarlanır.
- Her sargıda anma akımının elde edilmesi, o sargıya ilişkin **kaçak akının doğru şekilde benzetiminin yapılabilmesi** açısından gereklidir.
- Kısa devre durumunda çıkış gücü sıfır olacağından giriş gücü oldukça düşüktür. Anma akımında düşük giriş gücü, uygulanan gerilimin anma geriliminin **küçük bir yüzdesi** olması anlamına gelir.

> [!CAUTION]
> Kısa devre deneyinde sargı empedansı çok küçük olduğu için uygulanacak gerilim anma geriliminin çok küçük bir yüzdesidir. Aşırı akım oluşmasını ve sargıların zarar görmesini önlemek için gerilim sıfırdan başlayarak kademeli ve çok dikkatli biçimde artırılmalıdır.

- Deneyin hangi tarafta gerçekleştirildiği teorik olarak yine önemli değildir; ancak akımın anma değerinde olması nedeniyle, **güvenlik (daha düşük anma akımı ile çalışma) sebebiyle deneyin yüksek gerilim (YG) tarafında yapılması daha doğrudur**.

![İki sargılı transformatörün kısa devre deney bağlantısı](images/kisa_devre_deneyi_baglantisi.png)

Yukarıdaki deney düzeneğinde, alçak gerilim (AG) tarafı kısa devre edilmişken tüm ölçü aletleri ($A$, $V$, $W$) ve ayarlı gerilim kaynağı yüksek gerilim (YG) tarafına bağlanmıştır.

#### 5.3.2. Yaklaşık Eşdeğer Devre ve Matematiksel Bağıntılar

- Uygulanan gerilim ($V_{sc}$) anma geriliminin küçük bir yüzdesi olduğundan, hem **demir kaybı** hem de **mıknatıslanma akımı** çok küçüktür ve ihmal edilebilir.
- Başka bir deyişle, **nüve kayıpları pratik olarak sıfır**, **mıknatıslanma reaktansı ise neredeyse sonsuz** kabul edilir (paralel uyartım kolu ihmal edilir).
- Bu durumda transformatörün **yüksek gerilim tarafından görülen yaklaşık eşdeğer devresi** yalnızca seri empedanstan oluşur ve **wattmetre tam yükteki bakır kaybını gösterir**.

![Kısa devre durumunda yüksek gerilim tarafından görülen yaklaşık eşdeğer devre](images/kisa_devre_esdeger_devre.png)

Voltmetre, ampermetre ve wattmetrede okunan değerler sırasıyla $V_{sc}$, $I_{sc}$ ve $P_{sc}$ olmak üzere:

1. **İki sargının yüksek gerilim tarafına indirgenmiş toplam eşdeğer direnci ($R_{eH}$):**
   $$R_{eH} = \frac{P_{sc}}{I_{sc}^2}$$

2. **Yüksek gerilim tarafına indirgenmiş toplam eşdeğer empedansın genliği ($Z_{eH}$):**
   $$Z_{eH} = \frac{V_{sc}}{I_{sc}}$$

3. **Sargıların yüksek gerilim tarafına indirgenmiş toplam kaçak reaktansı ($X_{eH}$):**
   $$X_{eH} = \sqrt{Z_{eH}^2 - R_{eH}^2}$$

4. **Dönüştürme oranı ($a$):**
   $$a = \frac{N_H}{N_L}$$

Buradan toplam seri kol parametrelerinin sargılar cinsinden açılımı:
$$R_{eH} = R_H + a^2 R_L$$
$$X_{eH} = X_H + a^2 X_L$$
Burada:
- $R_H$: Yüksek gerilim sargı direnci,
- $R_L$: Alçak gerilim sargı direnci,
- $X_H$: Yüksek gerilim sargısının kaçak reaktansı,
- $X_L$: Alçak gerilim sargısının kaçak reaktansıdır.

#### 5.3.3. Optimum Tasarım Kriteri ile Parametrelerin Ayrılması

- Transformatör fiziksel olarak mevcutsa, sargılara **DC direnç testi** uygulanarak $R_H$ ve $R_L$ doğrudan ölçülebilir.
- Ancak iki kaçak reaktansı ($X_H$ ve $X_L$) birbirinden deneysel olarak ayırmanın basit bir yolu yoktur.
- Transformatör üzerinde doğrudan DC ölçüm yapılamıyorsa, aynı belirsizlik sargı dirençleri için de geçerlidir.
- Direnç değerlerini ayrı ayrı belirlemek gerektiğinde, transformatörün **yüksek gerilim tarafındaki güç kaybı ile alçak gerilim tarafındaki güç kaybı birbirine eşit olacak şekilde tasarlandığı** kabul edilir. Buna **optimum tasarım kriteri** adı verilir.

**Optimum tasarım kriterine göre türetim:**

$$I_H^2 R_H = I_L^2 R_L$$

İdeal akım ve sarım oranı bağıntısından:
$$a = \frac{V_H}{V_L} = \frac{N_H}{N_L} = \frac{I_L}{I_H} \implies I_L = a \cdot I_H$$

Güç kaybı eşitliğinde $I_L$ yerine $a \cdot I_H$ yazılırsa:
$$I_H^2 R_H = (a \cdot I_H)^2 R_L = a^2 I_H^2 R_L \implies R_H = a^2 R_L$$

Toplam eşdeğer direnç ifadesinde yerine konulduğunda:
$$R_{eH} = R_H + a^2 R_L = R_H + R_H = 2R_H$$

Sonuç olarak dirençler için ayrıştırma formülü elde edilir:
$$R_H = a^2 R_L = 0.5 R_{eH}$$

Benzer şekilde kaçak reaktanslar için de sargılar arasında eşit dağılım varsayılır:
$$X_H = a^2 X_L = 0.5 X_{eH}$$

---

#### 📌 Uygulama Örneği 1: Deney Verilerinden Eşdeğer Devrelerin Elde Edilmesi

**Soru:** Aşağıdaki deney verileri $48\text{ kVA}$, $4800/240\text{ V}$ gerilim düşürücü bir transformatörden elde edilmiştir:

| Deney Türü | Gerilim (V) | Akım (A) | Güç (W) |
| :--- | :---: | :---: | :---: |
| **Açık devre deneyi** | $240$ | $2$ | $120$ |
| **Kısa devre deneyi** | $150$ | $10$ | $600$ |

Transformatörün;
- **(a)** Yüksek gerilim tarafından görülen,
- **(b)** Alçak gerilim tarafından görülen eşdeğer devrelerini belirleyiniz.
- *(Ek)* **Optimum tasarım kriterine göre** tam (kesin) eşdeğer devresini oluşturunuz.

**Basit Çözüm:**

* $a = \dfrac{4800}{240} = 20$
* **OC (AG tarafı):** $R_{cL} = \dfrac{240^2}{120} = \mathbf{480\ \Omega}$, $\;S_{oc} = 480\text{ VA}$, $\;Q_{oc} = \sqrt{480^2 - 120^2} = 464.76\text{ VAR} \implies X_{mL} = \dfrac{240^2}{464.76} = \mathbf{123.94\ \Omega}$
* **YG'ye indirgeme:** $R_{cH} = 20^2(480) = \mathbf{192\text{ k}\Omega}$, $\;X_{mH} = 20^2(123.94) = \mathbf{49.58\text{ k}\Omega}$
* **SC (YG tarafı):** $R_{eH} = \dfrac{600}{10^2} = \mathbf{6\ \Omega}$, $\;Z_{eH} = \dfrac{150}{10} = 15\ \Omega \implies X_{eH} = \sqrt{15^2 - 6^2} = \mathbf{13.75\ \Omega}$
* **AG'ye indirgeme:** $R_{eL} = \dfrac{6}{20^2} = \mathbf{15\text{ m}\Omega}$, $\;X_{eL} = \dfrac{13.75}{20^2} = \mathbf{34\text{ m}\Omega}$
* **Optimum Tam Devre:** $R_H = \mathbf{3\ \Omega},\; X_H = \mathbf{6.88\ \Omega},\; R_L = \mathbf{7.5\text{ m}\Omega},\; X_L = \mathbf{17\text{ m}\Omega}$

**Çözüm:**

**1. Adım — Açık Devre Deneyinin Analizi (Paralel Kol Parametreleri):**

Açık devre testinin anma uç geriliminde yapılması gerektiğinden, test verileri bu testin **alçak gerilim (AG)** tarafında gerçekleştirildiğini göstermektedir ($V_{oc} = 240\text{ V}$).

- Alçak gerilim tarafına indirgenmiş eşdeğer demir kayıp direnci:
  $$R_{cL} = \frac{V_{oc}^2}{P_{oc}} = \frac{240^2}{120} = 480\ \Omega$$

- Yüksüz durumdaki görünür güç:
  $$S_{oc} = V_{oc} I_{oc} = 240 \times 2 = 480\text{ VA}$$

- Yüksüz durumdaki reaktif güç:
  $$Q_{oc} = \sqrt{S_{oc}^2 - P_{oc}^2} = \sqrt{480^2 - 120^2} = 464.76\text{ VAR}$$

- Alçak gerilim tarafına indirgenmiş mıknatıslanma reaktansı:
  $$X_{mL} = \frac{V_{oc}^2}{Q_{oc}} = \frac{240^2}{464.76} = 123.94\ \Omega$$

- Dönüştürme oranı ($a$):
  $$a = \frac{4800}{240} = 20$$

- Demir kaybı direnci ve mıknatıslanma reaktansının **yüksek gerilim tarafına indirgenmiş** değerleri:
  $$R_{cH} = a^2 R_{cL} = (20^2)(480) = 192\text{ k}\Omega$$
  $$X_{mH} = a^2 X_{mL} = (20^2)(123.94) = 49.58\text{ k}\Omega$$

**2. Adım — Kısa Devre Deneyinin Analizi (Seri Kol Parametreleri):**

Kısa devre akımı $10\text{ A}$ olduğundan ve transformatörün yüksek gerilim tarafı anma akımı:
$$I_{H,\text{anma}} = \frac{48000}{4800} = 10\text{ A}$$
olduğundan, kısa devre testi **yüksek gerilim (YG)** tarafında gerçekleştirilmiştir.

- Yüksek gerilim tarafına indirgenmiş toplam eşdeğer direnç:
  $$R_{eH} = \frac{P_{sc}}{I_{sc}^2} = \frac{600}{10^2} = 6\ \Omega$$

- Yüksek gerilim tarafına indirgenmiş toplam empedansın genliği:
  $$Z_{eH} = \frac{V_{sc}}{I_{sc}} = \frac{150}{10} = 15\ \Omega$$

- Yüksek gerilim tarafına indirgenmiş toplam kaçak reaktans:
  $$X_{eH} = \sqrt{Z_{eH}^2 - R_{eH}^2} = \sqrt{15^2 - 6^2} = 13.75\ \Omega$$

- Seri kol parametrelerinin **alçak gerilim tarafına indirgenmesi**:
  $$R_{eL} = \frac{R_{eH}}{a^2} = \frac{6}{20^2} = 0.015\ \Omega \quad \text{veya} \quad 15\text{ m}\Omega$$
  $$X_{eL} = \frac{X_{eH}}{a^2} = \frac{13.75}{20^2} = 0.034\ \Omega \quad \text{veya} \quad 34\text{ m}\Omega$$

**3. Adım — (a) ve (b) Yaklaşık Eşdeğer Devreleri:**

- **(a) Yüksek Gerilim Tarafından Görülen Yaklaşık Eşdeğer Devre:** $R_{cH} = 192\text{ k}\Omega$, $X_{mH} = 49.58\text{ k}\Omega$, $R_{eH} = 6\ \Omega$, $X_{eH} = 13.75\ \Omega$.
- **(b) Alçak Gerilim Tarafından Görülen Yaklaşık Eşdeğer Devre:** $R_{cL} = 480\ \Omega$, $X_{mL} = 123.94\ \Omega$, $R_{eL} = 15\text{ m}\Omega$, $X_{eL} = 34\text{ m}\Omega$.

![Örnek problem için yüksek ve alçak gerilim taraflarından görülen yaklaşık eşdeğer devreler](images/deney_ornek_esdeger_devreler.jpg)

**4. Adım — Tam (Kesin) Eşdeğer Devre: Optimum Tasarım Kriterine Göre Parametrelerin Ayrıştırılması:**

- **Yüksek Gerilim Sargısı:**
  $$R_H = 0.5 R_{eH} = 3\ \Omega$$
  $$X_H = 0.5 X_{eH} = 6.88\ \Omega$$

- **Alçak Gerilim Sargısı:**
  $$R_L = \frac{0.5 R_{eH}}{a^2} = 0.0075\ \Omega \quad \text{veya} \quad 7.5\text{ m}\Omega$$
  $$X_L = \frac{0.5 X_{eH}}{a^2} = 0.017\ \Omega \quad \text{veya} \quad 17\text{ m}\Omega$$

- **Paralel Uyartım Kolu (YG Tarafı):** $R_{cH} = 192\text{ k}\Omega$, $X_{mH} = 49.58\text{ k}\Omega$.

![Optimum tasarım kriterine göre ayrıştırılmış tam eşdeğer devre](images/optimum_tasarim_tam_esdeger.png)

---

### 5.4. Ototransformatörler

#### 5.4.1. Tanım, Yapısal Özellikler ve Varyak Yapısı

- Şimdiye kadar ele alınan iki sargılı transformatörün (klasik transformatör) primer sargısı sekonderden **elektriksel olarak izole** durumdaydı; çünkü iki sargı birbirine yalnızca ortak bir manyetik nüve üzerinden akuple edilmişti (elektriksel bağlantı yoktu) ve enerji transferi sadece **manyetik indüksiyon prensibi** ile sağlanmıştı.
- Transformatörün iki sargısı **elektriksel olarak birbirine bağlandığında** **ototransformatör** olarak adlandırılır. Bu yapıda manyetik kuplaj yine vardır, ancak **elektriksel bağlılık da** mevcuttur.
- Ototransformatörler, primer ve sekonderin her ikisinin de ortak olduğu **tek bir sargıdan** oluşturulabilir; yani tek bir sargının belirli bir kısmı hem primer hem sekonder tarafta ortak olacak şekilde kullanılabilir.
- Sargı üzerinde belirli ayar noktaları (kademeler/sürgülü kontak) bulunuyorsa bunlardan istenilen seçilerek sekonder sargı gerilimi ayarlanabilir (**bu yapı varyak yapısını da teşkil eder**).

![Ayarlı kademeli tek sargılı ototransformatör (varyak) yapısı](images/ototrafo_varyak_yapisi.png)

- Alternatif olarak **iki veya daha fazla ayrı sargıyı** ototransformatör oluşturacak şekilde aynı manyetik nüve üzerine bağlamak da mümkündür; her iki durumda da çalışma prensibi aynıdır.
- Sargılar arasında doğrudan elektriksel bağlantı olduğundan enerji transferinin bir kısmı **elektrik iletimi yoluyla**, bir kısmı ise **indüksiyon yoluyla** sağlanır.
- Aynı fiziksel boyuttaki 2 sargılı transformatöre göre **daha yüksek güçler** elde edilebilir ve iki sargılı transformatörlerin kullanıldığı neredeyse tüm uygulamalarda kullanılabilir.

> [!WARNING]
> **Ototransformatörün Tek Dezavantajı:** Yüksek gerilim ve düşük gerilim sargıları arasında doğrudan elektriksel bağlantı bulunduğu için **elektriksel izolasyonun kaybolmasıdır**.

#### 5.4.2. İki Sargılı Transformatörün Ototransformatöre Dönüştürülmesi

Aynı iki sargılı transformatör sargılarının ototransformatör olarak bağlanması durumunda, **her iki yapı için de anma gerilimleri ve anma akımları aynı kalır**. Aynı sargı kullanıldığından bunların yalıtım ve akım taşıma dayanımları da eşittir; dolayısıyla sargılar kendi **anma gerilimlerinde ve anma akımlarında işletilmek zorundadır**.

![İki sargılı transformatörün ototransformatöre bağlantı prensibi](images/ototrafo_2sargili_baglanti_prensibi.jpg)

![Ototransformatör dönüştürme oranı ve akım-gerilim bağıntıları (adım adım türetim)](images/ototrafo_el_yazisi_denklemler.jpg)

Adım adım türetime göre, sarım sayıları $n_x$ (1. sargı, uçlar $1$–$2$) ve $n_y$ (2. sargı, uçlar $3$–$4$) olan bir iki sargılı transformatör için:
- İki-sargılı yapıda anma gerilimleri $V_1, V_2$; anma akımları $I_1, I_2$ ve dönüştürme oranı:
  $$\frac{V_1}{V_2} = \frac{n_x}{n_y} = a$$
- 1. sargının ortak sargı olarak kullanıldığı yükseltici ototransformatör bağlantısında ($4$ ucu $1$ ucuna bağlanarak $2$–$3$ arası çıkış alındığında) anma gerilimleri $V_{1a}, V_{2a}$ ve anma akımları $I_{1a}, I_{2a}$ için:
  $$V_{1a} = V_1, \qquad V_{2a} = V_1 + V_2$$
  $$I_{1a} = I_1 + I_2, \qquad I_{2a} = I_2$$
- Ototransformatör dönüştürme oranı ($a_T$):
  $$a_T = \frac{V_{1a}}{V_{2a}} = \frac{V_1}{V_1 + V_2} = \frac{n_x}{n_x + n_y} = \frac{n_x / n_x}{\frac{n_x}{n_x} + \frac{n_y}{n_x}} = \frac{1}{1 + 1/a} = \frac{a}{1 + a}$$

#### 5.4.3. Ototransformatörlerin İki Sargılı Transformatöre Göre Avantajları

1. Aynı güçteki klasik iki sargılı transformatöre göre **daha düşük maliyetlidir**.
2. Aynı fiziksel boyutlardaki iki sargılı transformatörden **daha fazla güç sağlar**.
3. Aynı güç kapasitesi için ototransformatör iki sargılı transformatörden **daha verimlidir**.
4. Nüvede aynı akıyı oluşturmak için ototransformatör iki sargılı transformatöre göre **daha düşük uyartım akımına ihtiyaç duyar**.

#### 5.4.4. İki Sargılı Bir Transformatörün 4 Farklı Bağlantı Konfigürasyonu

İki sargılı bir transformatör, polarite (nokta) uçlarına dikkat edilerek ototransformatör olarak **4 farklı konfigürasyonda** bağlanabilir:
- **(a)** $(V_1 + V_2)/V_2$ gerilim düşürücü (*step-down*) bağlantı — $N_2$ ortak sargı
- **(b)** $V_2/(V_1 + V_2)$ gerilim yükseltici (*step-up*) bağlantı — $N_2$ ortak sargı
- **(c)** $(V_1 + V_2)/V_1$ gerilim düşürücü (*step-down*) bağlantı — $N_1$ ortak sargı
- **(d)** $V_1/(V_1 + V_2)$ gerilim yükseltici (*step-up*) bağlantı — $N_1$ ortak sargı

![İki sargılı bir transformatörün ototransformatör olarak 4 farklı bağlantı konfigürasyonu](images/ototrafo_4_konfigurasyon.jpg)

#### 5.4.5. İdeal Ototransformatörde Gerilim, Akım ve Güç Aktarımı (İndüksiyon ve İletim Gücü)

Örnek olarak **(a) $(V_1 + V_2)/V_2$ gerilim düşürücü bağlantı** ele alınsın. Bu yapıda iki sargılı transformatörün **sekonderi ($N_2$)** ototransformatörün **ortak sargısıdır**.

**İdeal şartlar altında gerilim bağıntıları:**
$$\tilde{V}_{1a} = \tilde{E}_{1a} = \tilde{E}_1 + \tilde{E}_2$$
$$\tilde{V}_{2a} = \tilde{E}_{2a} = \tilde{E}_2$$
$$\frac{\tilde{V}_{1a}}{\tilde{V}_{2a}} = \frac{\tilde{E}_{1a}}{\tilde{E}_{2a}} = \frac{\tilde{E}_1 + \tilde{E}_2}{\tilde{E}_2} = \frac{N_1 + N_2}{N_2} = 1 + a = a_T \implies \tilde{V}_{2a} = \frac{\tilde{V}_{1a}}{a_T}$$

> [!NOTE]
> Burada $a = N_1 / N_2$, iki sargılı transformatörün dönüştürme oranı iken; $a_T = 1 + a$, ototransformatörün **(a)** bağlantı şekli için dönüştürme oranıdır. Diğer bağlantı şekilleri için $a_T$'nin ayrı ayrı hesaplanması gerekir.

**Manyetomotor kuvvet (mmk) dengesi ve akım bağıntısı:**

İdeal bir ototransformatörde primer manyetomotor kuvveti (mmk), sekonder mmk'ya eşit ve zıt olmalıdır:
$$(N_1 + N_2) I_{1a} = N_2 I_{2a}$$

Bu denklemden akım dönüştürme oranı elde edilir:
$$\frac{I_{2a}}{I_{1a}} = \frac{N_1 + N_2}{N_2} = 1 + a = a_T \implies I_{2a} = a_T I_{1a}$$

**Yüke aktarılan görünür güç ($S_{oa}$):**
$$S_{oa} = V_{2a} I_{2a} = \left[\frac{V_{1a}}{a_T}\right]\left[a_T I_{1a}\right] = V_{1a} I_{1a} = S_{ina}$$

Burada $S_{ina}$ ototransformatörün girişindeki görünür güçtür. Transformatör ideal kabul edildiği için giriş ve çıkış görünür güçleri birbirine eşittir:
$$S_{oa} = S_{ina}$$

**Görünür çıkış gücünün iki sargılı transformatör parametreleri ($S_o$) cinsinden ifadesi:**

Ele alınan (a) konfigürasyonunda:
$$V_{2a} = V_2, \qquad I_{2a} = a_T I_{1a} = (a + 1) I_{1a}$$

Anma yükü için $I_{1a} = I_1$ ve $I_1 = \dfrac{I_2}{a}$ olduğundan:
$$S_{oa} = V_2 I_1 (a + 1) = V_2 I_2 \frac{a + 1}{a} = S_o \left[1 + \frac{1}{a}\right]$$

$$\implies S_{oa} = \underbrace{S_o}_{\text{Manyetik İndüksiyon}} + \underbrace{\frac{S_o}{a}}_{\text{Elektriksel İletim}}$$

- Burada $S_o = V_2 I_2$, iki sargılı transformatörün çıkışındaki görünür güçtür.
- Bu $S_o$ gücü, ototransformatörün **ortak sargısına** ilişkin güçtür ve ototransformatörde **manyetik indüksiyon yoluyla** iletilen gücü ifade eder.
- Gücün geri kalan kısmı (bu durumda $S_o / a$), kaynaktan yüke **doğrudan elektriksel bağlantıyla** iletilir ve **iletim gücü (*conduction power*)** olarak adlandırılır.
- **Sonuç olarak**, iki sargılı bir transformatör ototransformatör olarak bağlandığında daha fazla güç aktarımı sağlar.

---

#### 📌 Uygulama Örneği 2: 4 Farklı Ototransformatör Konfigürasyonunun Analizi

**Soru:** $24\text{ kVA}$, $2400/240\text{ V}$ dağıtım transformatörü ototransformatör olarak bağlanacaktır. Olası her bir farklı kombinasyon için:
- **a)** Primer sargı gerilimini ($V_{1a}$),
- **b)** Sekonder sargı gerilimini ($V_{2a}$),
- **c)** Dönüştürme oranını ($a_T$),
- **d)** Ototransformatörün anma gücünü ($S_{oa}$) bulunuz.

![24 kVA dağıtım transformatörünün 4 ototransformatör bağlantı konfigürasyonu özeti](images/ototrafo_ornek_4_baglanti_ozet.png)

**Basit Çözüm:**

* $I_1 = \dfrac{24000}{2400} = 10\text{ A}$, $\;I_2 = \dfrac{24000}{240} = 100\text{ A}$
* **(a)** $2640/240\text{ V}$, $\;a_T = 11$, $\;S_{oa} = 2640 \times 10 = \mathbf{26.4\text{ kVA}}$
* **(b)** $240/2640\text{ V}$, $\;a_T = 0.091$, $\;S_{oa} = 2640 \times 10 = \mathbf{26.4\text{ kVA}}$
* **(c)** $2640/2400\text{ V}$, $\;a_T = 1.1$, $\;S_{oa} = 2640 \times 100 = \mathbf{264\text{ kVA}}$
* **(d)** $2400/2640\text{ V}$, $\;a_T = 0.91$, $\;S_{oa} = 2640 \times 100 = \mathbf{264\text{ kVA}}$

**Çözüm:**

Öncelikle iki sargılı transformatör için verilen bilgilerden sargıların anma gerilim ve akım değerleri elde edilir:
$$V_1 = 2400\text{ V}, \qquad V_2 = 240\text{ V}, \qquad S_o = 24\text{ kVA}$$
$$I_1 = \frac{S_o}{V_1} = \frac{24000}{2400} = 10\text{ A} \qquad \text{ve} \qquad I_2 = \frac{S_o}{V_2} = \frac{24000}{240} = 100\text{ A}$$

Toplam **4 farklı konfigürasyon** vardır:

##### 1. Konfigürasyon: `(a) (V1 + V2) / V2` Gerilim Düşürücü Bağlantı
- Bağlantı ilişkileri: $V_{1a} = V_1 + V_2$, $V_{2a} = V_2$, $I_{1a} = I_1$, $I_{2a} = I_1 + I_2$
- **a) Primer gerilimi:** $V_{1a} = 2400 + 240 = 2640\text{ V}$
- **b) Sekonder gerilimi:** $V_{2a} = 240\text{ V}$
- **c) Dönüştürme oranı:** $a_T = \dfrac{2640}{240} = 11$
- **d) Anma gücü:** $S_{oa} = V_{2a} I_{2a} = V_{1a} I_{1a} = V_{1a} I_1 = 2640 \times 10 = 26400\text{ VA} = \mathbf{26.4}\textbf{ kVA}$
- **Sonuç:** Ototransformatörün nominal anma değeri **$26.4\text{ kVA}$, $2640/240\text{ V}$** olur.

##### 2. Konfigürasyon: `(b) V2 / (V1 + V2)` Gerilim Yükseltici Bağlantı
- Bağlantı ilişkileri: $V_{1a} = V_2$, $V_{2a} = V_1 + V_2$, $I_{1a} = I_1 + I_2$, $I_{2a} = I_1$
- **a) Primer gerilimi:** $V_{1a} = 240\text{ V}$
- **b) Sekonder gerilimi:** $V_{2a} = 2400 + 240 = 2640\text{ V}$
- **c) Dönüştürme oranı:** $a_T = \dfrac{240}{2640} = 0.091$
- **d) Anma gücü:** $S_{oa} = V_{2a} I_{2a} = V_{2a} I_1 = 2640 \times 10 = 26400\text{ VA} = \mathbf{26.4}\textbf{ kVA}$
- **Sonuç:** Ototransformatörün nominal anma değeri **$26.4\text{ kVA}$, $240/2640\text{ V}$** olur.

##### 3. Konfigürasyon: `(c) (V1 + V2) / V1` Gerilim Düşürücü Bağlantı
- Bağlantı ilişkileri: $V_{1a} = V_1 + V_2$, $V_{2a} = V_1$, $I_{1a} = I_2$, $I_{2a} = I_1 + I_2$
- **a) Primer gerilimi:** $V_{1a} = 240 + 2400 = 2640\text{ V}$
- **b) Sekonder gerilimi:** $V_{2a} = 2400\text{ V}$
- **c) Dönüştürme oranı:** $a_T = \dfrac{2640}{2400} = 1.1$
- **d) Anma gücü:** $S_{oa} = V_{2a} I_{2a} = V_{1a} I_{1a} = V_{1a} I_2 = 2640 \times 100 = 264000\text{ VA} = \mathbf{264}\textbf{ kVA}$
- **Sonuç:** Ototransformatörün nominal anma değeri **$264\text{ kVA}$, $2640/2400\text{ V}$** olur.

##### 4. Konfigürasyon: `(d) V1 / (V1 + V2)` Gerilim Yükseltici Bağlantı
- Bağlantı ilişkileri: $V_{1a} = V_1$, $V_{2a} = V_1 + V_2$, $I_{1a} = I_1 + I_2$, $I_{2a} = I_2$
- **a) Primer gerilimi:** $V_{1a} = 2400\text{ V}$
- **b) Sekonder gerilimi:** $V_{2a} = 2400 + 240 = 2640\text{ V}$
- **c) Dönüştürme oranı:** $a_T = \dfrac{2400}{2640} = 0.91$
- **d) Anma gücü:** $S_{oa} = V_{2a} I_{2a} = V_{2a} I_2 = 2640 \times 100 = 264000\text{ VA} = \mathbf{264}\textbf{ kVA}$
- **Sonuç:** Ototransformatörün nominal anma değeri **$264\text{ kVA}$, $2400/2640\text{ V}$** olur.

> [!TIP]
> **Önemli Gözlem:** 3. ve 4. konfigürasyonlarda (yüksek gerilimli $2400\text{ V}$ sargısının ortak sargı olarak kullanıldığı ve dönüştürme oranının $1$'e çok yakın olduğu durumlarda), güç kapasitesinin iki sargılı transformatöre göre ($24\text{ kVA} \to 264\text{ kVA}$) tam **$11$ kat** arttığına dikkat ediniz!

---

<!-- LMS_EXTRA_START: Bölüm 5.4.6 ve Örnek 3 — İdeal Olmayan (Gerçek) Ototransformatörler -->

#### 5.4.6. İdeal Olmayan (Gerçek) Ototransformatörler ve Eşdeğer Devreleri (LMS Dışı • Telegram)

> [!EXTRA]
> Bu alt başlık, eşdeğer devre diyagramı ve çözümlü fazör örneği LMS sunumlarında yer almamaktadır; gerçek ototransformatör analizini tamamlamak amacıyla Telegram ders arşivinden derlenmiştir.

Gerçek (ideal olmayan) bir ototransformatörde sargı dirençleri ($R_1, R_2$), kaçak reaktanslar ($jX_1, jX_2$), demir kaybı direnci ($R_c$) ve mıknatıslanma reaktansı ($jX_m$) ihmal edilmez. İki sargılı bir transformatörün 4 farklı ototransformatör bağlantısı için eşdeğer devresi kurulurken şu iki kural uygulanır:

1. **Sargı Empedansları ($R, jX$):** Seri ve ortak sargıların kendi direnç ve kaçak reaktansları ($R_1+jX_1$ ve $R_2+jX_2$), indirgenmeden fiziksel olarak kendi sargı kollarında ($E_1$ ve $E_2$ ile seri) tutulur.
2. **Uyarma Kolu ($R_c \parallel jX_m$) İndirgeme Kuralı:** Uyarma kolu daima ototransformatörün **giriş ($V_{1a}$) uçlarına** paralel bağlanır:
   - **İndis kuralı:** Ototransformatörde **ortak sargı** hangi sargı ise ($1$ veya $2$), uyarma kolu elemanlarının indisi o sargının indisi olur ($R_{c1}, X_{m1}$ veya $R_{c2}, X_{m2}$).
   - **$a_T^2$ çarpanı kuralı:** Ortak sargı **sekonder ($V_{2a}$) tarafını** oluşturuyorsa (**gerilim düşürücü** bağlantı), giriş tarafına konulan $R_c$ ve $X_m$ değerleri **$a_T^2$ ile çarpılır** ($a_T^2 R_c \parallel j\,a_T^2 X_m$). Ortak sargı doğrudan **giriş ($V_{1a}$) tarafını** oluşturuyorsa (**gerilim yükseltici** bağlantı) $a_T^2$ çarpanı **gelmez** (doğrudan $R_c \parallel jX_m$ yazılır).

| Bağlantı Tipi | Giriş ($V_{1a}$) | Çıkış ($V_{2a}$) | Dönüştürme Oranı $a_T$ | Ortak Sargı | Girişteki ($V_{1a}$) Uyarma Kolu |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **a) $(V_1+V_2)/V_2$ Düşürücü** | $V_1+V_2$ | $V_2$ | $\dfrac{V_1+V_2}{V_2}$ | Sargı 2 | $a_T^2 R_{c2} \parallel j\,a_T^2 X_{m2}$ |
| **b) $V_2/(V_1+V_2)$ Yükseltici** | $V_2$ | $V_1+V_2$ | $\dfrac{V_2}{V_1+V_2}$ | Sargı 2 | $R_{c2} \parallel jX_{m2}$ |
| **c) $(V_1+V_2)/V_1$ Düşürücü** | $V_1+V_2$ | $V_1$ | $\dfrac{V_1+V_2}{V_1}$ | Sargı 1 | $a_T^2 R_{c1} \parallel j\,a_T^2 X_{m1}$ |
| **d) $V_1/(V_1+V_2)$ Yükseltici** | $V_1$ | $V_1+V_2$ | $\dfrac{V_1}{V_1+V_2}$ | Sargı 1 | $R_{c1} \parallel jX_{m1}$ |

![İdeal Olmayan Ototransformatörlerin 4 Bağlantı Konfigürasyonu İçin Eşdeğer Devreleri (LMS Dışı • Telegram)](images/b5_gercek_ototrafo_4_esdeger_devre.svg)

---

#### 📌 Uygulama Örneği 3: Gerçek (İdeal Olmayan) Yükseltici Ototransformatörde Verim ve Gerilim Regülasyonu (LMS Dışı • Telegram)

> [!EXTRA]
> Bu çözümlü fazör örneği LMS sunumlarında yer almamaktadır; Telegram ders arşivindeki ders notlarından eklenmiştir.

**Soru:** $720\text{ VA}$, $360/120\text{ V}$'luk iki sargılı bir transformatör aşağıdaki parametrelere sahiptir:
$$R_L = 2.1\ \Omega, \quad X_L = 2.4\ \Omega, \quad R_H = 18.9\ \Omega, \quad X_H = 21.6\ \Omega, \quad R_{cH} = 8.64\text{ k}\Omega, \quad X_{mH} = 6.84\text{ k}\Omega$$
Bu transformatör **$120/480\text{ V}$ gerilim yükseltici ototransformatör** olarak bağlanmıştır. Ototransformatör tam yükte **$0.707$ ileri** güç faktörlü bir yükü beslediğine göre **verimini ($\eta$)** ve **gerilim regülasyonunu ($\%VR$)** hesaplayınız.

![720 VA Gerçek Yükseltici Ototransformatör Eşdeğer Devresi (LMS Dışı • Telegram)](images/b5_gercek_ototrafo_ornek_720va.svg)

**Basit Çözüm:**

* $a = 3$, $\;a_T = 0.25$, $\;R_{cL} = \dfrac{8640}{9} = 960\ \Omega$, $\;X_{mL} = \dfrac{6840}{9} = 760\ \Omega$
* $\tilde{I}_{2a} = 2\angle 45^\circ\text{ A}$, $\;\tilde{I}_{Pa} = 8\angle 45^\circ\text{ A}$, $\;\tilde{I}_{\text{com}} = 6\angle 45^\circ\text{ A}$
* Çıkış KVL'den $\tilde{E}_L = 119.74\angle 4.57^\circ\text{ V} \implies \tilde{V}_{1a} = \tilde{E}_L + \tilde{I}_{\text{com}}(2.1+j2.4) = 121.51\angle 13.63^\circ\text{ V}$
* $\tilde{I}_{1a} = \tilde{I}_{Pa} + \dfrac{\tilde{V}_{1a}}{960} + \dfrac{\tilde{V}_{1a}}{j760} = 8.027\angle 43.56^\circ\text{ A}$
* $P_o = 480 \times 2 \cos 45^\circ = 678.82\text{ W}$, $\;P_{in} = 121.5136 \times 8.0274 \cos(-29.93^\circ) = 845.40\text{ W} \implies \eta = \mathbf{80.30\%}$
* $V_{2a,\text{nl}} = \dfrac{121.5136}{0.25} = 486.06\text{ V} \implies \%VR = \dfrac{486.06 - 480}{480}\times 100\% = \mathbf{1.26\%}$

**Çözüm:**

1. **Dönüştürme Oranları ve Uyarma Kolunun Ortak Sargıya ($L$, $120\text{ V}$) İndirgenmesi:**
   İki sargılı transformatör oranı $a = \dfrac{360}{120} = 3$, ototransformatör oranı ise $a_T = \dfrac{V_{1a}}{V_{2a}} = \dfrac{120}{480} = 0.25$'tir. Ortak sargı $120\text{ V}$ ($L$) sargısı olduğundan ve doğrudan giriş ($V_{1a}$) tarafında bulunduğundan, $R_{cH}$ ve $X_{mH}$ önce $a^2$ ile $L$ tarafına indirgenir; ayrıca $a_T^2$ ile çarpılmaz:
   $$R_{cL} = \frac{R_{cH}}{a^2} = \frac{8640}{3^2} = 960\ \Omega, \qquad X_{mL} = \frac{X_{mH}}{a^2} = \frac{6840}{3^2} = 760\ \Omega$$

2. **Yük Akımı ve Sargı Akımlarının Fazör Değerleri:**
   Çıkış gerilimi referans seçilir: $\tilde{V}_{2a} = 480\angle 0^\circ\text{ V}$. Seri $360\text{ V}$ sargısının nominal akımı yük akımıdır ($0.707$ ileri güç faktörü $\Rightarrow \varphi = +45^\circ$):
   $$\tilde{I}_{2a} = \frac{720}{360}\angle +45^\circ = 2\angle 45^\circ\text{ A}$$
   $$\tilde{I}_{Pa} = \frac{\tilde{I}_{2a}}{a_T} = \frac{2\angle 45^\circ}{0.25} = 8\angle 45^\circ\text{ A}$$
   $$\tilde{I}_{\text{com}} = \tilde{I}_{Pa} - \tilde{I}_{2a} = 8\angle 45^\circ - 2\angle 45^\circ = 6\angle 45^\circ\text{ A}$$

3. **Çıkış Çevrimi (KVL) ile $\tilde{E}_L$ ve Giriş Gerilimi $\tilde{V}_{1a}$'nın Bulunması:**
   $\tilde{E}_H = a\tilde{E}_L = 3\tilde{E}_L$ olduğundan çıkış çevriminde KVL yazılır:
   $$-\tilde{V}_{2a} - \tilde{I}_{2a}(R_H + jX_H) + \tilde{I}_{\text{com}}(R_L + jX_L) + 3\tilde{E}_L + \tilde{E}_L = 0$$
   $$-480\angle 0^\circ - 2\angle 45^\circ(18.9 + j21.6) + 6\angle 45^\circ(2.1 + j2.4) + 4\tilde{E}_L = 0$$
   $$4\tilde{E}_L = 480 - (-3.8184 + j57.2756) - (-1.2728 + j19.0919) = 477.4544 + j38.1838$$
   $$\tilde{E}_L = 119.3636 + j9.5459 = \mathbf{119.74\angle 4.57^\circ\text{ V}}$$
   Giriş (ortak sargı) uç gerilimi:
   $$\tilde{V}_{1a} = \tilde{E}_L + \tilde{I}_{\text{com}}(R_L + jX_L) = 118.0908 + j28.6378 = \mathbf{121.51\angle 13.63^\circ\text{ V}}$$

4. **Uyarma Akımları ve Toplam Giriş Akımı $\tilde{I}_{1a}$:**
   $$\tilde{I}_{ca} = \frac{\tilde{V}_{1a}}{R_{cL}} = \frac{121.51\angle 13.63^\circ}{960} = 0.1266\angle 13.63^\circ\text{ A}$$
   $$\tilde{I}_{ma} = \frac{\tilde{V}_{1a}}{jX_{mL}} = \frac{121.51\angle 13.63^\circ}{760\angle 90^\circ} = 0.1599\angle -76.37^\circ\text{ A}$$
   $$\tilde{I}_{1a} = \tilde{I}_{Pa} + \tilde{I}_{ca} + \tilde{I}_{ma} = 5.8175 + j5.5313 = \mathbf{8.027\angle 43.56^\circ\text{ A}}$$

5. **Güçler, Verim ($\eta$) ve Gerilim Regülasyonu ($\%VR$):**
   $$P_o = V_{2a} I_{2a} \cos(\theta_{V2a} - \theta_{I2a}) = 480 \times 2 \times \cos(0^\circ - 45^\circ) = \mathbf{678.82\text{ W}}$$
   $$P_{in} = V_{1a} I_{1a} \cos(\theta_{V1a} - \theta_{I1a}) = 121.5136 \times 8.0274 \times \cos(13.63^\circ - 43.56^\circ) = \mathbf{845.40\text{ W}}$$
   $$\eta = \frac{P_o}{P_{in}} \times 100\% = \frac{678.82}{845.40} \times 100\% = \mathbf{80.30\%}$$
   $$V_{2a,\text{nl}} = \frac{V_{1a}}{a_T} = \frac{121.5136}{0.25} = \mathbf{486.06\text{ V}}$$
   $$\%VR = \frac{V_{2a,\text{nl}} - V_{2a,\text{fl}}}{V_{2a,\text{fl}}} \times 100\% = \frac{486.06 - 480}{480} \times 100\% = \mathbf{1.26\%}$$

<!-- LMS_EXTRA_END: Bölüm 5.4.6 ve Örnek 3 Bitti → Bölüm 6 (LMS) başlar -->

---

## Bölüm 6: Üç Fazlı Transformatörler

Üç fazlı güç sistemlerinde gerilim seviyesini yükseltmek veya düşürmek için üç adet tek fazlı transformatörün uygun şekilde bağlanmasıyla ya da altı sargının tamamının tek bir ortak manyetik nüve üzerine sarılmasıyla **üç fazlı transformatörler** elde edilir.

---

### 6.1. Temel Yapı ve Manyetik Nüve Tipleri

Üç fazlı transformatörlerde, üç faza ait üç primer ($A_1, B_1, C_1$) ve üç sekonder ($A_2, B_2, C_2$) olmak üzere **altı sargının tamamı aynı manyetik nüve üzerinde** sarılır. Manyetik nüve geometrisi iki ana tipte tasarlanır:

1. **Çekirdek Tipi (Core Type) Nüve:**
   - Üç bacaklı ortak bir manyetik nüve yapısına sahiptir. Her bacak üzerinde bir faza ait primer ve sekonder sargı çifti ($A_1/A_2$, $B_1/B_2$, $C_1/C_2$) aynı manyetik akıyı paylaşacak şekilde bulunur.
   - Ağırlığı azdır ve maliyeti düşüktür.
   - Aynı güç değerleri için kıyaslama yapıldığında, çekirdek tipi nüveye sarılmış üç fazlı transformatörler mantel tipine göre **daha ucuzdur**.
   - **Daha verimlidir**; bu üstünlüklerinden dolayı pratikte **çoğu üç fazlı transformatör çekirdek tipi nüveye sahiptir**.

![Çekirdek Tipi (Core Type) Üç Fazlı Transformatör Nüvesi](images/ucfaz_cekirdek_tip_nuve.png)

2. **Mantel Tipi (Shell Type) Nüve:**
   - Üç pencereli, sargıları çevreleyen dış bacaklı yapıya sahiptir; üç fazın sargı çiftleri ($A_1/A_2$, $B_1/B_2$, $C_1/C_2$) orta sütun üzerinde katmanlı olarak yer alır ve manyetik akı dış yan yollardan devresini tamamlar.

![Mantel Tipi (Shell Type) Üç Fazlı Transformatör Nüvesi](images/ucfaz_mantel_tip_nuve.jpg)

| Özellik | Çekirdek Tip (Core Type) | Mantel Tip (Shell Type) |
| :--- | :--- | :--- |
| **Nüve ve Sargı Yerleşimi** | 3 bacak; her bacakta bir fazın primer-sekonder sargıları | 3 pencere/katman; sargılar nüve tarafından çevrelenir |
| **Ağırlık ve Maliyet** | Ağırlığı az, aynı güçte daha ucuz | Daha ağır ve maliyetli |
| **Verimlilik ve Yaygınlık** | Daha verimli; çoğu 3 fazlı trafo bu tiptedir | Özel uygulamalarda tercih edilir |

---

### 6.2. Temel Sargı Bağlantı Şekilleri: Yıldız (Y) ve Üçgen (Δ)

Üç fazlı transformatörler üçer adet primer ve sekonder sargıya sahiptir. Bu sargıların ($a, b, c$; uç numaraları $1$ ve $2$) primer ve sekonder tarafta nasıl birleştirildiği transformatörün **yıldız ($Y$)** veya **üçgen ($\Delta$)** konfigürasyonunu belirler:

- **Yıldız Bağlantı (Star Connection, $Y$):** Üç faz sargısının $1$ numaralı uçları $A, B, C$ hat terminallerine bağlanır; $2$ numaralı uçları ise ortak bir düğümde birleştirilerek **nötr ($N$)** noktasını oluşturur.
- **Üçgen Bağlantı (Delta Connection, $\Delta$):** Sargılar uç uca seri bağlanarak kapalı bir döngü oluşturur ($a$ sargısının $2$ ucu $b$ sargısının $1$ ucuna ve $B$ hattına; $b$ sargısının $2$ ucu $c$ sargısının $1$ ucuna ve $C$ hattına; $c$ sargısının $2$ ucu $a$ sargısının $1$ ucuna ve $A$ hattına bağlanır). Üçgen bağlantıda nötr noktası bulunmaz.

![Yıldız (Star) Sargı Bağlantı Şeması](images/ucfaz_yildiz_baglanti.jpg)

![Üçgen (Delta) Sargı Bağlantı Şeması](images/ucfaz_ucgen_baglanti.jpg)

```mermaid
flowchart LR
    P["Üç Fazlı Sargılar (A₁, B₁, C₁ / A₂, B₂, C₂)"] --> Y["Yıldız Bağlantı (Y)"]
    P --> D["Üçgen Bağlantı (Δ)"]
    Y --> Y1["A₂, B₂, C₂ Uçları Ortak Nötr (N) Noktasında Birleşir"]
    Y --> Y2["V(hat) = √3 · V(faz)  |  I(hat) = I(faz)"]
    D --> D1["Uçlar Kapalı Döngü Oluşturur (Nötr Yok)"]
    D --> D2["V(hat) = V(faz)  |  I(hat) = √3 · I(faz)"]
```

---

### 6.3. Dört Temel Bağlantı Grubu (Y–Y, Δ–Δ, Y–Δ, Δ–Y)

Primer ve sekonder sargıların yıldız veya üçgen bağlanmasına göre dört farklı bağlantı grubu ortaya çıkar. Aşağıdaki bağıntılarda $V$ primer hat gerilimini, $I$ primer hat akımını ve $a = N_1/N_2$ her bir tek fazlı transformatörün sarım (dönüştürme) oranını göstermektedir.

#### 1. Y–Y (Yıldız–Yıldız) Bağlantısı

![Y/Y (Yıldız–Yıldız) Üç Fazlı Transformatör Bağlantı Şeması](images/ucfaz_yy_baglanti.jpg)

- **Gerilim ve Akım İlişkileri:**
  - Primer ($Y$): Faz gerilimi $V_{1\phi} = \dfrac{V}{\sqrt{3}}$, hat gerilimi $V_{1L} = V$, faz ve hat akımı $I_{1\phi} = I_{1L} = I$.
  - Sekonder ($Y$): Faz gerilimi $V_{2\phi} = \dfrac{V}{\sqrt{3}\,a}$, hat gerilimi $V_{2L} = \dfrac{V}{a}$, faz ve hat akımı $I_{2\phi} = I_{2L} = aI$.
  - Üç fazlı transformatörün her iki tarafında fazlar arası (hat) gerilimler, tek fazlı transformatör nominal geriliminin $\sqrt{3}$ katıdır.
- **Yalıtım Avantajı:** Sargılar elektriksel yalıtım açısından hat geriliminin yalnızca $\dfrac{1}{\sqrt{3}} \approx \%58$'ine maruz kalır.
- **Faz Farkı:** Primer ve sekonder gerilimleri arasında **faz farkı yoktur ($0^\circ$)**.
- **Ana Avantaj:** Her iki tarafta da nötr ucuna ($N$) erişim vardır ve istenildiğinde topraklanabilir.
- **Temel Problem:** Nötr ucu topraklanmadığı zaman **sadece dengeli yükler için düzgün şekilde çalışabilir** (dengesiz yüklerde nötr noktası kayar, faz gerilimleri dengesizleşir ve harmonik/sıfır bileşen sorunları oluşur).

#### 2. Δ–Δ (Üçgen–Üçgen) Bağlantısı

![Δ/Δ (Üçgen–Üçgen) Üç Fazlı Transformatör Bağlantı Şeması](images/ucfaz_dd_baglanti.jpg)

- **Gerilim ve Akım İlişkileri:**
  - Primer ($\Delta$): Faz ve hat gerilimi $V_{1\phi} = V_{1L} = V$, sargı (faz) akımı $I_{1\phi} = \dfrac{I}{\sqrt{3}}$, hat akımı $I_{1L} = I$.
  - Sekonder ($\Delta$): Faz ve hat gerilimi $V_{2\phi} = V_{2L} = \dfrac{V}{a}$, sargı (faz) akımı $I_{2\phi} = \dfrac{aI}{\sqrt{3}}$, hat akımı $I_{2L} = aI$.
  - Her iki taraf için faz gerilimleri fazlar arası (hat) gerilimlere eşittir.
- **Yalıtım ve Kullanım Alanı:** Yalıtım açısından sargılar doğrudan hat gerilimine dayanıklı olmalıdır. Bu nedenle üçgen bağlı sargı, aynı güçteki yıldız bağlı sargıya göre **daha pahalı izolasyona** sahip olur. Bu bağlantı tipi gerilimlerin **çok yüksek olmadığı** durumlarda kullanışlıdır.
- **Yük Dengesizliği ve Harmonikler:** Yükün dengesiz olması durumunda bile üç fazlı gerilimler sabit kalır. Sekonder gerilimlerinde distorsiyon oluşmaz; yük dengesizliği ve harmoniklere ilişkin problemler ortaya çıkmaz.
- **Dezavantaj:** Her iki tarafta da **nötr noktası yoktur**.

#### 3. Y–Δ (Yıldız–Üçgen) Bağlantısı

![Y/Δ (Yıldız–Üçgen) Üç Fazlı Transformatör Bağlantı Şeması](images/ucfaz_yd_baglanti.jpg)

- **Gerilim ve Akım İlişkileri:**
  - Primer ($Y$): Faz gerilimi $V_{1\phi} = \dfrac{V}{\sqrt{3}}$, hat gerilimi $V_{1L} = V$, faz ve hat akımı $I_{1\phi} = I_{1L} = I$.
  - Sekonder ($\Delta$): Faz ve hat gerilimi $V_{2\phi} = V_{2L} = \dfrac{V}{\sqrt{3}\,a}$, sargı (faz) akımı $I_{2\phi} = aI$, hat akımı $I_{2L} = \sqrt{3}\,aI$.
  - Sekonder sargı akımı, yük (hat) akımının $\dfrac{1}{\sqrt{3}} \approx \%58$'ine eşit olur.
- **Kullanım Amacı:** **Düşürücü (step-down)** tip uygulamalar için oldukça uygundur. Bağlantının temel amacı iletim hatlarının sonunda gerilimin düşürülmesidir.
- **Nötr, Dengesiz Yük ve Harmonik Davranışı:**
  - Primer taraftaki nötr noktası topraklanarak distorsiyon azaltılabilir.
  - Sekonder üçgen bağlı olduğundan dengesiz yükten dolayı problem ortaya çıkmaz; $\Delta$ bağlantıda oluşacak bir dengesizlik fazlara yeniden dağıtıldığı için **dengesiz yüklerde daha kararlıdır**.
  - $\Delta$ bağlı tarafta **sirkülasyon akımı** dolaştığından **3. harmonik bileşenler gerilimlerde görülmez**.
- **Faz Farkı ve Paralel Çalışma:**
  - Bu bağlantıda primerdeki gerilim ve akım sekonderdekilerle faz farkına sahiptir; standart sargı bağlantısına göre $\Delta$ bağlantıdan dolayı sekonder sargı gerilimi, karşılığı olan primer sargı gerilimine göre **$30^\circ$ (ileride)** faz farkına sahiptir.
  - İki ayrı transformatör ünitesi **paralel bağlanacağında**, transformatörlerin sekonderlerinin **faz açıları da aynı olmalıdır** (faz farkı yönüne dikkat edilmelidir).

#### 4. Δ–Y (Üçgen–Yıldız) Bağlantısı

![Δ/Y (Üçgen–Yıldız) Üç Fazlı Transformatör Bağlantı Şeması](images/ucfaz_dy_baglanti.jpg)

- **Gerilim ve Akım İlişkileri:**
  - Primer ($\Delta$): Faz ve hat gerilimi $V_{1\phi} = V_{1L} = V$, sargı (faz) akımı $I_{1\phi} = \dfrac{I}{\sqrt{3}}$, hat akımı $I_{1L} = I$.
  - Sekonder ($Y$): Faz gerilimi $V_{2\phi} = \dfrac{V}{a}$, hat gerilimi $V_{2L} = \dfrac{\sqrt{3}\,V}{a}$, faz ve hat akımı $I_{2\phi} = I_{2L} = \dfrac{aI}{\sqrt{3}}$.
- **Kullanım Amacı:** Temel kullanım amacı iletim sisteminin başlangıcında gerilimin **yükseltilmesidir (step-up)**.
- **4 Kablolu Sistem ve Yalıtım Avantajı:**
  - Sekonder tarafı yıldız bağlı olduğu için **üç fazlı, dört kablolu** (3 faz + nötr) sistem kullanımı mümkündür; hem **tek fazlı** hem de **üç fazlı yükler** bu bağlantıda beslenebilir.
  - Sekonder faz gerilimleri hat gerilimlerinin $\dfrac{1}{\sqrt{3}}$'ü olacağından, transformatör **yalıtım miktarı düşer**.
- **Faz Farkı ve Paralel Çalışma:**
  - Sekonder ve primer gerilimleri arasında faz farkı mevcuttur; standart sargı bağlantısına göre sekonder sargı gerilimi primer sargı geriliminden **$30^\circ$ (geride)** faz farkına sahiptir.
  - Paralel bağlanma durumu söz konusu olursa, **normal $Y\text{-}Y$ bağlı transformatörler ile paralel çalışamaz**; sebebi $Y\text{-}Y$ bağlantıda primer ve sekonder arasında faz farkı ($0^\circ$) yok iken, $\Delta\text{-}Y$ bağlantıda $30^\circ$ faz farkının var olmasıdır.

#### Bağlantı Gruplarının Özet Karşılaştırma Tablosu

| Özellik | $Y\text{-}Y$ | $\Delta\text{-}\Delta$ | $Y\text{-}\Delta$ | $\Delta\text{-}Y$ |
| :--- | :--- | :--- | :--- | :--- |
| **Primer Faz / Hat Gerilimi** | $V/\sqrt{3}$ ve $V$ | $V$ ve $V$ | $V/\sqrt{3}$ ve $V$ | $V$ ve $V$ |
| **Sekonder Faz / Hat Gerilimi** | $V/(\sqrt{3}a)$ ve $V/a$ | $V/a$ ve $V/a$ | $V/(\sqrt{3}a)$ ve $V/(\sqrt{3}a)$ | $V/a$ ve $\sqrt{3}V/a$ |
| **Primer Faz / Hat Akımı** | $I$ ve $I$ | $I/\sqrt{3}$ ve $I$ | $I$ ve $I$ | $I/\sqrt{3}$ ve $I$ |
| **Sekonder Faz / Hat Akımı** | $aI$ ve $aI$ | $aI/\sqrt{3}$ ve $aI$ | $aI$ ve $\sqrt{3}aI$ | $aI/\sqrt{3}$ ve $aI/\sqrt{3}$ |
| **Yalıtım Gerilimi** | Hat geriliminin $\%58$'i | Doğrudan hat gerilimi | Primer $\%58$, Sekonder hat | Primer hat, Sekonder $\%58$ |
| **Nötr Erişimi** | Her iki tarafta var | Yok | Yalnızca primerde var | Yalnızca sekonderde var (4 kablolu) |
| **Dengesiz Yük / 3. Harmonik** | Topraksızsa dengesiz yükte sorunlu | Kararlı, distorsiyon yok | Kararlı ($\Delta$ sirkülasyon akımı) | $\Delta$ primer harmonikleri süzer |
| **Faz Farkı** | $0^\circ$ (faz farkı yok) | $0^\circ$ (faz farkı yok) | Sekonder $30^\circ$ ileride | Sekonder $30^\circ$ geride |
| **Tipik Uygulama** | Nötr topraklamalı sistemler | Orta/alçak gerilim, dengesiz yük | İletim sonu (Gerilim düşürücü) | İletim başı (Gerilim yükseltici) |

> [!WARNING]
> **Paralel Çalışma Kuralı:** İki üç fazlı transformatörün paralel bağlanabilmesi için aynı gerilim oranının yanı sıra sekonder hat gerilimlerinin **faz açıları ve faz farkı yönleri de özdeş** olmalıdır. Bu nedenle $0^\circ$ faz farkına sahip bir $Y\text{-}Y$ transformatör, $30^\circ$ faz kaymalı bir $\Delta\text{-}Y$ veya $Y\text{-}\Delta$ transformatörle paralel çalıştırılamaz.

---

### 6.4. Üç Fazlı Transformatörlerin Analizi

#### 6.4.1. Faz Sırası ve ±30° Faz İlişkisi

Faz sırasına bağlı olarak, yıldız bağlı bir sargıda **faz gerilimi ($\tilde{V}_n$)** ile **hat gerilimi ($\tilde{V}_L$)** arasında $30^\circ$ faz farkı meydana gelir:

$$\tilde{V}_n = \frac{\tilde{V}_L}{\sqrt{3}} \angle \pm 30^\circ$$

Burada işaret seçimi faz sırasına göre belirlenir:
- **Artı işareti ($+30^\circ$):** **Negatif faz sırası** (saat yönünün tersi / *counterclockwise*) için geçerlidir.
- **Eksi işareti ($-30^\circ$):** **Pozitif faz sırası** (saat yönü / *clockwise*) için geçerlidir.

> [!IMPORTANT]
> Aksi açıkça belirtilmedikçe, primer tarafa uygulanan giriş gerilimlerinin **pozitif faz sırasını** (saat yönü: $A \to B \to C$ veya $R \to Y \to B$) takip ettiği kabul edilir ve bu durumda $\tilde{V}_n = \dfrac{\tilde{V}_L}{\sqrt{3}} \angle -30^\circ$ bağıntısı kullanılır.

**Fazör Diyagramı ile Türetme:**
Pozitif faz sırasındaki yıldız bağlı sistemde faz gerilimleri $\tilde{V}_R, \tilde{V}_Y, \tilde{V}_B$ (veya $\tilde{V}_A, \tilde{V}_B, \tilde{V}_C$) aralarında $120^\circ$ açı olacak şekilde yerleşir:
- $\tilde{V}_A = V_n \angle 0^\circ$, $\tilde{V}_B = V_n \angle -120^\circ$, $\tilde{V}_C = V_n \angle +120^\circ$.
- Hat gerilimi $\tilde{V}_{AB} = \tilde{V}_A - \tilde{V}_B = \tilde{V}_A + (-\tilde{V}_B)$ şeklinde bulunur. $-\tilde{V}_B$ vektörü $+60^\circ$ yönünde olduğundan, eşkenar simetriden dolayı bileşke hat gerilimi $\tilde{V}_{AB}$, faz gerilimi $\tilde{V}_A$'dan **$30^\circ$ ileride** ve $\sqrt{3}$ kat genlikte ($\tilde{V}_{AB} = \sqrt{3}\,V_n \angle +30^\circ$) oluşur.
- Dolayısıyla hat geriliminden faz gerilimine geçerken:
  $$\tilde{V}_A = \frac{\tilde{V}_{AB}}{\sqrt{3}} \angle -30^\circ \implies \tilde{V}_n = \frac{\tilde{V}_L}{\sqrt{3}} \angle -30^\circ$$

![Yıldız Sistemde Faz ve Hat Gerilimleri Fazör Diyagramı](images/ucfaz_faz_hat_fazor_1.png)

![Hat Gerilimi VAB = VA − VB ve 30° Faz İlişkisi](images/ucfaz_faz_hat_fazor_2.jpg)

#### 6.4.2. Δ–Y Empedans Dönüşümü ve Faz Başına Eşdeğer Devre

Üç fazlı bir transformatör, klasik dengeli üç fazlı devrelerin analiz edildiği yöntemle çözümlenebilir; yani **faz başına eşdeğer devre (per-phase equivalent circuit)** kullanılır. Bunun için tüm sistem **eşdeğer $Y\text{-}Y$ devresine** indirgenir:

1. Yıldız ($Y$) bağlı tarafın tüm empedansları olduğu gibi bırakılır.
2. Üçgen ($\Delta$) bağlı tarafın empedansları, $\Delta\text{-}Y$ dönüşümü uygulanarak eşdeğer yıldız ($Y$) empedanslarına dönüştürülür.

Genel dengesiz durumda $\Delta\text{-}Y$ empedans dönüşümü:

$$\hat{Z}_A = \frac{\hat{Z}_{AB}\hat{Z}_{CA}}{\hat{Z}_{AB} + \hat{Z}_{BC} + \hat{Z}_{CA}}, \qquad \hat{Z}_B = \frac{\hat{Z}_{AB}\hat{Z}_{BC}}{\hat{Z}_{AB} + \hat{Z}_{BC} + \hat{Z}_{CA}}, \qquad \hat{Z}_C = \frac{\hat{Z}_{CA}\hat{Z}_{BC}}{\hat{Z}_{AB} + \hat{Z}_{BC} + \hat{Z}_{CA}}$$

Dengeli üç fazlı transformatörlerde ($\hat{Z}_{AB} = \hat{Z}_{BC} = \hat{Z}_{CA} = \hat{Z}_\Delta$) ise bu ifade sadeleşir ve $\hat{Z}_\Delta$ üçgen bağlı sargının empedansı olmak üzere eşdeğer yıldız empedansı $\hat{Z}_Y$:

$$\hat{Z}_Y = \frac{\hat{Z}_\Delta}{3}$$

![Üçgen–Yıldız (Δ–Y) Empedans Dönüşüm Şeması](images/ucfaz_delta_y_donusum.jpg)

> [!TIP]
> **Dönüşüm Kuralı Özeti:** $\Delta\text{-}Y$ eşdeğer devresi kurulurken **hat gerilimleri ve hat akımları dönüşümde değişmez**; buna karşılık $\Delta$ tarafındaki eşdeğer $Y$ faz gerilimleri $1/\sqrt{3}$'e düşer, eşdeğer $Y$ faz akımları ise hat akımına eşitlenerek $\sqrt{3}$ katına çıkar ve o taraftaki **tüm sargı/mıknatıslanma/çekirdek empedansları $3$'e bölünür**.

```mermaid
flowchart TD
    S1["Adım 1 — Gerçek Trafo Bağlantısını Belirle (Y–Y, Δ–Δ, Y–Δ, Δ–Y)"] --> S2["Adım 2 — Anma Gücü: S(3φ) = 3 · S(1φ)"]
    S2 --> S3["Adım 3 — Y Bağlı Taraf Empedanslarını Aynen Koru"]
    S2 --> S4["Adım 4 — Δ Bağlı Taraf Empedanslarını 3'e Böl (Z(Y) = Z(Δ) / 3)"]
    S3 --> S5["Adım 5 — Eşdeğer Y–Y İdeal Dönüştürme Oranını Bul (V₁n / V₂n)"]
    S4 --> S5
    S5 --> S6["Adım 6 — Tek Faz Eşdeğer Devreyi Çöz ve Gerçek Hat/Faz Değerlerine Geç"]
```

---

### 6.5. Uygulama Örnekleri

#### 📌 Uygulama Örneği 1: Dört Bağlantı Grubunun Tam Analizi

**Verilenler:**
Üç fazlı bir transformatör, üç adet $720\text{ VA}$, $360/120\text{ V}$ tek fazlı transformatörün bağlanmasıyla elde edilmiştir. Her bir tek fazlı transformatöre ait parametreler:
$$R_H = 18.9\ \Omega, \quad X_H = 21.6\ \Omega, \quad R_L = 2.1\ \Omega, \quad X_L = 2.4\ \Omega, \quad R_{CH} = 8.64\ \text{k}\Omega, \quad X_{MH} = 6.84\ \text{k}\Omega$$

**İstenenler:** 4 farklı kombinasyonun ($Y/Y$, $\Delta/\Delta$, $Y/\Delta$, $\Delta/Y$) her biri için giriş ve çıkış anma gerilimlerini, 3 fazlı güç kapasitesini bulunuz; sargı bağlantılarını, eşdeğer $Y/Y$ gösterimlerini ve bir faz eşdeğer devrelerini çıkarınız.

**Basit Çözüm:**

* Tüm bağlantılarda $S_{3\phi} = 3 \times 720 = \mathbf{2.16\text{ kVA}}$; $\Delta$ taraftaki tüm empedanslar $3$'e bölünür ($18.9/3=6.3\ \Omega,\; 21.6/3=7.2\ \Omega,\; 2.1/3=0.7\ \Omega,\; 2.4/3=0.8\ \Omega,\; 8.64/3=2.88\text{ k}\Omega,\; 6.84/3=2.28\text{ k}\Omega$):
* **a) $Y/Y$:** $624/208\text{ V}$, $\;a = 3$; empedanslar değişmez ($18.9+j21.6\ \Omega$, $8.64\text{ k}\Omega \parallel j6.84\text{ k}\Omega$, $2.1+j2.4\ \Omega$).
* **b) $\Delta/\Delta$:** $360/120\text{ V}$, $\;a = 3$; iki taraf da $3$'e bölünür ($6.3+j7.2\ \Omega$, $2.88\text{ k}\Omega \parallel j2.28\text{ k}\Omega$, $0.7+j0.8\ \Omega$).
* **c) $Y/\Delta$:** $624/120\text{ V}$, $\;a = 3\sqrt{3} \approx 5.196$; yalnızca sekonder $3$'e bölünür ($0.7+j0.8\ \Omega$).
* **d) $\Delta/Y$:** $360/208\text{ V}$, $\;a = \sqrt{3} \approx 1.732$; yalnızca primer $3$'e bölünür ($6.3+j7.2\ \Omega$, $2.88\text{ k}\Omega \parallel j2.28\text{ k}\Omega$).

**Ortak Güç Hesabı (Tüm Konfigürasyonlar İçin):**
Görünür güç değerleri 3 adet tek fazlı transformatörün toplamı olarak bağımsızca yazılır ($3 \times 720\text{ VA}$):
$$S_{3\phi} = 3 \times 720\text{ VA} = 2160\text{ VA} = 2.16\text{ kVA}$$

---

##### a) Y/Y Bağlantısı

- **Giriş ve Çıkış Anma Hat Gerilimleri:**
  $$V_{1L} = \sqrt{3} \times 360 = 623.54\text{ V} \approx 624\text{ V}, \qquad V_{2L} = \sqrt{3} \times 120 = 207.85\text{ V} \approx 208\text{ V}$$
- **Nominal Değerler:** **$2.16\text{ kVA}$, $624/208\text{ V}$, $Y/Y$ bağlantısı**.
- **Sargı Düzeni ve Gerilim Fazörleri:**
  - Primer ($Y$): Faz gerilimleri $360\angle 0^\circ\text{ V}$ ($A_1$), $360\angle -120^\circ\text{ V}$ ($B_1$), $360\angle 120^\circ\text{ V}$ ($C_1$); hat gerilimleri $624\angle 30^\circ\text{ V}$, $624\angle -90^\circ\text{ V}$, $624\angle 150^\circ\text{ V}$.
  - Sekonder ($Y$): Faz gerilimleri $120\angle 0^\circ\text{ V}$ ($A_2$), $120\angle -120^\circ\text{ V}$ ($B_2$), $120\angle 120^\circ\text{ V}$ ($C_2$); hat gerilimleri $208\angle 30^\circ\text{ V}$, $208\angle -90^\circ\text{ V}$, $208\angle 150^\circ\text{ V}$.
- **Bir Faz Eşdeğer Devresi Parametreleri:**
  Her iki taraf da yıldız bağlı olduğundan empedanslar değişmeden tek fazlı trafo değerleriyle aynen alınır:
  - Primer seri empedans: $R_H = 18.9\ \Omega$, $jX_H = j21.6\ \Omega$
  - Mıknatıslanma kolu (primer tarafta): $R_{CH} = 8.64\ \text{k}\Omega$, $jX_{MH} = j6.84\ \text{k}\Omega$
  - İdeal trafo katı ($A_1 / A_2$): $360\text{ V} / 120\text{ V}$, $a = 3$
  - Sekonder seri empedans: $R_L = 2.1\ \Omega$, $jX_L = j2.4\ \Omega$

![Örnek 1a: Y/Y Sargı Düzeni ve Bir Faz Eşdeğer Devresi](images/ucfaz_ornek1_yy_devre.jpg)

---

##### b) Δ/Δ Bağlantısı

- **Giriş ve Çıkış Anma Hat Gerilimleri:**
  Üçgen bağlantıda hat gerilimleri sargı (faz) gerilimlerine eşittir:
  $$V_{1L} = 360\text{ V}, \qquad V_{2L} = 120\text{ V}$$
- **Nominal Değerler:** **$2.16\text{ kVA}$, $360/120\text{ V}$, $\Delta/\Delta$ bağlantısı**.
- **Sargı Düzeni ve Eşdeğer $Y/Y$ Dönüşümü:**
  - Gerçek $\Delta$ sargı (hat) gerilimleri: Primerde $360\angle 30^\circ\text{ V}$ ($A_1$), $360\angle -90^\circ\text{ V}$ ($B_1$), $360\angle 150^\circ\text{ V}$ ($C_1$); sekonderde $120\angle 30^\circ\text{ V}$ ($A_2$), $120\angle -90^\circ\text{ V}$ ($B_2$), $120\angle 150^\circ\text{ V}$ ($C_2$).
  - Eşdeğer $Y/Y$ faz gerilimleri:
    - Primer: $\dfrac{360}{\sqrt{3}}\angle 0^\circ\text{ V}$ ($A_1'$), $\dfrac{360}{\sqrt{3}}\angle -120^\circ\text{ V}$ ($B_1'$), $\dfrac{360}{\sqrt{3}}\angle +120^\circ\text{ V}$ ($C_1'$)
    - Sekonder: $\dfrac{120}{\sqrt{3}}\angle 0^\circ\text{ V}$ ($A_2'$), $\dfrac{120}{\sqrt{3}}\angle -120^\circ\text{ V}$ ($B_2'$), $\dfrac{120}{\sqrt{3}}\angle +120^\circ\text{ V}$ ($C_2'$)
- **Bir Faz Eşdeğer Devresi Parametreleri:**
  Her iki taraf $\Delta$ bağlı olduğundan tüm empedanslar $3$'e bölünür:
  - Primer seri empedans: $\dfrac{18.9}{3} = 6.3\ \Omega$, $\dfrac{j21.6}{3} = j7.2\ \Omega$
  - Mıknatıslanma kolu: $\dfrac{8.64\text{ k}\Omega}{3} = 2.88\ \text{k}\Omega$, $\dfrac{j6.84\text{ k}\Omega}{3} = j2.28\ \text{k}\Omega$
  - İdeal trafo katı ($A_1' / A_2'$): $\dfrac{360}{\sqrt{3}}\text{ V} \Big/ \dfrac{120}{\sqrt{3}}\text{ V}$, $a = 3$
  - Sekonder seri empedans: $\dfrac{2.1}{3} = 0.7\ \Omega$, $\dfrac{j2.4}{3} = j0.8\ \Omega$

> [!NOTE]
> **Önemli Not:** Hat geriliminin açısından $30^\circ$ çıkarılarak eşdeğer yıldız faz gerilimi açıları bulunur. Hat gerilimi açısının $30^\circ$'den başlatılmasının nedeni, $30^\circ$ çıkarılınca $A$ fazının $0^\circ$ referansı olarak kabul görmesini sağlamaktır. Her iki taraf da üçgen olduğu için empedanslar $3$'e bölünmüştür.

![Örnek 1b: Δ/Δ Sargı Düzeni, Eşdeğer Y/Y Gösterimi ve Bir Faz Eşdeğer Devresi](images/ucfaz_ornek1_dd_devre.jpg)

---

##### c) Y/Δ Bağlantısı

- **Giriş ve Çıkış Anma Hat Gerilimleri:**
  $$V_{1L} = \sqrt{3} \times 360 = 623.54\text{ V} \approx 624\text{ V}, \qquad V_{2L} = 120\text{ V}$$
- **Nominal Değerler:** **$2.16\text{ kVA}$, $624/120\text{ V}$, $Y/\Delta$ bağlantısı**.
- **Sargı Düzeni ve Eşdeğer $Y/Y$ Dönüşümü:**
  - Primer ($Y$): Faz gerilimleri $360\angle 0^\circ\text{ V}$, $360\angle -120^\circ\text{ V}$, $360\angle +120^\circ\text{ V}$ (hat gerilimleri $624\angle 30^\circ\text{ V}$, $624\angle -90^\circ\text{ V}$, $624\angle 150^\circ\text{ V}$).
  - Sekonder ($\Delta$): Sargı (hat) gerilimleri aynı bacak fazıyla eşleştiğinden $120\angle 0^\circ\text{ V}$, $120\angle -120^\circ\text{ V}$, $120\angle 120^\circ\text{ V}$ alınır. Sekonderde $\Delta \to Y$ dönüşümüyle eşdeğer faz gerilimlerinden $30^\circ$ çıkarılır:
    $$\tilde{V}_{2n,A} = \frac{120}{\sqrt{3}}\angle -30^\circ\text{ V}, \quad \tilde{V}_{2n,B} = \frac{120}{\sqrt{3}}\angle -150^\circ\text{ V}, \quad \tilde{V}_{2n,C} = \frac{120}{\sqrt{3}}\angle 90^\circ\text{ V}$$
- **Bir Faz Eşdeğer Devresi Parametreleri:**
  - Primer seri empedans ($Y$): $18.9\ \Omega$, $j21.6\ \Omega$
  - Mıknatıslanma kolu ($Y$): $8.64\ \text{k}\Omega$, $j6.84\ \text{k}\Omega$
  - İdeal trafo katı ($A_1 / A_2'$): $360\text{ V} \Big/ \dfrac{120}{\sqrt{3}}\text{ V}$, $a = \dfrac{360}{120/\sqrt{3}} = 3\sqrt{3} \approx 5.196$
  - Sekonder seri empedans ($\Delta \to Y$): $0.7\ \Omega$, $j0.8\ \Omega$
  - **Eşdeğer Devre Fazör İlişkileri:** Eşdeğer $Y/Y$ devresinde $\tilde{E}_{1n}$ açısı $0^\circ$, $\tilde{E}_{2n}$ açısı $-30^\circ$ olduğundan gerilim ve akım fazör bağıntıları:
    $$\tilde{E}_{1n} = a\,\tilde{E}_{2n}\angle 30^\circ, \qquad \tilde{I}_{PA} = \frac{1}{a}\,\tilde{I}_{2A}\angle 30^\circ$$

> [!NOTE]
> **Önemli Not:** Sekonder tarafın empedansları üçgen bağlı olduğu için $3$'e bölündü; primer taraf yıldız bağlı olduğu için aynı empedanslar korundu.

![Örnek 1c: Y/Δ Sargı Düzeni ve Eşdeğer Y/Y Gösterimi](images/ucfaz_ornek1_yd_sargi.png)

![Örnek 1c: Y/Δ Bir Faz Eşdeğer Devresi](images/ucfaz_ornek1_yd_devre.jpg)

---

##### d) Δ/Y Bağlantısı

- **Giriş ve Çıkış Anma Hat Gerilimleri:**
  $$V_{1L} = 360\text{ V}, \qquad V_{2L} = \sqrt{3} \times 120 = 207.85\text{ V} \approx 208\text{ V}$$
- **Nominal Değerler:** **$2.16\text{ kVA}$, $360/208\text{ V}$, $\Delta/Y$ bağlantısı**.
- **Sargı Düzeni ve Eşdeğer $Y/Y$ Dönüşümü:**
  - Primer ($\Delta$): Sargı (hat) gerilimleri $360\angle 0^\circ\text{ V}$, $360\angle -120^\circ\text{ V}$, $360\angle 120^\circ\text{ V}$. Primerde $\Delta \to Y$ dönüşümüyle eşdeğer faz gerilimlerinden $30^\circ$ çıkarılır:
    $$\tilde{V}_{1n,A} = \frac{360}{\sqrt{3}}\angle -30^\circ\text{ V}, \quad \tilde{V}_{1n,B} = \frac{360}{\sqrt{3}}\angle -150^\circ\text{ V}, \quad \tilde{V}_{1n,C} = \frac{360}{\sqrt{3}}\angle 90^\circ\text{ V}$$
  - Sekonder ($Y$): Faz gerilimleri $120\angle 0^\circ\text{ V}$, $120\angle -120^\circ\text{ V}$, $120\angle 120^\circ\text{ V}$ (hat gerilimleri $208\angle 30^\circ\text{ V}$, $208\angle -90^\circ\text{ V}$, $208\angle 150^\circ\text{ V}$).
- **Bir Faz Eşdeğer Devresi Parametreleri:**
  - Primer seri empedans ($\Delta \to Y$): $6.3\ \Omega$, $j7.2\ \Omega$
  - Mıknatıslanma kolu ($\Delta \to Y$): $2.88\ \text{k}\Omega$, $j2.28\ \text{k}\Omega$
  - İdeal trafo katı ($A_1' / A_2$): $\dfrac{360}{\sqrt{3}}\text{ V} \Big/ 120\text{ V}$, $a = \dfrac{360/\sqrt{3}}{120} = \sqrt{3} \approx 1.732$
  - Sekonder seri empedans ($Y$): $2.1\ \Omega$, $j2.4\ \Omega$
  - **Eşdeğer Devre Fazör İlişkileri:** Eşdeğer $Y/Y$ devresinde $\tilde{E}_{1n}$ açısı $-30^\circ$, $\tilde{E}_{2n}$ açısı $0^\circ$ olduğundan gerilim ve akım fazör bağıntıları:
    $$\tilde{E}_{1n} = a\,\tilde{E}_{2n}\angle -30^\circ, \qquad \tilde{I}_{PA} = \frac{1}{a}\,\tilde{I}_{2A}\angle -30^\circ$$

> [!NOTE]
> **Önemli Not:** Primer tarafın empedansları üçgen bağlı olduğu için $3$'e bölündü; sekonder taraf yıldız bağlı olduğu için aynı empedanslar korundu.

![Örnek 1d: Δ/Y Sargı Düzeni ve Eşdeğer Y/Y Gösterimi](images/ucfaz_ornek1_dy_sargi.png)

![Örnek 1d: Δ/Y Bir Faz Eşdeğer Devresi](images/ucfaz_ornek1_dy_devre.jpg)

> [!NOTE]
> **Faz Açısı Gösterim Notu:** Genel hat referansı tanımında $Y/\Delta$ için $+30^\circ$ (sekonder ileride), $\Delta/Y$ için $-30^\circ$ (sekonder geride) ifadesi kullanılırken; Örnek 1c ve 1d'de aynı manyetik bacaktaki primer ve sekonder *sargı gerilimleri* $0^\circ$ eş fazlı seçilmiştir. Bu seçimde eşdeğer $Y/Y$ devresine geçildiğinde $Y/\Delta$ bağlantıda $\tilde{E}_{2n}$ açısı $-30^\circ$ ($\tilde{E}_{1n} = a\tilde{E}_{2n}\angle 30^\circ$), $\Delta/Y$ bağlantıda ise $\tilde{E}_{1n}$ açısı $-30^\circ$ ($\tilde{E}_{1n} = a\tilde{E}_{2n}\angle -30^\circ$) elde edilir.

---

#### 📌 Uygulama Örneği 2: Gerilim Yükseltici Y/Δ Transformatörün Analizi

**Verilenler:**
Her biri $12\text{ kVA}$, $120/240\text{ V}$, $50\text{ Hz}$ değerlerinde üç adet tek fazlı transformatör, **gerilim yükseltici Yıldız/Üçgen ($Y/\Delta$)** üç fazlı transformatör oluşturacak şekilde bağlanmıştır. Her bir transformatörün parametreleri:
$$R_H = 133.5\ \text{m}\Omega, \quad X_H = 201\ \text{m}\Omega, \quad R_L = 39.5\ \text{m}\Omega, \quad X_L = 61.5\ \text{m}\Omega, \quad R_{cL} = 240\ \Omega, \quad X_{ML} = 290\ \Omega$$

**İstenenler:**
1. Üç fazlı transformatörün anma gerilimini, akımını ve görünür gücünü bulunuz.
2. Eşdeğer $Y/Y$ bağlantı için gerilim ve akımları hesaplayınız.
3. 3 fazlı transformatörün bir faz eşdeğer devresini oluşturunuz.

**Basit Çözüm:**

* **1)** $S_{3\phi} = 3 \times 12 = \mathbf{36\text{ kVA}}$; Primer ($Y$): $V_{1\phi} = 120\text{ V},\; V_{1L} = \mathbf{208\text{ V}},\; I_{1\phi} = I_{1L} = \mathbf{100\text{ A}}$; Sekonder ($\Delta$): $V_{2\phi} = V_{2L} = \mathbf{240\text{ V}},\; I_{2\phi} = 50\text{ A},\; I_{2L} = \mathbf{86.6\text{ A}}$
* **2)** Eşdeğer $Y/Y$ sekonderi: $V_{2\phi\text{ (eşd)}} = \dfrac{240}{\sqrt{3}} = \mathbf{138.564\text{ V}}$, $\;I_{2\phi\text{ (eşd)}} = \mathbf{86.6\text{ A}}$ *(hat değerleri değişmez)*
* **3)** Primer ($Y$): $39.5 + j61.5\text{ m}\Omega$, $R_{cL} = 240\ \Omega$, $jX_{ML} = j290\ \Omega$; Sekonder ($\Delta \to Y$): $\dfrac{133.5}{3} = \mathbf{44.5\text{ m}\Omega}$, $\;\dfrac{j201}{3} = \mathbf{j67\text{ m}\Omega}$

**Çözüm:**

1. **Toplam Görünür Güç ve Gerçek $Y/\Delta$ Büyüklükleri:**
   - Toplam üç fazlı görünür güç:
     $$S_{3\phi} = 3 S_\phi = 3 \times 12\text{ kVA} = 36\text{ kVA}$$
   - Primer (Alçak Gerilim, $120\text{ V}$, Yıldız $Y$):
     $$V_{1\phi} = 120\text{ V}, \qquad V_{1L} = \sqrt{3} \times 120 \approx 208\text{ V}$$
     $$I_{1\phi} = \frac{12000}{120} = 100\text{ A}, \qquad I_{1L} = I_{1\phi} = 100\text{ A}$$
   - Sekonder (Yüksek Gerilim, $240\text{ V}$, Üçgen $\Delta$):
     $$V_{2\phi} = V_{2L} = 240\text{ V}$$
     $$I_{2\phi} = \frac{12000}{240} = 50\text{ A}, \qquad I_{2L} = \sqrt{3} \times 50 = 86.6\text{ A}$$

2. **Eşdeğer $Y/Y$ Bağlantı İçin Gerilim ve Akımlar:**
   - Sekonder taraf $\Delta \to Y$ dönüşümüne tabi tutulur; hat büyüklükleri sabit kalır:
     $$V_{2\phi\text{ (eşd)}} = \frac{240}{\sqrt{3}} = 138.564\text{ V}, \qquad I_{2\phi\text{ (eşd)}} = I_{2L} = 86.6\text{ A}$$

| Parametre | Gerçek $Y/\Delta$: Primer | Gerçek $Y/\Delta$: Sekonder | Eşdeğer $Y/Y$: Primer | Eşdeğer $Y/Y$: Sekonder |
| :--- | :--- | :--- | :--- | :--- |
| **Faz Gerilimi** | $120\text{ V}$ | $240\text{ V}$ | $120\text{ V}$ | $138.564\text{ V}$ |
| **Hat Gerilimi** | $208\text{ V}$ | $240\text{ V}$ | $208\text{ V}$ | $240\text{ V}$ |
| **Faz Akımı** | $100\text{ A}$ | $50\text{ A}$ | $100\text{ A}$ | $86.6\text{ A}$ |
| **Hat Akımı** | $100\text{ A}$ | $86.6\text{ A}$ | $100\text{ A}$ | $86.6\text{ A}$ |

> [!IMPORTANT]
> **Önemli Not:** Dönüşüm yaptıktan sonra da **hat gerilimleri ve hat akımları değişmez, aynı kalır** ($V_{1L}=208\text{ V}$, $V_{2L}=240\text{ V}$, $I_{1L}=100\text{ A}$, $I_{2L}=86.6\text{ A}$). Ancak eşdeğer $Y/Y$ durumunda sekonder **faz gerilimi ve faz akımı** sargı bağlantısına göre değişir ($240\text{ V} \to 138.564\text{ V}$ ve $50\text{ A} \to 86.6\text{ A}$).

3. **Bir Faz Eşdeğer Devre Parametreleri:**
   - **Primer taraf ($Y$, alçak gerilim tarafı $L$):** Yıldız bağlı olduğu için empedanslar **aynen kalır**:
     $$R_1 = R_L = 39.5\ \text{m}\Omega, \qquad jX_1 = jX_L = j61.5\ \text{m}\Omega$$
     $$R_{cL} = 240\ \Omega, \qquad jX_{ML} = j290\ \Omega$$
   - **Sekonder taraf ($\Delta \to Y$, yüksek gerilim tarafı $H$):** Üçgen bağlı olduğu için yüksek gerilim tarafını gösteren kısımda empedanslar **$3$'e bölünür**:
     $$R_2' = \frac{R_H}{3} = \frac{133.5\ \text{m}\Omega}{3} = 44.5\ \text{m}\Omega, \qquad jX_2' = \frac{jX_H}{3} = \frac{j201\ \text{m}\Omega}{3} = j67\ \text{m}\Omega$$
   - **İdeal Trafo Katı:** Primer tarafında $\tilde{E}_{1n}$ ($120\text{ V}$ mertebesinde), sekonder tarafında $\tilde{E}_{2n}$ ($138.564\text{ V}$ mertebesinde) olacak şekilde $\tilde{I}_{1A}$, $\tilde{I}_{PA}$, $\tilde{I}_{2A}$ akımları ve çıkışta $\hat{Z}_{L\phi}$ yük empedansı ile $\tilde{V}_{2n}$ gerilimi yer alır.

![Örnek 2: Gerilim Yükseltici Y/Δ Üç Fazlı Transformatörün Bir Faz Eşdeğer Devresi](images/ucfaz_ornek2_esdeger_devre.png)

---

## Bölüm 7: Ölçüm Transformatörleri ve Doğru Akım (DC) Makinalarına Giriş

---

### 7.1 Ölçüm Transformatörleri

Ölçüm transformatörleri (ölçü trafoları), bir güç sistemindeki yüksek gerilim ve akımların standart, düşük ölçme aralıklı voltmetreler ve ampermetreler ile güvenli biçimde ölçülmesi ve izlenmesi amacıyla tasarlanır. Primer ve sekonder sargıları arasında elektriksel (galvanik) yalıtım bulunması, ölçüm ve koruma işlemleri yapılırken gerekli işletme emniyetini sağlar. Ölçüm transformatörleri temel olarak **gerilim transformatörleri** ve **akım transformatörleri** olmak üzere iki sınıfa ayrılır.

#### 7.1.1 Gerilim Transformatörleri (GT)

Gerilim transformatörleri, iletim hatlarında gerilimin izlenmesi veya ölçülmesi ve ölçü aletlerinin yüksek gerilim hattından elektriksel olarak izole edilmesi amacıyla kullanılan **yüksek hassasiyetli** transformatörlerdir:

* **Dönüştürme Oranı ve Faz Uyumu:** Primer geriliminin sekonder gerilimine oranı sabit olarak bilinir ve sekondere bağlı yük ile çok az değişir. Sekonder gerilimi, primer gerilimi ile tam olarak aynı fazda kabul edilebilir.
* **Bağlantı Şekli ve Anma Değerleri:** Primer sargı, ölçülecek iletim hattına **paralel** olarak bağlanır. Sekonder gerilimin anma değeri genellikle **$115\text{ V}$** veya **$120\text{ V}$**'tur ve primerin anma gerilim değerine ($14.4\text{ kV}$, $69\text{ kV}$ vb.) bağlı değildir. Bu standart gerilim seviyesi, standart ölçü aletlerinin ($0\text{–}150\text{ V}$ veya $0\text{–}115\text{ V}$ voltmetreler) ve koruma rölelerinin doğrudan sekonder uçlarına bağlanmasını sağlar.
* **Yalıtım ve Faz Gerilimi Ölçümü:** Yapıları klasik transformatörlere benzer; ancak primer ile sekonder arasındaki yalıtım, yüksek gerilim hattı gerilimine dayanacak düzeyde olmalıdır. Yüksek gerilim hatlarına bağlanan gerilim transformatörleri **hat-nötr faz gerilimini** ölçer. Primer sargının bir ucu toprağa bağlı olduğundan, faz geriliminin ölçülmesi iki yerine **bir adet porselen izolatör (tek buşing)** kullanılarak gerçekleştirilir (örneğin $242\text{ kV}$ tek buşing gerilim transformatörü). Primer ucu izolatörün en üstünden hatta bağlanır, diğer ucu ise topraklanır.

![242 kV Tek Buşing Gerilim Transformatörü](images/olcum_gerilim_trafosu_busing.png)

> [!IMPORTANT]
> **Sekonder Topraklama Zorunluluğu (Yayılmış Kapasitans Etkisi):** Gerilim transformatöründe sekonder sargı primerden yalıtılmış gibi görünmesine rağmen, iki sargı arasında **yayılmış kapasitans ($C$)** bulunur. Bu kapasitans üzerinden sekonder sargı ile toprak arasında çok yüksek bir gerilim indüklenebilir. Ölümcül elektrik şoku tehlikesini önlemek amacıyla sekonder sargının bir ucu **mutlaka topraklanmalıdır**. Böylece sekonder sargı ile toprak arasındaki en yüksek gerilim **$115\text{ V}$** seviyesine sınırlandırılmış olur.

![Gerilim Transformatörü Bağlantı ve Yayılmış Kapasitans Şeması](images/olcum_gerilim_trafosu_sema.jpg)

#### 7.1.2 Akım Transformatörleri (AT)

Akım transformatörleri, iletim hattındaki yüksek akımların ölçülmesi/izlenmesi ve sekondere bağlanan ölçü aletleri ile koruma rölelerinin yüksek gerilim hattından izole edilmesi için kullanılır:

* **Hassasiyet ve Faz Açısı:** Yüksek hassasiyetli transformatörlerdir. Primer-sekonder akım oranı yük ile çok az değişir. Primer ve sekonder akımları arasındaki faz açısı çok küçüktür (genellikle **$1^\circ$**'den küçüktür). Bu yüksek hassasiyetli akım oranı ve küçük faz açısı değerleri, **uyartım akımının çok düşük tutulmasıyla** elde edilir.
* **Bağlantı Şekli ve Anma Değerleri:** Akım transformatörünün primer sargısı iletim hattı ile **seri** olarak bağlanır. Sekonder akımı ($I_2$), primer akımının ($I_1$) anma değerine bağlı olmaksızın genellikle **$5\text{ A}$** seviyesindedir ve sekondere $0\text{–}5\text{ A}$ aralığında standart bir ampermetre bağlanır.

![Akım Transformatörü Seri Bağlantı ve Topraklama Şeması](images/olcum_akim_trafosu_sema.jpg)

* **Güç ve Güvenlik:** Ölçme ve sistem koruması için kullanıldıklarından güçleri küçüktür. Yüksek gerilim iletim hatlarında ($220\text{ kV}$ yağ soğutmalı akım trafosu, $400\text{ kV}$ akım trafosu vb.) güvenlik nedeniyle muhakkak kullanılmalıdır. Akım transformatörünün çalışabileceği maksimum gerilim değeri etiketinde belirtilir.
* **Topraklama:** Gerilim transformatöründeki aynı sebepten (primer-sekonder arası yayılmış kapasitans $C$ nedeniyle sekonder-toprak arasında yüksek gerilim birikmesi riski), akım transformatörünün de **sekonder sargısının bir ucu mutlaka topraklanmalıdır**.

![220 kV Yağ Soğutmalı Yüksek Gerilim Akım Trafosu](images/olcum_akim_trafosu_220kv.png)

![400 kV Yüksek Gerilim Akım Trafosu](images/olcum_akim_trafosu_400kv.png)

> [!CAUTION]
> **Akım Trafosunun Sekonder Uçlarını Açık Devre Yapma Tehlikesi:** Akım trafosu devrede ve primerinden akım geçerken sekonder uçlarını **açık devre yapmak son derece tehlikelidir**. Sekonder açık bırakıldığında primer akımını dengeleyecek karşı manyetomotor kuvvet (MMK) oluşmaz; primer akımının tamamı uyartım akımı gibi davranarak nüveyi şiddetli biçimde **manyetik doyuma** sokar. Manyetik akı yarım periyot boyunca doyum değerinde sabit kalıp yalnızca primer akımının sıfır geçişlerinde çok kısa bir anda ters yöne sıçrar. Bu ani akı değişimi ($d\phi/dt$), sekonder uçlarında **$\pm 2000\text{ V}$** mertebesinde çok yüksek gerilim pikleri üretir; bu durum yalıtımı delebilir, ark oluşturabilir ve ölümcül elektrik çarpmasına yol açabilir.

![Akım Trafosu Sekonder Açık Devre Doyumu ve ±2000 V Gerilim Pikleri](images/olcum_akim_trafosu_acik_devre_pik.png)

* **Toroidal Akım Trafosu:** Hat akımı **$100\text{ A}$**'i geçtiği zaman bazen toroidal (halka) akım trafoları kullanılır. Transformatör nüvesi içi boş daire şeklinde şerit saclardan yapılır. Sekonder sargı bu halka nüve üzerine sarılır; primer ise genellikle nüvenin içinden geçen tek bir ana iletkenden ($I_p$) oluşur.

![Toroidal (Halka) Akım Trafosu Yapısı ve Devre Sembolü](images/olcum_toroidal_akim_trafosu.jpg)

#### 7.1.3 Ölçü Transformatörlerinin Devreye Bağlanması

Bir güç hattında ($14.4\text{ kV}$) gerilim, akım, güç ($\text{kW}$, $\text{kVAR}$) ve güç katsayısı ($\cos\varphi$) ölçümleri yapılırken yüksek hat gerilimi bir gerilim transformatörü ($14400\text{ V}/115\text{ V}$) ile, yüksek hat akımı ($I_1$) ise bir akım transformatörü ($100\text{ A}/5\text{ A}$) ile düşürülür:

* Voltmetre ($0\text{–}115\text{ V}$) ve elektrik sayacının (veya güç ölçerin) **gerilim bobini ($V$)**, gerilim transformatörünün sekonder uçlarına **paralel** bağlanır.
* Ampermetre ($0\text{–}5\text{ A}$) ve elektrik sayacının **akım bobini ($I$)**, akım transformatörünün sekonder uçlarına **seri** olarak bağlanır.

![Ölçü Transformatörlerinin Yüksek Gerilim İletim Hattına Bağlanması](images/olcum_trafolari_devre_baglantisi.jpg)

```mermaid
flowchart LR
    Hat["İletim Hattı (14.4 kV / I₁)"] -->|"Hatta Seri"| AT["Akım Trafosu (100 A / 5 A)"]
    AT -->|"Hat Devamı"| Yuk["Yük"]
    Hat -.->|"Hatta Paralel"| GT["Gerilim Trafosu (14400 V / 115 V)"]
    GT -->|"Sekonder (Bir Ucu Topraklı)"| VB["Voltmetre (0–115 V) ve Sayacın V Bobini (Paralel)"]
    AT -->|"Sekonder (Bir Ucu Topraklı, I₂)"| AB["Ampermetre (0–5 A) ve Sayacın I Bobini (Seri)"]
```

<!-- LMS_EXTRA_START: Bölüm 7.1 Ek Not ve Örnek — Kısa Devre Anahtarı ve 100:1 GT / 80:5 AT Uygulaması -->

> [!EXTRA]
> **Ampermetre Kısa Devre Anahtarı ve Uygulama Örneği:** Bu güvenlik notu ile aşağıdaki sayısal uygulama örneği LMS sunumlarında yer almamaktadır; Telegram ders arşivinden derlenmiştir. Yüksek gerilimli hatlarda akım trafosuna bağlı ampermetre veya akım ölçer sökülürken ya da bakıma alınırken sekonderin asla açık kalmaması için ampermetreye paralel bir **kısa devre anahtarı (shorting switch)** bağlanır.

#### 📌 Uygulama Örneği: Ölçüm Transformatörleri ile Hat Akımı, Gerilimi ve Gücü Hesabı (LMS Dışı • Telegram)

**Soru:** $100:1$ gerilim transformatörü (GT) ve $80:5$ akım transformatörü (AT) içeren bir uygulamada ampermetre $4\text{ A}$, voltmetre $110\text{ V}$ ve vatmetre $352\text{ W}$ değerlerini gösterdiğine göre;
* **a)** Hat akımını,
* **b)** Hat gerilimini,
* **c)** İletim hattındaki gücü hesaplayınız.

![100:1 GT ve 80:5 AT İletim Hattı Ölçüm Uygulaması Şeması (LMS Dışı • Telegram)](images/b7_olcum_trafo_ornek_devre.svg)

**Basit Çözüm:**

* **a)** $I_{\text{hat}} = 4 \times \dfrac{80}{5} = \mathbf{64\text{ A}}$
* **b)** $V_{\text{hat}} = 110 \times 100 = \mathbf{11\text{ kV}}$
* **c)** $P_{\text{hat}} = 352 \times 100 \times 16 = \mathbf{563.2\text{ kW}}$

**Çözüm:**

Dönüştürme oranları $a_{\text{GT}} = 100$ ve $a_{\text{AT}} = \dfrac{80}{5} = 16$'dır.

- **a) Hat akımı:**
  $$I_{\text{hat}} = I_A \times a_{\text{AT}} = 4 \times \frac{80}{5} = \mathbf{64\text{ A}}$$
- **b) Hat gerilimi:**
  $$V_{\text{hat}} = V_V \times a_{\text{GT}} = 110 \times 100 = \mathbf{11\,000\text{ V}} = \mathbf{11\text{ kV}}$$
- **c) İletim hattındaki güç:**
  $$P_{\text{hat}} = P_W \times a_{\text{GT}} \times a_{\text{AT}} = 352 \times 100 \times 16 = \mathbf{563\,200\text{ W}} = \mathbf{563.2\text{ kW}}$$

<!-- LMS_EXTRA_END: Bölüm 7.1 Ek Not ve Örnek Bitti → 7.2 (LMS) devam eder -->

---

### 7.2 Doğru Akım (DC) Makinalarına Giriş ve Yapısal Parçalar

DC güç sistemleri modern güç dağıtım uygulamalarında yaygın olmamasına karşın; DC motorlar otomobillerde, taşınabilir elektronik cihazlarda ve hassas hız kontrolü gerektiren endüstriyel uygulamalarda yaygın olarak kullanılmaktadır.

* **Temel Avantaj:** Geniş bir hız aralığında hız kontrollerinin kolayca sağlanabilmesidir. DC generatörlerin günümüzdeki kullanımı ise oldukça azdır.
* **İç Çalışma Prensibi:** Çoğu DC makine çalışma fiziği bakımından AC makineye benzer; çünkü kendi içlerinde (endüvi sargılarında) **alternatif (AC) gerilimlere ve akımlara** sahiptirler. Makine uçlarında DC gerilim/akım elde edilmesinin sebebi, uçlarda AC gerilimleri mekanik olarak DC gerilimlere dönüştüren **kolektör (komütatör)** mekanizmasının bulunmasıdır.

#### Doğru Akım Makinesinin Temel Yapısal Parçaları

![Doğru Akım (DC) Makinesinin Temel Yapısal Parçaları (Kesit Görünümü)](images/dc_makine_yapi_kesit.jpg)

1. **Dönen Kısım (Rotor veya Endüvi):** Dönüş hareketi yapan, motor çalışmasında mekanik enerjinin alındığı, dinamo çalışmasında mekanik enerjinin verildiği kısımdır. Üzerinde **kolektör**, preslenmiş **sac paket** (oyuklu/oluklu nüve), **mil**, **bayrakçık** ve oyuklara yerleştirilmiş emaye yalıtkanlı iletken sargılar bulunur. İletkenlerden akım geçtiğinde makine motor olarak döner; manyetik alan içindeki endüvi dışarıdan döndürülürse DC gerilim üretir (dinamo görevi).

![DC Makine Endüvisi (Rotor) Fotoğrafı ve İç Yapısı](images/dc_enduvi_yapisi.jpg)

2. **Duran Kısım (Stator veya Endüktör):** Ana manyetik alanı oluşturan kutupları ve gövdeyi içerir.
3. **Yataklar:** Rotor milini taşır ve sürtünmeyi en aza indirerek dönüşü sağlar.
4. **Kapaklar:** Gövdeyi iki yandan kapatır ve yatakları eksenel olarak hizalar.
5. **Fırça ve Kolektör (Komütatör):** Kolektör, endüvi mili üzerinde bulunan ve birbirinden yalıtılmış **bakır dilimlerden** oluşur. Endüvi iletkenleri bu dilimlere lehimlenerek ya da presle bağlanır. Sabit **fırçalar**, bir **baskı yayı** kuvvetiyle dönen kolektör dilimlerine temas ederek dış devre ile elektriksel bağlantıyı kurar.

![Kolektör (Komütatör) Dilimleri ve İletkenlerin Bağlantısı](images/dc_kolektor_yapisi.jpg)

![Karbon Fırçalar ve Baskı Yayı](images/dc_fircalar_baski_yayi.jpg)

---

### 7.3 En Basit DC Makinenin Çalışma Prensibi

En basit DC makine, sabit bir $o\text{-}o'$ ekseni etrafında $\omega_m$ açısal hızıyla dönen tek bir iletken tel çerçeveden ($a\text{-}b\text{-}c\text{-}d$) ve manyetik alanı sağlayan sabit mıknatısın (statorun) $N$ ile $S$ kutuplarından oluşur.

![En Basit Tek Çerçeveli DC Makinenin 3 Boyutlu Modeli](images/dc_en_basit_makine_3d.jpg)

* **Sabit Hava Aralığı ve Akı Yoğunluğu:** Rotor, ferromanyetik bir stator nüvesinin içine yerleştirilir. Kavisli kutup yüzeyleri ile silindirik rotor nüvesi arasında sabit genişlikte bir hava aralığı oluşturulur. Havanın manyetik relüktansı ferromanyetik nüveninkinden çok daha yüksek olduğu için manyetik akı hava aralığı üzerindeki en kısa (radyal) yolu izler. Sonuç olarak manyetik akı, kutup yüzeylerinin altında her noktada rotora diktir; hava aralığı genişliği ve relüktans sabit olduğundan kutup yüzeyleri altında manyetik akı yoğunluğu **$B$ sabittir**.

![Kavisli Kutup Yüzeyleri, Sabit Hava Aralığı ve Radyal Akı Dağılımı](images/dc_hava_araligi_aki.jpg)

#### 7.3.1 Dönen Bir Çerçevede İndüklenen Gerilim

Rotor döndürüldüğünde, çerçevenin her bir kenarında hareket gerilimi indüklenir:

$$e_{\text{ind}} = (\mathbf{v} \times \mathbf{B}) \cdot \mathbf{l}$$

Çerçevenin dört kenarı ($ab$, $bc$, $cd$, $da$) incelendiğinde:
1. **$ab$ kenarı:** İletkenin hızı dönüş doğrultusuna teğettir. Kutup yüzeyleri altında $\mathbf{v}$ hızı $\mathbf{B}$ alanına diktir ve $\mathbf{v} \times \mathbf{B}$ vektörü sayfadan içeri doğrudur:
   $$e_{ba} = (\mathbf{v} \times \mathbf{B}) \cdot \mathbf{l} = \begin{cases} vBl & \text{kutup yüzeyleri altında (sayfadan içeri)} \\ 0 & \text{kutup yüzeyleri ötesinde} \end{cases}$$
2. **$bc$ kenarı:** $\mathbf{v} \times \mathbf{B}$ vektörü iletken uzunluğu $\mathbf{l}$'ye diktir; dolayısıyla $e_{cb} = 0$.
3. **$cd$ kenarı:** Kutup yüzeyleri altında $\mathbf{v} \perp \mathbf{B}$ ve $\mathbf{v} \times \mathbf{B}$ sayfadan dışarı doğrudur:
   $$e_{dc} = (\mathbf{v} \times \mathbf{B}) \cdot \mathbf{l} = \begin{cases} vBl & \text{kutup yüzeyleri altında (sayfadan dışarı)} \\ 0 & \text{kutup yüzeyleri ötesinde} \end{cases}$$
4. **$da$ kenarı:** $\mathbf{v} \times \mathbf{B}$ vektörü $\mathbf{l}$ uzunluğuna dik olduğundan $e_{ad} = 0$.

Çerçevede indüklenen toplam gerilim dört kenarın toplamıdır:

$$e_{\text{tot}} = e_{ba} + e_{cb} + e_{dc} + e_{ad} = \begin{cases} 2vBl & \text{kutup yüzeyleri altında} \\ 0 & \text{kutup yüzeyleri ötesinde} \end{cases}$$

![Dönen Çerçeve Kenarlarında Hız ve Manyetik Alan Kesiti](images/dc_cerceve_gerilim_kesit.jpg)

Çerçeve $180^\circ$ döndüğünde $ab$ kenarı $S$ kutbundan $N$ kutbu altına geçer; gerilimin genliği değişmez fakat yönü tersine döner ($-2vBl$). Böylece çerçeve içinde alternatif (AC) karakterli bir gerilim dalga şekli oluşur.

![Tek Çerçevede İndüklenen AC Gerilim Dalga Şekli](images/dc_cerceve_ac_dalga.png)

Kenarların teğetsel hızı $v = r\omega$ ($r$: dönüş ekseninden kenara olan yarıçap) yerine yazıldığında:

$$e_{\text{tot}} = \begin{cases} 2r\omega Bl & \text{kutup yüzeyleri altında} \\ 0 & \text{kutup yüzeyleri ötesinde} \end{cases}$$

Rotor yüzey alanı $2\pi r l$ olan bir silindirdir. İki kutup bulunduğu için bir kutup altındaki rotor yüzey alanı $A_p \approx \pi r l$ (buradan $2rl = \frac{2}{\pi}A_p$) ve kutup başına toplam akı $\phi = A_p B$ olarak tanımlanırsa:

$$e_{\text{tot}} = \begin{cases} \dfrac{2}{\pi} A_p B \omega = \dfrac{2}{\pi} \phi \omega & \text{kutup yüzeyleri altında} \\ 0 & \text{kutup yüzeyleri ötesinde} \end{cases}$$

![Rotor Silindir Yüzey Alanı ve Kutup Alanı (Ap) Geometrisi](images/dc_rotor_kutup_alani.jpg)

> [!NOTE]
> **Gerçek Bir DC Makinede İndüklenen Gerilimin Bağlı Olduğu Faktörler:** Tek çerçeveli ideal modelden genelleyerek gerçek bir DC makinede üretilen (indüklenen) gerilim şu üç büyüklüğe bağlıdır: (1) Makine içerisindeki akı ($\phi$), (2) Makinenin dönüş hızı ($\omega$), (3) Makinenin imal ediliş şekli ile alakalı yapısal sabit ($K$).

#### 7.3.2 Dönen Bir Çerçeveden DC Gerilim Elde Edilmesi

Çerçevenin kendi üzerinde dönüşümlü olarak pozitif ve negatif sabit değerler (AC gerilim) oluşur. Bunu makine uçlarında tek yönlü (DC) bir gerilime dönüştürmek için çerçeve uçlarına **komütatör parçası (iki yarım dilim)** ve sabit **fırça devresi** ($M$, $M'$) eklenir. Çerçevedeki gerilimin yönü her $180^\circ$'de bir değiştiğinde komütatör dilimleri de fırçalar altından geçerek kontak bağlantılarını değiştirir; böylece çıkış gerilimi $e_{\text{out}}$ her zaman aynı polaritede (doğrultulmuş) kalır.

![Komütatör ve Fırça Düzeneğiyle Doğrultulmuş DC Çıkış Gerilimi](images/dc_komutator_dogrultma.jpg)

#### 7.3.3 Dönen Bir Çerçevede Moment İndüklenmesi

DC makineye bir akü ($V_B$) ve seri direnç ($R$) bağlanıp çerçeveden $i$ akımı geçirildiğinde, iletken parçalara etkiyen kuvvet ve moment:

$$\mathbf{F} = i(\mathbf{l} \times \mathbf{B}), \qquad \tau = r F \sin\theta$$

Burada $\theta$, $\mathbf{r}$ yarıçap vektörü ile $\mathbf{F}$ kuvveti arasındaki açıdır. Çerçeve kutup yüzeylerinin uzağında (nötr bölgede) iken $B = 0$ olduğundan indüklenen moment sıfırdır. Kutup yüzeyleri altındayken ($\theta = 90^\circ$):
* **$ab$ parçası:** $F_{ab} = ilB \implies \tau_{ab} = r(ilB)\sin 90^\circ = rilB$ (saat yönünün tersi, ccw).
* **$bc$ parçası:** $\mathbf{l} \parallel \mathbf{B} \implies F_{bc} = 0$, $\tau_{bc} = 0$.
* **$cd$ parçası:** $F_{cd} = ilB \implies \tau_{cd} = r(ilB)\sin 90^\circ = rilB$ (saat yönünün tersi, ccw).
* **$da$ parçası:** $\mathbf{l} \parallel \mathbf{B} \implies F_{da} = 0$, $\tau_{da} = 0$.

Toplam indüklenen moment, $A_p \cong \pi r l$ ve $\phi = A_p B$ bağıntıları kullanılarak:

$$\tau_{\text{ind}} = \tau_{ab} + \tau_{bc} + \tau_{cd} + \tau_{da} = \begin{cases} 2rilB = \dfrac{2}{\pi}\phi i & \text{kutup yüzeyleri altında} \\ 0 & \text{kutup yüzeyleri ötesinde} \end{cases}$$

Gerçek bir DC makinede indüklenen moment üç faktöre bağlıdır: (1) Makine içerisindeki akı ($\phi$), (2) Makine içindeki endüvi akımı ($i$), (3) Makinenin imal ediliş şekli ile alakalı sabit ($K$).

![Dönen Çerçevede Kuvvet ve Moment İndüklenmesi](images/dc_moment_induklenmesi.jpg)

---

### 7.4 Basit 4 Çerçeveli Bir DC Makinede Komütasyon

**Komütasyon**, DC makinenin rotorundaki AC gerilim ve akımların makine uçlarında DC gerilim ve akımlara dönüştürülmesi işlemidir. Basit bir 4 çerçeveli DC makinede, sabit hava aralığı oluşturan kavisli kutuplar arasında rotor oyuklarına gömülmüş 4 adet çerçeve ve 4 komütatör dilimi ($a, b, c, d$) yer alır. Her oyukta içteki iletken kenarı üslü olarak ($1', 2', 3', 4'$) gösterilir:
* Çerçeve 1: $a$ ve $b$ komütatör dilimleri arasına,
* Çerçeve 2: $b$ ve $c$ dilimleri arasına,
* Çerçeve 3: $c$ ve $d$ dilimleri arasına,
* Çerçeve 4: $d$ ve $a$ dilimleri arasına bağlanır.

Dönüş sürecindeki üç kritik açı incelenirse:

1. **$\omega t = 0^\circ$ Anı:** Çerçevelerin $1, 2, 3', 4'$ uçları $N$ kutbu altında ($e_{\text{ind}} = vBl$ sayfadan dışarı), $1', 2', 3, 4$ uçları ise $S$ kutbu altında ($e_{\text{ind}} = vBl$ sayfadan içeri) bulunur. Her bir kenarda $e$ gerilimi indüklendiğinde, $x$ ($+$) ve $y$ ($-$) fırçaları arasında her birinde 4 aktif iletken kenarı seri bağlı bulunan **iki paralel akım yolu** oluşur. Fırçalardaki toplam uç gerilimi:
   $$E = 4e \qquad (\omega t = 0^\circ)$$
   *Not:* Rotor akımı için iki veya daha fazla paralel yol bulunması, tüm komütasyon yöntemlerinde karşılaşılan temel bir özelliktir.

![4 Çerçeveli DC Makinede Komütasyon (ωt = 0°, E = 4e)](images/dc_4cerceve_komutasyon_0deg.jpg)

2. **$\omega t = 45^\circ$ Anı:** $1$ ve $3$ numaralı çerçeveler kutuplar arasındaki boşluğa (nötr bölgeye) girer ve üzerlerindeki gerilim **$0\text{ V}$** olur. Aynı anda fırçalar $a\text{-}b$ ve $c\text{-}d$ komütatör dilimlerini kısa devre eder; ancak $1$ ve $3$ çerçevelerinde gerilim sıfır olduğundan bu kısa devrenin sakıncası yoktur. Yalnızca $2$ ve $4$ çerçeveleri kutup yüzeyleri altında olduğundan toplam uç gerilimi:
   $$E = 2e \qquad (\omega t = 45^\circ)$$

![4 Çerçeveli DC Makinede Komütasyon (ωt = 45°, E = 2e)](images/dc_4cerceve_komutasyon_45deg.jpg)

3. **$\omega t = 90^\circ$ Anı:** $1', 2, 3, 4'$ uçları $N$ kutbu altına, $1, 2', 3', 4$ uçları $S$ kutbu altına geçer. $1$ ve $3$ çerçevelerindeki gerilimlerin yönü $\omega t = 0^\circ$ anına kıyasla ters çevrilmiş olsa da komütatör üzerinden fırçalarla yaptıkları bağlantı da terslendiği için uç geriliminin polaritesi aynı kalır:
   $$E = 4e \qquad (\omega t = 90^\circ)$$

* **Dalga Şekli ve Malzemeler:** 4 çerçeveli makinenin uç gerilimi tam sabit olmasa da ($2e$ ile $4e$ arasında dalgalansa da), tek çerçeveli makineye göre sabit DC seviyeye çok daha yakındır. Rotordaki çerçeve (dilim) sayısı artırıldıkça mükemmel bir düz DC gerilime yaklaşılır. Komütatör dilimleri genellikle **bakır çubuklardan**, fırçalar ise dilimler ve fırçalar arasındaki sürtünmeyi minimize etmek için **grafit içeren bir karışımdan** yapılır.

![4 Çerçeveli DC Makine Çıkış Gerilimi Dalga Şekli](images/dc_4cerceve_gerilim_dalgasi.jpg)

---

### 7.5 Gerçek DC Makinelerde Komütasyon Problemleri

#### 7.5.1 Problem 1: Endüvi Reaksiyonu

DC makineye harici bir yük bağlandığında endüvi (rotor) sargılarından yük akımı akar. Bu akım kendi manyetik alanını üreterek ana kutupların oluşturduğu orijinal manyetik alanı bozar. Yük arttıkça makinenin hava aralığı akısında ortaya çıkan bu bozulmaya **endüvi reaksiyonu** denir ve iki önemli soruna neden olur:

![Kutup Akısı ve Rotor Manyetik Alanının Etkileşimi](images/dc_enduvi_reaksiyonu_alanlar.jpg)

##### 1) Nötr Düzleminin Kayması
* **Manyetik Nötr Düzlemi:** Rotor iletkenlerinin hız vektörünün manyetik akı çizgilerine paralel olduğu (dolayısıyla bu düzlem üzerindeki iletkenlerde indüklenen gerilimin tam olarak sıfır olduğu) düzlemdir.
* Yüksüzken kutup akısı simetrik ve düzgündür; manyetik nötr düzlemi geometrik olarak dik eksendedir. Yük bağlandığında rotor manyetik alanı kutuplar altındaki orijinal alanla etkileşir: Kutupların bir bölgesinde iki manyetik alan birbirine eklenir, diğer bölgesinde birbirinden çıkarılır.
* Sonuçta net manyetik alan üniform olmaz ve nötr düzlemi kayar: **Generatörde dönüş yönünde**, **motorda ise dönüş yönünün tersi yönde** kayma gerçekleşir. Kayma miktarı makinenin yüküne bağlıdır.
* **Kıvılcım Oluşumu:** Komütatör, dilimler üzerindeki gerilim tam sıfır olduğu anda kısa devre yapmalıdır. Nötr düzlemi kaydığında dilimler sıfırdan farklı bir gerilim taşırken fırçalar tarafından kısa devre edilir; bu da **fırçalarda kıvılcım (ark) oluşmasına** ve komütatör aşınmasına yol açar.

![Endüvi Reaksiyonu Nedeniyle Nötr Düzleminin Kayması ve Ark Oluşumu](images/dc_notr_duzlemi_kaymasi.jpg)

##### 2) Akı Zayıflaması
* Çoğu elektrik makinesi manyetik **satürasyon (doyum)** noktasına yakın akı yoğunluğunda çalışır.
* Rotor MMK'sının kutup MMK'sına eklendiği kutup uçlarında, satürasyon nedeniyle akıda yalnızca küçük bir artış ($\Delta\phi_i$) meydana gelir. Buna karşılık iki MMK'nın birbirinden çıkarıldığı kutup uçlarında akıda çok daha büyük bir azalma ($\Delta\phi_d$) oluşur ($\Delta\phi_d > \Delta\phi_i$).
* Sonuç olarak kutup yüzeyi altındaki **toplam ortalama akı azalır**:
  * **Generatörlerde:** Akı zayıflaması, üretilen uç gerilimini düşürür.
  * **Motorlarda:** Akı zayıflaması motor hızının artmasına yol açar. Hız artışı mekanik yükü artırarak endüvi akımını ve dolayısıyla akı zayıflamasını daha da büyütebilir. Bazı **şönt DC motorlarda** bu durum devir sayısının nominal değerin çok üzerine çıkmasına (**ambale olmasına**) neden olur.

![Satürasyon Eğrisi Üzerinde Akı Zayıflaması (Δφi < Δφd)](images/dc_aki_zayiflamasi_egri.jpg)

#### 7.5.2 Problem 2: L·di/dt Gerilimleri (Endüktif Tepme)

Fırçaların kısa devre ettiği komütatör dilimlerinde meydana gelen bu olay **endüktif tepme** olarak da adlandırılır. Bir komütatör dilimi fırça altından geçip kısa devre edildiğinde, ilgili endüvi çerçevesinden akan akım çok kısa sürede yön değiştirmek (tersine dönmek) zorundadır.

![Komütasyon Sırasında Dilim Akımının Terslenmesi](images/dc_komutasyon_akim_terslenmesi.jpg)

* **Sayısal Analiz:** Fırçadaki toplam akımın $400\text{ A}$ olduğu bir makinede her paralel yoldaki akım $200\text{ A}$'dir. Komütasyon sırasında ilgili bobindeki akım $+200\text{ A}$'den $-200\text{ A}$'e (toplam $\Delta i = 400\text{ A}$) terslenir. Makine $800\text{ d/d}$ hızla dönüyor ve $50$ komütatör dilimine sahipse, bir dilimin fırça altından geçiş süresi:
  $$t = \frac{60}{50 \times 800} = 0.0015\text{ s}$$
* Kısa devre edilmiş çerçevede akımın değişim hızı:
  $$\frac{di}{dt} = \frac{400}{0.0015} \approx 266\,667\text{ A/s}$$
* Bu son derece yüksek $di/dt$ oranı nedeniyle, sargıdaki çok küçük bir kaçak endüktans $L$ bile çok büyük bir $L\,di/dt$ endüktif geriliminin indüklenmesine sebep olur. Endüktans akımın ideal doğrusal değişimini geciktirdiğinden, fırça komütasyon diliminin arka kenarından ayrılırken **fırçalarda kıvılcımlar (ark)** oluşur.

![İdeal Doğrusal ve Gerçek (L·di/dt Gecikmeli) Komütasyon Akım Değişimi](images/dc_ldi_dt_grafik.jpg)

---

### 7.6 Komütasyon Problemlerinin Çözüm Yöntemleri

Yük değiştikçe fırça konumunu mekanik olarak kaydırmak pratik değildir. Modern DC makinelerde bu problemler **ara kutuplar** ve **kompanzasyon sargıları** ile çözülür:

#### 1. Komütasyon Kutupları (Ara Kutuplar)
* **Yerleşim ve İşlev:** Ana kutupların arasına, doğrudan komütasyon altındaki (nötr eksendeki) iletkenlerin üzerine küçük kutuplar (ara kutuplar) yerleştirilir. Bu kutuplar komütasyondaki sargıda hem nötr düzlemi kaymasından hem de $L\,di/dt$ endüktif tepmesinden doğan gerilime **zıt yönde** bir gerilim indükleyerek komütasyondaki iletken gerilimini tamamen sıfırlar.
* **Bağlantı:** Ara kutup sargıları **rotor (endüvi) sargıları ile seri** bağlanır. Yük ve dolayısıyla rotor akımı arttıkça nötr düzlemi kayması ve $L\,di/dt$ etkileri büyür; seri bağlı ara kutupların akısı da aynı oranda artarak geniş bir yük aralığında iki etkiyi birbirini nötrleyecek biçimde dengeler.
* **Polarite Kuralı:**
  * **Generatörde:** Ara kutuplar, dönüş yönünde **bir sonraki** ana kutupla aynı polaritede olmalıdır.
  * **Motorda:** Ara kutuplar, dönüş yönünde **bir önceki** ana kutbun polaritesi ile aynı olmalıdır.
* **Avantaj ve Kısıtı:** Kıvılcım problemini düşük maliyetle ortadan kaldırırlar ve çok yaygındırlar. Ancak çok küçük oldukları için yalnızca komütasyon bölgesindeki birkaç iletkeni etkilerler; ana kutup yüzeyleri altındaki akı dağılımını değiştirmediklerinden **alan (akı) zayıflaması problemini çözmezler**.

![Komütasyon Kutuplarının (Ara Kutupların) Yerleşimi ve Bağlantısı](images/dc_ara_kutuplar.jpg)

#### 2. Kompanzasyon Sargıları
* **Yerleşim ve İşlev:** Büyük DC motorlarda alan zayıflaması çok ciddi bir sorun oluşturur. Bu nedenle **kompanzasyon sargıları**, rotor iletkenlerine paralel doğrultuda ana kutup yüzeylerinin içine açılan oyuklara yerleştirilir ve **rotor sargıları ile seri** bağlanır.

![Kompanzasyon Sargıları ile Rotor Akısının Dengelenmesi](images/dc_kompanzasyon_sargilari.jpg)

* **Çalışma İlkesi:** Yük değiştikçe kompanzasyon sargısındaki akım da rotor akımıyla aynı oranda değişir. Kompanzasyon sargılarının ürettiği MMK ($\mathcal{F}_{cw}$), rotor MMK'sına ($\mathcal{F}_R$) **eşit ve zıt yönlüdür**. Böylece net MMK:
  $$\mathcal{F}_{\text{net}} = \mathcal{F}_{\text{pole}} + \mathcal{F}_R + \mathcal{F}_{cw} = \mathcal{F}_{\text{pole}}$$
  şeklinde korunur; üç akının toplamı orijinal kutup akısına eşit kalır, nötr düzlemi yükle kaymaz ve **akı zayıflaması tamamen önlenir**.

![Kompanzasyon Sargısı ile Endüvi Reaksiyonu MMK İptali Grafiği](images/dc_kompanzasyon_mmk_grafik.jpg)

> [!WARNING]
> **Tasarım Kuralı ve Maliyet:** Kompanzasyon sargıları kutup yüzeyleri içine işlenerek yerleştirildiği için üretim maliyeti yüksektir (pahalıdır). Ayrıca kompanzasyon sargıları yalnızca endüvi reaksiyonunu (alan bozulmasını) giderir; komütasyon sırasındaki $L\,di/dt$ endüktif tepme gerilimlerini ortadan kaldırmak için kompanzasyon sargılı bir motorun **ayrıca ara kutuplara da sahip olması gerekir**.

![Ara Kutup ve Kompanzasyon Sargılı 6 Kutuplu DC Makine Statoru](images/dc_6kutuplu_stator_foto.jpg)

---

### 7.7 DC Makinelerde Güç Akışı ve 5 Kayıp Kategorisi

Bir motorda giriş elektrik gücünün tümü çıkış mekanik gücüne, bir generatörde ise giriş mekanik gücünün tümü çıkış elektrik gücüne dönüşmez. DC makinenin verimi:

$$\eta = \frac{P_{\text{out}}}{P_{\text{in}}} \cdot 100\% = \frac{P_{\text{in}} - P_{\text{kayıp}}}{P_{\text{in}}} \cdot 100\%$$

#### DC Makinelerde 5 Kayıp Kategorisi

1. **Elektrik veya Bakır Kayıpları ($P_{Cu}$ / $I^2 R$ Kayıpları):** Endüvi ve uyartım sargılarındaki omik direnç kayıplarıdır ($R_A$ ve $R_F$ dirençleri genellikle normal çalışma sıcaklığında ölçülür):
   $$P_A = I_A^2 R_A, \qquad P_F = I_F^2 R_F$$
2. **Fırça Kayıpları ($P_{BD}$):** Fırçalar ile kolektör arasındaki temas gerilim düşümünden kaynaklanan kayıptır:
   $$P_{BD} = V_{BD} I_A$$
   Fırçalar üzerindeki gerilim düşümü ($V_{BD}$) geniş bir endüvi akımı aralığında yaklaşık sabittir ve genellikle **$V_{BD} \approx 2\text{ V}$** kabul edilir.
3. **Demir (Çekirdek) Kayıpları ($P_{\text{core}}$):** Histerezis ve girdap (eddy) akımı kayıplarıdır. Manyetik akı yoğunluğunun karesi ($B^2$) ve dönüş hızının $1.5$'inci kuvveti ($n^{1.5}$) ile orantılıdır:
   $$P_{\text{core}} \propto B^2 \, n^{1.5}$$
4. **Mekanik Kayıplar ($P_{\text{mech}}$):** Mil yatağı sürtünme kayıpları ile makinenin hareketli parçaları ve gövde içindeki hava arasındaki rüzgâr (ventilasyon) kayıplarını kapsar. Dönüş hızının küpü ($n^3$) ile orantılı olarak değişir:
   $$P_{\text{mech}} \propto n^3$$
5. **Dağılma (Muhtelif / Stray) Kayıpları ($P_{\text{stray}}$):** İlk dört kategoride sınıflandırılamayan ve genellikle modellemedeki sapmalardan doğan kayıplardır. Çoğu makinede bu ekstra kayıplar **tam yükün $\%1$'i** olarak kabul edilir.

#### DC Motor Güç Akış Diyagramı

![DC Motor Güç Akış Diyagramı (Giriş, Kayıplar ve Mekanik Çıkış)](images/dc_motor_guc_akis_diyagrami.png)

Bir DC motorda $P_{\text{in}} = V_T I_L$ olarak verilen giriş elektrik gücünden önce elektriksel kayıplar olan **bakır kayıpları ($P_A + P_F$)** ve **fırça kayıpları ($P_{BD}$)** çıkarılır. Kalan güç, enerjinin elektrikten mekanik forma dönüştüğü **$P_{\text{conv}}$** değeridir:

$$P_{\text{conv}} = E_A I_A = \tau_{\text{ind}} \omega_m$$

Mekanik forma dönüşüm sonrasında sırasıyla **demir kayıpları ($P_{\text{core}}$)**, **mekanik kayıplar ($P_{\text{mech}}$)** ve **dağılma kayıpları ($P_{\text{stray}}$)** çıkarılır; kalan net mekanik güç motor milinden yüke aktarılır:

$$P_{\text{out}} = \tau_{\text{app}} \omega_m$$

```mermaid
flowchart LR
    Pin["P(in) = V(T) · I(L)"] -->|"Bakır ve Fırça Kayıpları Çıkarılır"| Pconv["P(conv) = E(A) · I(A) = τ(ind) · ω(m)"]
    Pin -.->|"Kayıp 1 ve 2"| Loss12["P(Cu) = I(A)²·R(A) + I(F)²·R(F)  ve  P(BD) = V(BD)·I(A)"]
    Pconv -->|"Demir, Mekanik ve Dağılma Kayıpları Çıkarılır"| Pout["P(out) = τ(yük) · ω(m)"]
    Pconv -.->|"Kayıp 3, 4 ve 5"| Loss345["P(demir) ∝ B²·n¹·⁵  |  P(mek) ∝ n³  |  P(dağılma) ≈ %1"]
```

---

## Bölüm 8: DA Motorlar ve Generatörler

### 8.1. DA Motorlara Giriş ve Temel Kavramlar

Doğru Akım (DA) makinaları elektromekanik enerji dönüşümü açısından çift yönlü çalışabilme özelliğine sahiptir; **aynı fiziksel makina motor ya da generatör olarak çalışabilir**. Bu bölümde DA motorların farklı yapıları, avantaj ve dezavantajları, eşdeğer devreleri, doğrusal olmayan mıknatıslanma analizleri, hız-moment karakteristikleri ve hız kontrol yöntemleri incelenmektedir.

#### DA Motorların Tercih Edilme Nedenleri ve Endüstriyel Konumu

- DA motorlar, **hızın geniş ölçüde değişmesinin gerektiği** uygulama alanlarında tarihsel olarak yaygın şekilde kullanılagelmiştir.
- Güç elektroniği doğrultucu-evirici devrelerin geniş ölçekli kullanımından önce dahi yarı iletken doğrultucu ve kıyıcı devreler aracılığıyla gerekli DA gücün oluşturulması ve DA motorların istenen hız kontrolünün sağlanması mümkün olmuştur.
- Günümüzde güç elektroniği ve sürücü sistemlerindeki gelişmeler nedeniyle, yarı iletken sürücü paketli **asenkron motorlar** birçok hız kontrol uygulaması için DA motorlara kıyasla tercih edilen bir seçenek hâline gelmiştir.
- Buna karşın **AA (Alternatif Akım) motor sürücüleri DA sürücülerden daha pahalıdır**; öte yandan **DA motorların kendileri de aynı güç değerleri için daha pahalıdır**.

> [!NOTE]
> Aksi belirtilmedikçe bir DA motoruna uygulanan **giriş (uç) geriliminin sabit olduğu** varsayılır. Bu temel kabul, motorların analizini ve farklı motor tipleri arasındaki karşılaştırmayı kolaylaştırır.

---

#### Hız Regülasyonu (Speed Regulation, SR)

DA motorlar birbirleriyle veya kendi çalışma noktalarıyla yalnızca verim açısından değil, **hız regülasyonu ($SR$)** üzerinden de karşılaştırılır (transformatörlerdeki gerilim regülasyonu kavramına benzer şekilde).

- **Açısal hız ($\omega$, $\text{rad/s}$) cinsinden Hız Regülasyonu:**
  $$SR = \frac{\omega_{nl} - \omega_{fl}}{\omega_{fl}} \times 100\%$$
- **Devir sayısı ($n$, $\text{d/d}$ veya $\text{dev/dak}$) cinsinden Hız Regülasyonu:**
  $$SR = \frac{n_{nl} - n_{fl}}{n_{fl}} \times 100\%$$

Burada alt indisler:
- $nl$ (*no-load*): Yüksüz (boşta) çalışma durumunu,
- $fl$ (*full-load*): Tam yük çalışma durumunu ifade eder.

> [!IMPORTANT]
> Hız regülasyonu, motorun **moment-hız karakteristik şeklinin kabaca bir ölçüsüdür**:
> - **Pozitif hız regülasyonu ($SR > 0$):** Motorun hızının artan yük ile **düşmesi** demektir ($\omega_{nl} > \omega_{fl}$).
> - **Negatif hız regülasyonu ($SR < 0$):** Motorun hızının artan yük ile **artması** demektir ($\omega_{nl} < \omega_{fl}$).

---

#### DA Motor Tipleri ve Uyartım Bağlantısına Göre Sınıflandırma

DA makinaları, **uyartım (kutup/alan) sargısının endüvi devresine bağlantı şekline göre** isimlendirilir. Beş ana tipte DA motor vardır:

1. **Serbest uyarmalı DA motor**
2. **Şönt DA motor**
3. **Kalıcı mıknatıslı DA motoru**
4. **Seri DA motoru**
5. **Kompunt DA motoru**

| Uyartım Yapısı / Bağlantı Şekli | Makina Tipi | Temel Bağlantı Açıklaması |
| :--- | :--- | :--- |
| Paralel bağlantı | **Paralel (Şönt) DA Makina** | Kutup (alan, uyartım) sargısı endüvi sargısıyla **paralel** bağlanmıştır. |
| Seri bağlantı | **Seri DA Makina** | Alan sargısı endüvi sargısına **seri** bağlanmıştır. |
| Karma bağlantı | **Kompunt DA Makina** | Makinada hem **seri sargı** hem de **paralel sargı** birlikte bulunur. |
| Harici (ayrı) besleme | **Serbest Uyarmalı DA Makina** | Alan sargısı endüvi sargısına bağlanmayıp **dışarıdan (harici)** ayrı bir kaynaktan beslenir. |
| Sabit mıknatıslı kutup | **Kalıcı Mıknatıslı DA Motor** | Kutup akısı uyartım sargısı yerine kalıcı mıknatıslar ile sağlanır. |

```mermaid
flowchart TD
    A["DA Motorlar (5 Ana Tip)"] --> B["Uyartım Sargılı Makinalar"]
    A --> C["Kalıcı Mıknatıslı DA Motoru"]
    B --> D["Harici Beslemeli: Serbest Uyarmalı DA Motor"]
    B --> E["Paralel Bağlı: Şönt DA Motor"]
    B --> F["Seri Bağlı: Seri DA Motoru"]
    B --> G["Seri + Paralel: Kompunt DA Motoru"]
```

---

### 8.2. Bir DA Motorun Eşdeğer Devresi, İç Gerilim ve İndüklenen Moment

#### Eşdeğer Devre Elemanları ve Basitleştirme

Bir DA motorunun tam ve basitleştirilmiş eşdeğer devreleri iki kısımdan oluşur: **Uyarma (alan) devresi** ve **endüvi devresi**.

- **Uyarma (Alan) Devresi ($F_1 - F_2$ uçları):**
  - $R_F$: Alan (uyarma) sargısının kendi iç direnci.
  - $L_F$: Alan sargısının endüktansı.
  - $R_{adj}$: Uyarma devresindeki akım miktarını kontrol etmek için kullanılan **harici değişken direnç (ayar reostası)**.
- **Endüvi Devresi ($A_1 - A_2$ uçları):**
  - $E_A$: Endüvi sargılarında indüklenen **iç gerilim (emk)**.
  - $R_A$: Endüvi devresi direnci (uygulamalarda fırça, kompanzasyon sargısı ve ara kutup dirençlerini de kapsayacak şekilde toplam direnç olarak alınabilir).
  - $I_A$: Endüvi akımı.
  - $V_{\text{brush}}$: Fırça temas gerilim düşümü.

> [!NOTE]
> **Basitleştirilmiş Eşdeğer Devre Kabulü:** Analizlerde uyarma sargısı direnci $R_F$ ile harici ayar direnci $R_{adj}$ tek bir değişken direnç ($R_F$ veya $R_F + R_{adj}$) altında bir araya getirilir ve fırça gerilim düşümü ($V_{\text{brush}}$) ihmal edilir.

![DA Motorun Tam ve Basitleştirilmiş Eşdeğer Devreleri](images/da_motor_esdeger_devre.png)

#### İç Gerilim ve İndüklenen Moment Denklemleri

$E_A$ gerilimi, manyetik alan içerisinde hareket eden endüvi iletkenlerinde indüklenen iç gerilimi (karşı emk) ifade eder. Uyartım akımı değiştikçe manyetik akı ($\phi$) da değişir; ancak bu değişim ferromanyetik doyma nedeniyle **doğrusal değildir**.

- **Makinada üretilen iç gerilim (emk):**
  $$E_A = K \phi \omega$$
  *(Hız devir/dakika $n$ cinsinden yazıldığında: $E_A = K' \phi n$)*
- **Makina tarafından oluşturulan indüklenmiş moment (elektromanyetik moment):**
  $$\tau_{ind} = K \phi I_A$$

Burada:
- $K$: Makinanın fiziksel ve sargı geometrisine bağlı makina sabiti,
- $\phi$: Kutup başına manyetik akı ($\text{Wb}$),
- $\omega$: Mekanik açısal hız ($\text{rad/s}$),
- $I_A$: Endüvi akımı ($\text{A}$).

#### Kararlı Durum ve Geçici Durum Dengesi

Motorun miline bağlı bir yük momenti ($\tau_{\text{yük}}$) düşünüldüğünde:
- **Kararlı durumda** indüklenen moment yük momentine eşittir:
  $$\tau_{ind} = \tau_{\text{yük}}$$
- Bu momentlerden herhangi birisinde ani bir değişim meydana gelirse bir **geçici durum** oluşur ve motor hızı yeni bir denge noktasına ulaşana kadar artar veya azalır.

---

### 8.3. Bir DA Makinanın Mıknatıslanma Eğrisi

Bir DA motor veya generatöründe üretilen iç gerilim $E_A = K \phi \omega$ bağıntısıyla verilir; yani $E_A$, makinadaki akı ($\phi$) ve dönme hızı ($\omega$) ile doğrudan orantılıdır.

- Uyarma akımı $I_F$, aşağıdaki **manyetomotor kuvveti (mmk)** üretir:
  $$\mathcal{F} = N_F I_F$$
- Bu mmk, makina çekirdeğinde ferromanyetik malzemenin kendi mıknatıslanma özelliğine (B-H / $\phi$-$\mathcal{F}$ eğrisine) uyumlu bir akı ($\phi$) oluşturur.
- Uyarma akımı ($I_F$) manyetomotor kuvvet ile, iç gerilim ($E_A$) ise sabit bir referans hızda ($\omega = \omega_0$ veya $n = n_0$ sabit) manyetik akı ile doğrudan orantılı olduğundan, **belirli bir $\omega_0$ hızı için $E_A$'ya karşı $I_F$ ($= V_F / R_F$) çizimi** makinanın **mıknatıslanma eğrisi** olarak ifade edilir.

#### Mıknatıslanma Eğrisinin Fiziksel Özellikleri

1. **Doğrusal Olmayan Yapı:** Uyartım akımının değişimiyle akıdaki değişim doğrusal değildir (histerezis / doyma davranışı). Düşük akımlarda eğri doğrusala yakındır, akım arttıkça bükülür ve yataylaşır.
2. **Çalışma Bölgesi (Dirsek Noktası):** Motor ve generatörlerin çoğu, mıknatıslanma eğrisi üzerindeki **doyma noktasına yakın (eğrinin dirseğinde)** çalışmak üzere tasarlanır.
3. **Doyma Etkisi:** Tam yük civarında çalışılırken $E_A$'da küçük bir artış elde etmek için dahi uyarma akımında ($I_F$) oldukça büyük bir artış gerekir.
4. **Generatör Durumu:** Generatör olarak sabit bir dönüş hızında tahrik edilen makinada üretilen gerilim, doğrudan mıknatıslanma eğrisine bağlı olarak açığa çıkar ($E_A$ hız sabitken sadece akıya bağlıdır).

![Ferromanyetik Malzemenin Mıknatıslanma Eğrisi (φ - F)](images/da_miknatislanma_egri_9_3.png)

![Belirli Bir Hızda DA Makinası Mıknatıslanma Eğrisi (EA - IF)](images/da_miknatislanma_egri_9_4.png)

> [!TIP]
> **Problem Çözüm Notu:**
> - Problem çözümlerinde uyartım akımına bağlı olarak $E_A$ geriliminin bulunması gerekiyorsa makinanın **mıknatıslanma eğrisi grafiği verilir**.
> - Eğer motor grafiğin çizildiği **referans (anma) hızında ($n_0$) çalışmıyorsa**, referans hız için grafikten okunan $E_{A0}$ değeri kullanılarak gerçek çalışma hızına ($n$) göre **orantı kurulur**:
>   $$\frac{E_A}{E_{A0}} = \frac{n}{n_0}$$

---

### 8.4. Serbest Uyarmalı ve Şönt DA Motorlar

Serbest uyarmalı ve şönt DA motorlar çalışma ilkeleri açısından birbirinden farklı değildir ve bu nedenle birlikte ele alınırlar.

#### 1. Serbest Uyarmalı DA Motor Eşdeğer Devresi ve Denklemleri

**Serbest uyarmalı DA motor**, alan (uyarma) devresi endüvi devresinden bağımsız, **ayrı bir sabit gerilimli ($V_F$) güç kaynağından** beslenen motordur.

![Serbest Uyarmalı DA Motor Eşdeğer Devresi](images/da_serbest_uyarmali_esdeger.png)

- **Uyarma akımı:**
  $$I_F = \frac{V_F}{R_F}$$
  *(Burada $R_F$, uyarma sargı direnci ile harici ayar direnci $R_{adj}$'nin toplamını temsil eder.)*
- **Endüvi çevre denklemi:**
  $$V_T = E_A + I_A R_A$$
- **Giriş (hat) akımı:**
  $$I_L = I_A$$
- **Yüksüz (açık devre) durumu:** Motor yüksüz konumdayken ($I_A \approx 0$), iç gerilim uç gerilimine eşittir: $E_A = V_T$.

#### 2. Şönt DA Motor Eşdeğer Devresi ve Denklemleri

**Şönt DA motorda** alan devresi ile endüvi devresi aynı $V_T$ kaynağına **paralel** bağlıdır.

![Şönt DA Motor Eşdeğer Devresi](images/da_sont_motor_esdeger.png)

- **Uyarma akımı:**
  $$I_F = \frac{V_T}{R_F}$$
- **Endüvi çevre denklemi:**
  $$V_T = E_A + I_A R_A$$
- **Kirchhoff Akım Yasası (Giriş akımı):**
  $$I_L = I_A + I_F$$

Burada $I_L$ giriş akımı, $I_A$ endüvi akımı ve $I_F$ uyarma akımıdır.

> [!CAUTION]
> Şönt DA motor ve serbest uyarmalı DA motor formüllerindeki **$R_F$ direncinin, tek başına sargı direnci değil uyarma kolundaki toplam direnç ($R_F + R_{adj}$) olduğuna** dikkat ediniz.

---

#### Şönt DA Motor Uç Karakteristikleri (Moment-Hız Karakteristiği)

Bir makinanın **uç karakteristiği (çıkış karakteristiği)**, makinanın çıkış büyüklüklerinin birbirine karşı çizimidir:
- **DA Generatörler için:** Çıkış büyüklükleri elektrikseldir (gerilimin akıma göre değişimi).
- **DA Motorlar için:** Çıkış büyüklükleri mekaniktir; yani **mil momenti ($\tau_{ind}$) ve hız ($\omega$ veya $n$)**. Motorun uç karakteristiği, **momente karşı hız çıkışının değişimidir**.

##### Yük Değişimine Motorun Tepkisi (Fiziksel Mekanizma)

Kararlı durumda $\tau_{\text{yük}} = \tau_{ind}$ iken, yük momenti anlık olarak artırılırsa ($\tau_{\text{yük}} > \tau_{ind}$):

1. Yük momenti indüklenen momentten büyük olduğu için rotor yavaşlar ($\omega \downarrow$).
2. Hız azalınca iç gerilim $E_A = K\phi\omega$ düşer ($E_A \downarrow$).
3. $I_A = \frac{V_T - E_A}{R_A}$ olduğundan, $E_A$'nın düşmesi endüvi akımını artırır ($I_A \uparrow$).
4. Endüvi akımının artması indüklenen momenti $\tau_{ind} = K\phi I_A$ artırır ($\tau_{ind} \uparrow$).
5. Bu süreç, yeniden $\tau_{\text{yük}} = \tau_{ind}$ kararlı durum dengesi kurulana kadar devam eder; **ancak yeni denge noktası daha düşük bir hızda gerçekleşir**.

Tersine, yük azaltılırsa ($\tau_{\text{yük}} < \tau_{ind}$) motor hızlanır ($\omega \uparrow$), $E_A$ artar, $I_A$ ve $\tau_{ind}$ azalır ve daha yüksek bir hızda yeni denge sağlanır.

##### Doğrusal Moment-Hız Denklemi ve Grafiği

$V_T = E_A + I_A R_A$ denkleminde $E_A = K\phi\omega$ ve $I_A = \frac{\tau_{ind}}{K\phi}$ ifadeleri yerine konulursa şönt motorun hız-moment bağıntısı elde edilir:

$$\omega = \frac{V_T}{K\phi} - \frac{R_A}{(K\phi)^2} \tau_{ind}$$

Bu denklem, $\phi$ akısı sabit olduğunda ($\tau_{ind}$'ye karşı $\omega_m$) **negatif eğimli doğrusal bir karakteristiği** tanımlar: Motor yüklendikçe $\tau_{ind}$ artar ve motor hızı doğrusal olarak düşer.

![Şönt DA Motor Doğrusal Moment-Hız Karakteristiği](images/da_sont_moment_hiz.png)

##### Endüvi Reaksiyonunun (ER) Karakteristiğe Etkisi

- Endüvi reaksiyonu, endüvi sargılarından geçen akıma bağlı olarak açığa çıkan ve **ana kutup akısını ($\phi$) azaltan** bir etkidir.
- Yük arttığında gerçekleşen zincir:
  $$\tau_{\text{yük}} \uparrow \;\Rightarrow\; \omega \downarrow \;\Rightarrow\; E_A \downarrow \;\Rightarrow\; I_A \uparrow \;\Rightarrow\; (\phi \downarrow \;\Rightarrow\; \omega \uparrow)$$
- **Akı ile hız ters orantılı** olduğundan ($\omega \propto \frac{1}{\phi}$), endüvi reaksiyonu nedeniyle akının zayıflaması motor hızının bir miktar yükselmesine yol açar.
- Sonuç olarak hız-moment grafiğinde **"ER var"** eğrisi, **"ER yok"** (kompanzasyonlu / sabit akılı) eğrisinin **üzerinde** yer alır (yükle birlikte hız düşüşü daha azdır, hatta aşırı akı zayıflamasında eğri yukarı bile dönebilir).

![Endüvi Reaksiyonunun (ER Var / ER Yok) Şönt Motor Karakteristiğine Etkisi](images/da_sont_er_etkisi.png)

---

#### 📌 Uygulama Örneği 1: Kompanzasyon Sargılı Şönt DA Motorun Hız ve Moment-Hız Analizi

**Verilenler:**
- $50\text{ hp}$, $250\text{ V}$, $1200\text{ dev/dak}$'lık **kompanzasyon sargılı** şönt DA motor
- Endüvi devresi direnci (fırçalar, kompanzasyon sargıları ve ara kutuplar dâhil): $R_A = 0.06\,\Omega$
- Uyarma devresi toplam direnci (boşta $1200\text{ dev/dak}$ üretecek şekilde): $R_{adj} + R_F = 50\,\Omega$
- Şönt uyarma sarım sayısı: $N_F = 1200\text{ sarım/kutup}$
- Kaynak gerilimi: $V_T = 250\text{ V}$

![Örnek 1: 50 hp Kompanzasyon Sargılı Şönt DA Motor Devresi](images/da_ornek1_sont_devre.png)

**İstenenler:**
- **(a)** $I_L = 100\text{ A}$ iken motorun hızını bulunuz.
- **(b)** $I_L = 200\text{ A}$ iken motorun hızını bulunuz.
- **(c)** $I_L = 300\text{ A}$ iken motorun hızını bulunuz.
- **(d)** Motorun moment-hız karakteristiğini çiziniz (hesaplayınız).

**Basit Çözüm:**

* $I_F = \dfrac{250}{50} = 5\text{ A}$, boşta $E_{A1} = 250\text{ V},\; n_1 = 1200\text{ dev/dak}$
* **(a)** $I_A = 100 - 5 = 95\text{ A} \implies E_A = 250 - 95(0.06) = 244.3\text{ V} \implies n = \dfrac{244.3}{250}(1200) = \mathbf{1173\text{ dev/dak}}$
* **(b)** $I_A = 200 - 5 = 195\text{ A} \implies E_A = 250 - 195(0.06) = 238.3\text{ V} \implies n = \dfrac{238.3}{250}(1200) = \mathbf{1144\text{ dev/dak}}$
* **(c)** $I_A = 300 - 5 = 295\text{ A} \implies E_A = 250 - 295(0.06) = 232.3\text{ V} \implies n = \dfrac{232.3}{250}(1200) = \mathbf{1115\text{ dev/dak}}$
* **(d)** $\tau_{ind} = \dfrac{E_A I_A}{2\pi n/60} \implies \mathbf{190\text{ N}\cdot\text{m}},\; \mathbf{388\text{ N}\cdot\text{m}},\; \mathbf{587\text{ N}\cdot\text{m}}$ (boşta $0\text{ N}\cdot\text{m}$)

**Çözüm:**

Motor kompanzasyon sargılı olduğu için endüvi reaksiyonu yoktur; akı ($\phi$) sabittir. Sabit akı altında hız-emk oranı türetimi:
$$E_A = k \phi n \implies E_{A1} = k \phi n_1, \quad E_{A2} = k \phi n_2 \implies \frac{E_{A2}}{E_{A1}} = \frac{k \phi n_2}{k \phi n_1} = \frac{n_2}{n_1}$$

Boşta endüvi akımı sıfırdır ($I_A = 0$); dolayısıyla $n_1 = 1200\text{ dev/dak}$ iken $E_{A1} = V_T = 250\text{ V}$ olur.

Uyarma akımı tüm şıklarda sabittir:
$$I_F = \frac{V_T}{R_F} = \frac{250\text{ V}}{50\,\Omega} = 5\text{ A}$$

- **(a) $I_L = 100\text{ A}$ için:**
  - Endüvi akımı:
    $$I_A = I_L - I_F = 100\text{ A} - 5\text{ A} = 95\text{ A}$$
  - İç gerilim ($E_A$):
    $$E_A = V_T - I_A R_A = 250\text{ V} - (95\text{ A})(0.06\,\Omega) = 244.3\text{ V}$$
  - Motor hızı:
    $$n_2 = \frac{E_{A2}}{E_{A1}} n_1 = \frac{244.3\text{ V}}{250\text{ V}} \times 1200\text{ dev/dak} = 1173\text{ dev/dak}$$

- **(b) $I_L = 200\text{ A}$ için:**
  - Endüvi akımı:
    $$I_A = I_L - I_F = 200\text{ A} - 5\text{ A} = 195\text{ A}$$
  - İç gerilim ($E_A$):
    $$E_A = V_T - I_A R_A = 250\text{ V} - (195\text{ A})(0.06\,\Omega) = 238.3\text{ V}$$
  - Motor hızı:
    $$n_2 = \frac{E_{A2}}{E_{A1}} n_1 = \frac{238.3\text{ V}}{250\text{ V}} \times 1200\text{ dev/dak} = 1144\text{ dev/dak}$$

- **(c) $I_L = 300\text{ A}$ için:**
  - Endüvi akımı:
    $$I_A = I_L - I_F = 300\text{ A} - 5\text{ A} = 295\text{ A}$$
  - İç gerilim ($E_A$):
    $$E_A = V_T - I_A R_A = 250\text{ V} - (295\text{ A})(0.06\,\Omega) = 232.3\text{ V}$$
  - Motor hızı:
    $$n_2 = \frac{E_{A2}}{E_{A1}} n_1 = \frac{232.3\text{ V}}{250\text{ V}} \times 1200\text{ dev/dak} = 1115\text{ dev/dak}$$

- **(d) Moment-Hız Karakteristiğinin Hesaplanması:**
  Boşta indüklenen moment ($\tau_{ind}$) sıfırdır. Yüklü durumlar için dönüştürülen mekanik güç bağıntısından hareket edilir:
  $$P_{conv} = E_A I_A = \tau_{ind} \omega \implies \tau_{ind} = \frac{E_A I_A}{\omega} = \frac{E_A I_A}{n \cdot \left(\frac{1\text{ dak}}{60\text{ s}}\right) \cdot \left(2\pi\text{ rad/dev}\right)}$$

  - $I_L = 100\text{ A}$ iken indüklenen moment:
    $$\tau_{ind} = \frac{(244.3\text{ V})(95\text{ A})}{(1173\text{ dev/dak})(1\text{ dak}/60\text{ s})(2\pi\text{ rad/dev})} = 190\text{ N}\cdot\text{m}$$
  - $I_L = 200\text{ A}$ iken indüklenen moment:
    $$\tau_{ind} = \frac{(238.3\text{ V})(195\text{ A})}{(1144\text{ dev/dak})(1\text{ dak}/60\text{ s})(2\pi\text{ rad/dev})} = 388\text{ N}\cdot\text{m}$$
  - $I_L = 300\text{ A}$ iken indüklenen moment:
    $$\tau_{ind} = \frac{(232.3\text{ V})(295\text{ A})}{(1115\text{ dev/dak})(1\text{ dak}/60\text{ s})(2\pi\text{ rad/dev})} = 587\text{ N}\cdot\text{m}$$

  Elde edilen $(0\,\text{N}\cdot\text{m},\; 1200\,\text{dev/dak})$, $(190\,\text{N}\cdot\text{m},\; 1173\,\text{dev/dak})$, $(388\,\text{N}\cdot\text{m},\; 1144\,\text{dev/dak})$ ve $(587\,\text{N}\cdot\text{m},\; 1115\,\text{dev/dak})$ noktaları birleştirildiğinde $\tau_{ind}$ arttıkça $n_m$'nin doğrusal olarak düştüğü karakteristik çizilir.

![Örnek 1d: Kompanzasyon Sargılı Şönt Motorun Moment-Hız Karakteristiği](images/da_ornek1_moment_hiz_grafik.png)

---

### 8.5. Şönt DA Motor Doğrusal Olmayan Analizi

Makinadaki manyetik akı ($\phi$) ve üretilen iç gerilim ($E_A$), manyetomotor kuvvetinin ($\mathcal{F}$) **doğrusal olmayan** bir fonksiyonudur. Bu nedenle manyetomotor kuvvetteki bir değişim, indüklenen gerilim üzerinde doğrusal olmayan bir etki oluşturur. Uyarma akımını veya endüvi reaksiyonunu hesaba katmanın en doğru yolu, makinanın belirli bir referans hızda ($n_0$ veya $\omega_0$) çizilmiş **mıknatıslanma eğrisini** kullanmaktır.

- **Toplam (net) manyetomotor kuvvet:**
  Bir şönt DA motorda net manyetomotor kuvvet, uyarma devresi mmk'den endüvi reaksiyonunun mıknatıslanma çözücü mmk'nin ($\mathcal{F}_{AR}$ veya $\mathcal{F}_{ER}$) çıkarılmasıyla bulunur:
  $$\mathcal{F}_{net} = N_F I_F - \mathcal{F}_{AR}$$
- **Eşdeğer (etkin) uyarma akımı ($I_F^*$):**
  Net mmk'yi tek başına üretecek olan etkin uyarma akımı:
  $$I_F^* = I_F - \frac{\mathcal{F}_{AR}}{N_F}$$
- **Hız ve Gerilim İlişkisi:**
  Belirli bir etkin uyarma akımı ($I_F^*$) için makinadaki akı ($\phi$) sabitlenmiş olur. Mıknatıslanma eğrisinin alındığı referans hızda ($n_0$, $\omega_0$) bu etkin akıma karşılık gelen gerilim ($E_{A0}$) grafikten okunur. Gerçek çalışma hızındaki iç gerilim $E_A = K'\phi n$ olduğundan, gerçek hız $n$ ile ilişki:
  $$\frac{E_A}{E_{A0}} = \frac{n}{n_0} \implies n = \frac{E_A}{E_{A0}} n_0$$

![Doğrusal Olmayan Analizde Akı ve Uyartım Akımı İlişkisi (φ - IF)](images/da_dogrusal_olmayan_phi_if.png)

![Doğrusal Olmayan Analizde İç Gerilim ve Etkin Uyartım Akımı İlişkisi (EA - IF)](images/da_dogrusal_olmayan_ea_if.png)

---

#### 📌 Uygulama Örneği 2: Kompanzasyon Sargısız Şönt DA Motorda Endüvi Reaksiyonu ve Doğrusal Olmayan Analiz

**Verilenler:**
- $50\text{ hp}$, $250\text{ V}$, $1200\text{ dev/dak}$'lık **kompanzasyon sargısız** DA şönt motor (kompanzasyon sargısı olmaması dışında bir önceki örnekteki motor ile temelde özdeştir)
- $R_A = 0.06\,\Omega$ (fırça ve ara kutuplar dâhil), $R_{adj} + R_F = 50\,\Omega$, $N_F = 1200\text{ sarım/kutup}$
- $I_L = 200\text{ A}$ yük akımında endüvi reaksiyonu $\mathcal{F}_{AR} = 840\text{ A}\cdot\text{sarım}$ değerinde mıknatıslanma çözücü mmk üretmektedir.
- Makinanın $n_0 = 1200\text{ dev/dak}$ hızında alınmış mıknatıslanma eğrisi verilmiştir; bu eğride $I_F^* = 4.3\text{ A}$ için açık devre uç gerilimi $E_{A0} = 233\text{ V}$ okunmaktadır.

![250 V DA Motorun 1200 dev/dak Hızındaki Mıknatıslanma Eğrisi](images/da_miknatislanma_egri_9_9.png)

**İstenenler:**
- **(a)** Giriş akımı $I_L = 200\text{ A}$ olduğunda bu motorun hızını bulunuz.
- **(b)** $200\text{ A}$'lik yük akımında bu motorun hızını bir önceki örnekteki (kompanzasyon sargılı) motorun hızıyla karşılaştırınız.

**Basit Çözüm:**

* **(a)** $I_F = \dfrac{250}{50} = 5.0\text{ A}$, $\;I_A = 200 - 5.0 = 195\text{ A}$, $\;E_A = 250 - 195(0.06) = 238.3\text{ V}$
* $I_F^* = 5.0 - \dfrac{840}{1200} = 4.3\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 233\text{ V} \implies n = \dfrac{238.3}{233}(1200) = \mathbf{1227\text{ dev/dak}}$
* **(b)** Kompanzasyonsuz motor ($1227\text{ dev/dak}$) akı zayıflaması nedeniyle kompanzasyonludan ($1144\text{ dev/dak}$) **daha hızlı** döner.

**Çözüm:**

- **(a) $I_L = 200\text{ A}$ için Motor Hızının Bulunması:**
  1. Uyarma ve endüvi akımları:
     $$I_F = \frac{V_T}{R_F} = \frac{250\text{ V}}{50\,\Omega} = 5.0\text{ A}$$
     $$I_A = I_L - I_F = 200\text{ A} - 5.0\text{ A} = 195\text{ A}$$
  2. Üretilen $E_A$ iç gerilimi:
     $$E_A = V_T - I_A R_A = 250\text{ V} - (195\text{ A})(0.06\,\Omega) = 238.3\text{ V}$$
  3. Etkin uyarma akımı ($I_F^*$):
     $$I_F^* = I_F - \frac{\mathcal{F}_{AR}}{N_F} = 5.0\text{ A} - \frac{840\text{ A}\cdot\text{sarım}}{1200\text{ sarım}} = 4.3\text{ A}$$
  4. Mıknatıslanma eğrisinden: $I_F^* = 4.3\text{ A}$ etkin uyarma akımı, $n_0 = 1200\text{ dev/dak}$ referans hızında $E_{A0} = 233\text{ V}$ gerilim indüklemektedir.
  5. Gerçek çalışma hızı:
     $$n = \frac{E_A}{E_{A0}} n_0 = \frac{238.3\text{ V}}{233\text{ V}} (1200\text{ dev/dak}) = 1227\text{ dev/dak}$$

- **(b) Önceki Örnekteki Motorla Karşılaştırma ($I_L = 200\text{ A}$):**

| Özellik / Durum ($I_L = 200\text{ A}$) | Örnek 1 (Kompanzasyon Sargılı) | Örnek 2 (Kompanzasyon Sargısız) |
| :--- | :--- | :--- |
| Endüvi Reaksiyonu ($\mathcal{F}_{AR}$) | Yok (kompanze edilmiş) | $840\text{ A}\cdot\text{sarım}$ |
| Etkin Uyarma Akımı ($I_F^*$) | $5.0\text{ A}$ | $4.3\text{ A}$ |
| Gerçek Hız ($n$) | $1144\text{ dev/dak}$ | $1227\text{ dev/dak}$ |

  - Endüvi reaksiyonlu motorun hızı ($1227\text{ dev/dak}$), endüvi reaksiyonsuz motorun hızından ($1144\text{ dev/dak}$) **daha yüksektir** (hatta boşta hız olan $1200\text{ dev/dak}$'nın bile üzerine çıkarak negatif hız regülasyonu sergilemiştir).
  - **Nedeni:** Endüvi reaksiyonu $\phi$ akısını azaltır. $\phi$ akısı ile $\omega$ (hız) ters orantılı olduğu için akı zayıflaması motor hızında göreceli bir artışa neden olmuştur.

---

### 8.6. Şönt DA Motorlarının Hız Kontrolü

Şönt (ve serbest uyarmalı) DA makinalarının hız kontrolünde yaygın olarak kullanılan **iki** temel yöntem ve daha nadir kullanılan **bir** yardımcı yöntem vardır:

1. **Uyartım direnci $R_F$'nin ayarlanması** (Akı / alan kontrolü — yaygın)
2. **Endüviye uygulanan uç geriliminin ($V_A$) ayarlanması** (Endüvi gerilim kontrolü — yaygın)
3. **Endüvi devresine seri direnç bağlanması** (Direnç kontrolü — nadir)

```mermaid
flowchart TD
    A["Şönt DA Motor Hız Kontrol Yöntemleri"] --> B["Yöntem 1 — Uyartım Direnci R(F) Ayarı (Akı Kontrolü)"]
    A --> C["Yöntem 2 — Endüvi Gerilimi V(A) Ayarı (Gerilim Kontrolü)"]
    A --> D["Yöntem 3 — Endüviye Seri Direnç Ekleme (Kayıplı Yöntem)"]
    B --> B1["Anma hızının ÜZERİNDE hız kontrolü, eğim artar"]
    C --> C1["Anma hızının ALTINDA/ÜZERİNDE paralel eğriler, serbest uyarma gerekir"]
    D --> D1["Yüksek I²·R kaybı nedeniyle verimsiz ve nadir"]
```

---

#### Yöntem 1: Uyartım Direncinin (RF) Ayarlanması

Bu yöntemde $R_F$ değiştirilerek $I_F$ akımı ve dolayısıyla manyetik akı ($\phi$) kontrol edilir. Akı hız ile ters orantılıdır.

![Uyartım Direnci (RF) Kontrolü Tipik 250 V Şönt DA Motor Devresi](images/da_sont_rf_kontrol_devre.jpg)

**$R_F$ artırıldığında ortaya çıkan neden-etki zinciri (adım adım geçiş):**

1. $R_F$'yi artırmak, $I_F = \frac{V_T}{R_F}$ uyarma akımının azalmasına neden olur.
2. Azalan $I_F$, kutup akısı $\phi$'yi azaltır.
3. Azalan $\phi$, $E_A = K\phi\omega$'yı anlık olarak düşürür.
4. Azalan $E_A$, $I_A = \frac{V_T - E_A}{R_A}$ endüvi akımında **büyük bir artışa** yol açar.
5. $I_A$'daki bu artış, $\phi$'deki azalış üzerine **baskın gelir** ve indüklenen momenti ($\tau_{ind} = K\phi I_A$) artırır.
6. $\tau_{ind}$'nin artması ile $\tau_{ind} > \tau_{\text{yük}}$ ($\tau_{load}$) olur ve motor hızı ($\omega$) artar.
7. Hızdaki artma tekrar $E_A = K\phi\omega$'yı artırır.
8. $E_A$'nın artması $I_A$'yı azaltır.
9. $I_A$'nın azalması, **daha yüksek bir $\omega$ hızında** yeniden $\tau_{ind} = \tau_{\text{yük}}$ dengesi kurulana kadar devam eder.

```mermaid
flowchart LR
    S1["R(F) artar"] --> S2["I(F) azalır"]
    S2 --> S3["Akı (Φ) azalır"]
    S3 --> S4["E(A) anlık düşer"]
    S4 --> S5["I(A) büyük oranda artar (baskın etki)"]
    S5 --> S6["τ(ind) > τ(yük) olur ve hız (ω) artar"]
    S6 --> S7["E(A) yükselir, I(A) azalır"]
    S7 --> S8["Daha yüksek hızda yeni τ(ind) = τ(yük) dengesi"]
```

---

#### 📌 Uygulama Örneği: Uyartım Kontrolünde Akı Değişiminin Endüvi Akımına Baskın Etkisi

**Verilenler:**
- Tipik değerlere sahip şönt DA motor: $V_T = 250\text{ V}$, $R_A = 0.25\,\Omega$, başlangıç iç gerilimi $E_{A1} = 245\text{ V}$.
- Uyartım direnci artırılarak akıda $\%1$'lik bir azalma olduğu varsayılmaktadır.

**Basit Çözüm:**

* $I_{A1} = \dfrac{250 - 245}{0.25} = \mathbf{20\text{ A}}$
* $E_{A2} = 0.99 \times 245 = 242.55\text{ V} \implies I_{A2} = \dfrac{250 - 242.55}{0.25} = \mathbf{29.8\text{ A}}$ ($\%1$ akı düşüşü $\implies \%49$ akım artışı)

**Çözüm:**
1. Başlangıçtaki endüvi akımı:
   $$I_{A1} = \frac{V_T - E_{A1}}{R_A} = \frac{250\text{ V} - 245\text{ V}}{0.25\,\Omega} = 20\text{ A}$$
2. $E_A = K\phi\omega$ olduğundan, akı $\%1$ azalırsa $E_A$ da anlık olarak $\%1$ azalır:
   $$E_{A2} = 0.99 \, E_{A1} = 0.99 \times (245\text{ V}) = 242.55\text{ V}$$
3. Bu durumda yeni endüvi akımı:
   $$I_{A2} = \frac{V_T - E_{A2}}{R_A} = \frac{250\text{ V} - 242.55\text{ V}}{0.25\,\Omega} = 29.8\text{ A}$$

**Sonuç:** Akıdaki yalnızca **$\%1$'lik bir azalış**, endüvi akımında **$\%49$'luk bir artış** ($20\text{ A} \to 29.8\text{ A}$) üretmektedir. Dolayısıyla akıdaki değişime kıyasla endüvi akımındaki değişim **çok daha baskındır** ve $\tau_{ind} = K\phi I_A$ momenti net olarak artar.

**Karakteristik Üzerindeki Etki:** Moment-hız grafiğinde $R_{F2} > R_{F1}$ durumu için $R_{F2}$ eğrisi daha yüksek hız bölgesinde yer alır; çünkü direnç arttıkça akı azalır ve akı hız ile ters orantılı olduğundan hız artar (aynı zamanda $\frac{R_A}{(K\phi)^2}$ katsayısı büyüdüğü için eğrinin eğimi de biraz artar).

![Uyartım Direnci (RF2 > RF1) Hız Kontrolünde Moment-Hız Karakteristiği](images/da_sont_rf_moment_hiz.png)

---

#### Yöntem 2: Endüviye Uygulanan Uç Geriliminin (VA) Ayarlanması

Bu yöntemde uyarma devresine uygulanan gerilim değiştirilmeksizin yalnızca motorun endüvisine uygulanan gerilim ($V_A$) değiştirilir.

> [!IMPORTANT]
> - Endüvi gerilimi kontrolünü kullanmak için motorun pratikte **serbest uyarmalı** olması gerekir.
> - Devrede değişken gerilim kontrol edici (ör. DC-DC dönüştürücü vb.) **uyarma sargısından sonra** (yalnızca endüvi kolu önünde) konumlandırılmalıdır. Böylece kaynak gerilimi $V_T$ sabitken uyarma devresinin gerilimi ve $I_F$ akımı sabit kalır, sadece endüvi uç gerilimi $V_A$ değişir.
> - **İki hız kontrolü aynı anda kullanılmaz**; yani $V_A$ kontrolünde $K$ ve $\phi$ sabit tutulur.

![Endüvi Gerilimi (VA) Hız Kontrolü Devre Şeması](images/da_sont_va_kontrol_devre.jpg)

**$V_A$ artırıldığında adım adım çalışma:**
1. $V_A \uparrow \implies I_A = \frac{V_A - E_A}{R_A} \implies I_A \uparrow$
2. $\tau_{ind} = K\phi I_A \implies \tau_{ind} \uparrow$
3. $\tau_{ind} > \tau_{\text{yük}} \implies \omega \uparrow \implies (E_A = K\phi\omega) \implies E_A \uparrow$
4. $E_A \uparrow \implies I_A = \frac{V_A - E_A}{R_A} \downarrow \implies \tau_{ind} \downarrow$
5. Kararlı durumda yeniden $\tau_{ind} = \tau_{\text{yük}}$ dengesi kurulur, **ancak bu durum daha yüksek bir hızda sağlanır**.

**Karakteristik Üzerindeki Etki:** Akı ($\phi$) sabit olduğu için $-\frac{R_A}{(K\phi)^2}$ eğimi değişmez; $V_{A2} > V_{A1}$ için moment-hız karakteristikleri **birbirine paralel doğrular** şeklinde yukarı doğru kayar.

![Endüvi Gerilimi (VA2 > VA1) Hız Kontrolünde Paralel Moment-Hız Karakteristikleri](images/da_sont_va_moment_hiz.png)

---

#### Yöntem 3: Endüvi Devresine Seri Direnç Bağlama

Endüvi devresine harici bir seri direnç eklenerek toplam endüvi devresi direncinin ($R_{A1} < R_{A2} < R_{A3} < R_{A4}$) artırılması yöntemidir.

- Boşta hız ($\tau_{ind} = 0$ noktasındaki $\omega = \frac{V_T}{K\phi}$ değeri) değişmez.
- Motor yüklendiğinde çok daha yavaş çalışmasına neden olarak moment-hız karakteristiğinin **eğimini büyük ölçüde artırır**.

![Endüvi Devresine Seri Direnç (Rek) Bağlama Devre Şeması](images/da_sont_ra_seri_direnc_devre.jpg)

![Endüvi Devresine Seri Direnç (RA1 < RA2 < RA3 < RA4) Bağlamada Moment-Hız Karakteristiği](images/da_sont_ra_seri_direnc_grafik.png)

> [!WARNING]
> **Direnç Ekleme Yönteminin Dezavantajı:** Endüvi devresine seri direnç bağlamak hız kontrolü için **çok müsrif (verimsiz)** bir yöntemdir; çünkü yüksek endüvi akımının geçtiği bu ek direnç üzerindeki $I_A^2 R_{ek}$ ısı kayıpları çok büyüktür. Bu nedenle **nadir olarak kullanılır**.

---

#### Şönt DA Motor Hız Kontrol Yöntemlerinin Karşılaştırması

| Hız Kontrol Yöntemi | Değiştirilen Büyüklük | Boşta Hıza Etkisi ($\omega_{nl}$) | Karakteristik Eğimine Etkisi | Temel Özellik / Dezavantaj | Kullanım Sıklığı |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Uyartım Direnci Ayarı** | $R_F \uparrow \Rightarrow I_F \downarrow \Rightarrow \phi \downarrow$ | Artar ($\omega_{nl} = \frac{V_T}{K\phi}$) | Eğim artar ($\frac{R_A}{(K\phi)^2}$) | Akıdaki küçük düşüş endüvi akımını baskın artırır; hızı yükseltir | **Yaygın** |
| **2. Endüvi Gerilimi Ayarı** | $V_A$ ($\phi$ sabit) | $V_A$ ile orantılı değişir | **Değişmez** (paralel kayma) | Serbest uyarma / DC-DC dönüştürücü gerektirir; verimli | **Yaygın** |
| **3. Endüviye Seri Direnç** | Toplam $R_A \uparrow$ | Değişmez | **Çok büyük ölçüde artar** | Ek dirençteki kayıplar çok büyüktür (çok müsrif) | **Nadir** |

---

## Bölüm 9: Şönt DA Motorlarının Hız Kontrolü, Kalıcı Mıknatıslı DA Motorlar ve Seri DA Motorlar

### 9.1 Şönt DA Motorlarının Hız Kontrolü

Bir şönt (veya serbest uyarmalı) doğru akım (DA) motorunun kararlı durum hız ifadesi, endüvi devresi gerilim denkleminden ve indüklenen gerilim bağıntısından hareketle şu şekilde ifade edilir:

$$V_T = E_A + I_A R_A \quad \text{ve} \quad E_A = K \phi \omega \implies \omega = \frac{V_T - I_A R_A}{K \phi}$$

Bu denklemden de görüleceği üzere, bir şönt DA motorunun hızını değiştirmek için **yaygın olarak kullanılan iki temel yöntem** ve **daha az kullanılan bir yardımcı yöntem** mevcuttur:

1. **Uyartım direncinin ($R_F$) ayarlanması** *(Akı kontrolü / Alan zayıflatma)* — **Yaygın**
2. **Endüviye uygulanan uç geriliminin ($V_T$ / $V_A$) ayarlanması** *(Endüvi gerilimi kontrolü)* — **Yaygın**
3. **Endüvi devresine seri direnç ($R_{ek}$) bağlanması** — **Nadir / Daha az kullanılan**

```mermaid
flowchart TD
    A["Şönt DA Motor Hız Kontrol Yöntemleri"] --> B["Yaygın Yöntemler"]
    A --> C["Daha Az Kullanılan Yöntem"]
    B --> B1["Yöntem 1 — Uyartım Direnci R(F) Ayarlanması"]
    B --> B2["Yöntem 2 — Endüvi Uç Gerilimi V(T) / V(A) Ayarlanması"]
    C --> C1["Yöntem 3 — Endüvi Devresine Seri Direnç R(ek) Bağlama"]
    B1 --> D1["Anma Hızı Üzeri Kontrol (Sabit Güç Bölgesi)"]
    B2 --> D2["Anma Hızına Kadar Kontrol (Sabit Moment Bölgesi)"]
    C1 --> D3["Yüksek Kayıplar Nedeniyle Nadir Kullanım"]
```

---

#### 9.1.1 Uyartım Direncinin (RF) Ayarlanması (Akı Kontrolü)

Bu yöntemde hız kontrolü, makinanın **manyetik akısının ($\phi$) değiştirilmesi** ile sağlanır. Şönt motor uyarma devresinde bulunan ayarlı $R_F$ direncinin değiştirilmesi uyartım akımı $I_F$'yi değiştirir; $I_F$ ise doğrudan manyetik akıyı ($\phi$) belirler. Manyetik akı hız ile **ters orantılıdır**.

Tipik bir $250\text{ V}$'luk şönt DA motorunda endüvi iç direnci çok küçüktür (örneğin $R_A = 0.25\ \Omega$, $E_A = 245\text{ V} = K\phi\omega$, $V_T = 250\text{ V}$).

##### Fiziksel Neden-Etki Mekanizması (RF Artırılırsa Ne Olur?)

Uyartım direnci $R_F$ artırıldığında akış şu adımlarla gerçekleşir:

$$R_F \uparrow \;\Longrightarrow\; I_F = \frac{V_T}{R_F} \downarrow \;\Longrightarrow\; \phi \downarrow \;\Longrightarrow\; E_A = K\phi\omega \downarrow$$

Akıdaki anlık azalma, endüvi akımında **çok büyük bir artışa** yol açacak şekilde indüklenen gerilimde ($E_A = K\phi\downarrow \omega$) anlık bir düşüşe neden olur:

$$I_A \uparrow \;=\; \frac{V_T - E_A \downarrow}{R_A}$$

Bir motorda indüklenen moment $\tau_{ind} = K \phi I_A$ ile verilir. Burada $\phi$ akısı azalırken $I_A$ akımı arttığına göre **indüklenen momentin ($\tau_{ind}$) hangi yönde değişeceği** ($I_A$'daki artışın mı yoksa $\phi$'deki azalışın mı baskın olacağı) kritik bir sorudur:

$$\tau_{ind} = K \phi \downarrow I_A \uparrow \quad (?)$$

#### 📌 Uygulama Örneği: Akıdaki Küçük Değişimin Endüvi Akımına Etkisi

**Verilenler:**
* Endüvi iç direnci: $R_A = 0.25\ \Omega$
* Uç gerilimi: $V_T = 250\text{ V}$
* Başlangıç indüklenen gerilimi: $E_{A1} = 245\text{ V}$

**Basit Çözüm:**

* $I_{A1} = \dfrac{250 - 245}{0.25} = \mathbf{20\text{ A}}$
* $E_{A2} = 0.99 \times 245 = 242.55\text{ V} \implies I_{A2} = \dfrac{250 - 242.55}{0.25} = \mathbf{29.8\text{ A}}$ ($\Delta I_A = \mathbf{+\%49}$)

**Adım 1 — Başlangıçtaki Endüvi Akımı:**
$$I_{A1} = \frac{V_T - E_{A1}}{R_A} = \frac{250 - 245}{0.25} = 20\text{ A}$$

**Adım 2 — Akıda %1'lik Azalma Sonrası Anlık Durum:**
$E_A = k\phi\omega$ olduğundan ve mekanik atalet nedeniyle hız ($\omega$) anlık olarak değişemediğinden, akı $\%1$ azalırsa $E_A$ da anlık olarak $\%1$ azalır:
$$E_{A2} = 0.99\, E_{A1} = 0.99 \times (245\text{ V}) = 242.55\text{ V}$$

**Adım 3 — Yeni Endüvi Akımı:**
$$I_{A2} = \frac{V_T - E_{A2}}{R_A} = \frac{250 - 242.55}{0.25} = 29.8\text{ A}$$

**Sonuç ve Yorum:**
* Akıdaki **%1'lik azalış**, endüvi akımında $(29.8 - 20)/20 = \mathbf{\%49}$'luk bir artış üretmektedir.
* Akıdaki çok küçük bir değişim gerilimi etkilemekte, gerilimdeki bu küçük fark ise küçük $R_A$ nedeniyle endüvi akımını çok büyük ölçüde değiştirmektedir.
* **Dolayısıyla akıdaki değişime kıyasla endüvi akımındaki değişim çok daha baskındır.**

##### Kararlı Duruma Geçiş ve 9 Adımlık Neden-Etki Özeti

Endüvi akımındaki artış baskın olduğu için indüklenen moment artar ($\uparrow \tau_{ind} = k \phi \downarrow I_A \uparrow$) ve motor daha yüksek bir hızda yeni bir denge noktasına ulaşır:

1. $R_F$'yi artırmak $I_F$ ($= V_T / R_F$)'nin azalmasına neden olur.
2. Azalan $I_F$, $\phi$'yi azaltır.
3. Azalan $\phi$, $E_A$ ($= K\phi\omega$)'yı anlık olarak düşürür.
4. Azalan $E_A$, $I_A = (V_T - E_A)/R_A$'yı büyük ölçüde artırır.
5. $I_A$'daki artış, akıdaki azalmaya baskın çıkar ve $\tau_{ind}$ ($= K\phi I_A$) değerini artırır.
6. $\tau_{ind}$'nin artması ile $\tau_{ind} > \tau_{\text{yük}}$ ($\tau_{load}$) olur ve motor hızı $\omega$ artar.
7. Hızdaki artma tekrar $E_A$ ($= K\phi\omega$)'yı artırır.
8. $E_A$'nın artması $I_A$'yı azaltır.
9. $I_A$'nın azalması, daha yüksek bir $\omega$ hızında yeniden $\tau_{ind} = \tau_{\text{yük}}$ ($\tau_{load}$) dengesi kurulana kadar devam eder.

```mermaid
flowchart LR
    S1["R(F) artırılır"] --> S2["I(F) azalır"]
    S2 --> S3["Akı (Φ) azalır"]
    S3 --> S4["E(A) anlık düşer"]
    S4 --> S5["I(A) baskın biçimde artar"]
    S5 --> S6["τ(ind) artar ve τ(yük) değerini aşar"]
    S6 --> S7["Hız (ω) artar"]
    S7 --> S8["E(A) yükselir"]
    S8 --> S9["I(A) ve τ(ind) düşer"]
    S9 --> S10["Daha yüksek hızda τ(ind) = τ(yük) dengesi"]
```

##### Moment-Hız Karakteristiği Üzerindeki Etkisi

Uyartım direnci kontrolünde $\omega_m - \tau_{ind}$ karakteristiği incelendiğinde ($R_{F2} > R_{F1}$ durumu için):
* Direnç değeri artarsa ($R_{F2} > R_{F1}$), uyartım akımı ve manyetik akı ($\phi$) azalır.
* Akı hız ile ters orantılı olduğu için akı azalınca **boşta çalışma hızı ve tüm yük bölgesindeki çalışma hızı yükselir** ($R_{F2}$ eğrisi $R_{F1}$ eğrisinin üzerinde yer alır).
* Daha yüksek hız, daha yüksek $R_F$ direnciyle elde edilir (tam yük momenti $\tau_{FL}$ sınırına kadar karakteristik düz bir hat şeklinde uzanır ve akı azaldığı için eğrinin aşağı doğru eğimi de hafifçe artar).

![Uyartım Direnci (RF2 > RF1) Kontrolünde Moment-Hız Karakteristiği](images/da_sont_rf_moment_hiz.png)

---

#### 9.1.2 Endüviye Uygulanan Uç Geriliminin (VT / VA) Ayarlanması

Hız kontrolünün ikinci yaygın biçimi, **uyarmaya uygulanan gerilimi değiştirmeksizin** yalnızca motorun endüvisine uygulanan gerilimin ($V_A$) değiştirilmesini içerir.

> [!IMPORTANT]
> **Devre Yapısı Kuralı:** Endüvi gerilimi kontrolünü uygulayabilmek için motorun **serbest uyarmalı** olması veya şönt motor düzeninde değişken gerilim kontrol edicinin (ör. DC-DC dönüştürücü) **uyarma sargısından sonra** konumlandırılması gereklidir. Kaynak gerilimi $V_T$ sabit kalırken uyartım sargısı gerilimi ve akımı ($I_F$) sabit tutulur; kontrol ediciden sonra endüviye giden $V_A$ gerilimi değiştirilir. **İki hız kontrol yöntemi aynı anda kullanılmaz.**

##### Fiziksel İşleyiş (VA Artırılırsa Ne Olur?)

$k$ ve $\phi$ sabit tutulurken endüvi gerilimi $V_A$ artırıldığında:

$$V_A = E_A + I_A R_A \;\Longrightarrow\; I_A = \frac{V_A - E_A}{R_A} \quad (V_A \uparrow \;\text{ise}\; I_A \uparrow)$$

$$\tau_{ind} = k \phi I_A \quad (I_A \uparrow \;\text{ise}\; \tau_{ind} \uparrow)$$

Artan moment yük momentini aştığı için hız yükselir ve kararlı durum dengesi kurulur:

$$\tau_{ind} > \tau_{\text{yük}} \;\Longrightarrow\; \omega \uparrow \;\Longrightarrow\; (E_A = k\phi\omega) \;\Longrightarrow\; E_A \uparrow$$

$$I_A = \frac{V_A - E_A}{R_A} \quad (E_A \uparrow \;\text{ise}\; I_A \downarrow) \;\Longrightarrow\; \tau_{ind} = k\phi I_A \downarrow$$

Böylece kararlı durumda yeniden $\tau_{ind} = \tau_{\text{yük}}$ eşitliği sağlanır; ancak bu denge **daha yüksek bir hızda** gerçekleşir.

##### Moment-Hız Karakteristiği Üzerindeki Etkisi

Akı sabit olduğu için $\omega_m - \tau_{ind}$ karakteristiğinin **eğimi değişmez**; karakteristik $V_{A2} > V_{A1}$ durumunda eğim sabit kalarak **birbirine paralel biçimde yukarı doğru kayar**.

![Endüvi Gerilimi (VA2 > VA1) Kontrolünde Paralel Moment-Hız Karakteristikleri](images/da_sont_va_moment_hiz.png)

---

#### 9.1.3 Endüvi Devresine Seri Direnç (Rek) Bağlama

Endüvi devresine seri bir $R_{ek}$ direnci eklendiğinde, endüvi uçlarındaki etkin gerilim $V_A'$ düşer ve hız azalır:

$$R_{ek} \uparrow \;\longrightarrow\; V_A' \downarrow \;\longrightarrow\; \omega \downarrow$$

![Endüvi Devresine Seri Direnç (Rek) Bağlama Devre Şeması](images/da_sont_ra_seri_direnc_devre.jpg)

![Endüvi Devresine Seri Direnç (RA1 < RA2 < RA3 < RA4) Bağlamada Moment-Hız Karakteristiği](images/da_sont_ra_seri_direnc_grafik.png)

* **Moment-Hız Karakteristiği ($R_{A1} < R_{A2} < R_{A3} < R_{A4}$):** Boşta ($I_A \approx 0$) gerilim düşümü olmadığından boşta çalışma hızı değişmez; ancak motor yüklendikçe $I_A(R_A + R_{ek})$ düşümü büyür ve motor daha yavaş çalışır. Bu durum **moment-hız karakteristiğinin eğimini büyük ölçüde artırır**.

> [!WARNING]
> **Verimsizlik Uyarısı:** Endüvi devresine seri direnç ekleme yöntemi hız kontrolü için **çok müsrif** bir yöntemdir; çünkü eklenen direnç üzerindeki $I_A^2 R_{ek}$ bakır kayıpları çok büyüktür. Bu nedenle endüstride **nadir olarak** kullanılır.

---

#### 9.1.4 İki Yöntemin Birlikte (Sırayla Dönüşümlü) Kullanılması: Güç ve Moment Sınırları

Bir DA motorunun çalışma sınırlarını belirleyen beş temel anma parametresi vardır:
* **$I_{A,\max}$:** Motorda izin verilen maksimum endüvi akımı.
* **$V_{A,\max}$:** Endüvi geriliminin maksimum (anma) değeri.
* **$P_{\max}$:** Hem akımın hem gerilimin maksimum olduğu noktada ulaşılan maksimum güç.
* **$\tau_{\max}$:** Endüvi akımı sınırına karşılık gelen maksimum moment.
* **$I_{F,\max}$:** Uyartım sargısından geçebilecek maksimum uyartım akımı sınırı.

Motor kendi nominal uç geriliminde, nominal gücünde ve nominal uyarma akımında çalıştığında ($V_{A,\max}$ ve $I_{A,\max}$ sağlanırken), **temel hız (baz hız)** olarak da bilinen **nominal (anma) hız** değerine ($n_{\text{anma}}$ / $n_{\text{baz}}$) ulaşır.

> [!IMPORTANT]
> **Sıralı Kontrol Prensibi:** $V_A$ ve $R_F$ hız kontrol yöntemleri **eş zamanlı değil, sırasıyla dönüşümlü olarak** devreye alınır:
> * **Anma hızına kadar ($0 \le n \le n_{\text{baz}}$):** **Endüvi gerilimi ($V_A$) kontrolü** uygulanır.
> * **Anma hızının üzerinde ($n > n_{\text{baz}}$):** **Uyartım direnci ($R_F$) kontrolü** uygulanır.

##### Neden RF Direnç Kontrolü Anma Hızının Altında Kullanılamaz?
* Hızın düşük olması için manyetik akının ($\phi$) yüksek olması gerekir.
* Akının yüksek olması için $I_F$ akımının yüksek olması, yani $R_F$'nin düşük olması gerekir.
* Motor anma hızında çalışırken $I_F$ zaten **maksimum anma değerine ($I_{F,\max}$)** ulaşmıştır.
* Hızı anma hızının altına düşürmek amacıyla $I_F$ daha da fazla artırılırsa, **uyartım sargısının aşırı ısınıp yanmasına sebep olur**.

##### İki Bölgenin Güç ve Moment Analizi

1. **Anma Hızına Kadar ($V_A$ Kontrolü — Sabit Moment Bölgesi):**
   * Kalkınma esnasında motor çok yüksek akım çekeceği için endüvi akımının $I_{A,\max}$ ile sınırlanması gerekir.
   * Endüvi gerilimi kontrolünde akı $\phi$ sabit (maksimum değerinde) tutulur; böylece elde edilecek maksimum moment hızdan bağımsız olarak **sabit** kalır:
     $$\tau_{\max} = k \phi I_{A,\max} = \text{sabit}$$
   * Motorun çıkış gücü $P = \tau \omega$ olduğundan, $V_A$ kontrolü altındaki herhangi bir hızda maksimum güç hız ile **doğru orantılı** olarak artar:
     $$P_{\max} = \tau_{\max} \omega$$

2. **Anma Hızının Üzerinde ($R_F$ Kontrolü — Sabit Güç / Moment Zayıflatma Bölgesi):**
   * Anma hızından ($n_{\text{baz}}$) itibaren güç $P_{\max}$ değerine ulaşır; anma gücünden fazlası talep edilemez ve **güç sabit kalır**.
   * $\tau = P / \omega$ olduğundan, hız arttıkça maksimum moment hiperbolik olarak **azalır** ($\tau_{\max} \propto 1/\omega$). Bu nedenle **$R_F$ kontrolü yöntemi "moment zayıflatma yöntemi" olarak da bilinir**.
   * Anma hızının üzerine çıkılırken $R_F$ artırılır:
     $$R_F \uparrow \;\Longrightarrow\; I_F \downarrow \;\Longrightarrow\; \phi \downarrow \;\Longrightarrow\; \omega \uparrow$$
   * Burada direnç arttığı için sargıdan geçen $I_F$ akımı azaldığından uyartım sargısında **ısınma veya yanma durumu ortaya çıkmaz**.

*(Not: Aşağıdaki güç sınırı grafiğinde $n > n_{\text{baz}}$ bölgesi eksen üzerinde "$V_F$ kontrol" şeklinde etiketlenmiş olsa da şönt motor anlatımında bu bölge $R_F$ direnç kontrolü ile uyartım akımının/akının azaltılmasına karşılık gelmektedir.)*

![Endüvi Gerilimi (VA) ve Uyartım Direnci (RF) Kontrolünde Maksimum Moment Sınırı](images/da_guc_moment_siniri_moment.png)

![Endüvi Gerilimi (VA) ve Uyartım Direnci (RF) Kontrolünde Maksimum Güç Sınırı](images/da_guc_moment_siniri_guc.png)

| Hız Bölgesi | Uygulanan Yöntem | Akı ($\phi$) ve Uyartım ($I_F$) | Maksimum Moment ($\tau_{\max}$) | Maksimum Güç ($P_{\max}$) | Karakteristik Özelliği |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$0 < n \le n_{\text{baz}}$** | Endüvi Gerilimi ($V_A$) Kontrolü | Sabit (Maksimum) | **Sabit** ($\tau_{\max} = k\phi I_{A,\max}$) | Hızla doğrusal artar ($P_{\max} = \tau_{\max}\omega$) | Sabit Moment Bölgesi |
| **$n > n_{\text{baz}}$** | Uyartım Direnci ($R_F$) Kontrolü | $R_F \uparrow \Rightarrow I_F \downarrow \Rightarrow \phi \downarrow$ | Hız arttıkça azalır ($\tau_{\max} = P_{\max}/\omega$) | **Sabit** (Anma Gücü) | Sabit Güç / Moment Zayıflatma Bölgesi |

---

#### 9.1.5 Şönt ve Serbest Uyarmalı DA Motor Hız Kontrolü Örnekleri

#### 📌 Uygulama Örneği 1: Şönt DA Motorda Uyartım Direnci Kontrolü

**Soru:** $100\text{ hp}$, $250\text{ V}$, $1200\text{ d/d}$'lık, $0.03\ \Omega$ endüvi direncine ve $41.67\ \Omega$ uyartım direncine sahip bir şönt DA motoru verilmiştir. Motor kompanzasyon sargılarına sahip olduğundan endüvi reaksiyonu etkileri ihmal edilebilir. Mekanik ve demir kayıpları bu problemde ihmal edilmektedir. Motor $126\text{ A}$'lik bir giriş akımı ile bir yükü döndürmektedir ve $1103\text{ d/d}$'lık bir başlangıç hızına sahiptir. Problemi basitleştirmek için motorda endüvi akımının sabit kaldığını kabul ediniz. Mıknatıslanma eğrisi $n_0 = 1200\text{ dev/dak}$ hızında verilmiş olup uyartım direnci $50\ \Omega$'a getirildiği zaman motorun hızını bulunuz.

**Verilenler:**
* $V_T = 250\text{ V}$, $R_A = 0.03\ \Omega$
* Başlangıç: $R_{F1} = 41.67\ \Omega$, $I_{L1} = 126\text{ A}$, $n_1 = 1103\text{ d/d}$
* Sonraki durum: $R_{F2} = 50\ \Omega$, $I_A = \text{sabit}$, $n_2 = ?$

![Şönt DA Motor Hız Kontrolü Örnek 1 Eşdeğer Devresi](images/da_hiz_kontrol_ornek1_devre.png)

**Çözüm Mantığı:**
Soruların çözümünde mutlaka bir durumda bir hız değerine karşılık gelen $E_A$ değerini verilenlerle çözer, diğer duruma ait hız değerini orantı ile elde ederiz:
$$\frac{E_{A2}}{E_{A1}} = \frac{k\phi_2 n_2}{k\phi_1 n_1}$$

**Basit Çözüm:**

* $I_{F1} = \dfrac{250}{41.67} = 6\text{ A}$, $\;I_{A1} = 126 - 6 = 120\text{ A}$, $\;E_{A1} = 250 - 120(0.03) = 246.4\text{ V}$
* $I_A = \text{sbt} \implies E_{A2} = E_{A1}$, $\;I_{F2} = \dfrac{250}{50} = 5\text{ A}$
* Eğriden: $6\text{ A} \to E_{A0,1} = 268\text{ V}$, $\;5\text{ A} \to E_{A0,2} = 250\text{ V} \implies n_2 = \dfrac{268}{250} \times 1103 \approx \mathbf{1182\text{ d/d}}$

**Adım 1 — Başlangıç Durumu ($I_{F1}$, $I_{A1}$, $E_{A1}$):**
* Uyartım akımı:
  $$I_{F1} = \frac{V_T}{R_{F1}} = \frac{250}{41.67} = 6\text{ A}$$
* Endüvi akımı:
  $$I_{A1} = I_{L1} - I_{F1} = 126 - 6 = 120\text{ A}$$
* İç (indüklenen) gerilim:
  $$E_{A1} = V_T - I_{A1} R_A = 250 - 120(0.03) = 246.4\text{ V}$$

**Adım 2 — İkinci Durumda $E_{A2}$ ve Hız Orantısı:**
Soruda endüvi akımının ($I_A$) sabit kaldığı kabul edildiğinden endüvi iç gerilimi de sabit kalır:
$$E_{A1} = E_{A2} = 246.4\text{ V}$$
Bu durumda orantı bağıntısı sadeleşir:
$$\frac{E_{A2}}{E_{A1}} = \frac{k\phi_2 n_2}{k\phi_1 n_1} \;\Longrightarrow\; 1 = \frac{\phi_2 n_2}{\phi_1 n_1} \;\Longrightarrow\; n_2 = \frac{\phi_1}{\phi_2} n_1$$

**Adım 3 — İkinci Durumda Uyartım Akımı ve Mıknatıslanma Eğrisinden Akı Oranı:**
$$I_{F2} = \frac{V_T}{R_{F2}} = \frac{250}{50} = 5\text{ A}$$

> [!CAUTION]
> **Doğrusal Olmama Uyarısı:** Mıknatıslanma eğrisi doğrusal olmadığı için $\phi_1 / \phi_2$ oranı **doğrudan $6/5$ olarak yazılamaz**! Akı oranı mutlaka $n_0 = 1200\text{ d/d}$ sabit hızında alınmış mıknatıslanma eğrisinden okunan $E_{A0} = k\phi n_0$ gerilimlerinin oranı kullanılarak bulunmalıdır.

Mıknatıslanma eğrisinden:
* $I_{F1} = 6\text{ A} \longrightarrow E_{A0,1} = 268\text{ V}$
* $I_{F2} = 5\text{ A} \longrightarrow E_{A0,2} = 250\text{ V}$

![Örnek 1 İçin 1200 dev/dak Hızındaki Mıknatıslanma Eğrisi](images/da_miknatislanma_egri_9_9.png)

**Adım 4 — Yeni Hızın Hesaplanması:**
$$\frac{\phi_1}{\phi_2} = \frac{268}{250} = 1.072$$
$$n_2 = \frac{\phi_1}{\phi_2} n_1 = \frac{268}{250} \times 1103 \approx \mathbf{1182\text{ d/d}}$$

*(Not: Grafik üzerinden okuma hassasiyetine bağlı olarak $\phi_1/\phi_2 \approx 1.076$ alındığında hız yaklaşık $1187\text{ d/d}$ olarak da hesaplanabilir.)*

**Sonuç:** Beklenildiği gibi $R_F$ direnci artırıldığında uyarma akımı ve akı azalmış, motor devri $1103\text{ d/d}$'dan $1182\text{ d/d}$'ya yükselmiştir ($R_F \uparrow \Rightarrow I_F \downarrow \Rightarrow \phi \downarrow \Rightarrow \omega \uparrow$).

---

#### 📌 Uygulama Örneği 2: Serbest Uyarmalı DA Motorda Endüvi Gerilimi Kontrolü

**Soru:** Önceki örnekteki motor, serbest uyartımlı olarak bağlanmıştır ($V_F = 250\text{ V}$ sabit uyartım devresi). Motor başlangıçta $V_A = 250\text{ V}$, $I_A = 120\text{ A}$ ile sabit yük momentini beslerken $1103\text{ d/d}$ hızda dönmektedir. $V_A = 200\text{ V}$'a düşürülürse motorun hızı ne olur? ($R_A = 0.03\ \Omega$).

**Verilenler:**
* Serbest uyartım ($I_F$ sabit $\implies \phi_1 = \phi_2 = \phi$ sabit)
* Yük momenti sabit ($\tau = \text{sbt}$), $R_A = 0.03\ \Omega$
* Başlangıç: $V_{A1} = 250\text{ V}$, $I_{A1} = 120\text{ A}$, $n_1 = 1103\text{ d/d}$
* İkinci durum: $V_{A2} = 200\text{ V}$, $n_2 = ?$

![Serbest Uyarmalı DA Motor Endüvi Gerilimi Kontrolü Örnek 2 Devresi](images/da_hiz_kontrol_ornek2_devre.png)

**Basit Çözüm:**

* $E_{A1} = 250 - 120(0.03) = 246.4\text{ V}$
* $\phi = \text{sbt},\; \tau = \text{sbt} \implies I_A = 120\text{ A} \implies E_{A2} = 200 - 120(0.03) = 196.4\text{ V}$
* $n_2 = \dfrac{E_{A2}}{E_{A1}} n_1 = \dfrac{196.4}{246.4} \times 1103 = \mathbf{879\text{ d/d}}$

**Adım 1 — Başlangıçtaki İç Gerilim ($E_{A1}$):**
$$E_{A1} = V_{A1} - I_{A1} R_A = 250 - 120(0.03) = 246.4\text{ V}$$

**Adım 2 — Aynı Uyartımda Hız Orantısı:**
Uyartım tarafı sabit olduğundan ($\phi_1 = \phi_2$):
$$\frac{E_{A2}}{E_{A1}} = \frac{k\phi_2 n_2}{k\phi_1 n_1} \;\Longrightarrow\; \frac{E_{A2}}{E_{A1}} = \frac{n_2}{n_1} \;\Longrightarrow\; n_2 = \frac{E_{A2}}{E_{A1}} n_1$$

**Adım 3 — Sabit Moment Nedeniyle Endüvi Akımı ve $E_{A2}$:**
Moment ve akı sabit olduğundan dolayı $I_A$ akımı da sabittir:
$$\tau = k\phi I_A, \quad \tau = \text{sbt} \;\Longrightarrow\; I_A = \text{sbt} = 120\text{ A}$$
$$E_{A2} = V_{A2} - I_A R_A = 200 - 120(0.03) = 196.4\text{ V}$$

**Adım 4 — Yeni Hızın Hesaplanması:**
$$n_2 = \frac{E_{A2}}{E_{A1}} n_1 = \frac{196.4}{246.4} \times 1103 = \mathbf{879\text{ d/d}}$$

**Sonuç:** Endüvi gerilimi $250\text{ V}$'tan $200\text{ V}$'a düşürüldüğünde, sabit yük momenti altında motor hızı $1103\text{ d/d}$'dan $879\text{ d/d}$'ya düşer.

---

<!-- LMS_EXTRA_START: Bölüm 9.1.6 — DA Motor Sürücülerinde Yol Verme ve Rampa Devresi -->

#### 9.1.6. DA Motor Sürücülerinde Yol Verme ve Hızlanma/Yavaşlama (Rampa) Devresi (LMS Dışı • Telegram)

> [!EXTRA]
> Bu alt başlık LMS sunumlarında yer almamaktadır; endüstriyel DA motor sürücülerindeki yol verme ve rampa koruma mantığını özetlemek amacıyla Telegram ders arşivinden eklenmiştir.

Modern yarı iletkenli DA motor sürücülerinde motorun mekanik ve elektriksel açıdan korunması için **hızlanma/yavaşlama (rampa) sınırlama devresi** kullanılır:
* Motorun hızlanma ve yavaşlama ivmesini güvenli bir üst sınırda tutar.
* Kullanıcı veya kontrolör tarafından ani ve büyük bir hız değişim komutu verildiğinde devreye girer; hızın eski değerden yeni değere **düzgün (rampa şeklinde)** geçmesini sağlayarak motorda aşırı endüvi akımı ($I_A$) darbelerinin oluşmasını önler.
* Motora **yol verme** işlemi de sıfır hızdan nominal hıza büyük bir hız değişimi komutu olduğu için, hızlanma devresi hızı zamanla kademeli artırarak yol verme akımını güvenli seviyede sınırlar ve **harici yol verme direnci gereksinimini ortadan kaldırır**.

<!-- LMS_EXTRA_END: Bölüm 9.1.6 Bitti → 9.2 (LMS) devam eder -->

---

### 9.2 Kalıcı Mıknatıslı DA Motorlar (PMDC)

**Kalıcı mıknatıslı bir DA motor (PMDC)**, kutupları sargılı elektromıknatıslar yerine **kalıcı mıknatıslardan** oluşan bir doğru akım motorudur.

#### 9.2.1 Avantajları ve Dezavantajları

| Özellik Sınıfı | Detaylı Açıklama |
| :--- | :--- |
| **Avantajları** | • Harici bir uyarma devresine gereksinimi olmadığından şönt motorlardaki **uyarma devresi bakır kayıpları ($I_F^2 R_F$) yoktur**. |
| | • Uyarma sargısı bulunmadığından dolayı **dengi şönt motorlardan fiziksel olarak daha küçüktürler** ve bazı uygulamalarda daha yararlıdırlar. |
| **Dezavantajları** | • Kalıcı mıknatıslar dışarıdan beslenen şönt uyarmada olduğu kadar **yüksek akı yoğunluğu üretemez**. |
| | • Aynı boyut ve yapıdaki bir şönt motordan $I_A$ endüvi akımı başına **daha düşük bir indüklenen momente ($\tau_{ind}$)** sahiptir. |
| | • **Mıknatıssızlaşma (demanyetizasyon) riski** altında çalışırlar. |

#### 9.2.2 Mıknatıssızlaşma (Demanyetizasyon) Riski

Bir DA makinasındaki $I_A$ endüvi akımı, kendi endüvi manyetik alanını üretir. Endüvi reaksiyonu nedeniyle endüvi mmk'sı kutup alınlarının bir kısmının altındaki kutup mmk'sından çıkarılırken diğer kısmının altındaki kutup mmk'sına eklenir; sonuçta **makinadaki toplam net akı azalır**.

PMDC makinada kutup akısı kalıcı mıknatıslardaki **artık akı**dır. İki temel durumda kalıcı demanyetizasyon riski ortaya çıkar:
1. **Çok büyük endüvi akımı ($I_A$):** Endüvi mmk'sı kutupların akısını yeniden yönlendirerek kalıcı olarak azaltabilir.
2. **Aşırı ısınma:** Uzun süreli aşırı yük periyotları sırasında oluşan aşırı sıcaklık artışı da mıknatısların kalıcı olarak zayıflamasına (demanyetizasyona) yol açabilir.

#### 9.2.3 Manyetik Malzeme Özellikleri: Ferromanyetik Çekirdek vs. PMDC Mıknatıs

Tipik bir ferromanyetik malzemenin mıknatıslanma (histerezis) eğrisi, manyetik akı yoğunluğu $B$'nin manyetik alan şiddeti $H$'ye (veya manyetik akı $\phi$'nin manyetomotor kuvvet $\mathcal{F}$'ye) göre değişimini gösterir:
* **Artık akı yoğunluğu ($B_{res}$ / $\phi_{res}$):** Kuvvetli bir dış $\mathcal{F}$ uygulandıktan ve kaldırıldıktan sonra malzemede kalan akı yoğunluğudur.
* **Koersitif (giderici) mıknatıslanma şiddeti ($H_C$ / $\mathcal{F}_C$):** Artık akının sıfıra gitmesini zorlamak için orijinal $H$ polaritesine zıt yönde uygulanması gereken manyetik alan şiddetidir.

| Uygulama Tipi | İstenen $B_{res}$ ve $H_C$ Özellikleri | Nedeni |
| :--- | :--- | :--- |
| **Normal Makina (Stator ve Rotor Çekirdeği)** | Olabildiğince **küçük $B_{res}$** ve **küçük $H_C$** (Dar histerezis çevrimi — Şekil a) | Malzemenin **düşük histerezis kayıplarına** sahip olması için. |
| **PMDC Motor Kutupları (Kalıcı Mıknatıs)** | Olabildiğince **büyük $B_{res}$** ve **büyük $H_C$** (Geniş histerezis çevrimi — Şekil b) | Büyük $B_{res}$ makinada daha büyük akı üretir; büyük $H_C$ ise kutupları mıknatıssızlandırmak için çok daha büyük akım gerekeceği anlamına gelir. |

![(a) Tipik Ferromanyetik Malzeme Dar Histerezis Eğrisi (Bres, HC)](images/pmdc_histerezis_ferromanyetik.png)

![(b) Kalıcı Mıknatıs Malzemesi Geniş Histerezis Eğrisi](images/pmdc_histerezis_kalici_miknatis.png)

##### Modern Kalıcı Mıknatıs Malzemeleri (2. Bölge Demanyetizasyon Eğrileri — Şekil c)
Günümüzde kalıcı mıknatıs üretiminde başlıca iki yeni malzeme grubu geliştirilmiştir: **seramik (ferrit)** ve **nadir toprak elementi** manyetik malzemeleri. Alışılagelmiş ferromanyetik alaşımlarla (ör. **Alnico 5**) karşılaştırıldığında:
* **Seramik (Ceramic 7):** Daha düşük artık akıya ($B_{res} \approx 0.35\text{ T}$) sahiptir.
* **Nadir Toprak Elementi Mıknatısları (Samarium-Cobalt ve Neodymium-Iron-Boron / NdFeB):** En iyi nadir toprak elementi mıknatıslar, en iyi ferromanyetik alaşımlar (Alnico 5, $B_{res} \approx 1.2\text{--}1.3\text{ T}$) kadar yüksek artık akıya sahip olurken, çok yüksek koersitif alanları ($H_C \approx 800\text{--}1000\text{ kA/m}$) sayesinde **endüvi reaksiyonu nedeniyle oluşan mıknatıssızlandırma problemlerine karşı bağışıktırlar**.

![(c) Seramik, Alnico 5 ve Nadir Toprak Elementi Mıknatıslarının 2. Bölge Demanyetizasyon Eğrileri](images/pmdc_miknatis_malzeme_egrileri.png)

#### 9.2.4 PMDC Motorun Hız Kontrolü

Kalıcı mıknatıslı bir DA motor, **motorun akısının sabitlenmesi dışında temelde bir DA şönt motor ile aynıdır**.
* Uyarma akımını veya manyetik akıyı değiştirerek bir PMDC motorun hızını kontrol etmek **mümkün değildir**.
* Bir PMDC motorun hız kontrolünde en iyi yöntemler **endüvi gerilimi kontrolü** veya **endüvi direnç kontrolüdür**.

---

### 9.3 Seri DA Motorlar

**Seri DA motor**, uyarma sargısının endüviye **seri bağlanması** ile elde edilir. Bu nedenle endüvisinden, uyarma sargısından ve hattan (şebekeden) aynı akım akar:

$$I_A = I_S = I_L$$

* Seri uyarma sargısı tüm yük akımını taşıdığından **kalın kesitli ve az sarımlı** olarak imal edilir.
* Eşdeğer devre gerilim denklemi:
  $$V_T = E_A + I_A (R_A + R_S)$$

![Seri DA Motor Eşdeğer Devresi](images/da_seri_motor_esdeger.png)

#### 9.3.1 Seri DA Motorda İndüklenen Moment

Seri DA motorun uç karakteristiği şönt DA motorunkinden çok farklıdır. Temel davranışı, manyetik devre **doymaya ulaşana kadar akının endüvi akımıyla doğrudan orantılı** olmasıdır:

$$\phi = c I_A$$

Burada $c$ bir orantı sabitidir. Buna göre indüklenen moment ifadesi:

$$\tau_{ind} = K \phi I_A = K (c I_A) I_A = K c I_A^2$$

* Motordaki yük arttıkça $I_A$ ve dolayısıyla $\phi$ akısı artar; akıdaki artış ise motor hızında keskin bir azalmaya yol açar. Sonuç olarak seri motor **keskin düşen bir moment-hız karakteristiğine** sahiptir.
* Seri DA motor diğer DA motorlara kıyasla **amper başına daha fazla moment** ($\tau_{ind} \propto I_A^2$) üretir.
* **Kullanım Alanları:** Yüksek kalkınma ve çekme momenti gerektiren uygulamalar — arabalardaki yol verme (marş) motorları, asansör motorları, lokomotif çekici motorları (ağır yük vinçleri, tren, tramvay, troleybüs).

#### 9.3.2 Seri DA Motorun Uç (Moment-Hız) Karakteristiğinin Türetimi

Doğrusal mıknatıslanma eğrisi kabulü ($\phi = c I_A$) altında adım adım türetim:

1. Temel denklemler:
   $$V_T = E_A + I_A (R_A + R_S)$$
   $$\tau_{ind} = K c I_A^2 \;\Longrightarrow\; I_A = \sqrt{\frac{\tau_{ind}}{Kc}}$$
   $$E_A = k \phi \omega \quad \text{(burada } k = K \text{ makina sabitidir)}$$

2. Gerilim denkleminde $E_A$ ve $I_A$ yerine yazılırsa:
   $$V_T = k \phi \omega + \sqrt{\frac{\tau_{ind}}{Kc}} (R_A + R_S)$$

3. $\phi = c I_A = c\sqrt{\frac{\tau_{ind}}{Kc}}$ yerine konulursa:
   $$V_T = k c \sqrt{\frac{\tau_{ind}}{Kc}}\,\omega + \sqrt{\frac{\tau_{ind}}{Kc}} (R_A + R_S) = k \sqrt{\frac{c}{K}} \sqrt{\tau_{ind}}\,\omega + \sqrt{\frac{\tau_{ind}}{Kc}} (R_A + R_S)$$

4. $k = K$ olduğundan $k\sqrt{c/K} = \sqrt{Kc}$ sadeleşmesiyle $\omega$ çekilir:
   $$\omega = \frac{V_T}{\sqrt{Kc}}\,\frac{1}{\sqrt{\tau_{ind}}} - \frac{R_A + R_S}{Kc}$$

##### Karakteristiğin Yorumlanması ve Boşta Çalışma Tehlikesi

* Doyuma girmemiş bir seri motor için açısal hız, **momentin karekökünün tersi** ($1/\sqrt{\tau_{ind}}$) ile değişir.
* Teorik olarak moment sıfıra yaklaştıkça ($\tau_{ind} \to 0$) motor hızı **sonsuza gider** ($\omega \to \infty$).
* Pratikte mekanik, çekirdek ve dağılma kayıplarının karşılanması gerektiği için moment hiçbir zaman tam sıfıra inmez. Ancak motora başka bir yük bağlı değilse (yüksüz/boşta çalışma), motor **kendi kendini mekanik olarak tahrip edecek kadar aşırı yüksek hızlara** çıkabilir.

> [!CAUTION]
> **Kritik İşletme Kuralı:** Seri DA motor **kesinlikle boşta çalıştırılmaz**, sürekli bir yük altında (veya doğrudan dişli/mil bağlantılı yükle; kayış-kasnak kopma riskine karşı korunarak) çalıştırılmalıdır!

*(Not: Doyum etkileri ise doğrusal olmayan mıknatıslanma eğrisi üzerinden grafik analiz ile hesaba katılır.)*

![Seri DA Motor Moment-Hız Karakteristiği](images/da_seri_moment_hiz_9_21.png)

---

#### 9.3.3 Seri DA Motor Uygulama Örneği

#### 📌 Uygulama Örneği 3: Seri DA Motorun Hız ve İndüklenen Moment Hesabı

**Soru:** Kompanzasyon sargılı ve $R_A + R_S = 0.08\ \Omega$'luk toplam seri devre direncine sahip $250\text{ V}$'luk bir seri DA motoru verilmiştir. Seri uyarma sargısı kutup başına $N = 25$ sarımdan ibarettir ve makinanın $n_0 = 1200\text{ dev/dak}$ hızındaki mıknatıslanma eğrisi ($\mathcal{F}$ – $E_A$) verilmiştir. Endüvi akımı $I_A = 50\text{ A}$ iken bu motorun **indüklenen momentini** ve **hızını** bulunuz.

**Verilenler:**
* $V_T = 250\text{ V}$, $R_A + R_S = 0.08\ \Omega$
* $N = 25\text{ sarım/kutup}$, $n_0 = 1200\text{ dev/dak}$
* $I_A = I_F = 50\text{ A}$

**Basit Çözüm:**

* $E_A = 250 - 50(0.08) = 246\text{ V}$, $\;\mathcal{F} = 25 \times 50 = 1250\text{ At} \xrightarrow{\text{eğri}} E_{A0} = 80\text{ V}$
* $n = \dfrac{246}{80}(1200) = \mathbf{3690\text{ d/d}}$
* $\tau_{ind} = \dfrac{246 \times 50}{2\pi(3690)/60} = \mathbf{31.8\text{ N}\cdot\text{m}}$

**Adım 1 — İndüklenen Gerilim ($E_A$):**
$$E_A = V_T - I_A (R_A + R_S) = 250\text{ V} - (50\text{ A})(0.08\ \Omega) = 246\text{ V}$$

**Adım 2 — Uyarma Manyetomotor Kuvveti ($\mathcal{F}$):**
Seri motorda $I_A = I_F = 50\text{ A}$ olduğundan:
$$\mathcal{F} = N I_F = (25\text{ sarım})(50\text{ A}) = 1250\text{ A}\cdot\text{sarım}$$

**Adım 3 — Mıknatıslanma Eğrisinden $E_{A0}$ Okunması:**
$n_0 = 1200\text{ dev/dak}$ hızında alınan mıknatıslanma eğrisinde $\mathcal{F} = 1250\text{ A}\cdot\text{sarım}$ değerine karşılık gelen boşta gerilim:
$$E_{A0} = 80\text{ V}$$

![Seri DA Motor Örnek 3 İçin 1200 dev/dak Hızındaki F - EA Mıknatıslanma Eğrisi](images/da_seri_miknatislanma_egrisi.png)

**Adım 4 — Motorun Gerçek Hızının ($n$) Bulunması:**
Aynı akıda (aynı $\mathcal{F}$ değerinde) hız ile indüklenen gerilim doğru orantılıdır:
$$n = \frac{E_A}{E_{A0}}\, n_0 = \frac{246\text{ V}}{80\text{ V}}\,(1200\text{ d/d}) = \mathbf{3690\text{ d/d}}$$

**Adım 5 — İndüklenen Momentin ($\tau_{ind}$) Bulunması:**
Elektromekanik dönüşüm gücü $P_{conv} = E_A I_A = \tau_{ind} \omega$ bağıntısından:
$$\tau_{ind} = \frac{E_A I_A}{\omega} = \frac{(246\text{ V})(50\text{ A})}{(3690\text{ dev/dak})(1\text{ dak}/60\text{ s})(2\pi\text{ rad/dev})} = \mathbf{31.8\text{ N}\cdot\text{m}}$$

---

#### 9.3.4 Seri DA Motorun Hız Kontrolü

Şönt motordan farklı olarak seri DA motorunun hızını değiştirmenin **sadece bir etkin yolu** vardır:

1. **Uç Gerilimini ($V_T$) Değiştirmek (Etkin Yöntem):**
   $$\omega = \frac{V_T}{\sqrt{Kc}}\,\frac{1}{\sqrt{\tau_{ind}}} - \frac{R_A + R_S}{Kc}$$
   Uç gerilimi $V_T$ artırılırsa, denklemdeki ilk terim büyür ve verilen herhangi bir yük momenti için **daha yüksek bir hız** elde edilir. Günümüzde yarı iletken güç-kontrol devrelerinin (kıyıcılar / doğrultucular) gelişmesiyle değişken uç gerilimi elde edilmesi verimli şekilde başarıyla gerçekleştirilmektedir.

2. **Seri Direnç Eklemek (Yol Alma Amaçlı):**
   Motor devresine seri direnç bağlanarak da hız düşürülebilir; ancak bu teknik ilave $I_A^2 R_{ek}$ kayıpları oluşturacağından **sadece bazı motorların yol alması (kalkınması) sırasında aralıklı periyotlar için** kullanılır.

---

### 9.4 DA Motor Tipleri ve Hız Kontrol Yöntemleri Karşılaştırma Özeti

| Motor Tipi | Akı Davranışı | Moment Bağıntısı | Moment-Hız Karakteristiği | Etkin Hız Kontrol Yöntemleri | Kritik İşletme Notu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Şönt / Serbest Uyarmalı DA** | $I_F$ ile ayarlanabilir ($\phi \approx \text{sbt}$) | $\tau_{ind} = K \phi I_A$ | Doğrusal, yükle hafifçe düşen (sert karakteristik) | 1. $V_A$ kontrolü ($n \le n_{\text{baz}}$)<br>2. $R_F$ kontrolü ($n > n_{\text{baz}}$)<br>3. Seri $R_{ek}$ (müsrif/nadir) | $R_F$ kontrolü anma hızı altında sargı yakma riskinden dolayı kullanılmaz |
| **Kalıcı Mıknatıslı (PMDC)** | Kalıcı mıknatıs ($\phi = \text{sbt}$) | $\tau_{ind} = K \phi_{res} I_A$ | Doğrusal, şönt motor ile aynı yapıda | 1. Endüvi gerilimi ($V_A$) kontrolü<br>2. Endüvi direnci kontrolü | Uyartım bakır kaybı yok; aşırı $I_A$ ve aşırı ısınmada demanyetizasyon riski |
| **Seri DA Motor** | Yükle değişir ($\phi = c I_A$, doymaya kadar) | $\tau_{ind} = K c I_A^2$ | Keskin düşen hiperbolik ($\omega \propto 1/\sqrt{\tau_{ind}}$) | 1. Uç gerilimi ($V_T$) kontrolü (tek etkin yol)<br>2. Seri direnç (yalnızca yol alma) | Amper başına en yüksek moment; **kesinlikle boşta çalıştırılmaz!** |

---

## Bölüm 10: Kompunt DA Motorlar ve DA Motor Verim Hesaplamaları

---

### 10.1 Kompunt DA Motorların Yapısı ve Bağlantı Türleri

**Kompunt DA motor**, aynı anda hem **şönt uyartım sargısına** hem de **seri uyartım sargısına** sahip olan bir doğru akım makinasıdır. Bu iki uyarma sargısının fiziksel ve elektriksel özellikleri birbirinden belirgin şekilde farklıdır:

| Sargı Türü | Sarım Sayısı | İletken Kesiti | Taşıdığı Akım | Manyetomotor Kuvvet (MMK) Üretimi |
| :--- | :--- | :--- | :--- | :--- |
| **Seri Uyartım Sargısı** ($R_S, L_S$) | Az sarımlı ($N_{SE}$) | Kalın kesitli | Yüksek ($I_A$ veya $I_L$) | Yüksek akım aktığından az sarım ile belirli bir MMK üretilir. |
| **Şönt Uyartım Sargısı** ($R_F, L_F$) | Çok sarımlı ($N_F$) | İnce kesitli | Düşük ($I_F$) | Düşük akım aktığından çok sarım ile belirli bir MMK üretilir. |

Kompunt DA motorlar, şönt sargının seri sargı ve endüviye bağlanma şekline göre **iki farklı eşdeğer devre topolojisinde** kurulur:

1. **Uzun Şönt Bağlantı:** Şönt uyartım kolu ($R_{adj} + R_F + L_F$), seri uyartım sargısı ($R_S, L_S$) ile endüvi devresinin ($R_A, E_A$) seri toplamına paralel bağlanır. Bu durumda kaynak akımı $I_L$, şönt akımı $I_F$ ve endüvi akımı $I_A$ olarak ikiye ayrılır; seri sargıdan endüvi akımı $I_A$ geçer.
2. **Kısa Şönt Bağlantı:** Seri uyartım sargısı ($R_S, L_S$) doğrudan hat akımı $I_L$ üzerindedir; şönt uyartım kolu yalnızca endüvi devresine ($R_A, E_A$) paralel bağlanır.

![Uzun Şönt ve Kısa Şönt Kompunt DA Motor Eşdeğer Devreleri](images/da_kompunt_esdeger_devreler_9_24.png)

```mermaid
flowchart LR
    subgraph UzunSont["Uzun Şönt Bağlantı"]
        VT1["Kaynak (V(T), I(L))"] --> Node1["Düğüm"]
        Node1 -->|"I(F)"| Shunt1["Şönt Kolu (R(adj), R(F), L(F))"]
        Node1 -->|"I(A) = I(L) − I(F)"| Series1["Seri Sargı (R(S), L(S))"]
        Series1 -->|"I(A)"| Arm1["Endüvi (R(A), E(A))"]
    end

    subgraph KisaSont["Kısa Şönt Bağlantı"]
        VT2["Kaynak (V(T), I(L))"] -->|"I(L)"| Series2["Seri Sargı (R(S), L(S))"]
        Series2 --> Node2["Düğüm"]
        Node2 -->|"I(F)"| Shunt2["Şönt Kolu (R(adj), R(F), L(F))"]
        Node2 -->|"I(A)"| Arm2["Endüvi (R(A), E(A))"]
    end
```

---

### 10.2 Nokta Kuralı: Eklemeli ve Diferansiyel Kompunt Kavramı

Kompunt DA motorların eşdeğer devrelerinde iki uyarma bobini ($L_S$ ve $L_F$) üzerinde görülen işaretler, **transformatörlerdeki nokta konvansiyonu (kuralı)** ile tamamen aynı anlama sahiptir:

* **Pozitif MMK Kuralı:** Bobin üzerindeki **noktaya giren akım**, pozitif ($+$) yönde bir manyetomotor kuvvet (MMK) üretir.
* **Eklemeli Kompunt (Yuvarlak Nokta `●`):** Akım her iki uyarma bobininde de noktaya doğru akarsa, oluşan MMK'ler daha büyük bir toplam MMK üretecek şekilde **toplanır**. Eşdeğer devre şemalarında **yuvarlak noktalar** eklemeli kompunt bağlantıyı temsil eder.
* **Diferansiyel Kompunt (Kare `■`):** Akım bir uyarma bobininde noktaya doğru akarken diğer bobinde noktadan dışa doğru akarsa, oluşan MMK'ler birbirinden **çıkarılır**. Eşdeğer devre şemalarında **kareler** diferansiyel kompunt bağlantıyı temsil eder.

> [!NOTE]
> Yukarıda gösterilen eşdeğer devre şemalarında hem eklemeli hem de diferansiyel durumları tek çizim üzerinde gösterebilmek için **yuvarlak noktalar** eklemeli kompuntu, **kareler** ise diferansiyel kompuntu simgeler.

---

### 10.3 Kompunt DA Motorun Elektriksel ve Manyetik Denklemleri

Uzun şönt bağlantılı kompunt DA motor için temel gerilim, akım ve manyetomotor kuvvet (MMK) denklemleri aşağıdaki gibidir:

#### Gerilim ve Akım Denklemleri

Endüvi ve seri uyartım devresi üzerindeki gerilim dengesi (Kirchhoff Gerilimler Yasası):

$$V_T = E_A + I_A (R_A + R_S)$$

Motor akımları arasındaki ilişki (Kirchhoff Akımlar Yasası ve şönt uyartım kolu):

$$I_A = I_L - I_F$$

$$I_F = \frac{V_T}{R_F}$$

*(Burada $R_F$, toplam şönt uyartım devresi direncini ifade eder; ayar reostası $R_{adj}$ varsa devre direncine dahildir.)*

> [!TIP]
> **Kısa Şönt Bağlantıda Fark:** Kısa şönt bağlantıda seri sargıdan $I_A$ yerine hat akımı $I_L$ geçtiğinden, uç gerilimi denklemi $V_T = E_A + I_A R_A + I_L R_S$ ve şönt akımı $I_F = (V_T - I_L R_S)/R_F$ biçimindedir. Bununla birlikte pratik analizlerde standart kompunt denklemleri yukarıdaki uzun şönt formunda kullanılır.

#### Net Manyetomotor Kuvvet ve Etkin Şönt Uyarma Akımı

Kompunt motordaki net manyetomotor kuvvet ($F_{net}$), şönt MMK'si ($F_F$), seri sargı MMK'si ($F_{SE}$) ve endüvi reaksiyonu MMK'sinin ($F_{AR}$) bileşkesidir:

$$F_{net} = F_F \pm F_{SE} - F_{AR}$$

Burada $F_F = N_F I_F$ ve $F_{SE} = N_{SE} I_A$ (kısa şöntte $N_{SE} I_L$) olduğundan, tüm ifade şönt sarım sayısı $N_F$'ye bölünerek **etkin şönt uyarma akımı ($I_F^*$)** elde edilir:

$$I_F^* = I_F \pm \frac{N_{SE}}{N_F} I_A - \frac{F_{AR}}{N_F}$$

* **$+$ işareti:** **Eklemeli kompunt** DA motor için geçerlidir (seri sargı akısı şönt akısını güçlendirir).
* **$-$ işareti:** **Diferansiyel kompunt** DA motor için geçerlidir (seri sargı akısı şönt akısını zayıflatır).
* **$N_F$:** Şönt uyartım sargısının kutup başına sarım sayısı.
* **$N_{SE}$:** Seri uyartım sargısının kutup başına sarım sayısı.
* **$F_{AR}$:** Endüvi reaksiyonunun demanyetize edici MMK'si (kompanzasyon sargısı varsa $F_{AR} = 0$ alınır).

---

### 10.4 Kompunt DA Motorların Moment-Hız Karakteristikleri

#### 1. Eklemeli Kompunt DA Motorun Moment-Hız Karakteristiği

Eklemeli kompunt DA motorda biri **sabit** (şönt uyartım kaynaklı), diğeri **endüvi akımına / yüke orantılı** (seri uyartım kaynaklı) olmak üzere iki akı bileşeni bulunur. Bu yapı, motorun çalışma karakteristiklerini doğrudan belirler:

* **Yol Verme (Kalkınma) Momenti:** Eklemeli kompunt motor, sabit akılı şönt motordan **daha yüksek**, ancak akısı tamamen endüvi akımına orantılı olan seri motordan **daha düşük** bir yol verme momentine sahiptir.
* **Hibrit Davranış (En İyi Özelliklerin Birleşimi):** Bir anlamda eklemeli kompunt DA motoru hem şönt hem de seri motorların en iyi özelliklerini bir araya toplar:
  * **Kalkışta:** Seri motor gibi yüksek kalkınma momenti üretir.
  * **Boşta Çalışmada:** Şönt uyartım bileşeni sabit bir taban akısı sağladığı için, seri motorda görülen **boşta aşırı hızlanma (kaçma) riskini oluşturmaz**.
* **Yüke Bağlı Karakteristik Değişimi:**
  * **Hafif yüklerde:** $I_A$ küçük olduğundan seri alan sargısının etkisi çok küçüktür; motor **bir şönt motor gibi** davranır.
  * **Yük arttığında:** $I_A$ büyür, seri akı daha baskın hale gelir ve moment-hız eğrisi **seri motora benzemeye başlar**.

**Karakteristik Karşılaştırmaları:**

1. **Aynı Tam Yük Nominal Değerine Sahip Motorların Karşılaştırılması:** Tam yük nominal çalışma noktasında seri, eklemeli kompunt ve şönt motorların $n_m - \tau_{ind}$ eğrileri aynı nominal hız ve moment noktasında kesişir. Yük sıfıra yaklaştıkça (boşta):
   * Şönt motorun hızı düşük ve sonlu bir değerde kalır.
   * Eklemeli kompunt motorun boşta hızı şöntten biraz daha yüksektir ancak yine **sonlu** bir değerdedir.
   * Seri motorun hızı ise $\tau_{ind} \to 0$ iken sonsuza doğru ($\to \infty$) tırmanır.
2. **Aynı Boştaki Hıza Sahip Şönt ve Eklemeli Kompunt Motorun Karşılaştırılması:** Boşta ($\tau_{ind} = 0$) her iki motor aynı $n_m$ hızına sahipken, yük ($\tau_{ind}$) arttıkça eklemeli kompunt motorun seri akısı toplam akıyı artırır ($n_m \propto E_A / \Phi$). Bu nedenle eklemeli kompunt motorun hızı şönt motora kıyasla yük arttıkça daha belirgin şekilde düşer.

![Eklemeli Kompunt, Seri ve Şönt DA Motorların Moment-Hız Karşılaştırması](images/da_kompunt_moment_hiz_karsilastirma_9_25.png)

---

#### 2. Diferansiyel Kompunt DA Motorun Moment-Hız Karakteristiği

Diferansiyel kompunt DA motorda şönt MMK ile seri MMK birbirinden çıkarılır ($F_{net} = F_F - F_{SE} - F_{AR}$). Bu durum son derece tehlikeli bir **pozitif geri besleme (kararsızlık) döngüsü** yaratır:

1. Motordaki mekanik yük artarken endüvi akımı $I_A$ artar.
2. $I_A$ arttıkça seri sargının zıt yönlü MMK'si ($F_{SE}$) büyür ve motordaki net manyetik akı ($\Phi$) **azalır**.
3. Akının azalması motorun hızını ($n_m$) **artırır**.
4. Hızın artması yük altında $I_A$'yı daha fazla artırır; bu da akıyı daha fazla azaltıp hızı tekrar artırır.

> [!CAUTION]
> **Kararsızlık ve Kaçma Tehlikesi:** Diferansiyel kompunt motor **kararsız ve kaçmaya meyillidir** (aşağıdaki grafikte görüldüğü gibi $\tau_{ind}$ arttıkça hız $n_m$ yukarı doğru bükülerek artar). Bu kararsızlık, bir şönt motorun endüvi reaksiyonundan kaynaklanan hız yükselmesinden bile çok daha kötü bir durumdur. Bu nedenle diferansiyel kompunt DA motor **herhangi bir pratik uygulama için kullanılamayacak kadar kötüdür ve kararlılık problemlerinden dolayı bilerek kullanılmaz.**

![Diferansiyel Kompunt DA Motor Moment-Hız Karakteristiği](images/da_diferansiyel_kompunt_karakteristik_9_26.png)

**Yol Verme ve Polarite Terslenmesi Sorunları:**
* Böyle bir motora doğrudan yol vermek mümkün değildir; kalkış koşulları sorunları daha da ağırlaştırır çünkü yol verme anında hem endüvi akımı $I_A$ hem de seri uyarma akımı çok yüksektir.
* Seri akı şönt akıdan çıkarıldığı için, yüksek kalkış akımında seri uyarma **makinanın kutuplarının manyetik polaritesini gerçekte ters çevirebilir**.
* Sonuç olarak motor ya **duruyor (kilitli) durumda kalır** ya da aşırı endüvi akımından dolayı sargıları yanarken **yanlış yönde yavaşça dönmeye başlar**.
* Bu tip bir motora zorunlu olarak yol verileceği zaman, **seri sargı kısa devre edilir** ve motor yol verme periyodu boyunca bilinen bir **şönt motor** olarak çalıştırılır.

**Eklemeli Kompunt Generatör Bağlantısı:**
* Diferansiyel kompunt motor, bir **eklemeli kompunt generatörün güç akış yönü ters çevrilirse** (generatör hattan güç çekip motor gibi çalışmaya başlarsa) kendiliğinden oluşur; çünkü şönt akımı aynı yönde kalırken endüvi ve seri sargı akımı ters döner.
* Bu nedenle eklemeli kompunt DA generatörleri bir sisteme güç sağlamak üzere kullanılırken, güç ters dönerse makinayı hattan derhal ayırmak için **ters güç akış koruma devresine** sahip olmalıdır.
* Gücün her iki yönde akmasının beklendiği hiçbir motor-generatör setinde diferansiyel kompunt motor ve dolayısıyla eklemeli kompunt generatör kullanılamaz.

| Karşılaştırma Kriteri | Eklemeli Kompunt DA Motor | Diferansiyel Kompunt DA Motor |
| :--- | :--- | :--- |
| **MMK Etkileşimi ($F_{net}$)** | $F_F + F_{SE} - F_{AR}$ (Akılar toplanır) | $F_F - F_{SE} - F_{AR}$ (Seri akı şönt akıdan çıkarılır) |
| **Etkin Uyarma Akımı ($I_F^*$)** | $I_F + \frac{N_{SE}}{N_F} I_A - \frac{F_{AR}}{N_F}$ | $I_F - \frac{N_{SE}}{N_F} I_A - \frac{F_{AR}}{N_F}$ |
| **Yük Artınca Akı ($\Phi$) ve Hız ($n_m$)** | Akı artar $\rightarrow$ Hız yük ile **azalır** | Akı azalır $\rightarrow$ Hız yük ile **artar** |
| **Yol Verme Performansı** | Yüksek kalkınma momenti, kararlı kalkış | Kutup polaritesi terslenebilir; durur, yanar veya ters döner |
| **Boşta Çalışma Durumu** | Güvenli, sonlu boşta hız (aşırı hızlanmaz) | Yüklenince kaçmaya meyilli, kararlılık yok |
| **Kullanım Durumu** | Yaygın (yüksek kalkış momenti + güvenli boşta çalışma) | Kararlılık sorunları nedeniyle bilerek kullanılmaz |

---

#### 📌 Uygulama Örneği 1: 100-hp Kompunt DA Motor Hız Analizi

**Soru Metni:**
$100\text{ hp}$, $250\text{ V}$ **kompanzasyon sargılı** bir kompunt DA motoru, seri sargıyı kapsayacak şekilde $0.04\,\Omega$'luk bir iç dirence sahiptir. Şönt uyarmada kutup başına $1000$ sarım ($N_F = 1000$) ve seri sargıda kutup başına $3$ sarım ($N_{SE} = 3$) vardır. Makinanın eşdeğer devresi ve $n_0 = 1200\text{ dev/dak}$ hızında alınmış mıknatıslanma eğrisi aşağıda verilmiştir. **Boşta**, uyarma direnci motor $1200\text{ dev/dak}$'da dönecek şekilde ayarlanmıştır. Çekirdek, mekanik ve dağılma kayıpları ihmal edilebilir.
* **(a)** Makinanın **boştaki şönt uyarma akımı** nedir?
* **(b)** Motor **eklemeli kompunt** ise $I_A = 200\text{ A}$ iken hızını bulunuz.
* **(c)** Motor **diferansiyel kompunt** ise $I_A = 200\text{ A}$ iken hızını bulunuz.

**Verilenler:**
* Uç gerilimi: $V_T = 250\text{ V}$
* Toplam iç direnç (endüvi + seri sargı): $R_A + R_S = 0.04\,\Omega$
* Sarım sayıları: $N_F = 1000\text{ sarım/kutup}$, $N_{SE} = 3\text{ sarım/kutup}$
* Kompanzasyon sargılı olduğundan endüvi reaksiyonu yoktur: $F_{AR} = 0$
* Boşta çalışma hızı: $n_0 = 1200\text{ dev/dak}$ (mıknatıslanma eğrisinin alındığı referans hız)

![100-hp Kompunt DA Motor Örneği Eşdeğer Devresi](images/da_kompunt_ornek1_devre_9_27.png)

![100-hp Kompunt DA Motor Örneği İçin 1200 dev/dak Mıknatıslanma Eğrisi](images/da_miknatislanma_egri_9_9.png)

**Basit Çözüm:**

* **(a)** Boşta $E_A = V_T = 250\text{ V} \xrightarrow{\text{eğri}} I_F = \mathbf{5\text{ A}}$
* **(b) Eklemeli ($I_A = 200\text{ A}$):** $E_A = 250 - 200(0.04) = 242\text{ V}$, $\;I_F^* = 5 + \dfrac{3}{1000}(200) = 5.6\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 262\text{ V} \implies n = \dfrac{242}{262}(1200) = \mathbf{1108\text{ dev/dak}}$
* **(c) Diferansiyel ($I_A = 200\text{ A}$):** $I_F^* = 5 - \dfrac{3}{1000}(200) = 4.4\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 236\text{ V} \implies n = \dfrac{242}{236}(1200) = \mathbf{1230\text{ dev/dak}}$

**Adım Adım Çözüm:**

**(a) Boşta Çalışma Durumu:**
Boşta kayıplar ihmal edildiğinden endüvi akımı sıfırdır ($I_A = 0\text{ A}$). Bu durumda motorda indüklenen gerilim uç gerilimine eşit olmalıdır:
$$E_A = V_T - I_A(R_A + R_S) = 250\text{ V} - 0 = 250\text{ V}$$

$n_0 = 1200\text{ dev/dak}$ hızındaki mıknatıslanma eğrisinden, $E_A = 250\text{ V}$ açık-devre gerilimini üreten uyarma akımı okunur:
$$I_F = 5\text{ A}$$
Dolayısıyla boştaki şönt uyarma akımı **$5\text{ A}$** olmalıdır.

**(b) Eklemeli Kompunt Motor ($I_A = 200\text{ A}$):**
Önce yük altında endüvide indüklenen gerilim hesaplanır:
$$E_A = V_T - I_A(R_A + R_S)$$
$$E_A = 250\text{ V} - (200\text{ A})(0.04\,\Omega) = 250\text{ V} - 8\text{ V} = 242\text{ V}$$

Eklemeli kompunt bağlantı için etkin uyarma akımı ($F_{AR} = 0$):
$$I_F^* = I_F + \frac{N_{SE}}{N_F} I_A - \frac{F_{AR}}{N_F}$$
$$I_F^* = 5\text{ A} + \frac{3}{1000}(200\text{ A}) - 0 = 5\text{ A} + 0.6\text{ A} = 5.6\text{ A}$$

Mıknatıslanma eğrisinden, $I_F^* = 5.6\text{ A}$ uyarma akımına karşılık $n_0 = 1200\text{ dev/dak}$ hızında indüklenen referans gerilim okunur:
$$E_{A0} = 262\text{ V}$$

Aynı akı altında indüklenen gerilim hızla doğru orantılı olduğundan ($\frac{E_A}{E_{A0}} = \frac{n}{n_0}$), motorun yeni hızı:
$$n = \frac{E_A}{E_{A0}} n_0 \implies n = \frac{242\text{ V}}{262\text{ V}} (1200\text{ dev/dak}) = 1108\text{ dev/dak}$$

**(c) Diferansiyel Kompunt Motor ($I_A = 200\text{ A}$):**
Endüvi akımı yine $I_A = 200\text{ A}$ olduğundan indüklenen gerilim aynı kalır ($E_A = 242\text{ V}$). Diferansiyel kompunt bağlantı için etkin uyarma akımı:
$$I_F^* = I_F - \frac{N_{SE}}{N_F} I_A - \frac{F_{AR}}{N_F}$$
$$I_F^* = 5\text{ A} - \frac{3}{1000}(200\text{ A}) - 0 = 5\text{ A} - 0.6\text{ A} = 4.4\text{ A}$$

Mıknatıslanma eğrisinden, $I_F^* = 4.4\text{ A}$ uyarma akımına karşılık $n_0 = 1200\text{ dev/dak}$ hızında indüklenen referans gerilim okunur:
$$E_{A0} = 236\text{ V}$$

Motorun yeni hızı:
$$n = \frac{E_A}{E_{A0}} n_0 \implies n = \frac{242\text{ V}}{236\text{ V}} (1200\text{ dev/dak}) = 1230\text{ dev/dak}$$

> [!IMPORTANT]
> **Sonuç Karşılaştırması:** Boşta $1200\text{ dev/dak}$ ile dönen bu motorda $I_A = 200\text{ A}$ yük altında:
> * **Eklemeli kompunt** motorun hızı yük ile **azalmıştır** ($1200 \to 1108\text{ dev/dak}$).
> * **Diferansiyel kompunt** motorun hızı yük ile **artmıştır** ($1200 \to 1230\text{ dev/dak}$).

---

### 10.5 Eklemeli Kompunt DA Motorda Hız Kontrolü

Eklemeli kompunt bir DA motorun hızını kontrol etmek için kullanılabilecek teknikler, **şönt DA motordaki yöntemler ile aynıdır**:

1. **Uyarma direnci $R_F$'yi değiştirmek** (Alan zayıflatma / güçlendirme yöntemi).
2. **Endüvi gerilimi $V_A$'yı değiştirmek** (Uygulanan gerilim kontrolü).
3. **Endüvi devresi direnci $R_A$'yı değiştirmek** (Endüviye seri direnç ekleme).

* $R_F$ veya $V_A$'yı değiştirmenin hız üzerindeki etkileri, şönt DA motor için yapılan analiz ve tartışmalara büyük ölçüde benzerdir.
* Teorik olarak diferansiyel kompunt DA motorun hızı da benzer yöntemlerle kontrol edilebilir; ancak diferansiyel kompunt motor kararlılık sorunlarından dolayı pratikte **hemen hemen hiç kullanılmaz**.

---

### 10.6 DA Motor Verim Hesaplamaları ve Kayıpların Deneysel Belirlenmesi

Bir doğru akım motorunun verimini ($\eta$) tam ve doğru biçimde hesaplayabilmek için makinada meydana gelen **beş temel kayıp türü** belirlenmelidir:

1. **Bakır kayıpları ($P_{Cu}$):** Motorun uyarma ve endüvi sargılarında oluşan $I^2R$ omik ısı kayıplarıdır.
2. **Fırça gerilim düşümü kayıpları ($P_{brush}$):** Kolektör-fırça temas yüzeyindeki gerilim düşümünden kaynaklanan kayıplardır.
3. **Mekanik kayıplar ($P_{mech}$):** Rulman sürtünmeleri, fırça sürtünmesi ve havalandırma (vantilasyon) kayıplarıdır.
4. **Çekirdek kayıpları ($P_{core}$):** Rotor demir çekirdeğinde değişen manyetik akı nedeniyle oluşan histerezis ve fuko (girdap akımı) kayıplarıdır.
5. **Dağılma (ek yük) kayıpları ($P_{stray}$):** Yukarıdaki sınıflara tam girmeyen ikincil kaçak akı ve yük kaynaklı ek kayıplardır.

```mermaid
flowchart LR
    Pin["Giriş Gücü (P(in) = V(T) · I(L))"] --> Step1["Bakır ve Fırça Kayıpları Sonrası"]
    Pin -.->|"P(A) = I(A)²·R(A) ve P(F) = I(F)²·R(F)"| L1["Kayıp 1 — Bakır Kayıpları (P(Cu))"]
    Pin -.->|"P(fırça) = V(BD) · I(A)"| L2["Kayıp 2 — Fırça Düşümü Kayıpları"]
    Step1 --> Step2["Dönme ve Dağılma Kayıpları Sonrası"]
    Step1 -.->|"P(rot) = P(demir) + P(mek)"| L3["Kayıp 3 ve 4 — Mekanik ve Çekirdek Kayıpları"]
    Step1 -.->|"P(dağılma) ≈ %1 · P(in)"| L4["Kayıp 5 — Dağılma Kayıpları"]
    Step2 --> Pout["Mekanik Çıkış Gücü (P(out))"]
    Pout --> Verim["Verim: η = (P(out) / P(in)) · %100"]
```

#### 1. Bakır Kayıpları ve Sargı Dirençlerinin Deneysel Belirlenmesi

Motordaki bakır kayıpları, makinanın akım bilgileri ile endüvi ve uyarma devresi dirençlerinden ($P_A = I_A^2 R_A$ ve $P_F = I_F^2 R_F$) hesaplanır. Bu iki direncin deneysel olarak belirlenmesi şu prosedürlerle yapılır:

##### Endüvi Devresi Direncinin Belirlenmesi (Kilitli Rotor Deneyi)
1. Motorun dönmemesi için **rotor mekanik olarak tutulur (kilitlenir)**.
2. Endüvi uçlarına **küçük bir doğru gerilim** uygulanır.
3. Endüviden akan akım, makinanın **nominal (tam yük) endüvi akımına** eşit olana kadar uygulanan bu gerilim artırılıp ayarlanır.
4. Uygulanan gerilimin oluşan endüvi akımına oranı $R_A$ olarak hesaplanır:
   $$R_A = \frac{V_{A,\text{deney}}}{I_{A,\text{nominal}}}$$
* **Neden Tam Yük Akımında Yapılır?** İletken direnci $R_A$ sıcaklıkla değişir. Deney akımının tam yük nominal değerine eşit tutulmasının nedeni, endüvi sargılarının kendi **normal çalışma sıcaklığı civarında** ısınmasını sağlayarak gerçekçi direnç ölçümü yapmaktır.

> [!WARNING]
> **Ölçülen $R_A$ Değerindeki Sapma Nedenleri:** Kilitli rotor yöntemiyle elde edilen $R_A$ değeri iki nedenden ötürü tam olarak doğru olmayabilir:
> 1. **Soğutma Etkisi:** Motor normal çalışma sırasında dönerken oluşan hava akımı ve soğutma etkisi, rotor hareketsiz tutulduğu bu deney durumunda oluşmaz (sıcaklık daha yüksek çıkabilir).
> 2. **Deri Olayı (Skin Effect):** Normal çalışma sırasında rotor iletkenlerinde alternatif (AA) gerilim ve akım değişimi indüklendiği için, iletken kesitinde akım dağılımını yüzeye iterek endüvi direncini bir miktar artıran **deri olayı** mevcuttur (DA ölçümünde bu etki görülmez).

##### Uyarma Devresi Direncinin Belirlenmesi
* Uyarma devresine **nominal uyarma gerilimi** uygulanır ve devreden geçen uyarma akımı ölçülür.
* Uyarma direnci $R_F$, uygulanan uyarma geriliminin oluşan uyarma akımına oranıdır:
  $$R_F = \frac{V_{F,\text{nominal}}}{I_{F,\text{nominal}}}$$

#### 2. Fırça Gerilim Düşümü Kayıpları

* Fırça düşümü kayıpları kimi analizlerde bakır kayıpları ile birlikte yaklaşık olarak ele alınabilir.
* Ayrı olarak hesaplanmak istendiğinde, kullanılan belirli bir fırça tipi için akıma karşı temas potansiyeli eğrisinden fırça gerilim düşümü ($V_{BD}$) belirlenir.
* Fırça düşümü kayıp gücü, fırça gerilim düşümü $V_{BD}$ ile endüvi akımının çarpımına eşittir:
  $$P_{brush} = V_{BD} I_A$$

#### 3. Çekirdek ve Mekanik Kayıplar: Boştaki Dönme Kayıpları

Çekirdek kayıpları ($P_{core}$) ve mekanik kayıplar ($P_{mech}$) uygulamada genellikle **birlikte** belirlenir:
* Bir motorun **boşta** ve **nominal hızına yakın bir hızda** serbestçe dönmesine izin verilirse, milde mekanik yük olmadığından motorun **çıkış gücü sıfırdır** ($P_{out} = 0$).
* Bu durumda motora verilen elektriksel giriş gücünün tamamı kayıplara harcanır. Giriş gücünden uyarma bakır kayıpları çıkarılırsa (ve boştaki çok küçük endüvi $I_A^2 R_A$ bakır kaybı ile fırça düşümü kaybı ihmal edilirse), kalan güç yani **boştaki endüvi giriş gücü**, bu hızdaki makinanın mekanik ve çekirdek kayıplarının toplamına eşittir.
* Bu toplam kayba motorun **boştaki dönme kayıpları ($P_{rot}$)** denir:
  $$P_{rot} = P_{core} + P_{mech} \approx V_{T,\text{boş}} \cdot I_{A,\text{boş}}$$
* Motorun çalışma hızı kayıpların ölçüldüğü boştaki hızla yaklaşık aynı kaldığı sürece, boştaki dönme kayıpları ($P_{rot}$), makinanın tam yük altındaki mekanik ve çekirdek kayıplarının oldukça iyi bir tahminini verir.

#### 4. Genel Güç Dengesi ve Verim Formülleri

Motorun elektriksel giriş gücü, tüm kayıplar çıkarıldıktan sonraki mekanik çıkış gücü ve yüzde verimi:

$$P_{in} = V_T I_L$$

$$P_{out} = P_{in} - P_{brush} - P_{Cu} - P_{core} - P_{mech} - P_{stray}$$

$$\eta = \frac{P_{out}}{P_{in}} \times 100\%$$

*(Burada toplam bakır kaybı $P_{Cu} = P_A + P_F = I_A^2 R_A + I_F^2 R_F$ ve dönme kayıpları $P_{rot} = P_{core} + P_{mech}$ şeklindedir.)*

---

#### 📌 Uygulama Örneği 2: 50-hp Şönt DA Motorun Çıkış Gücü ve Verimi

**Soru Metni:**
$50\text{ hp}$, $250\text{ V}$, $1200\text{ dev/dak}$ şönt DA motoru $5\text{ A}$'lik bir nominal uyarma akımına ve $170\text{ A}$ nominal endüvi akımına sahiptir. Rotor tutulduğu zaman $10.2\text{ V}$'luk bir endüvi gerilimi $170\text{ A}$'lik akım üretir ve $250\text{ V}$'luk uyarma gerilimi $5\text{ A}$'lik bir uyarma akımı oluşturur. Fırça gerilim düşümü $2\text{ V}$ kabul edilir. Boşta $240\text{ V}$'a eşit bir uç gerilimi ile endüvi akımı $13.2\text{ A}$'e, uyarma akımı $4.8\text{ A}$'e ve motorun hızı $1150\text{ dev/dak}$'ya eşittir.
* **(a)** Bu motorun **çıkış gücü nominal koşullarda** ne kadardır?
* **(b)** Motorun **verimi** nedir?

**Verilenler:**
* Nominal değerler: $V_T = 250\text{ V}$, $I_A = 170\text{ A}$, $I_F = 5\text{ A} \implies I_L = I_A + I_F = 170 + 5 = 175\text{ A}$
* Kilitli rotor deneyi: $V_{A,\text{deney}} = 10.2\text{ V}$, $I_{A,\text{deney}} = 170\text{ A}$
* Uyarma devresi testi: $V_F = 250\text{ V}$, $I_F = 5\text{ A}$
* Fırça gerilim düşümü: $V_{BD} = 2\text{ V}$
* Boşta çalışma testi: $V_{T,\text{boş}} = 240\text{ V}$, $I_{A,\text{boş}} = 13.2\text{ A}$, $I_{F,\text{boş}} = 4.8\text{ A}$, $n_{\text{boş}} = 1150\text{ dev/dak}$

![50-hp Şönt DA Motor Çıkış Gücü ve Verim Örneği Eşdeğer Devresi](images/da_verim_ornek2_sont_devre.jpg)

**Basit Çözüm:**

* $R_A = \dfrac{10.2}{170} = 0.06\,\Omega$, $\;R_F = \dfrac{250}{5} = 50\,\Omega$, $\;I_L = 170 + 5 = 175\text{ A}$
* $P_{in} = 250 \times 175 = 43750\text{ W}$
* Kayıplar: $P_A = 170^2(0.06) = 1734\text{ W}$, $\;P_F = 5^2(50) = 1250\text{ W}$, $\;P_{brush} = 2(170) = 340\text{ W}$, $\;P_{rot} = 240(13.2) = 3168\text{ W}$, $\;P_{stray} = 0.01(43750) = 437.5\text{ W}$
* **(a)** $P_{out} = 43750 - (1734 + 1250 + 340 + 3168 + 437.5) \approx \mathbf{36820\text{ W}}$
* **(b)** $\eta = \dfrac{36820}{43750} \times 100\% = \mathbf{84.2\%}$

**Adım Adım Çözüm:**

**(a) Motorun Nominal Çıkış Gücünün Bulunması:**

1. **Endüvi ve Uyarma Dirençlerinin Hesaplanması:**
   $$R_A = \frac{10.2\text{ V}}{170\text{ A}} = 0.06\,\Omega$$
   $$R_F = \frac{250\text{ V}}{5\text{ A}} = 50\,\Omega$$

2. **Tam Yükteki Bakır Kayıpları ($P_{Cu} = P_A + P_F$):**
   * Endüvi $I^2R$ kayıpları tam yükte:
     $$P_A = I_A^2 R_A = (170\text{ A})^2 (0.06\,\Omega) = 1734\text{ W}$$
   * Uyarma devresi $I^2R$ kayıpları:
     $$P_F = I_F^2 R_F = (5\text{ A})^2 (50\,\Omega) = 1250\text{ W}$$

3. **Tam Yükteki Fırça Kayıpları:**
   $$P_{brush} = V_{BD} I_A = (2\text{ V})(170\text{ A}) = 340\text{ W}$$

4. **Boştaki Dönme Kayıpları ($P_{rot}$):**
   Tam yükteki dönme kayıpları boştaki dönme kayıplarına temelde eşdeğerdir ve motorun boştaki ($1150\text{ dev/dak}$) ile tam yükteki ($1200\text{ dev/dak}$) hızları arasında önemli bir fark yoktur. Bu kayıplar, boşta endüvi devresindeki giriş gücü belirlenerek ve boştaki endüvi bakır ile fırça düşümü kayıplarının ihmal edildiği kabul edilerek saptanır:
   $$P_{rot} = P_{core} + P_{mech} = (240\text{ V})(13.2\text{ A}) = 3168\text{ W}$$

5. **Nominal Yükte Giriş Gücü ve Dağılma Kayıpları:**
   * Nominal yükte giriş gücü:
     $$P_{in} = V_T I_L = (250\text{ V})(175\text{ A}) = 43750\text{ W}$$
   * Dağılma kayıpları ($P_{stray}$), burada giriş gücünün $\%1$'i olarak alınmıştır:
     $$P_{stray} = (0.01)(43750\text{ W}) = 437.5\text{ W}$$

6. **Nominal Yükte Çıkış Gücü ($P_{out}$):**
   $$P_{out} = P_{in} - P_{brush} - P_{Cu} - P_{core} - P_{mech} - P_{stray}$$
   $$P_{out} = 43750\text{ W} - 340\text{ W} - 1734\text{ W} - 1250\text{ W} - 3168\text{ W} - (0.01)(43750\text{ W}) = 36820\text{ W}$$
   *(Kesin çıkarma sonucu $36820.5\text{ W} \approx 36820\text{ W}$'tır.)*

**(b) Tam Yükte Motor Veriminin Bulunması:**
$$\eta = \frac{P_{out}}{P_{in}} \times 100\%$$
$$\eta = \frac{36820\text{ W}}{43750\text{ W}} \times 100\% = 84.2\%$$

---

## Bölüm 11: Doğru Akım (DA) Generatörleri

> [!NOTE]
> **Kapsam Notu:** Bu bölümün **11.1 (DA Generatörlere Giriş)** ve **11.2 (Serbest Uyartımlı DA Generatör + 172 kW Uygulama Örneği)** kısımları resmi LMS ders kapsamındadır. **11.3–11.6** alt bölümleri (Şönt, Seri ve Kompunt DA Generatörler) ise aşağıda ayrıca işaretlenen Telegram arşivi ek içeriğidir.

### 11.1. DA Generatörlere Giriş, Temel Denklemler, Güç Akışı ve Gerilim Regülasyonu

Doğru akım (DA) generatörleri, dış bir tahrik makinasından (*birincil hareketlendirici*: buhar türbini, dizel motor veya elektrik motoru) aldıkları **mekanik enerjiyi doğru akım elektrik enerjisine** dönüştüren makinalardır. Aksi belirtilmedikçe tahrik makinasının generatörü **sabit hızda** döndürdüğü kabul edilir. Modern güç sistemlerinde doğrudan DA generatör kullanımı oldukça nadirdir; otomobiller gibi DA gerektiren çağdaş sistemlerde dahi DA generatör yerine **alternatör (AA generatör) + doğrultucu** düzeneği tercih edilir.

Uyarma sargısının besleme ve bağlantı biçimine göre **5 temel DA generatör tipi** vardır:

1. **Serbest Uyartımlı DA Generatör** *(uyarma devresi harici ayrı bir DA kaynağı ile beslenir)*
2. **Şönt (Paralel) Uyartımlı DA Generatör** *(uyarma sargısı endüviye paraleldir)*
3. **Seri DA Generatör** *(uyarma sargısı endüviyle seridir)*
4. **Eklemeli Kompunt DA Generatör** *(hem şönt hem seri uyarmalı; seri akı şönt akıyı destekler: Aşırı / Düz / Alt kompunt)*
5. **Diferansiyel Kompunt DA Generatör** *(hem şönt hem seri uyarmalı; seri akı şönt akıya zıt yöndedir)*

#### Ortak Temel Denklemler ve Eşdeğer Devre Notları
- **İndüklenen İç Gerilim (EMK):** $E_A = K \phi \omega_m \implies$ sabit akıda hız ölçeklemesi $\dfrac{E_A}{E_{A0}} = \dfrac{n}{n_0}$
- **İndüklenen (Karşı Koyucu) Moment:** $\tau_{\text{ind}} = K \phi I_A$ *(generatörde dönüş yönüne ters yönde etkiyerek mekanik tahrik makinasına yük oluşturur)*
- **Endüvi Çıkış KVL Bağıntısı:**
  - Seri sargısız makinalar (Serbest / Şönt): $V_T = E_A - I_A R_A$
  - Seri sargılı makinalar (Seri / Kompunt): $V_T = E_A - I_A (R_A + R_S)$
- **Fırça Gerilim Düşümü ($V_{\text{fırça}}$) Polaritesi ve Basitleştirilmiş Devre:** Generatörde endüvi akımı $I_A$ endüviden **dışarı** doğru aktığı için fırça gerilim düşümü ($V_{\text{fırça}}$) kutuplaması DA motora göre **terstir** ve indüklenen $E_A$ gerilimine karşı koyar ($V_T = E_A - I_A R_A - V_{\text{fırça}}$). Basitleştirilmiş uyartım devresinde ayarlı direnç ile sargı direnci tek bir eşdeğer alan direnci olarak birleştirilebilir ($R_{F,\text{top}} = R_F + R_{\text{adj}}$).

#### Güç Akışı ve Gerilim Regülasyonu (VR)
Generatörde güç akışı motorun tam tersi yönde (**Mekanik Giriş $\to$ Elektromekanik Dönüşüm $\to$ Elektriksel Çıkış**) ilerler:
$$P_{in} = \tau_{\text{uyg}}\omega_m, \qquad P_{\text{conv}} = \tau_{\text{ind}}\omega_m = E_A I_A, \qquad P_{out} = V_T I_L, \qquad \eta = \frac{P_{out}}{P_{in}} \times 100\%$$

![Doğru Akım (DA) Generatörü Güç Akış Diyagramı](images/da_gen_guc_akis_diyagrami.svg)

Bir DA generatörün yük altındaki uç gerilimi kararlılığı **Gerilim Regülasyonu ($VR$)** ile ölçülür:
$$VR = \frac{V_{\text{nl}} - V_{\text{fl}}}{V_{\text{fl}}} \times 100\%$$
*(Burada $V_{\text{nl}}$ boşta, $V_{\text{fl}}$ tam yükteki uç gerilimidir. Yükle gerilim düşerse $VR > 0$ — düşen karakteristik; sabit kalırsa $VR = 0\%$; yükselirse $VR < 0$ — yükselen karakteristik olur.)*

---

### 11.2. Serbest Uyartımlı DA Generatör

**Serbest uyartımlı DA generatörde** uyarma devresi, endüviden tamamen bağımsız ayrı bir doğru gerilim kaynağından ($V_F$) beslenir. Endüvi akımı doğrudan yük akımına eşittir (boşta çalışmada $I_A = 0 \implies V_T = E_A$):
$$I_L = I_A, \qquad I_F = \frac{V_F}{R_F + R_{\text{adj}}}, \qquad V_T = E_A - I_A R_A$$

![Serbest Uyartımlı DA Generatör Eşdeğer Devresi ve Uç Karakteristiği](images/da_gen_serbest_esdeger_ve_karakteristik.svg)

* **Uç Karakteristiği ($V_T - I_L$):**
  * **Kompanzasyon sargılı makinada** endüvi reaksiyonu yoktur ($\phi$ sabittir); yük akımı $I_L$ arttıkça $V_T$, yalnızca doğrusal $I_A R_A$ omik gerilim düşümü kadar azalır. *(Aksi açıkça belirtilmedikçe generatörde kompanzasyon sargısı bulunduğu varsayılır.)*
  * **Kompanzasyon sargısız makinada** ise yük akımı arttıkça artan endüvi reaksiyonu ($\mathcal{F}_{AR}$) net MMK'yı ve akıyı zayıflatır ($\mathcal{F}_{\text{net}} = N_F I_F - \mathcal{F}_{AR} \implies I_F^* = I_F - \frac{\mathcal{F}_{AR}}{N_F}$); bu nedenle $E_A$ de düşer ve uç gerilimi $V_T$ daha hızlı azalır.
* **Uç Geriliminin ($V_T$) Kontrol Yöntemleri ve Dirençsel Yük Doğrusu Analizi:**
  1. **Tahrik hızı ($\omega_m$) değişimi:** Hız artırılırsa $E_A = K\phi\omega_m$ ve dolayısıyla $V_T$ artar *(genellikle sabit hız tercih edildiğinden daha az kullanılır)*.
  2. **Uyarma direnci ($R_{\text{adj}}$) kontrolü:** $R_{\text{adj}}$ azaltılırsa $I_F$ artar $\implies \phi$ artar $\implies E_A$ ve $V_T$ artar *(pratikte en yaygın yöntemdir)*.
  3. **Dirençsel Yük ($R_L = V_T / I_L$) Altında Çalışma Noktası:** Generatör uçlarına sabit bir $R_L$ direnci bağlandığında sistemin çalışma noktası $P_1(I_L, V_T)$, orijinden geçen $V_T = I_L R_L$ **yük doğrusu** ile generatörün $V_T - I_L$ **uç karakteristiğinin** kesişim noktasıdır. Alan direnci azaltıldığında ($R_F \downarrow \implies I_F \uparrow \implies \phi \uparrow \implies E_A \uparrow$) generatör uç karakteristiği kendisine paralel biçimde yukarı kayar ve çalışma noktası yük doğrusu üzerinde yukarı tırmanarak daha yüksek bir $(I_L', V_T')$ noktasına taşınır.

![Serbest Uyartımlı DA Generatörde Dirençsel Yük Doğrusu ve Alan Direnci ile Uç Gerilimi Kontrolü](images/da_gen_serbest_yuk_kontrol.svg)

---

#### 📌 Uygulama Örneği 1: 172 kW Serbest Uyartımlı DA Generatör Analizi

**Soru:** Serbest uyartımlı bir DA generatörü $172\text{ kW}$, $430\text{ V}$, $400\text{ A}$ ve $1800\text{ d/d}$ anma değerlerine sahiptir. Generatörün $n_0 = 1800\text{ d/d}$ hızı için mıknatıslanma eğrisi aşağıda verilmiştir. Makine parametreleri:
$$R_A = 0.05\ \Omega, \quad R_F = 20\ \Omega, \quad R_{\text{adj}} = 0\text{–}300\ \Omega, \quad V_F = 430\text{ V}, \quad N_F = 1000\ \text{sarım/kutup}$$

* **a)** Uyartım devresindeki ayarlı direnç $R_{\text{adj}} = 63\ \Omega$ yapılır ve tahrik makinası generatörü $1600\text{ d/d}$ hızda döndürürse, generatörün boştaki uç gerilimi ne olur?
* **b)** Generatör uçlarına $360\text{ A}$'lik bir yük bağlanırsa uç gerilimi ne olur? *(Generatörün kompanzasyon sargısı olduğunu kabul ediniz.)*
* **c)** Generatör uçlarına $360\text{ A}$'lik yük bağlıyken kompanzasyon sargılarının **bulunmaması** durumunda uç gerilimi ne olur? *(Bu yükte endüvi reaksiyonunun $\mathcal{F}_{AR} = 450\ \text{A}\cdot\text{sarım}$ olduğunu kabul ediniz.)*
* **d)** Uç gerilimini (a) şıkkındaki boştaki değere geri getirmek için nasıl bir ayarlama yapılmalıdır? Açıklayınız.
* **e)** Uç gerilimini boştaki değerine getirmek için ne kadarlık uyarma akımı gerekir ve $R_{\text{adj}}$ direnci kaça ayarlanmalıdır? *(Kompanzasyon sargısının var olduğunu kabul ediniz.)*

![172 kW Serbest Uyartımlı DA Generatör Mıknatıslanma Eğrisi (1800 d/d)](images/da_gen_miknatislanma_172kw.png)

**Basit Çözüm:**

* **a)** $I_F = \dfrac{430}{20+63} \approx 5.2\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 430\text{ V} \implies V_T = E_A = 430\cdot\dfrac{1600}{1800} = \mathbf{382\text{ V}}$
* **b)** $V_T = 382 - 360(0.05) = \mathbf{364\text{ V}}$
* **c)** $I_F^* = 5.2 - \dfrac{450}{1000} = 4.75\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 410\text{ V} \implies E_A = 410\cdot\dfrac{1600}{1800} = 364\text{ V} \implies V_T = 364 - 18 = \mathbf{346\text{ V}}$
* **d)** $R_{\text{adj}}$ azaltılır ($R_{\text{adj}}\downarrow \Rightarrow I_F\uparrow \Rightarrow \phi\uparrow \Rightarrow E_A\uparrow \Rightarrow V_T\uparrow$).
* **e)** $E_A = 382 + 18 = 400\text{ V} \implies E_{A0} = 400\cdot\dfrac{1800}{1600} = 450\text{ V} \xrightarrow{\text{eğri}} I_F = \mathbf{6.15\text{ A}} \implies R_{\text{adj}} = \dfrac{430}{6.15} - 20 = \mathbf{49.92\,\Omega \approx 50\,\Omega}$

**Çözüm:**

- **a) Boştaki uç gerilimi ($R_{\text{adj}} = 63\ \Omega$, $n = 1600\text{ d/d}$):**
  $$I_F = \frac{V_F}{R_F + R_{\text{adj}}} = \frac{430}{20 + 63} = \frac{430}{83} \approx 5.2\text{ A}$$
  $1800\text{ d/d}$ mıknatıslanma eğrisinden $I_F = 5.2\text{ A}$ için $E_{A0} = 430\text{ V}$ okunur. Hız $1600\text{ d/d}$'ya ölçeklenir:
  $$E_A = E_{A0}\frac{n}{n_0} = 430 \times \frac{1600}{1800} = \mathbf{382\text{ V}}$$
  Boşta çalışmada $I_A = 0$ olduğundan:
  $$V_T = E_A = \mathbf{382\text{ V}}$$

- **b) $I_L = 360\text{ A}$ yükte kompanzasyon sargılı uç gerilimi:**
  Kompanzasyon sargısı endüvi reaksiyonunu sıfırladığı için $\phi$ ve $E_A = 382\text{ V}$ sabit kalır. Serbest uyartımlı generatörde $I_A = I_L = 360\text{ A}$'dir:
  $$V_T = E_A - I_A R_A = 382 - (360)(0.05) = 382 - 18 = \mathbf{364\text{ V}}$$

- **c) $I_L = 360\text{ A}$ yükte kompanzasyon sargısız uç gerilimi ($\mathcal{F}_{AR} = 450\ \text{A}\cdot\text{sarım}$):**
  Endüvi reaksiyonu nedeniyle etkin uyarma akımı azalır:
  $$I_F^* = I_F - \frac{\mathcal{F}_{AR}}{N_F} = 5.2 - \frac{450}{1000} = 5.2 - 0.45 = 4.75\text{ A}$$
  Mıknatıslanma eğrisinden ($1800\text{ d/d}$'da) $I_F^* = 4.75\text{ A}$ için $E_{A0} = 410\text{ V}$ okunur. $1600\text{ d/d}$ hızdaki iç gerilim ve uç gerilimi:
  $$E_A = 410 \times \frac{1600}{1800} = \mathbf{364\text{ V}}$$
  $$V_T = E_A - I_A R_A = 364 - (360)(0.05) = 364 - 18 = \mathbf{346\text{ V}}$$

- **d) Uç gerilimini yükseltmek için gereken ayarlama:**
  Hız sabit tutularak uç gerilimini artırmanın pratik yolu **uyarma devresindeki ayarlı direnç $R_{\text{adj}}$ değerini azaltmaktır**. $R_{\text{adj}} \downarrow \implies I_F \uparrow \implies \phi \uparrow \implies E_A \uparrow \implies V_T = E_A - I_A R_A \uparrow$ zinciriyle uç gerilimi tekrar $382\text{ V}$ seviyesine çıkarılır.

- **e) Kompanzasyonlu durumda $V_T = 382\text{ V}$ için gerekli $I_F$ ve $R_{\text{adj}}$:**
  $$E_A = V_T + I_A R_A = 382 + (360)(0.05) = 382 + 18 = 400\text{ V} \quad (1600\text{ d/d'da})$$
  Bu iç gerilim değeri eğri hızı olan $1800\text{ d/d}$'ya çevrilir:
  $$E_{A0} = E_A \frac{n_0}{n} = 400 \times \frac{1800}{1600} = \mathbf{450\text{ V}}$$
  Mıknatıslanma eğrisinden $E_{A0} = 450\text{ V}$ için gerekli uyarma akımı **$I_F = 6.15\text{ A}$** okunur. Toplam uyarma direnci ve ayarlı direnç:
  $$R_F + R_{\text{adj}} = \frac{V_F}{I_F} = \frac{430}{6.15} = 69.92\ \Omega \;\Longrightarrow\; R_{\text{adj}} = 69.92 - 20 = \mathbf{49.92\ \Omega \approx 50\ \Omega}$$

---

<!-- LMS_EXTRA_START: Bölüm 11 (11.3–11.6) — Şönt, Seri ve Kompunt DA Generatörler -->

> [!EXTRA]
> **LMS Dışı Ek Alt Bölümler (11.3–11.6 • Telegram Arşivi):** Resmi LMS ders kapsamı **11.2 (Serbest Uyartımlı DA Generatör)** ile sona ermektedir. Aşağıdaki Şönt, Seri ve Kompunt DA Generatör alt bölümleri Telegram ders arşivindeki ek notlardan müfredatı bütünleştirmek amacıyla derlenmiştir.

### 11.3. Şönt DA Generatör

**Şönt DA generatörde** uyarma sargısı endüvi uçlarına paralel bağlıdır; harici bir $V_F$ kaynağı gerekmez, kendi uyarma akımını kendi uç geriliminden besler:
$$I_A = I_L + I_F, \qquad I_F = \frac{V_T}{R_F + R_{\text{adj}}}, \qquad V_T = E_A - I_A R_A$$

![Şönt DA Generatör Eşdeğer Devresi ve Kendi Kendine Gerilim Oluşumu (LMS Dışı • Telegram)](images/da_gen_sont_buildup_kritik_direnc.svg)

#### Kendi Kendine Uyarılma (Gerilim Oluşumu / Build-up) Mekanizması
1. Makina dönerken kutup nüvelerindeki **artık manyetizma ($\phi_{\text{res}}$)** nedeniyle başlangıçta küçük bir artık iç gerilim ($E_{A,\text{res}} = K\phi_{\text{res}}\omega_m \approx 2\text{–}5\text{ V}$) indüklenir.
2. Bu küçük gerilim şönt uyarma devresinden $I_F = V_T / R_{F,\text{top}}$ akımı geçirir.
3. Doğru bağlantı yönünde bu akım artık akıyı destekleyerek $\phi$'yi artırır; artan $\phi$ daha büyük $E_A$, daha büyük $V_T$ ve daha büyük $I_F$ üretir.
4. Bu pozitif geri besleme, mıknatıslanma eğrisi ($E_A - I_F$) ile uyarma direnci doğrusunun ($V_T = I_F R_{F,\text{top}}$) kesiştiği **kararlı boşta çalışma gerilimine ($V_{T,\text{nl}}$)** kadar devam eder.

#### Kritik Alan Direnci (R_kritik) ve Gerilim Oluşamama Nedenleri
$V_T = I_F R_{F,\text{top}}$ doğrusunun mıknatıslanma eğrisinin doğrusal bölgesine teğet/paralel olduğu direnç değerine **kritik alan direnci ($R_{\text{kritik}}$)** denir. Bir şönt generatörün boşta gerilim oluşturamamasının üç temel nedeni vardır:
1. **$R_{F,\text{top}} > R_{\text{kritik}}$ olması:** Direnç doğrusu mıknatıslanma eğrisini yalnızca artık gerilim civarında keser, gerilim yükselmez *(çözüm: $R_{\text{adj}}$ azaltılmalı veya hız artırılmalıdır — hız düştükçe $R_{\text{kritik}}$ de küçülür)*.
2. **Artık akının ($\phi_{\text{res}}$) sıfır olması:** Uzun süre çalışmamış veya darbe almış makinalarda başlangıç gerilimi doğmaz *(çözüm: uyarma sargısına kısa süre harici bir akü/DA kaynağı bağlanarak "uyarma ateşlemesi" yapılır)*.
3. **Uyarma bağlantısının veya dönüş yönünün ters olması:** Başlangıç akımı artık akıyı desteklemek yerine zayıflatır ve mevcut artık gerilim de söner *(çözüm: uyarma uçları veya dönüş yönü ters çevrilir)*.

#### Yük Altında Uç Geriliminin Düşüş Nedenleri (3 Etki)
Şönt generatöre yük bağlandığında ($I_L \uparrow$) uç gerilimi $V_T$, serbest uyartımlı generatöre göre **daha keskin** düşer:
1. **Endüvi direnci gerilim düşümü:** $I_A = I_L + I_F$ arttıkça $I_A R_A$ düşümü artar.
2. **Endüvi reaksiyonu (kompanzasyonsuzsa):** Yükle artan $\mathcal{F}_{AR}$ net akıyı ($\phi$) ve $E_A$'yı azaltır.
3. **Uyarma akımının zayıflaması (geri besleme etkisi):** $V_T$ düştüğü anda $I_F = V_T / R_{F,\text{top}}$ akımı da düşer; bu durum $\phi$ ve $E_A$'yı ek olarak aşağı çekerek $V_T$ düşüşünü büyütür.

---

### 11.4. Seri DA Generatör

**Seri DA generatörde** uyarma sargısı endüvi ile seri bağlıdır ($N_{SE}$ sarım, düşük direnç $R_S$); bu yüzden tek akım geçer:
$$I_A = I_S = I_L, \qquad V_T = E_A - I_A (R_A + R_S)$$

* **Uç Karakteristiği ($V_T - I_L$):**
  * Boşta ($I_L = 0$) akı yalnızca artık manyetizmadan ibaret olduğu için uç gerilimi çok küçüktür ($\approx 2\text{–}5\text{ V}$).
  * Yük akımı $I_L$ arttıkça uyarma akısı da doğrudan arttığından $E_A$ ve $V_T$ hızla yükselir.
  * Kutup nüvesi **manyetik doyuma** yaklaştıkça $E_A$'daki artış yavaşlar; büyük akımlarda $I_A(R_A+R_S)$ omik düşümü ve endüvi reaksiyonu baskın çıkar ve $V_T$ hızla aşağı düşer *(tepe yapıp inen karakteristik)*.
* **Kullanım Alanı:** Uç gerilimi yüke aşırı duyarlı olduğundan sabit gerilim beslemesi için uygun değildir; ark kaynağı ve hat düşümü dengeleyici özel seri yükseltici (*booster*) devrelerinde kullanılır.

---

### 11.5. Kompunt DA Generatörler (Eklemeli ve Diferansiyel)

**Kompunt DA generatörlerde** hem şönt ($N_F$) hem seri ($N_{SE}$) uyarma sargısı bulunur. Uzun-şönt bağlantıda temel denklemler:
$$I_A = I_L + I_F, \qquad V_T = E_A - I_A (R_A + R_S), \qquad I_F^* = I_F \pm \frac{N_{SE}}{N_F} I_A - \frac{\mathcal{F}_{AR}}{N_F}$$

![Seri ve Uzun-Şönt Kompunt DA Generatör Eşdeğer Devreleri (LMS Dışı • Telegram)](images/da_gen_seri_ve_kompunt_devreler.svg)

#### 1. Eklemeli Kompunt DA Generatör (+ işareti)
Seri sargı MMK'sı şönt sargı MMK'sını destekler; yük akımı arttıkça $I_A(R_A+R_S)$ düşümüne karşın ek seri akı sayesinde gerilim düşüşü dengelenebilir veya aşılabilir. Seri sargı sarım sayısına ($N_{SE}$) veya paralel bağlanan şöntleyici (*diverter*) dirence ($R_{\text{div}}$) göre üç alt tipe ayrılır:
* **Alt Kompunt (*Under-compounded*, az $N_{SE}$):** $I_A(R_A+R_S)$ düşümü baskındır; tam yük gerilimi boştakinden küçüktür ($V_{\text{fl}} < V_{\text{nl}}$, $VR > 0$).
* **Düz Kompunt (*Flat-compounded*, orta $N_{SE}$):** Seri akının gerilimi artırıcı etkisi ile omik/endüvi reaksiyonu düşümleri tam yükte birbirini dengeler; tam yük gerilimi boştaki gerilime eşittir ($V_{\text{fl}} = V_{\text{nl}}$, $VR \approx 0\%$).
* **Aşırı Kompunt (*Over-compounded*, büyük $N_{SE}$):** Seri akı baskındır; yük arttıkça uç gerilimi yükselir ($V_{\text{fl}} > V_{\text{nl}}$, $VR < 0$). Uzun DA dağıtım hatlarındaki hat direnci gerilim düşümünü ($I_L R_{\text{hat}}$) telafi ederek yük ucunda sabit gerilim sağlamak için kullanılır.

#### 2. Diferansiyel Kompunt DA Generatör (− işareti)
Seri sargı MMK'sı şönt sargı MMK'sına zıttır. Yük akımı $I_L$ arttıkça hem $I_A(R_A+R_S)$ gerilim düşümü artar hem de $I_F^*$ net akıyı azaltarak $E_A$'yı düşürür. Bu iki etki aynı yönde çalıştığı için $V_T$ yük arttıkça **çok dik biçimde düşer** ve kısa devreye yaklaşırken akım kendi kendini sınırlar. Bu özelliği sayesinde **DA elektrik ark kaynağı makinalarında** tercih edilir (boşta yüksek gerilimle ark tutuşması kolaylaşır, kısa devre anında akım güvenli sınıra düşer).

![Tüm DA Generatör Tiplerinin Uç Gerilimi Karakteristikleri (VT - IL) (LMS Dışı • Telegram)](images/da_gen_tum_tipler_vt_il_karakteristik.svg)

---

### 11.6. DA Generatör Tipleri Karşılaştırma Özeti

| Generatör Tipi | Temel Devre Denklemleri | $V_T - I_L$ Karakteristiği & $VR$ | Başlıca Kullanım Alanı |
| :--- | :--- | :--- | :--- |
| **Serbest Uyartımlı** | $I_L = I_A$, $V_T = E_A - I_A R_A$ | Hafif azalan ($VR > 0$, küçük) | Geniş gerilim aralıklı laboratuvar ve hassas kontrol beslemeleri |
| **Şönt** | $I_A = I_L + I_F$, $V_T = E_A - I_A R_A$ | Serbest uyartımlıdan daha hızlı düşen ($R_F < R_{\text{kritik}}$ şartı) | Akü şarjı, yardımcı doğru akım baraları |
| **Seri** | $I_A = I_S = I_L$, $V_T = E_A - I_A(R_A+R_S)$ | Boşta $\approx 0$, önce yükselen sonra doyup düşen | Seri gerilim yükseltici (*booster*), sabit akım uygulamaları |
| **Eklemeli Kompunt** | $I_F^* = I_F + \frac{N_{SE}}{N_F}I_A - \frac{\mathcal{F}_{AR}}{N_F}$ | Alt ($VR>0$), Düz ($VR\approx 0$), Aşırı ($VR<0$) | Düz/aşırı sabit gerilimli dağıtım sistemleri ve uzun hat beslemeleri |
| **Diferansiyel Kompunt** | $I_F^* = I_F - \frac{N_{SE}}{N_F}I_A - \frac{\mathcal{F}_{AR}}{N_F}$ | Çok dik düşen, kendi kendini sınırlayan | Doğru akım elektrik ark kaynağı makinaları |

<!-- LMS_EXTRA_END: Bölüm 11 (11.3–11.6) Bitti → Bölüm 12 (Hızlı Başvuru Formül Özeti) başlar -->

---

## Bölüm 12: Tüm Dönem Hızlı Başvuru Formül ve Kavram Özeti

Bu özet bölümü, tüm ünitelerde geçen temel formülleri, devre bağıntılarını ve kritik kuralları tek bakışta gözden geçirebilmeniz için derlenmiştir.

### 12.1. Manyetik Devreler ve Temel İndüksiyon

| Kavram / Büyüklük | Formül / İfade | Birim / Kritik Not |
| :--- | :--- | :--- |
| **Dairesel Hareket ve Güç *(LMS Dışı • Telegram)*** | $\omega_m = \dfrac{2\pi n_m}{60}, \quad \tau = rF\sin\theta = J\alpha, \quad P = \tau\omega_m$ | $P(\text{hp}) = \dfrac{\tau(\text{lb}\cdot\text{ft})\,n_m}{5252}$, $1\text{ hp} = 746\text{ W}$ |
| **Manyetomotor Kuvvet (MMK)** | $\mathcal{F} = N i = \phi \mathcal{R} = H l_c$ | $\text{A}\cdot\text{sarım}$ ($\text{A}\cdot\text{turns}$) |
| **Relüktans ve Permeans** | $\mathcal{R} = \dfrac{l_c}{\mu A}, \quad \mathcal{P} = \dfrac{1}{\mathcal{R}}$ | $\mu = \mu_r \mu_0$, $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$ |
| **Akı Yoğunluğu ve Akı** | $B = \mu H, \quad \phi = B A = \dfrac{\mathcal{F}}{\mathcal{R}}$ | Hava aralığında saçaklanma kesit alanını büyütür |
| **Demir (Çekirdek) Kaybı** | $P_i = P_h + P_e = \eta B_m^{1.6} f V + K_e B_m^2 f^2 t^2 V$ | Girdap kaybı sac kalınlığının karesiyle ($t^2$) orantılıdır |
| **Faraday ve Lenz Yasaları** | $e_{\text{ind}} = -N \dfrac{d\phi}{dt} = -\dfrac{d\lambda}{dt}$ | Eksi işareti akı değişimine karşı koyan yönü gösterir |
| **Lorentz Kuvveti ve Hareket EMK'sı** | $\mathbf{F} = i(\mathbf{l} \times \mathbf{B}), \quad e_{\text{ind}} = (\mathbf{v} \times \mathbf{B}) \cdot \mathbf{l}$ | Sırasıyla motor ve generatör çalışmasının temelidir |

### 12.2. Tek Fazlı Transformatörler, Deneyler ve Ototransformatörler

| Konu | Temel Formüller | Kritik Kurallar |
| :--- | :--- | :--- |
| **İdeal Trafo ve Sinüzoidal EMK** | $a = \dfrac{N_1}{N_2} = \dfrac{\tilde{E}_1}{\tilde{E}_2} = \dfrac{\tilde{I}_2}{\tilde{I}_1}, \quad E = 4.44 f N \Phi_m$ | Empedans indirgeme: $Z'_L = a^2 Z_L$ (sekonder $\to$ primer) |
| **Gerçek Trafo ve Uyartım Kolu** | $\tilde{V}_1 = \tilde{E}_1 + \tilde{I}_1(R_1 + jX_1), \quad \tilde{E}_2 = \tilde{V}_2 + \tilde{I}_2(R_2 + jX_2)$ | $\tilde{I}_\Phi = \tilde{I}_c + \tilde{I}_m$ (doyumla sivri $i_m$, 3. harmonik — *LMS Dışı • Telegram*) |
| **Yaklaşık Eşdeğer Devre** | $R_{e1} = R_1 + a^2 R_2, \quad X_{e1} = X_1 + a^2 X_2$ | $\tilde{V}_1 = a\tilde{V}_2 + \tilde{I}_p(R_{e1} + jX_{e1})$ |
| **Gerilim Regülasyonu ($VR\%$)** | $VR\% = \dfrac{V_{2NL} - V_{2FL}}{V_{2FL}} \times 100 = \dfrac{V_1 - aV_2}{aV_2} \times 100$ | Kapasitif (ileri) yükte $VR\%$ sıfır veya negatif olabilir |
| **Verim ve Maksimum Verim** | $\eta = \dfrac{P_o}{P_o + P_m + P_{cu}}, \quad I_{p\eta} = \sqrt{\dfrac{P_m}{R_{e1}}} = I_{pfl}\sqrt{\dfrac{P_m}{P_{cufl}}}$ | Maksimum verim şartı: $P_{cu} = P_m$; $S_{\eta_{\max}} = S_n\sqrt{P_m/P_{cufl}}$ |
| **Açık Devre Deneyi (AG Tarafı)** | $S_{oc} = V_{oc}I_{oc}, \quad Q_{oc} = \sqrt{S_{oc}^2 - P_{oc}^2}, \quad R_{cL} = \dfrac{V_{oc}^2}{P_{oc}}, \quad X_{mL} = \dfrac{V_{oc}^2}{Q_{oc}}$ | Anma gerilimi ve frekansında uygulanır; demir kaybını ölçer |
| **Kısa Devre Deneyi (YG Tarafı)** | $R_{eH} = \dfrac{P_{sc}}{I_{sc}^2}, \quad Z_{eH} = \dfrac{V_{sc}}{I_{sc}}, \quad X_{eH} = \sqrt{Z_{eH}^2 - R_{eH}^2}$ | Anma akımında yapılır; bakır kaybını ölçer |
| **Optimum Tasarım Kriteri** | $I_H^2 R_H = I_L^2 R_L \implies R_H = a^2 R_L = 0.5 R_{eH}, \quad X_H = a^2 X_L = 0.5 X_{eH}$ | DC direnç ölçülemediğinde seri parametreleri ayırır |
| **İdeal & Gerçek Ototrafo *(LMS Dışı • Telegram)*** | $S_{oa} = V_{1a}I_{1a} = V_{2a}I_{2a}$, ortak sargı indisi uyarma koluna verilir | Düşürücüde $a_T^2 R_c \parallel j a_T^2 X_m$; yükselticide $R_c \parallel j X_m$ |

### 12.3. Üç Fazlı Transformatörler ve Ölçüm Transformatörleri

| Konu | Temel Formüller / Değerler | Kritik Not |
| :--- | :--- | :--- |
| **Yıldız ($Y$) ve Üçgen ($\Delta$)** | $Y$: $V_L = \sqrt{3}V_\phi,\ I_L = I_\phi$ \| $\Delta$: $V_L = V_\phi,\ I_L = \sqrt{3}I_\phi$ | $\Delta \to Y$ dönüşümünde hat değerleri değişmez; $\hat{Z}_Y = \dfrac{\hat{Z}_\Delta}{3}$ |
| **Faz Sırası ($Y$ Bağlantı)** | $\tilde{V}_n = \dfrac{\tilde{V}_L}{\sqrt{3}} \angle \pm 30^\circ$ | Pozitif faz sırası (varsayılan): $-30^\circ$; Negatif: $+30^\circ$ |
| **Gerilim Trafosu (GT)** | Sekonder anma: $115\text{ V}$ veya $120\text{ V}$; hatta **paralel** bağlanır | Yayılmış kapasitans riskine karşı sekonderin bir ucu topraklanır |
| **Akım Trafosu (AT)** | Sekonder anma: $5\text{ A}$; hatta **seri** bağlanır | Sekonderi **asla açık devre bırakılmaz** ($\pm 2000\text{ V}$ piki!); kısa devre anahtarı kullanılır |

### 12.4. Doğru Akım (DA) Makinaları

| Makina / Konu | Temel Denklemler | Kritik Davranış / Kural |
| :--- | :--- | :--- |
| **Genel DA Makina** | $E_A = K\phi\omega = K'\phi n, \quad \tau_{\text{ind}} = K\phi I_A, \quad \dfrac{E_A}{E_{A0}} = \dfrac{n}{n_0}$ | Komütatör içteki AC'yi uçta DC'ye çevirir |
| **Hız Regülasyonu ($SR$)** | $SR = \dfrac{n_{nl} - n_{fl}}{n_{fl}} \times 100\%$ | Endüvi reaksiyonu $\phi$'yi azaltır; ara kutup $L\,di/dt$'yi, kompanzasyon alan bozulmasını önler |
| **Şönt / Serbest Uyarmalı Motor** | $V_T = E_A + I_A R_A, \quad I_L = I_A + I_F, \quad I_F^* = I_F - \dfrac{\mathcal{F}_{AR}}{N_F}$ | $n \le n_{\text{baz}}$ için $V_A$ kontrolü (sabit moment); $n > n_{\text{baz}}$ için $R_F$ kontrolü (sabit güç) |
| **Seri DA Motor** | $I_A = I_S = I_L, \quad V_T = E_A + I_A(R_A + R_S), \quad \tau_{\text{ind}} = Kc I_A^2$ | Amper başına en yüksek moment; **kesinlikle boşta çalıştırılmaz!** |
| **Kompunt DA Motor** | $V_T = E_A + I_A(R_A + R_S), \quad I_F^* = I_F \pm \dfrac{N_{SE}}{N_F}I_A - \dfrac{\mathcal{F}_{AR}}{N_F}$ | Eklemeli ($+$): güvenli, hız yükle düşer; Diferansiyel ($-$): kararsız, kaçmaya meyilli |
| **Kayıplar ve Verim** | $P_{\text{in}} = V_T I_L, \quad P_{\text{conv}} = E_A I_A = \tau_{\text{ind}}\omega_m, \quad \eta = \dfrac{P_{\text{out}}}{P_{\text{in}}} \times 100\%$ | 5 kayıp: Bakır ($I^2R$), Fırça ($V_{BD}I_A$), Demir ($B^2 n^{1.5}$), Mekanik ($n^3$), Dağılma ($\approx \%1$) |
| **DA Generatörler *(11.1–11.2 Resmi LMS • 11.3–11.6 LMS Dışı)*** | $V_T = E_A - I_A R_A$ *(seri: $-I_A(R_A+R_S)$)*, $VR = \dfrac{V_{nl} - V_{fl}}{V_{fl}} \times 100\%$ | Şönt build-up şartı $R_F < R_{\text{kritik}}$; düz kompunt $VR \approx 0\%$; diferansiyel kaynakta |

---

## Bölüm 13: Çalışma Soruları ve Uygulama Seti

> [!IMPORTANT]
> **Bu Bölüm Nasıl Hazırlandı?**
> Bu bölümde Elektrik Makinaları I dersinin tüm sınav soru kalıpları konu bazında sınıflandırılmış, aynı mantıktaki soru tipleri birleştirilerek **tamamen özgün sayısal verilere sahip 16 kapsamlı problem**, **16 sözel/kavramsal/grafik sorusu** ve **13.10 altında resmi LMS çalışma sorularından 6 tam çözümlü soru** oluşturulmuştur. Her konunun başında sınavda hangi soru kalıplarının gelebileceği özetlenmiş, her çözüm **strateji + formül seçimi + adım adım hesaplama + kritik tuzak uyarısı** düzeninde konu anlatımlı olarak verilmiştir.
>
> **Sınav Etiketi Rehberi:**
> * **`✅ Kesin Çıkmış Soru Kalıbı`:** Geçmiş vize, final veya bütünleme sınavlarında doğrudan sorulduğu doğrulanan soru kalıpları.
> * **`⭐ Resmi LMS — ✅ Kesin Çıkmış`:** Resmi LMS çalışma soruları dokümanında yer alan ve ders içinde çözülen özgün çıkmış sınav soruları (`13.10`).
> * **`⚠️ Karma (Kesin Çıkmış + Ek Pekiştirme Şıkkı)`:** Ana gövdesi kesin çıkmış olup konuyu bütüncül pekiştirmek için ek alt şık içeren sorular (her şık ayrıca işaretlenmiştir).
> * **`📘 Ek Pekiştirme / Beklenen Kalıp`:** Sınav kağıtlarında birebir yer almasa da ders kapsamı doğrultusunda çıkması muhtemel/pekiştirici soru kalıpları.

---

### 13.0. Sınav Stratejisi: Hangi Konudan Ne Tip Sorular Çıkar?

Elektrik Makinaları I sınavlarında (Vize ve Final) soru dağılımı belirli çekirdek kalıplar etrafında şekillenir. Aşağıdaki matris, tüm konu kategorilerinin sınavlardaki ağırlığını, beklenen soru tiplerini ve en kritik tuzakları özetler:

| Konu Kategorisi | Vize Olasılığı | Final Olasılığı | Beklenen Ana Soru Kalıpları | En Kritik Sınav Tuzağı |
| :--- | :---: | :---: | :--- | :--- |
| **Manyetik Devreler & İndüksiyon** | **Orta** *(güncel dönemlerde artan)* | **Düşük** | Hava aralıklı çekirdekte relüktans/akı bulma, Lorentz ($F=IlB$), Faraday ($e=Blv$) | $\text{cm}^2 \to \text{m}^2$ ve $\text{mm} \to \text{m}$ dönüşümü; saçaklanma yüzdesi verilip verilmediği |
| **İdeal Trafo & Kademeli Hat** | **Orta** | **Düşük** | Temel $a, I_1, P, Q, \Phi_{\max}$ hesabı veya 2 trafolu iletim hattında geriye indirgeme | Empedans indirgemede $a^2$ yönünü karıştırmak ($Z_1 = a^2 Z_2$); güç faktörü açısının işareti |
| **Gerçek Tek Fazlı Trafo** | **Çok Yüksek (~%90+)** | **Yüksek** | Yaklaşık devre ile $\%VR, \eta, P_{\text{Fe}}, P_{\text{Cu}}$, fazör diyagramı, $\eta_{\max}$ koşulundan parametre/kVA bulma, kayıp ayrıştırma | İleri PF'de $+\theta$ yerine $-\theta$ yazmak; $\text{m}\Omega$ birimini $\Omega$'ya çevirmeyi unutmak; kısmi yükte $P_{\text{Cu}} \propto k^2$ |
| **Açık Devre & Kısa Devre Deneyi** | **Çok Yüksek (~%90+)** | **Düşük–Orta** | Tablodan taraf tespiti yapıp AG/YG yaklaşık devre ile 50/50 Tam (T) eşdeğer devre çıkarma | Deney tarafı gizliyken yanlış tarafa indirgemek; **yükseltici** trafoda $a<1$ yüzünden $a^2$'yi ters çarpmak |
| **Ototransformatörler** | **Yüksek (~%65)** | **Orta** | 2 sargılı trafodan yükseltici/düşürücü bağlantı çizme, $S_{oa}$, iletilen vs indüklenen güç, empedanslı yükte % yüklenme | Seri sargı ile ortak sargıyı karıştırmak; yüklenme oranını $P_{\text{yük}}/S_{oa}$ sanmak *(doğrusu $S_{\text{yük}}/S_{oa}$)* |
| **Üç Fazlı Trafolar (Y / Δ)** | **Orta** | **Çok Yüksek** | 3 tek fazlı trafodan banka kurma (V/I/kVA tablosu) ve faz başı eşdeğer devreden $\eta, \%VR$ bulma | $S_{3\phi}$ toplam gücünü 3'e bölmemek; Δ sargıda hat–faz gerilim/akım $\sqrt{3}$ çarpanını unutmak |
| **Ölçü Transformatörleri (AT/GT)** | **Düşük** | **Orta** | AT/GT dönüştürme oranıyla gerçek hat $V, I, P$ bulma ve **AT sekonderi neden açık bırakılmaz?** | AT sekonderini voltmetre gibi açık bırakmanın $\pm 2000\text{ V}$ pik ve doyum tehlikesini eksik yazmak |
| **Şönt & Serbest Uyartımlı DA Motor** | *Vize Dışı* | **Çok Yüksek (Garanti)** | Mıknatıslanma eğrili $F_{AR}$ analizi, $R_F$ veya $V_A$ ile hız kontrolü, sabit moment vs sabit $I_A$ | Sabit momentte $\Phi$ değişince $I_A$'nın da değişeceğini unutmak; $V_{A2}$ yerine $E_{A2}$'de durmak |
| **Seri & Kompunt DA Motor + Verim** | *Vize Dışı* | **Yüksek** | Seri motorda $I_A$ değişimi/seri direnç; eklemeli–diferansiyel kompunt hız/$SR$; kilitli rotor + boşta testten verim | Seri motorda hız oranında $\Phi_1/\Phi_2 = I_{A1}/I_{A2}$ çarpanını unutmak; 5 kayıp kalemini eksik toplamak |
| **DA Generatörler** | *Vize Dışı* | **Çok Yüksek (Garanti)** | Serbest uyartımlıda eğri + farklı hızda boşta aralık + $F_{AR}$ altında geriye doğru $R_{\text{adj}}$ bulma; şönt/kompunt teorik ve eğri yorumu | Eğri referans hızı $n_0$'a ölçeklememek; $E_A = V_T + I_A R_A$ (+) işaretini motorla karıştırmak; geriye doğru $I_F = I_F^* + F_{AR}/N_F$ adımını atlamak |
| **Sözel, Kavramsal & Grafik** | **Yüksek** | **Yüksek** | Fazör diyagramı, kayıp–verim eğrisi, güç akışı, girdap/histerezis, $F_{AR}$, şönt build-up ve karakteristik eğriler | Yalnızca formül yazıp fiziksel neden–sonuç zincirini ($\text{sebep} \to \text{ara etki} \to \text{sonuç}$) açıklamamak |

> [!IMPORTANT]
> **Sınav Kapsamı, Düzeni ve Puanlama Kuralları:**
> * **Kümülatif Final Düzeni:** Final ve bütünleme sınavları kümülatiftir; tipik olarak **~3 final konusu + ~1 vize konusu** (çoğunlukla tek fazlı trafo indirgeme, $\%VR$/verim veya açık/kısa devre deneyi) birlikte sorulur.
> * **Resmi Kapsam Sınırları:** DA makinalarında resmi ders kapsamı **Serbest Uyartımlı DA Generatör** ile sona erer; ototransformatör sorularında ise LMS sunumlarındaki **ideal ototransformatör** kalıbı esas alınır.
> * **Zorunlu Ara Adım / Puanlama Kuralı:** Sınav kâğıtlarında yalnızca nihai sayısal sonuca ulaşmak yeterli görülmez; derste öğretilen çözüm adımları açıkça gösterilmelidir. Özellikle **şönt DA motorda $I_A = I_L - I_F$ çıkarma** ve **şönt DA generatörde $I_A = I_L + I_F$ toplama** düğüm denklemi mutlaka açık adım olarak yazılmalıdır.
> * **Varsayılan %1 Ekstra (Kaçak) Kayıp Kuralı:** DA motor verim sorularında ekstra/kaçak kayıp soruda ayrıca belirtilmese bile varsayılan olarak giriş gücünün **%1'i** ($P_{\text{ekstra}} = 0.01\,P_{\text{in}}$) hesaba katılır.

> [!WARNING]
> **Sınavlarda En Sık Yapılan 12 Kritik Hata ve Tuzak:**
> 1. **Gizli deney tarafı:** Açık devre deneyi genellikle AG tarafında ($V_{oc} \approx V_L$), kısa devre deneyi YG tarafında ($I_{sc} \approx S_n/V_H$) yapılır; tabloda yazmasa bile önce anma akım/gerilimlerinden tarafı doğrulayın.
> 2. **Yükseltici trafo ($V_1 < V_2$) tuzağı:** $a = V_1/V_2 < 1$ olsa bile empedans dönüştürmede **büyük gerilim tarafındaki empedans her zaman daha büyüktür**: $Z_H = (V_H/V_L)^2 Z_L$.
> 3. **Birim tuzakları:** Sekonder $R_2, X_2$ değerleri sıkça $\text{m}\Omega$, alan kesitleri $\text{cm}^2$, hava aralıkları $\text{mm}$, motor güçleri $\text{HP}$ ($1\text{ HP} = 745.7\text{ W}$) verilir.
> 4. **Güç faktörü açısı:** Geri (endüktif) yükte $\vec{I}_p = I_p \angle -\theta$, ileri (kapasitif) yükte $\vec{I}_p = I_p \angle +\theta$ yazılır; $+\theta$ ileri yükte $\%VR$ negatif çıkabilir.
> 5. **3 fazlı trafolarda etiket gerilimi ve 3'e bölme:** Aksi belirtilmedikçe üç fazlı trafo etiket gerilimleri **hat gerilimidir** (yalnızca *"3 adet tek fazlı ... V trafo"* ifadesinde faz gerilimidir). Toplam etiket gücü $S_{3\phi}$ verilince her bir tek fazlı trafonun gücü $S_{1\phi} = S_{3\phi}/3$ alınır; üçgenden yıldıza empedans dönüşümünde de $\hat{Z}_Y = \hat{Z}_\Delta / 3$ uygulanır.
> 6. **Ototransformatör yüklenme oranı:** Yükün çektiği aktif güç $P_{\text{yük}}$ değil, görünür güç $S_{\text{yük}} = V_{2a} I_{\text{yük}}$ anma görünür gücü $S_{oa}$'ya bölünür.
> 7. **Sabit moment ile sabit akımı karıştırmak:** Şönt motorda "sabit yük momenti" denirse $\tau_{\text{ind}} = K\Phi I_A = \text{sbt}$ gereği akı $\Phi$ azaldığında $I_A$ ters orantılı artar; seri motorda ise $\tau = KcI_A^2$ olduğu için sabit momentte hem $I_A$ hem $\Phi$ sabit kalır.
> 8. **Seri motorda akı oranı:** Akım $I_{A1}$'den $I_{A2}$'ye değiştiğinde lineer bölgede $\frac{n_2}{n_1} = \frac{E_{A2}}{E_{A1}} \cdot \frac{I_{A1}}{I_{A2}}$ olmalıdır ($\Phi_1/\Phi_2$ çarpanını atlamak en yaygın vize/final hatasıdır).
> 9. **Mıknatıslanma eğrisi varken $I_F$'leri doğrudan oranlamak:** Soruda akının alan akımıyla doğrusal orantılı olduğu ($\Phi \propto I_F$) açıkça belirtilmedikçe $I_{F1}/I_{F2}$ oranı kullanılamaz; mutlaka eğriden $E_{A0}$ değerleri okunarak $\Phi_1 / \Phi_2 = E_{A0,1} / E_{A0,2}$ kurulmalıdır.
> 10. **Orantı yönünü ters kurmak:** Daima $\frac{E_A}{E_{A0}} = \frac{n}{n_0}$ yazın; mıknatıslanma eğrisinden okunan $E_{A0}$ yalnızca grafiğin üzerindeki $n_0$ hızı içindir.
> 11. **DA generatörde geriye doğru $I_F$ hesabı:** Sabit $V_T$ için yeni $R_{\text{adj}}$ istendiğinde eski $I_F$ kullanılmaz; önce $E_A = V_T + I_A R_A$ ve $E_{A0}$ ile eğriden **etkin akım $I_F^*$** okunur, sonra $I_F = I_F^* + \frac{\mathcal{F}_{AR}}{N_F}$ ile reosta bulunur.
> 12. **DA motorda düğüm akımı ve %1 ekstra kayıp adımı:** Şönt motorda $I_A = I_L - I_F$ (generatörde $I_A = I_L + I_F$) adımını atlamayın ve verim hesabında soruda yazmasa bile varsayılan %1 ekstra kaybı kontrol edin.

---

### 13.1. Manyetik Devreler, Faraday–Lenz ve Lorentz Kuvveti

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Sayısal kalıp 1 (Manyetik devre):** Boyutları, $\mu_r$'si ve hava aralığı ($g$) verilen tek gözlü veya T-gözlü bir çekirdeğin manyetik eşdeğer devresinin çizilmesi, toplam relüktans $\mathcal{R}_{\text{eş}}$, akı $\Phi$, akı yoğunluğu $B$ ve hava aralığı yokkenki $\Phi$ artış oranının sorulması (bazen %5–%10 saçaklanma faktörü veya endüktans $L = N^2/\mathcal{R}_{\text{eş}}$ eklenebilir).
> * **Sayısal kalıp 2 (Lorentz & Faraday):** Düzgün $\vec{B}$ alanı içindeki iletkene etkiyen kuvvetin şiddeti/yönü ve $v$ hızıyla hareket eden iletkendeki indüklenen gerilimin genliği/polaritesi.
> * **Sözel:** Relüktansın neden hava aralığında yoğunlaştığı, saçaklanma etkisi, artık akı ve giderilme yolları, laminasyon/silisli sac amacı.

#### Soru 1.1: Hava Aralıklı Ferromanyetik Çekirdek ve Manyetik Eşdeğer Devre Analizi

> **Sınav Etiketi:** ⚠️ Karma — (a, b, c) Çekirdek relüktans, akı ve eşdeğer devre hesabı **✅ Kesin Çıkmış**; hava aralığı ($g = 1.5\text{ mm}$) eklemesi ve (d) kıyas şıkkı **📘 Ek Pekiştirme**

Kare olmayan dikdörtgen kesitli ferromanyetik bir çekirdeğin ortalama manyetik yol uzunluğu $l_c = 48\text{ cm}$, kesit alanı $A_c = 4\text{ cm} \times 5\text{ cm} = 20\text{ cm}^2$ ve bağıl manyetik geçirgenliği $\mu_r = 2500$'dür. Çekirdeğin sağ bacağında uzunluğu $g = 1.5\text{ mm}$ olan bir hava aralığı açılmış, sol bacağına ise $N = 500$ sarımlı bir bobin sarılıp üzerinden $I = 2.0\text{ A}$ doğru akım geçirilmektedir. Hava aralığında saçaklanma ihmal edilecektir ($\mu_0 = 4\pi \times 10^{-7}\text{ H/m}$).

* **a)** Sistemin manyetik eşdeğer devresini çiziniz.
* **b)** Çekirdek relüktansını ($\mathcal{R}_c$), hava aralığı relüktansını ($\mathcal{R}_g$) ve toplam eşdeğer relüktansı ($\mathcal{R}_{\text{eş}}$) hesaplayınız. Hava aralığı toplam manyetik direncin yüzde kaçını oluşturmaktadır?
* **c)** Çekirdek içindeki manyetik akıyı ($\Phi$) ve akı yoğunluğunu ($B$) bulunuz.
* **d)** Hava aralığı tamamen kapatılırsa ($g = 0$) aynı bobin akımında manyetik akı kaç katına çıkar? Yorumlayınız.

![Soru 1.1 — Hava Aralıklı Ferromanyetik Çekirdek ve Manyetik Eşdeğer Devresi](images/b13_manyetik_devre.svg)

##### Basit Çözüm

* **a)** $\mathcal{F} = N I = 500 \times 2.0 = \mathbf{1000\text{ At}}$ (seri $\mathcal{R}_c + \mathcal{R}_g$ devresi)
* **b)** $\mathcal{R}_c = \dfrac{0.48}{4\pi\times 10^{-7}\cdot 2500\cdot 0.002} = \mathbf{76394.4\text{ At/Wb}}$, $\;\mathcal{R}_g = \dfrac{0.0015}{4\pi\times 10^{-7}\cdot 0.002} = \mathbf{596831.0\text{ At/Wb}}$
  * $\mathcal{R}_{\text{eş}} = \mathbf{673225.4\text{ At/Wb}}$, hava aralığı payı $= \dfrac{596831.0}{673225.4}\times 100 = \mathbf{\%88.65}$
* **c)** $\Phi = \dfrac{1000}{673225.4} = \mathbf{1.4854\text{ mWb}}$, $\;B = \dfrac{1.4854\times 10^{-3}}{0.002} = \mathbf{0.7427\text{ T}}$
* **d)** $\Phi_0 = \dfrac{1000}{76394.4} = 13.090\text{ mWb} \implies \dfrac{\Phi_0}{\Phi} = \mathbf{8.81\text{ kat}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Manyetik devreler, elektriksel DC devrelere birebir analogdur. Sargının ürettiği manyetomotor kuvvet $\mathcal{F} = N \cdot I$ gerilim kaynağı gibi davranırken, çekirdek ve hava aralığı akı yolu boyunca **seri** bağlı iki relüktans ($\mathcal{R} = \frac{l}{\mu A}$) oluşturur. Tüm uzunluklar metreye ($\text{m}$), alanlar metrekareye ($\text{m}^2$) çevrilmeden hesap yapılmamalıdır.

1. **a) Manyetik Eşdeğer Devre ve Birim Dönüşümleri:**
   * $l_c = 0.48\text{ m}$, $\quad g = 1.5 \times 10^{-3}\text{ m}$, $\quad A_c = 20 \times 10^{-4}\text{ m}^2 = 0.002\text{ m}^2$.
   * Manyetomotor kuvvet (MMK):
     $$\mathcal{F} = N \cdot I = 500 \times 2.0 = 1000\text{ At}$$
   * Devre, $\mathcal{F} = 1000\text{ At}$ kaynağı ile seri bağlı $\mathcal{R}_c$ ve $\mathcal{R}_g$ relüktanslarından oluşur (yukarıdaki şemanın sağ yarısı).

2. **b) Relüktansların Hesaplanması:**
   * Çekirdek relüktansı ($\mu_c = \mu_0 \mu_r$):
     $$\mathcal{R}_c = \frac{l_c}{\mu_0 \mu_r A_c} = \frac{0.48}{(4\pi \times 10^{-7}) \cdot 2500 \cdot 0.002} = \frac{0.48}{6.2832 \times 10^{-6}} \approx 76394.4\text{ At/Wb}$$
   * Hava aralığı relüktansı ($\mu_{\text{hava}} \approx \mu_0$):
     $$\mathcal{R}_g = \frac{g}{\mu_0 A_c} = \frac{1.5 \times 10^{-3}}{(4\pi \times 10^{-7}) \cdot 0.002} = \frac{0.0015}{2.5133 \times 10^{-9}} \approx 596831.0\text{ At/Wb}$$
   * Toplam eşdeğer relüktans ve hava aralığının payı:
     $$\mathcal{R}_{\text{eş}} = \mathcal{R}_c + \mathcal{R}_g = 76394.4 + 596831.0 = 673225.4\text{ At/Wb}$$
     $$\text{Hava aralığı payı} = \frac{596831.0}{673225.4} \times 100 = \%88.65$$

3. **c) Manyetik Akı ve Akı Yoğunluğu:**
   * Hopkinson (Manyetik Ohm) Yasası:
     $$\Phi = \frac{\mathcal{F}}{\mathcal{R}_{\text{eş}}} = \frac{1000}{673225.4} = 1.4854 \times 10^{-3}\text{ Wb} = 1.4854\text{ mWb}$$
   * Kesit sabit ve saçaklanma ihmal edildiğinden akı yoğunluğu:
     $$B = \frac{\Phi}{A_c} = \frac{1.4854 \times 10^{-3}}{0.002} = 0.7427\text{ T}$$

4. **d) Hava Aralığı Sıfırlandığında ($g = 0$) Akı Değişimi:**
   $$\Phi_0 = \frac{\mathcal{F}}{\mathcal{R}_c} = \frac{1000}{76394.4} = 13.090\text{ mWb}, \qquad \frac{\Phi_0}{\Phi} = \frac{13.090}{1.4854} \approx 8.81\text{ kat}$$
   * **Mühendislik Yorumu:** Yalnızca $1.5\text{ mm}$'lik küçücük bir hava aralığı, geçirgenliği demirden $2500$ kat düşük olduğu için manyetik devrenin toplam direncinin $\%88.65$'ini üstlenir ve akıyı yaklaşık $8.81$ kat bastırır.

> [!WARNING]
> **Kritik Tuzak:** Sınavda "hava aralığında %10 saçaklanma dikkate alınacaktır" denirse yalnızca $\mathcal{R}_g$ hesabında etkin alan $A_g = 1.10 \, A_c$ alınır; çekirdek relüktansı $\mathcal{R}_c$ ve $B_c = \Phi / A_c$ hesapları yine gerçek çekirdek alanı $A_c$ üzerinden yapılır.

---

#### Soru 1.2: Düzgün Manyetik Alanda Lorentz Kuvveti ve Hareketle İndüklenen Gerilim

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı (Her iki şık da vize arşivinde doğrudan mevcuttur)

Sayfa düzleminden **içeri doğru ($\otimes$)** yönelmiş, akı yoğunluğu $B = 0.6\text{ T}$ olan düzgün bir manyetik alan bölgesinde, aktif boyu $l = 0.40\text{ m}$ olan düz bir bakır iletken yatay eksende konumlandırılmıştır.

* **a)** İletkenden soldan sağa doğru $I = 15\text{ A}$ sabit doğru akım geçirilirse iletkene etkiyen kuvvetin büyüklüğünü ve yönünü bulunuz.
* **b)** İletkenin akımı kesilip dış bir mekanik kuvvetle sayfa düzleminde **yukarı doğru** $v = 8.0\text{ m/s}$ sabit hızla hareket ettirilirse uçlarında indüklenen gerilimin genliğini ve hangi ucun (+) pozitif polaritede olacağını belirleyiniz.

##### Basit Çözüm

* **a)** $F = I l B \sin 90^\circ = 15 \times 0.40 \times 0.6 = \mathbf{3.60\text{ N}}$; yön ($\vec{l}\times\vec{B}$): **yukarı ($+\hat{j}$)**
* **b)** $e_{\text{ind}} = v B l = 8.0 \times 0.6 \times 0.40 = \mathbf{1.92\text{ V}}$; polarite ($\vec{v}\times\vec{B}$ sola): **sol uç ($+$), sağ uç ($-$)**

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Motor ilkesi ($\vec{F} = I(\vec{l} \times \vec{B})$) ile generatör ilkesi ($e_{\text{ind}} = (\vec{v} \times \vec{B}) \cdot \vec{l}$) aynı fiziksel olgunun iki yüzüdür. Vektörlerin birbirine dik ($\theta = 90^\circ$) olduğu durumda $\sin 90^\circ = 1$ alınır ve yönler sağ el kuralıyla bulunur.

1. **a) Lorentz Kuvveti (Motor Etkisi):**
   * $\vec{l}$ vektörü sağa ($+\hat{i}$), $\vec{B}$ vektörü sayfa içine ($-\hat{k}$) doğrudur. Aralarındaki açı $90^\circ$'dir:
     $$F = I \cdot l \cdot B \cdot \sin 90^\circ = 15 \times 0.40 \times 0.6 = 3.60\text{ N}$$
   * **Yön (Sağ El Kuralı):** Başparmak akım yönünü (sağa), dört parmak manyetik alan yönünü (sayfa içine) gösterdiğinde avuç içi **yukarı doğru ($+\hat{j}$)** bakar; $\hat{i} \times (-\hat{k}) = +\hat{j}$.

2. **b) Hareketle İndüklenen Gerilim (Generatör Etkisi):**
   * Hız $\vec{v}$ yukarı ($+\hat{j}$), manyetik alan $\vec{B}$ sayfa içine ($-\hat{k}$) ve iletken yatay doğrultudadır:
     $$e_{\text{ind}} = v \cdot B \cdot l = 8.0 \times 0.6 \times 0.40 = 1.92\text{ V}$$
   * **Polarite:** $\vec{v} \times \vec{B} = (+\hat{j}) \times (-\hat{k}) = -\hat{i}$, yani elektrik alan ve pozitif yük itkisi **sola** doğrudur. Bu nedenle iletkenin **sol ucu pozitif ($+$)**, sağ ucu negatif ($-$) olur.

---

### 13.2. Tek Fazlı Transformatörler: İdeal Model, Eşdeğer Devre, Fazör, Gerilim Regülasyonu ve Verim

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Vizenin ana omurgası (~%90+ çıkma olasılığı):** Eşdeğer devre parametreleri verilen trafoda belirli yük (%75, %80, %100) ve güç faktöründe (geri, birim veya ileri) **verim ($\eta$), gerilim regülasyonu ($\%VR$) ve fazör diyagramı** çizimi.
> * **Ters/tasarım soruları:** Maksimum verimin oluştuğu yük yüzdesi verildiğinde $R_{e1}$ veya $R_{c1}$'i bulma, $P_{\text{Cu}}$'yu yarıya düşürmek için gereken çıkış kVA'sını hesaplama, iki farklı yükteki verimden $P_{\text{Fe}}$ ve $P_{\text{Cu,tam}}$'ı ayrıştırma, 24 saatlik günlük enerji verimi.
> * **İletim hattı:** İki ideal trafo arasına $Z_{\text{hat}}$ yerleştirip kaynak akımı, hat kaybı ve yük gerilimi bulma.

#### Soru 2.1: İdeal Transformatör, Çekirdek Maksimum Akısı ve İki Trafolu Kademeli İletim Hattı

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı (Bölüm A ve Bölüm B doğrudan geçmiş vize ve tek ders sınavlarında çıkmıştır)

* **Bölüm A (Tekil İdeal Trafo):** Primer sarım sayısı $N_1 = 800$, sekonder sarım sayısı $N_2 = 200$ olan $50\text{ Hz}$'lik ideal bir transformatörün primerine $V_1 = 2400\angle 0^\circ\text{ V}$ uygulanmaktadır. Sekonder uçlarına $I_2 = 40\text{ A}$ çeken ve güç faktörü $\cos\theta = 0.8$ **geri** olan bir yük bağlanmıştır. Dönüştürme oranını ($a$), $V_2$'yi, primer akımı fazörünü ($\vec{I}_1$), yüke aktarılan aktif/reaktif güçleri ($P, Q$) ve çekirdekteki maksimum manyetik akıyı ($\Phi_{\max}$) bulunuz.
* **Bölüm B (Kademeli Güç İletim Hattı):** Aşağıdaki devrede $\vec{V}_G = 400\angle 0^\circ\text{ V}$ kaynak gerilimi, dönüştürme oranı $1:8$ olan T1 yükseltici ideal trafosu üzerinden $\hat{Z}_{\text{hat}} = 16 + j32\,\Omega$ empedanslı iletim hattını beslemekte; hat sonunda $16:1$ oranlı T2 düşürücü ideal trafosu ile $\hat{Z}_{\text{yük}} = 8\angle 30^\circ\,\Omega$ yüküne bağlanmaktadır. Buna göre: (1) tüm devre elemanlarını kaynak tarafına (Bölge 1) indirgeyerek eşdeğer empedansı ($\hat{Z}_{\text{eş}}$) ve kaynak akımını ($\vec{I}_G$), (2) hat akımını ($I_{\text{hat}}$) ve hatta harcanan aktif güç kaybını ($P_{\text{hat}}$), (3) yük akımı ($I_{\text{yük}}$) ile yük uç gerilimini ($\vec{V}_{\text{yük}}$) hesaplayınız.

![Soru 2.1 (B) — İki İdeal Transformatörlü Kademeli Güç İletim Hattı](images/b13_kademeli_hat.svg)

##### Basit Çözüm

* **Bölüm A:** $a = \dfrac{800}{200} = \mathbf{4}$, $\;V_2 = \dfrac{2400}{4} = \mathbf{600\text{ V}}$, $\;\vec{I}_1 = \dfrac{40\angle -36.87^\circ}{4} = \mathbf{10\angle -36.87^\circ\text{ A}}$
  * $P = 600\cdot 40\cdot 0.8 = \mathbf{19.2\text{ kW}}$, $\;Q = 600\cdot 40\cdot 0.6 = \mathbf{14.4\text{ kVAr}}$, $\;\Phi_{\max} = \dfrac{2400}{4.44\cdot 50\cdot 800} = \mathbf{13.51\text{ mWb}}$
* **Bölüm B:** $\hat{Z}_{\text{yük}}' = 16^2(8\angle 30^\circ) = 1773.62 + j1024\,\Omega$
  * $\hat{Z}_{\text{eş}} = \left(\dfrac{1}{8}\right)^2\big[(16+j32) + (1773.62+j1024)\big] = \mathbf{32.468\angle 30.54^\circ\,\Omega}$
  * $\vec{I}_G = \dfrac{400\angle 0^\circ}{32.468\angle 30.54^\circ} = \mathbf{12.320\angle -30.54^\circ\text{ A}}$, $\;\vec{I}_{\text{hat}} = \dfrac{\vec{I}_G}{8} = \mathbf{1.540\angle -30.54^\circ\text{ A}}$, $\;P_{\text{hat}} = 1.540^2(16) = \mathbf{37.94\text{ W}}$
  * $\vec{I}_{\text{yük}} = 16\,\vec{I}_{\text{hat}} = \mathbf{24.640\angle -30.54^\circ\text{ A}}$, $\;\vec{V}_{\text{yük}} = \vec{I}_{\text{yük}}(8\angle 30^\circ) = \mathbf{197.12\angle -0.54^\circ\text{ V}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Bölüm A'da doğrudan sarım oranı ve $E = 4.44 f N \Phi_{\max}$ çekirdek denklemi kullanılır. Bölüm B'de ise **en sondaki yükten başlayıp geriye doğru adım adım indirgeme** yapılır: önce T2 trafosunun sekonderinden orta bölgeye (Bölge 2), ardından Bölge 2 toplamı T1 trafosundan kaynağa (Bölge 1) taşınır.

**Bölüm A Çözümü:**
1. **Dönüştürme Oranı, Sekonder Gerilimi ve Primer Akımı:**
   $$a = \frac{N_1}{N_2} = \frac{800}{200} = 4, \qquad V_2 = \frac{V_1}{a} = \frac{2400}{4} = 600\text{ V}$$
   $$\theta = \cos^{-1}(0.8) = 36.87^\circ \implies \vec{I}_2 = 40\angle -36.87^\circ\text{ A}, \qquad \vec{I}_1 = \frac{\vec{I}_2}{a} = 10\angle -36.87^\circ\text{ A}$$
2. **Aktif ve Reaktif Güç:**
   $$P = V_2 I_2 \cos\theta = 600 \times 40 \times 0.8 = 19200\text{ W} = 19.2\text{ kW}$$
   $$Q = V_2 I_2 \sin\theta = 600 \times 40 \times 0.6 = 14400\text{ VAr} = 14.4\text{ kVAr}$$
3. **Çekirdek Maksimum Akısı ($\Phi_{\max}$):**
   $$E_1 \approx V_1 = 4.44 \cdot f \cdot N_1 \cdot \Phi_{\max} \implies \Phi_{\max} = \frac{2400}{4.44 \times 50 \times 800} = 1.3514 \times 10^{-2}\text{ Wb} = 13.51\text{ mWb}$$

**Bölüm B Çözümü:**
1. **Yük Empedansının Orta Bölgeye (Hat Tarafına) İndirgenmesi ($a_2 = 16$):**
   $$\hat{Z}_{\text{yük}} = 8\angle 30^\circ = 6.928 + j4.000\,\Omega$$
   $$\hat{Z}_{\text{yük}}' = a_2^2 \hat{Z}_{\text{yük}} = 16^2 (6.928 + j4.000) = 1773.62 + j1024.00\,\Omega$$
2. **Hat Bölgesindeki Toplam Empedans ve Kaynak Tarafına İndirgenmesi ($a_1 = 1/8$):**
   $$\hat{Z}_{\text{orta}} = \hat{Z}_{\text{hat}} + \hat{Z}_{\text{yük}}' = (16 + 1773.62) + j(32 + 1024.00) = 1789.62 + j1056.00\,\Omega$$
   $$\hat{Z}_{\text{eş}} = a_1^2 \hat{Z}_{\text{orta}} = \left(\frac{1}{8}\right)^2 (1789.62 + j1056.00) = 27.963 + j16.500\,\Omega = 32.468\angle 30.54^\circ\,\Omega$$
3. **Kaynak, Hat ve Yük Akımları ile Güç Kaybı:**
   $$\vec{I}_G = \frac{\vec{V}_G}{\hat{Z}_{\text{eş}}} = \frac{400\angle 0^\circ}{32.468\angle 30.54^\circ} = 12.320\angle -30.54^\circ\text{ A}$$
   * T1 yükseltici ($1:8$) olduğundan hat akımı $8$ kat düşer:
     $$\vec{I}_{\text{hat}} = a_1 \vec{I}_G = \frac{12.320\angle -30.54^\circ}{8} = 1.540\angle -30.54^\circ\text{ A}$$
     $$P_{\text{hat}} = I_{\text{hat}}^2 R_{\text{hat}} = (1.540)^2 \times 16 = 37.94\text{ W}$$
   * T2 düşürücü ($16:1$) olduğundan yük akımı $16$ kat artar:
     $$\vec{I}_{\text{yük}} = a_2 \vec{I}_{\text{hat}} = 16 \times 1.540\angle -30.54^\circ = 24.640\angle -30.54^\circ\text{ A}$$
     $$\vec{V}_{\text{yük}} = \vec{I}_{\text{yük}} \cdot \hat{Z}_{\text{yük}} = (24.640\angle -30.54^\circ)(8\angle 30^\circ) = 197.12\angle -0.54^\circ\text{ V}$$

> [!WARNING]
> **Kritik Tuzak:** T1 $1:8$ oranlı yükseltici olduğundan akımı $1/8$'e indirir ama empedansı kaynağa taşırken $(1/8)^2 = 1/64$ ile çarpar! Ayrıca $V_{\text{yük}}$ değerinin $200\text{ V}$ ideal beklentisinin ($400 \times 8 / 16 = 200\text{ V}$) hemen altında ($197.12\text{ V}$) çıkması aradaki küçük hat empedans düşümünü fiziksel olarak doğrular.

---

#### Soru 2.2: Gerçek Tek Fazlı Transformatörde Yaklaşık Eşdeğer Devre, İleri/Geri Güç Faktörü, Fazör Diyagramı ve Verim

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(a, b, ileri güç faktörlü %VR istenen c ve bakır kaybını yarıya indiren d dahil tüm şıklar geçmiş sınavlarda doğrulanmıştır)*

$40\text{ kVA}$, $2000/400\text{ V}$, $50\text{ Hz}$'lik tek fazlı bir transformatörün sargı ve çekirdek parametreleri aşağıda verilmiştir:
$$R_1 = 1.2\,\Omega, \quad X_1 = 3.0\,\Omega, \quad R_2 = 48\text{ m}\Omega, \quad X_2 = 120\text{ m}\Omega, \quad R_{c1} = 10\text{ k}\Omega, \quad X_{m1} = 4\text{ k}\Omega$$

Primere indirgenmiş **yaklaşık eşdeğer devreyi** kullanarak ve yük uç geriliminin anma değerinde ($V_2 = 400\text{ V}$) sabit tutulduğunu kabul ederek aşağıdakileri hesaplayınız:

* **a)** Primere indirgenmiş toplam eşdeğer seri direnci ($R_{e1}$) ve reaktansı ($X_{e1}$) bulunuz.
* **b)** Transformatör anma gücünün **%80'inde** ve güç faktörü **$\cos\theta = 0.8$ geri** iken; giriş gerilimini ($\vec{V}_1$), yüzde gerilim regülasyonunu ($\%VR$), çekirdek kaybını ($P_{\text{Fe}}$), bakır kaybını ($P_{\text{Cu}}$) ve verimi ($\eta$) hesaplayınız.
* **c)** Aynı **%80** yük oranında güç faktörü **$\cos\theta = 0.8$ ileri (kapasitif)** yapılırsa $\vec{V}_1$ ve $\%VR$ ne olur? Her iki güç faktörü durumu için fazör diyagramını çizip kıyaslayınız.
* **d)** Tam yükteki bakır kaybını yarıya düşürmek için transformatörün çıkış görünür gücü ($S_{\text{yeni}}$) kaç $\text{kVA}$ olmalıdır?

![Soru 2.2 — Geri ve İleri Güç Faktörlerinde Fazör Diyagramı](images/b13_fazor_diyagrami.svg)

##### Basit Çözüm

* **a)** $a = 5 \implies R_{e1} = 1.2 + 25(0.048) = \mathbf{2.40\,\Omega}$, $\;X_{e1} = 3.0 + 25(0.120) = \mathbf{6.00\,\Omega}$
* **b) Geri ($\vec{I}_p = 16\angle -36.87^\circ\text{ A}$):** $\vec{V}_1 = 2000 + (12.80 - j9.60)(2.40 + j6.00) = \mathbf{2089.01\angle 1.47^\circ\text{ V}}$
  * $\%VR = \dfrac{2089.01 - 2000}{2000}\times 100 = \mathbf{+4.45\%}$
  * $P_{\text{Fe}} = \dfrac{2089.01^2}{10000} = \mathbf{436.40\text{ W}}$, $\;P_{\text{Cu}} = 16^2(2.40) = \mathbf{614.40\text{ W}}$, $\;P_{\text{out}} = 25600\text{ W} \implies \eta = \dfrac{25600}{26650.80}\times 100 = \mathbf{96.06\%}$
* **c) İleri ($\vec{I}_p = 16\angle +36.87^\circ\text{ A}$):** $\vec{V}_1 = 2000 + (12.80 + j9.60)(2.40 + j6.00) = \mathbf{1975.64\angle 2.90^\circ\text{ V}} \implies \%VR = \mathbf{-1.22\%}$
* **d)** $S_{\text{yeni}} = \dfrac{40}{\sqrt{2}} = \mathbf{28.28\text{ kVA}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Yaklaşık eşdeğer devrede uyartım kolu ($R_{c1} \parallel jX_{m1}$) doğrudan giriş terminali $V_1$'e bağlı kabul edilir. Bu nedenle çekirdek kaybı $P_{\text{Fe}} = V_1^2 / R_{c1}$ üzerinden hesaplanır; yük kolundan yalnızca $\vec{I}_p$ akımı geçer ve $\vec{V}_1 = \vec{V}_2' + \vec{I}_p(R_{e1} + jX_{e1})$ denklemi sağlanır.

1. **a) Primere İndirgenmiş Seri Parametreler:**
   * $a = \frac{2000}{400} = 5$, $\quad R_2 = 0.048\,\Omega$, $\quad X_2 = 0.120\,\Omega$:
     $$R_{e1} = R_1 + a^2 R_2 = 1.2 + 25 \times 0.048 = 1.2 + 1.2 = 2.40\,\Omega$$
     $$X_{e1} = X_1 + a^2 X_2 = 3.0 + 25 \times 0.120 = 3.0 + 3.0 = 6.00\,\Omega$$

2. **b) %80 Yük ve $\cos\theta = 0.8$ Geri Durumu:**
   * Referans fazör: $\vec{V}_2' = a \vec{V}_2 = 5 \times 400\angle 0^\circ = 2000\angle 0^\circ\text{ V}$.
   * %80 yükteki indirgenmiş yük akımı genliği ve açısı ($\theta = \cos^{-1}(0.8) = 36.87^\circ$):
     $$I_{p} = 0.80 \times \frac{S_n}{V_{1n}} = 0.80 \times \frac{40000}{2000} = 16.0\text{ A} \implies \vec{I}_p = 16\angle -36.87^\circ = 12.80 - j9.60\text{ A}$$
   * Giriş gerilimi:
     $$\vec{V}_1 = \vec{V}_2' + \vec{I}_p(R_{e1} + jX_{e1}) = 2000 + (12.80 - j9.60)(2.40 + j6.00)$$
     $$\vec{V}_1 = 2000 + (30.72 + 57.60) + j(76.80 - 23.04) = 2088.32 + j53.76 = 2089.01\angle 1.47^\circ\text{ V}$$
   * Yüzde Gerilim Regülasyonu:
     $$\%VR = \frac{|\vec{V}_1| - aV_2}{aV_2} \times 100 = \frac{2089.01 - 2000}{2000} \times 100 = +4.45\%$$
   * Kayıplar, Çıkış Gücü ve Verim:
     $$P_{\text{Fe}} = \frac{V_1^2}{R_{c1}} = \frac{(2089.01)^2}{10000} = 436.40\text{ W}$$
     $$P_{\text{Cu}} = I_p^2 R_{e1} = (16)^2 \times 2.40 = 614.40\text{ W}$$
     $$P_{\text{out}} = 0.80 \cdot S_n \cdot \cos\theta = 0.80 \times 40000 \times 0.8 = 25600\text{ W}$$
     $$\eta = \frac{P_{\text{out}}}{P_{\text{out}} + P_{\text{Fe}} + P_{\text{Cu}}} \times 100 = \frac{25600}{25600 + 436.40 + 614.40} \times 100 = \frac{25600}{26650.80} \times 100 = 96.06\%$$

3. **c) %80 Yük ve $\cos\theta = 0.8$ İleri (Kapasitif) Durumu:**
   * Kapasitif yükte akım gerilimden ileri fazdadır: $\vec{I}_p = 16\angle +36.87^\circ = 12.80 + j9.60\text{ A}$.
     $$\vec{V}_1 = 2000 + (12.80 + j9.60)(2.40 + j6.00) = 2000 + (30.72 - 57.60) + j(76.80 + 23.04)$$
     $$\vec{V}_1 = 1973.12 + j99.84 = 1975.64\angle 2.90^\circ\text{ V}$$
     $$\%VR = \frac{1975.64 - 2000}{2000} \times 100 = -1.22\%$$
   * **Fiziksel Yorum:** Yukarıdaki fazör diyagramının sağ panelinde görüldüğü gibi, ileri güç faktöründe $j\vec{I}_p X_{e1}$ düşümü sola (geri) doğru döndüğü için $|\vec{V}_1| < aV_2$ olur ve **negatif gerilim regülasyonu** ortaya çıkar; yani kapasitif yükte sekonder uç gerilimi boştaki değerin üzerine yükselir.

4. **d) Bakır Kaybını Yarıya İndiren Çıkış Görünür Gücü:**
   * Bakır kaybı akımın karesiyle orantılıdır ($P_{\text{Cu}} = I_p^2 R_{e1}$):
     $$\frac{P_{\text{Cu,yeni}}}{P_{\text{Cu,tam}}} = \left(\frac{I_{p,\text{yeni}}}{I_{p,\text{tam}}}\right)^2 = \frac{1}{2} \implies \frac{S_{\text{yeni}}}{S_n} = \frac{1}{\sqrt{2}} \implies S_{\text{yeni}} = \frac{40}{\sqrt{2}} = 28.28\text{ kVA}$$

> [!WARNING]
> **Kritik Tuzak:** Bazı öğrenciler $\text{m}\Omega$ cinsinden verilen $R_2, X_2$ değerlerini $\Omega$ gibi çarparak $R_{e1}$'i $1000$ kat büyük bulmaktadır. Her zaman $R_1 \approx a^2 R_2$ mertebe kontrolü yapın ($1.2\,\Omega$ ile $1.2\,\Omega$ uyumu!).

---

#### Soru 2.3: Maksimum Verim Tasarımından Eşdeğer Parametre Bulma ve Kayıp–Verim Grafiği

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Grafik çizimi dahil tüm şıklar geçmiş sınavlarda doğrulanmıştır)*

$160\text{ kVA}$, $4000/400\text{ V}$, $50\text{ Hz}$'lik tek fazlı bir güç transformatörü, anma gücünün **%75'inde** ve $\cos\theta = 0.8$ geri güç faktöründe **maksimum verimle** çalışacak şekilde tasarlanmıştır. Bu transformatörün çekirdek (demir) kaybı $P_{\text{Fe}} = 1800\text{ W}$ ve uyartım kolu anma primer gerilimi ($4000\text{ V}$) altındadır.

* **a)** Maksimum verimin oluştuğu görünür gücü ($S_{\eta\max}$), aktif çıkış gücünü ve maksimum verimi ($\eta_{\max}$) hesaplayınız.
* **b)** Primere indirgenmiş eşdeğer direnci ($R_{e1}$) ve çekirdek kaybı direncini ($R_{c1}$) bulunuz.
* **c)** Tam yükte (%100 yük) ve $\cos\theta = 0.8$ geri güç faktöründe bakır kaybını ($P_{\text{Cu,tam}}$) ve verimi ($\eta_{\text{tam}}$) hesaplayınız.
* **d)** Demir kaybı, bakır kaybı ve verimin yüzde yüke göre değişim grafiklerini çizerek maksimum verim noktasını işaretleyiniz.

![Soru 2.3 — Yüke Bağlı Kayıp (Demir & Bakır) ve Verim Değişim Grafiği](images/b13_kayip_verim_grafigi.svg)

##### Basit Çözüm

* **a)** $S_{\eta\max} = 0.75(160) = \mathbf{120\text{ kVA}}$, $\;P_{\text{out},\max} = 120(0.8) = \mathbf{96\text{ kW}}$, $\;\eta_{\max} = \dfrac{96}{96 + 2(1.80)}\times 100 = \mathbf{96.39\%}$
* **b)** $I_{p,\eta\max} = \dfrac{120000}{4000} = 30\text{ A} \implies R_{e1} = \dfrac{1800}{30^2} = \mathbf{2.00\,\Omega}$, $\;R_{c1} = \dfrac{4000^2}{1800} = \mathbf{8888.89\,\Omega}$
* **c)** $P_{\text{Cu,tam}} = 40^2(2.00) = \mathbf{3.20\text{ kW}}$, $\;P_{\text{out,tam}} = 128\text{ kW} \implies \eta_{\text{tam}} = \dfrac{128}{128 + 1.80 + 3.20}\times 100 = \mathbf{96.24\%}$
* **d)** $P_{\text{Fe}} = 1.80\text{ kW}$ sabit yatay doğru, $P_{\text{Cu}}(k) = 3.20\,k^2$ parabolüyle $k = \%75$'te kesişir ($\eta_{\max} = \%96.39$).

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Maksimum verim ancak sabit kayıpların değişken kayıplara eşit olduğu noktada ($P_{\text{Fe}} = P_{\text{Cu}}$) gerçekleşir. Bu kritik eşitlik bilindiğinde geriye doğru giderek $R_{e1}$ ve tam yük bakır kaybı tek hamlede bulunur.

1. **a) Maksimum Verim Noktası ve $\eta_{\max}$:**
   $$S_{\eta\max} = 0.75 \times S_n = 0.75 \times 160 = 120\text{ kVA}$$
   $$P_{\text{out},\max} = S_{\eta\max} \cos\theta = 120 \times 0.8 = 96\text{ kW}$$
   * Maksimum verimde $P_{\text{Cu}} = P_{\text{Fe}} = 1.80\text{ kW}$ olduğundan toplam kayıp $2P_{\text{Fe}} = 3.60\text{ kW}$ olur:
     $$\eta_{\max} = \frac{96}{96 + 3.60} \times 100 = \frac{96}{99.6} \times 100 = 96.39\%$$

2. **b) Eşdeğer Devre Parametreleri ($R_{e1}$ ve $R_{c1}$):**
   * Maksimum verim noktasındaki primer akımı:
     $$I_{p,\eta\max} = \frac{S_{\eta\max}}{V_{1n}} = \frac{120000}{4000} = 30.0\text{ A}$$
   * Bakır kaybı eşitliğinden eşdeğer direnç:
     $$P_{\text{Cu},\eta\max} = I_{p,\eta\max}^2 R_{e1} = P_{\text{Fe}} \implies R_{e1} = \frac{1800}{30^2} = 2.00\,\Omega$$
   * Çekirdek kaybı direnci:
     $$R_{c1} = \frac{V_{1n}^2}{P_{\text{Fe}}} = \frac{4000^2}{1800} = 8888.89\,\Omega$$

3. **c) Tam Yük (%100) Analizi:**
   * Tam yük akımı $I_{p,\text{tam}} = 160000 / 4000 = 40.0\text{ A}$ (veya $k_{\eta} = 0.75 \implies P_{\text{Cu,tam}} = P_{\text{Fe}}/k_{\eta}^2 = 1800 / 0.75^2$):
     $$P_{\text{Cu,tam}} = 40^2 \times 2.00 = 3200\text{ W} = 3.20\text{ kW}$$
     $$P_{\text{out,tam}} = 160 \times 0.8 = 128\text{ kW}$$
     $$\eta_{\text{tam}} = \frac{128}{128 + 1.80 + 3.20} \times 100 = \frac{128}{133.0} \times 100 = 96.24\%$$

4. **d) Grafik Yorumu:**
   * Çekirdek kaybı $P_{\text{Fe}} = 1.80\text{ kW}$ yükten bağımsız sabit bir yatay doğrudur. Bakır kaybı $P_{\text{Cu}}(k) = 3.20\,k^2$ ise orijinden başlayan bir paraboldür. İki eğri **$k = \%75$ ($120\text{ kVA}$)** yükte kesişir ve verim eğrisi tam bu noktada tepe değerine ($\eta_{\max} = \%96.39$) ulaşır.

---

#### Soru 2.4: İki Çalışma Noktasından Kayıp Ayrıştırma ve 24 Saatlik Günlük Verim

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Bölüm A bütünlemede, Bölüm B vizede çıkmıştır; Bölüm B'deki 6 saatlik boşta çalışma dilimi genel dağıtım profilini göstermek için eklenmiştir)*

* **Bölüm A (Kayıp Ayrıştırma):** $200\text{ kVA}$ gücündeki tek fazlı bir transformatörün tam yük ve $\cos\theta = 0.8$ geri güç faktöründeki verimi $\eta_1 = \%98.20$, yarım yük ($k = 0.5$) ve birim güç faktöründeki ($\cos\theta = 1.0$) verimi ise $\eta_2 = \%98.60$ olarak ölçülmüştür. Bu transformatörün çekirdek kaybını ($P_{\text{Fe}}$) ve tam yük bakır kaybını ($P_{\text{Cu,tam}}$) bulunuz.
* **Bölüm B (Günlük Enerji Verimi):** Çekirdek kaybı $P_{\text{Fe}} = 1.2\text{ kW}$, tam yük bakır kaybı $P_{\text{Cu,tam}} = 2.0\text{ kW}$ olan $100\text{ kVA}$'lık bir dağıtım transformatörü 24 saatlik bir günde şu profille çalışmaktadır: **10 saat** tam yük ($\cos\theta = 0.8$), **8 saat** yarım yük ($\cos\theta = 1.0$) ve **6 saat** boşta çalışma (uyartım devrede, yük bağlı değil). Transformatörün **24 saatlik günlük (all-day) enerji verimini** hesaplayınız.

##### Basit Çözüm

* **Bölüm A:** $P_{\text{Fe}} + P_{\text{Cu,tam}} = 160000\left(\frac{1}{0.9820}-1\right) = 2932.79\text{ W}$ ve $P_{\text{Fe}} + 0.25\,P_{\text{Cu,tam}} = 100000\left(\frac{1}{0.9860}-1\right) = 1419.88\text{ W}$
  * $0.75\,P_{\text{Cu,tam}} = 1512.91 \implies P_{\text{Cu,tam}} = \mathbf{2017.22\text{ W}}$, $\;P_{\text{Fe}} = \mathbf{915.57\text{ W}}$
* **Bölüm B:** $E_{\text{out}} = 80(10) + 50(8) = 1200\text{ kWh}$, $\;E_{\text{Fe}} = 1.2(24) = 28.80\text{ kWh}$, $\;E_{\text{Cu}} = 2.0(10) + 0.5^2(2.0)(8) = 24.00\text{ kWh}$
  * $\eta_{\text{günlük}} = \dfrac{1200}{1200 + 28.80 + 24.00}\times 100 = \mathbf{95.79\%}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Verim denkleminden $\sum P_{\text{kayıp}} = P_{\text{out}} \left(\frac{1}{\eta} - 1\right)$ bağıntısıyla her yük noktasındaki toplam kayıp çekilir. Çekirdek kaybı sabit, bakır kaybı ise yük oranının karesiyle ($k^2$) ölçeklendiği için iki bilinmeyenli basit bir denklem takımı kurulur. Günlük verimde ise güç değil **24 saat boyunca harcanan ve aktarılan toplam enerji ($\text{kWh}$)** oranlanır.

**Bölüm A Çözümü:**
1. **İki Noktadaki Toplam Kayıplar:**
   * Tam yük ($k_1 = 1$, $\cos\theta_1 = 0.8$, $P_{\text{out},1} = 200 \times 0.8 = 160\text{ kW} = 160000\text{ W}$):
     $$P_{\text{kayıp},1} = P_{\text{Fe}} + P_{\text{Cu,tam}} = 160000 \left(\frac{1}{0.9820} - 1\right) = 2932.79\text{ W}$$
   * Yarım yük ($k_2 = 0.5$, $\cos\theta_2 = 1.0$, $P_{\text{out},2} = 0.5 \times 200 \times 1.0 = 100\text{ kW} = 100000\text{ W}$):
     $$P_{\text{kayıp},2} = P_{\text{Fe}} + (0.5)^2 P_{\text{Cu,tam}} = P_{\text{Fe}} + 0.25\,P_{\text{Cu,tam}} = 100000 \left(\frac{1}{0.9860} - 1\right) = 1419.88\text{ W}$$
2. **Ayrıştırma:**
   * İki denklemi taraf tarafa çıkarırsak:
     $$(1 - 0.25)\,P_{\text{Cu,tam}} = 2932.79 - 1419.88 = 1512.91\text{ W} \implies P_{\text{Cu,tam}} = \frac{1512.91}{0.75} = 2017.22\text{ W}$$
     $$P_{\text{Fe}} = 2932.79 - 2017.22 = 915.57\text{ W}$$

**Bölüm B Çözümü:**
1. **Günlük Çıkış Enerjisi ($E_{\text{out}}$):**
   $$E_{\text{out}} = (100 \times 0.8) \times 10 + (50 \times 1.0) \times 8 + 0 \times 6 = 800 + 400 + 0 = 1200\text{ kWh}$$
2. **Günlük Çekirdek ve Bakır Kayıp Enerjileri ($E_{\text{Fe}}, E_{\text{Cu}}$):**
   * Trafo 24 saat boyunca şebekeye bağlı kaldığı için çekirdek kaybı aralıksız 24 saat işler:
     $$E_{\text{Fe}} = 1.2\text{ kW} \times 24\text{ h} = 28.80\text{ kWh}$$
   * Bakır kaybı yalnızca yüklü saatlerde ve $k^2$ ile orantılı oluşur:
     $$E_{\text{Cu}} = (2.0\text{ kW}) \times 10\text{ h} + (0.5^2 \times 2.0\text{ kW}) \times 8\text{ h} + 0 = 20.0 + 4.0 = 24.00\text{ kWh}$$
3. **24 Saatlik Günlük Enerji Verimi:**
   $$\eta_{\text{günlük}} = \frac{E_{\text{out}}}{E_{\text{out}} + E_{\text{Fe}} + E_{\text{Cu}}} \times 100 = \frac{1200}{1200 + 28.80 + 24.00} \times 100 = \frac{1200}{1252.80} \times 100 = 95.79\%$$

> [!NOTE]
> **Sınav İpucu:** Soru metninde özel olarak *"her dilimdeki verimlerin zaman ağırlıklı ortalaması"* istenmiyorsa, standart günlük verim tanımı daima **$\sum E_{\text{out}} / \sum E_{\text{in}}$** enerji oranıdır. Boşta kalınan 6 saatte $E_{\text{out}}=0$ olduğu hâlde $E_{\text{Fe}}$ akmaya devam ettiğinden dağıtım trafolarında $P_{\text{Fe}}$'nin küçük tutulması bu yüzden hayati önem taşır.

---

#### Soru 2.5: Empedans Yüklü Gerçek Transformatör ve Parametresiz Maksimum Verim Oranlama

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı (Bölüm A ve Bölüm B doğrudan vize sınavlarında çıkmıştır)

* **Bölüm A (Empedans Yükü Altında $\hat{Z}_{\text{in}}$, $V_1$ ve $\%VR$):** $50\text{ kVA}$, $3000/300\text{ V}$, $50\text{ Hz}$ değerlerindeki tek fazlı bir transformatörün yüksek gerilim (primer) tarafına indirgenmiş eşdeğer seri parametreleri $R_{e1} = 3.5\,\Omega$ ve $X_{e1} = 8.0\,\Omega$'dır (uyartım kolu ihmal edilmektedir). Sekonder uçlarına $\hat{Z}_L = 5\angle 25^\circ\,\Omega$ değerinde bir yük empedansı bağlandığında yük geriliminin anma değerinde ($V_2 = 300\text{ V}$) tutulabilmesi için giriş empedansını ($\hat{Z}_{\text{in}}$), gereken giriş gerilimini ($\vec{V}_1$) ve yüzde gerilim regülasyonunu ($\%VR$) bulunuz.
* **Bölüm B (Parametresiz Maksimum Verim Oranlama):** Sargı direnci ve nominal güç değerleri verilmemiş bir transformatör, tam yükte ve birim güç faktöründe ($\cos\theta = 1$) maksimum verime ulaşmakta olup bu noktadaki verimi $\eta_{\max} = \%92$'dir. Buna göre: (1) çekirdek kaybı ($P_{\text{Fe}}$) nominal çıkış gücünün ($P_{\text{out}}$) yüzde kaçıdır? (2) Transformatör aynı güç faktöründe yarı yüke ($k = 0.5$) düşürülürse verimi ($\eta_{\text{yarı}}$) yüzde kaç olur?

##### Basit Çözüm

* **Bölüm A:** $a = 10 \implies \hat{Z}_L' = 500\angle 25^\circ = 453.15 + j211.31\,\Omega \implies \hat{Z}_{\text{in}} = (3.5+j8.0) + \hat{Z}_L' = \mathbf{506.59\angle 25.65^\circ\,\Omega}$
  * $\vec{I}_p = \dfrac{3000\angle 0^\circ}{500\angle 25^\circ} = 6\angle -25^\circ\text{ A} \implies \vec{V}_1 = 3000 + \vec{I}_p(3.5+j8.0) = \mathbf{3039.52\angle 0.65^\circ\text{ V}} \implies \%VR = \mathbf{+1.32\%}$
* **Bölüm B:** $\dfrac{1}{0.92} = 1 + \dfrac{2P_{\text{Fe}}}{P_{\text{out}}} \implies \dfrac{P_{\text{Fe}}}{P_{\text{out}}} = \mathbf{0.04348\;(\%4.35)}$
  * Yarı yükte ($P_{\text{Cu}} = 0.25\,P_{\text{Fe}}$): $\eta_{\text{yarı}} = \dfrac{0.5}{0.5 + 1.25(0.04348)}\times 100 = \mathbf{90.20\%}$

##### Konu Anlatımlı Çözüm

**Bölüm A Çözümü (Empedans Yükünden İleri Analiz):**
1. **Yük Empedansının YG Tarafına İndirgenmesi ($a = 3000 / 300 = 10$):**
   $$\hat{Z}_L' = a^2 \hat{Z}_L = 10^2 \times 5\angle 25^\circ = 500\angle 25^\circ\,\Omega = 453.15 + j211.31\,\Omega$$
2. **Toplam Giriş Empedansı ($\hat{Z}_{\text{in}}$):**
   $$\hat{Z}_{\text{in}} = (R_{e1} + jX_{e1}) + \hat{Z}_L' = (3.5 + 453.15) + j(8.0 + 211.31) = 456.65 + j219.31\,\Omega = 506.59\angle 25.65^\circ\,\Omega$$
3. **Akım, Giriş Gerilimi ve $\%VR$ ($\vec{V}_2' = a\vec{V}_2 = 3000\angle 0^\circ\text{ V}$):**
   $$\vec{I}_p = \frac{\vec{V}_2'}{\hat{Z}_L'} = \frac{3000\angle 0^\circ}{500\angle 25^\circ} = 6.00\angle -25^\circ\text{ A} = 5.438 - j2.536\text{ A}$$
   $$\vec{V}_1 = \vec{V}_2' + \vec{I}_p (R_{e1} + jX_{e1}) = 3000 + (5.438 - j2.536)(3.5 + j8.0) = 3039.32 + j34.63 = 3039.52\angle 0.65^\circ\text{ V}$$
   $$\%VR = \frac{3039.52 - 3000}{3000} \times 100 = +1.32\%$$

**Bölüm B Çözümü (Parametre Olmadan Kayıp Oranı Bulma):**
1. **Çekirdek Kaybının Çıkış Gücüne Oranı:**
   * Tam yükte ($\cos\theta = 1$) maksimum verim oluştuğuna göre $P_{\text{Cu,tam}} = P_{\text{Fe}}$ eşitliği geçerlidir. Toplam kayıp $2P_{\text{Fe}}$ olur:
     $$\eta_{\max} = \frac{P_{\text{out}}}{P_{\text{out}} + 2 P_{\text{Fe}}} = 0.92 \implies \frac{P_{\text{out}} + 2 P_{\text{Fe}}}{P_{\text{out}}} = \frac{1}{0.92} = 1.08696$$
     $$\frac{P_{\text{Fe}}}{P_{\text{out}}} = \frac{1.08696 - 1}{2} = 0.04348 \implies P_{\text{Fe}} = \%4.35 \cdot P_{\text{out}}$$
   *(Not: Verimin tanımı gereği toplam kayıp giriş gücünün $P_{\text{in}}$ tam $\%8$'i, yani $P_{\text{Fe}} = \%4.00 \cdot P_{\text{in}}$'dir; çıkış gücüne oranlandığında $\%4.35$ bulunur — soru metninde hangisinin sorulduğuna dikkat edilmelidir!)*
2. **Yarı Yükte ($k = 0.5, \cos\theta = 1$) Verim:**
   * Çıkış gücü yarıya düşer ($0.5\,P_{\text{out}}$), $P_{\text{Fe}}$ sabit kalır ($0.04348\,P_{\text{out}}$), bakır kaybı ise dörde bölünür ($P_{\text{Cu,yarı}} = 0.25\,P_{\text{Fe}}$):
     $$\eta_{\text{yarı}} = \frac{0.5\,P_{\text{out}}}{0.5\,P_{\text{out}} + P_{\text{Fe}} + 0.25\,P_{\text{Fe}}} = \frac{0.5}{0.5 + 1.25 \times 0.04348} \times 100 = \frac{0.5}{0.55435} \times 100 = 90.20\%$$

---

### 13.3. Açık Devre ve Kısa Devre Deneyleri ile Eşdeğer Devre Çıkarımı

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Vizede neredeyse garanti soru:** $S_n, V_1/V_2, f$ ve OC/SC tablosu verilip (genellikle deneyin hangi tarafta yapıldığı gizlenir!) **AG'ye indirgenmiş, YG'ye indirgenmiş ve 50/50 paylaşımlı Tam (T) eşdeğer devrenin** değerleriyle çizilmesi.
> * **Sözel alt şık:** Açık devre deneyinde okunan gücün hangi kayıpları verdiği ve neden sekonder akımının sıfır olduğu.
> * **Dikkat:** Bazı sorularda OC deneyi anma geriliminin biraz altında yapılabilir; yine de hesap daima gerçek ölçüm değerleriyle ($R_c = V_{oc}^2/P_{oc}$) yürütülür.

#### Soru 3.1: Deney Tarafı Gizli Yükseltici Transformatörde Açık/Kısa Devre Deneyi Analizi

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Gizli taraf tespiti, yükseltici oran, OC vatmetre yorumu, AG/YG yaklaşık ve 50/50 Tam T-devre dahil tüm parçalar vizelerde çıkmıştır)*

$60\text{ kVA}$, $600/3000\text{ V}$ (gerilim yükseltici), $50\text{ Hz}$'lik tek fazlı bir transformatöre yapılan açık devre (boşta çalışma) ve kısa devre deneylerinin ölçüm sonuçları hangi sargıda yapıldığı belirtilmeden aşağıda verilmiştir:

| Deney Türü | Gerilim ($V$) | Akım ($I$) | Aktif Güç ($P$) |
| :--- | :---: | :---: | :---: |
| **Açık Devre (OC)** | $600\text{ V}$ | $4.0\text{ A}$ | $480\text{ W}$ |
| **Kısa Devre (SC)** | $150\text{ V}$ | $20.0\text{ A}$ | $1200\text{ W}$ |

* **a)** Deneylerin hangi tarafta (AG veya YG) yapıldığını anma değerleriyle kanıtlayınız; açık devre vatmetresinin gösterdiği $480\text{ W}$ gücün transformatördeki hangi kayıpları temsil ettiğini açıklayınız.
* **b)** Alçak gerilim (AG / primer) tarafına indirgenmiş **yaklaşık eşdeğer devreyi** (parametre değerleriyle) belirleyiniz.
* **c)** Yüksek gerilim (YG / sekonder) tarafına indirgenmiş **yaklaşık eşdeğer devreyi** belirleyiniz.
* **d)** Seri empedansın sargılar arasında eşit paylaştırıldığı ($R_H = k^2 R_L$, $X_H = k^2 X_L$) **tam (T) eşdeğer devre** parametrelerini ($R_L, X_L, R_H, X_H, R_{cL}, X_{mL}$) bulunuz.

##### Basit Çözüm

* **a)** $I_{L,n} = 100\text{ A},\; I_{H,n} = 20\text{ A} \implies$ **OC: AG ($600\text{ V}$)** ($480\text{ W}$ = demir kaybı), **SC: YG ($20\text{ A}$)**; $k_{HL} = 5,\; k_{HL}^2 = 25$
* **b) AG devresi:** $R_{cL} = \dfrac{600^2}{480} = \mathbf{750\,\Omega}$, $\;Q_{oc} = \sqrt{2400^2 - 480^2} = 2351.51\text{ VAr} \implies X_{mL} = \dfrac{600^2}{2351.51} = \mathbf{153.09\,\Omega}$
  * SC (YG): $R_{eH} = \dfrac{1200}{20^2} = 3.00\,\Omega$, $\;Z_{eH} = \dfrac{150}{20} = 7.50\,\Omega \implies X_{eH} = \sqrt{7.50^2 - 3.00^2} = 6.874\,\Omega$
  * AG'ye indirgeme: $R_{eL} = \dfrac{3.00}{25} = \mathbf{0.120\,\Omega}$, $\;X_{eL} = \dfrac{6.874}{25} = \mathbf{0.2750\,\Omega}$
* **c) YG devresi:** $R_{eH} = \mathbf{3.00\,\Omega}$, $\;X_{eH} = \mathbf{6.874\,\Omega}$, $\;R_{cH} = 25(750) = \mathbf{18.75\text{ k}\Omega}$, $\;X_{mH} = 25(153.09) = \mathbf{3.83\text{ k}\Omega}$
* **d) Tam (T) devre:** $R_L = \mathbf{0.0600\,\Omega},\; X_L = \mathbf{0.1375\,\Omega},\; R_H = \mathbf{1.50\,\Omega},\; X_H = \mathbf{3.437\,\Omega},\; R_{cL} = \mathbf{750\,\Omega},\; X_{mL} = \mathbf{153.09\,\Omega}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Önce anma akımları ($I_{L,n} = S_n/V_L$ ve $I_{H,n} = S_n/V_H$) bulunur ve tablo değerleriyle karşılaştırılır. Ardından OC verileri bulunduğu tarafta $(R_c, X_m)$, SC verileri ise bulunduğu tarafta $(R_e, X_e)$ değerlerini üretir. Empedans aktarımı yaparken trafo ister yükseltici ister düşürücü olsun **daima YG tarafındaki empedanslar $(V_H/V_L)^2$ kat daha büyüktür**.

1. **a) Deney Tarafının Kanıtlanması ve Kayıp Yorumu:**
   * Anma akımları:
     $$I_{L,n} = \frac{60000}{600} = 100\text{ A}, \qquad I_{H,n} = \frac{60000}{3000} = 20\text{ A}$$
   * Açık devre gerilimi $600\text{ V} = V_{L,n}$ olduğu için **OC deneyi AG (600 V) tarafında** yapılmıştır (YG uçları açıktır).
   * Kısa devre akımı $20.0\text{ A} = I_{H,n}$ ve kısa devre gerilimi $150\text{ V} \ll 3000\text{ V}$ (anma geriliminin %5'i) olduğu için **SC deneyi YG (3000 V) tarafında** yapılmıştır (AG uçları kısa devredir).
   * **OC Vatmetre Yorumu:** Boşta çalışmada diğer sargı açık olduğundan yük akımı sıfırdır; primerden çekilen $4.0\text{ A}$ boşta akımının bakır kaybı ($4^2 \times 0.12 \approx 1.9\text{ W}$) ihmal edilebilir düzeydedir. Bu nedenle $480\text{ W}$ pratik olarak transformatörün anma gerilimindeki **demir (çekirdek) kayıplarını** (histerezis + girdap akımı kayıpları) verir.

2. **b) Doğrudan Ölçümler ve AG Tarafına İndirgenmiş Devre:**
   * **OC (AG tarafında ölçüm $\to$ doğrudan AG uyartım kolu):**
     $$R_{cL} = \frac{V_{oc}^2}{P_{oc}} = \frac{600^2}{480} = 750.00\,\Omega$$
     $$S_{oc} = V_{oc} I_{oc} = 600 \times 4.0 = 2400\text{ VA}$$
     $$Q_{oc} = \sqrt{S_{oc}^2 - P_{oc}^2} = \sqrt{2400^2 - 480^2} = 2351.51\text{ VAr}$$
     $$X_{mL} = \frac{V_{oc}^2}{Q_{oc}} = \frac{600^2}{2351.51} = 153.09\,\Omega$$
   * **SC (YG tarafında ölçüm $\to$ önce YG seri parametreleri):**
     $$R_{eH} = \frac{P_{sc}}{I_{sc}^2} = \frac{1200}{20^2} = 3.00\,\Omega, \qquad Z_{eH} = \frac{V_{sc}}{I_{sc}} = \frac{150}{20} = 7.50\,\Omega$$
     $$X_{eH} = \sqrt{Z_{eH}^2 - R_{eH}^2} = \sqrt{7.50^2 - 3.00^2} = \sqrt{47.25} = 6.874\,\Omega$$
   * **AG Tarafına Aktarım ($k_{HL} = V_H / V_L = 3000 / 600 = 5 \implies k_{HL}^2 = 25$):**
     $$R_{eL} = \frac{R_{eH}}{25} = \frac{3.00}{25} = 0.120\,\Omega, \qquad X_{eL} = \frac{X_{eH}}{25} = \frac{6.874}{25} = 0.2750\,\Omega$$
   * Böylece AG yaklaşık devresi: Paralel kolda $R_{cL} = 750\,\Omega \parallel jX_{mL} = j153.09\,\Omega$, seri kolda $R_{eL} + jX_{eL} = 0.120 + j0.2750\,\Omega$.

3. **c) YG Tarafına İndirgenmiş Devre:**
   * Seri parametreler zaten YG tarafındadır ($R_{eH} = 3.00\,\Omega$, $X_{eH} = 6.874\,\Omega$).
   * Uyartım kolu AG'den YG'ye $k_{HL}^2 = 25$ ile çarpılarak taşınır:
     $$R_{cH} = 25 \times 750.00 = 18750\,\Omega = 18.75\text{ k}\Omega, \qquad X_{mH} = 25 \times 153.09 = 3827.33\,\Omega \approx 3.83\text{ k}\Omega$$

4. **d) 50/50 Paylaşımlı Tam (T) Eşdeğer Devre:**
   * Seri direnç ve reaktans her iki tarafa eşit bölüştürülür (optimum tasarım kabulü):
     $$R_L = \frac{R_{eL}}{2} = 0.0600\,\Omega, \qquad X_L = \frac{X_{eL}}{2} = 0.1375\,\Omega$$
     $$R_H = \frac{R_{eH}}{2} = 1.50\,\Omega, \qquad X_H = \frac{X_{eH}}{2} = 3.437\,\Omega$$
   * Uyartım kolu kendi ölçüldüğü AG tarafında kalır: $R_{cL} = 750.00\,\Omega$, $X_{mL} = 153.09\,\Omega$ (ortadaki ideal trafo oranı $1:5$ şeklindedir).

> [!WARNING]
> **Kritik Tuzak (Yükseltici Trafolarda $a$ Oranı):** Trafo yükseltici ($600/3000\text{ V}$) olduğunda $a = V_1/V_2 = 0.2$ çıkar. Ezberden "$Z_2' = a^2 Z_2$" formülünü uygularken YG değerini $0.04$ ile çarpıp küçültmek sıkça yapılan bir hatadır! Kendinizi kontrol etmek için daima şu fizik kuralını doğrulayın: **Yüksek gerilim tarafının empedansı daima büyük, alçak gerilim tarafının empedansı daima küçüktür** ($18750\,\Omega \gg 750\,\Omega$ ve $3.00\,\Omega \gg 0.12\,\Omega$).

---

### 13.4. Ototransformatörler

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Standart kalıp (Vize ve Finalde sık):** İki sargılı $S_{2w}, V_L/V_H$ trafosunu **yükseltici** veya **düşürücü** ototransformatöre dönüştürme, bağlantı şemasını çizme, yeni görünür güç ($S_{oa}$), primer/sekonder hat akımları ve gücün neden arttığının açıklanması.
> * **Yüklü varyant:** Sekondere $\hat{Z}_L = R + jX$ bağlandığında ototransformatörün **anma gücünün yüzde kaçında** ve hangi $\cos\theta$ ile çalıştığının hesaplanması.
> * **Ek kalıp:** Gücün ne kadarının **elektriksel iletimle**, ne kadarının **manyetik indüksiyonla** aktarıldığının bulunması (bazen ileri güç faktörü veya sargı empedansı dahil edilerek %VR/verim iyileşmesi sorulabilir).

#### Soru 4.1: İki Sargılı Trafodan Yükseltici/Düşürücü Ototransformatör Tasarımı ve Empedanslı Yük

> **Sınav Etiketi:** ⚠️ Karma — (a, b, c) bağlantı şeması, $S_{oa}$, $I_{1a}, I_{2a}$ ve empedanslı yükte çalışma oranı **✅ Kesin Çıkmış**; (a) şıkkındaki $S_{\text{ilet}}$ vs $S_{\text{ind}}$ sayısal ayrımı **📘 Ek Pekiştirme** *(sınavda sözel olarak sorulmuştur)*

Anma değerleri $12\text{ kVA}$, $240/480\text{ V}$, $50\text{ Hz}$ olan iki sargılı ideal bir transformatör, sargıları polariteye uygun biçimde seri bağlanarak ototransformatör olarak kullanılmak istenmektedir.

* **a)** Bu sargılardan **$480/720\text{ V}$ gerilim yükseltici** bir ototransformatör elde etmek için gerekli bağlantı şemasını çiziniz; $I_{1a}$, $I_{2a}$ anma akımlarını, toplam anma görünür gücünü ($S_{oa}$) ve bu gücün kaç kVA'sının **iletkenle (doğrudan)**, kaç kVA'sının **manyetik indüksiyonla** aktarıldığını bulunuz.
* **b)** Aynı trafoyla **$720/240\text{ V}$ gerilim düşürücü** ototransformatör bağlantısını çizip anma akımlarını ve yeni anma gücünü ($S_{oa,\text{düş}}$) hesaplayınız.
* **c)** (b) şıkkındaki $720/240\text{ V}$ düşürücü ototransformatörün sekonder uçlarına $\hat{Z}_L = 6 + j8\,\Omega$ değerinde bir yük bağlanırsa, ototransformatör anma gücünün **yüzde kaçında** ve **hangi güç faktöründe** çalışır?

![Soru 4.1 — 12 kVA, 240/480 V Trafonun Ototransformatör Bağlantıları](images/b13_ototrafo_baglanti.svg)

##### Basit Çözüm

* Sargı anma akımları: $I_{240} = \dfrac{12000}{240} = 50\text{ A}$, $\;I_{480} = \dfrac{12000}{480} = 25\text{ A}$
* **a) $480/720\text{ V}$ Yükseltici:** Ortak $480\text{ V}$, seri $240\text{ V} \implies I_{2a} = \mathbf{50\text{ A}}$, $\;I_{1a} = 25 + 50 = \mathbf{75\text{ A}}$, $\;S_{oa} = 720\times 50 = \mathbf{36\text{ kVA}}$ ($S_{\text{ind}} = \mathbf{12\text{ kVA}}$, $S_{\text{ilet}} = \mathbf{24\text{ kVA}}$)
* **b) $720/240\text{ V}$ Düşürücü:** Ortak $240\text{ V}$, seri $480\text{ V} \implies I_{1a} = \mathbf{25\text{ A}}$, $\;I_{2a} = 50 + 25 = \mathbf{75\text{ A}}$, $\;S_{oa,\text{düş}} = 720\times 25 = \mathbf{18\text{ kVA}}$
* **c)** $|\hat{Z}_L| = 10\,\Omega \implies I_{\text{yük}} = \dfrac{240}{10} = 24\text{ A}$, $\;S_{\text{yük}} = 5.76\text{ kVA} \implies \dfrac{5.76}{18} = \mathbf{\%32.00}$, $\;\cos\theta = \dfrac{6}{10} = \mathbf{0.60\text{ geri}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Her ototransformatör problemi ilk adımda sargıların **kendi başına taşıyabileceği maksimum anma akımlarını** bulmakla başlar ($I = S_{2w}/E_{\text{sargı}}$). İkinci adımda, düşük taraf gerilimine eşit sargı **ortak sargı**, $V_H - V_L$ farkını veren diğer sargı ise **seri sargı** seçilir. Yükselticinin çıkışından (veya düşürücünün girişinden) **yalnızca seri sargı akımı** geçebileceği için hat akımları ve yeni güç $S_{oa}$ buradan otomatik çıkar.

1. **Çift Sargılı Anma Akımları (Asla Değişmeyen Sargı Limitleri):**
   $$I_{240} = \frac{12000}{240} = 50\text{ A}, \qquad I_{480} = \frac{12000}{480} = 25\text{ A}$$

2. **a) 480 / 720 V Gerilim Yükseltici Bağlantı:**
   * $V_L = 480\text{ V}$ $\implies$ **$480\text{ V}$ sargısı ortak sargı**, $V_H - V_L = 720 - 480 = 240\text{ V}$ $\implies$ **$240\text{ V}$ sargısı seri sargı** olur.
   * Çıkışa yalnızca seri sargı bağlandığından sekonder anma akımı:
     $$I_{2a} = I_{\text{seri}} = I_{240} = 50\text{ A}$$
   * Düğüm noktasında primer akımı ortak ve seri sargı akımlarının toplamıdır:
     $$I_{1a} = I_{\text{ortak}} + I_{\text{seri}} = 25 + 50 = 75\text{ A}$$
   * Yeni anma gücü:
     $$S_{oa} = V_{1a} I_{1a} = 480 \times 75 = 36\text{ kVA} \quad (= V_{2a} I_{2a} = 720 \times 50 = 36\text{ kVA})$$
   * Gücün bileşenleri:
     * **Manyetik indüksiyonla aktarılan güç:** Çift sargı sargılarından endüklenen güç değişmez: $S_{\text{ind}} = S_{2w} = 12\text{ kVA}$ (toplam gücün $1/3$'ü).
     * **Doğrudan iletimle (galvanik) aktarılan güç:** $S_{\text{ilet}} = S_{oa} - S_{\text{ind}} = 36 - 12 = 24\text{ kVA}$ (toplam gücün $2/3$'ü).

3. **b) 720 / 240 V Gerilim Düşürücü Bağlantı:**
   * Burada alçak gerilim tarafı $V_L = 240\text{ V}$ olduğu için **$240\text{ V}$ ($50\text{ A}$) sargısı ortak**, **$480\text{ V}$ ($25\text{ A}$) sargısı seri** sargı yapılır!
   * Yüksek gerilim ($720\text{ V}$) girişinde yalnızca seri sargı bulunduğundan:
     $$I_{1a} = I_{\text{seri}} = I_{480} = 25\text{ A}, \qquad I_{2a} = I_{\text{ortak}} + I_{\text{seri}} = 50 + 25 = 75\text{ A}$$
     $$S_{oa,\text{düş}} = 720 \times 25 = 240 \times 75 = 18\text{ kVA}$$
     *(Görüldüğü gibi aynı iki sargılı trafo yükselticide $36\text{ kVA}$, düşürücüde $18\text{ kVA}$ verebilir; çünkü $S_{oa} = S_{2w} \cdot \frac{V_H}{V_H - V_L}$ oranında yüksek olan $V_L = 480\text{ V}$ ortak seçildiğinde güç kazancı 3 kata, $240\text{ V}$ ortak seçildiğinde 1.5 kata çıkar.)*

4. **c) Düşürücüde $\hat{Z}_L = 6 + j8\,\Omega$ Yükü Altında Çalışma:**
   * $|\hat{Z}_L| = \sqrt{6^2 + 8^2} = 10.0\,\Omega$ ve empedans açısı $\theta = \tan^{-1}(8/6) = 53.13^\circ$.
   * Yük akımı ve yükün çektiği görünür güç ($V_{2a} = 240\text{ V}$):
     $$I_{\text{yük}} = \frac{240}{10.0} = 24.0\text{ A}, \qquad S_{\text{yük}} = V_{2a} I_{\text{yük}} = 240 \times 24.0 = 5760\text{ VA} = 5.76\text{ kVA}$$
   * Anma gücünün çalışma yüzdesi ve güç faktörü:
     $$\text{Yüklenme Oranı} = \frac{S_{\text{yük}}}{S_{oa,\text{düş}}} \times 100 = \frac{5.76}{18.0} \times 100 = \%32.00 \quad \left(\text{veya } \frac{24}{75} = \%32.00\right)$$
     $$\cos\theta = \frac{R}{|\hat{Z}_L|} = \frac{6}{10} = 0.60\text{ geri (endüktif)}$$

> [!WARNING]
> **Kritik Tuzak:** Yüklenme yüzdesi sorulduğunda $P_{\text{yük}} / S_{oa} = 3456/18000 = \%19.2$ almak yaygın bir hatadır! Bir transformatörün yüklenme oranını (sargı akım zorlanmasını) belirleyen büyüklük aktif güç değil **görünür güç ($S_{\text{yük}} / S_{oa}$)** veya akım oranıdır ($I_{\text{yük}} / I_{2a}$).

---

### 13.5. Üç Fazlı Transformatörler ve Ölçüm Transformatörleri

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Banka tasarımı (Çok sık):** $S_{3\phi}$ ve hat gerilimleri verilip Δ–Y, Y–Δ, Δ–Δ veya Y–Y bağlantı için her tek fazlı trafonun $S_{1\phi}$, faz gerilimi, faz akımı ve dönüştürme oranının bulunması (veya tersi: 3 tek fazlı trafo verilip 3 fazlı tablo doldurulması).
> * **3-fazlı eşdeğer devre (Finalde yüksek olasılık):** Y–Δ veya Δ–Y trafoda faz başı eşdeğer devre yardımıyla $\%VR$, $P_{\text{Fe}}, P_{\text{Cu}}$ ve verim ($\eta$) hesabı.
> * **Ölçüm trafoları:** Akım ve gerilim trafosu üzerinden yüksek gerilim hattı ölçümlerinin hesaplanması ve **AT sekonderinin asla açık devre edilmemesi gerektiği** sözel sorusu.

#### Soru 5.1: Üç Fazlı Trafo Bankası Tasarımı ve Faz Başı Eşdeğer Devre Analizi

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Bölüm A banka hesabı çok sık final/vizede; Bölüm B faz başı eşdeğer devre final ve bütünlemede çıkmıştır)*

* **Bölüm A (Tekil Trafo Değerleri Belirleme):** $300\text{ kVA}$, $13.8\text{ kV} / 400\text{ V}$, $50\text{ Hz}$ değerlerindeki 3 fazlı bir güç sistemi, 3 adet özdeş tek fazlı transformatörün bağlanmasıyla beslenecektir. (1) **Δ–Y** ve (2) **Y–Δ** bağlantılarının her biri için tek bir transformatörün anma görünür gücünü ($S_{1\phi}$), primer ve sekonder sargı (faz) gerilimlerini ($V_{p1}, V_{p2}$), sargı akımlarını ($I_{p1}, I_{p2}$) ve dönüştürme oranını ($a$) bulunuz.
* **Bölüm B (3-Fazlı Eşdeğer Devreden Verim ve Regülasyon):** $90\text{ kVA}$, $6000/400\text{ V}$, $50\text{ Hz}$, **Y–Δ** bağlı 3 fazlı gerilim düşürücü bir transformatörün YG (Y bağlı primer) tarafına indirgenmiş **faz başı** eşdeğer devre parametreleri $R_{eqH} = 6.0\,\Omega$, $X_{eqH} = 18.0\,\Omega$ ve $R_{cH} = 240\text{ k}\Omega$'dır. Transformatör tam yükte, anma sekonder geriliminde ($400\text{ V}$ hat) ve $\cos\theta = 0.85$ geri güç faktöründe çalışmaktadır. Primer ve sekonder hat akımlarını ($I_{L1}, I_{L2}$), faz başı primer gerilimini ($\vec{V}_{1p}$), yüzde gerilim regülasyonunu ($\%VR$), toplam 3-fazlı kayıpları ($P_{\text{Fe},3\phi}, P_{\text{Cu},3\phi}$) ve verimi ($\eta$) hesaplayınız.

##### Basit Çözüm

* **Bölüm A ($S_{1\phi} = \dfrac{300}{3} = \mathbf{100\text{ kVA}}$):**
  * **Δ–Y:** $V_{p1} = \mathbf{13800\text{ V}}$, $\;I_{p1} = \dfrac{100000}{13800} = \mathbf{7.246\text{ A}}$; $\;V_{p2} = \dfrac{400}{\sqrt{3}} = \mathbf{230.94\text{ V}}$, $\;I_{p2} = \dfrac{100000}{230.94} = \mathbf{433.01\text{ A}}$; $\;a = \dfrac{13800}{230.94} = \mathbf{59.76}$
  * **Y–Δ:** $V_{p1} = \dfrac{13800}{\sqrt{3}} = \mathbf{7967.43\text{ V}}$, $\;I_{p1} = \dfrac{100000}{7967.43} = \mathbf{12.551\text{ A}}$; $\;V_{p2} = \mathbf{400\text{ V}}$, $\;I_{p2} = \dfrac{100000}{400} = \mathbf{250.00\text{ A}}$; $\;a = \dfrac{7967.43}{400} = \mathbf{19.92}$
* **Bölüm B:** $S_{1\phi} = 30\text{ kVA}$, $\;V_{p1} = \dfrac{6000}{\sqrt{3}} = 3464.10\text{ V}$, $\;I_{L1} = I_{p1} = \mathbf{8.660\text{ A}}$, $\;I_{L2} = \dfrac{90000}{\sqrt{3}\cdot 400} = \mathbf{129.90\text{ A}}$
* $\vec{V}_{1p} = 3464.10 + (8.660\angle -31.79^\circ)(6.0+j18.0) = \mathbf{3591.93\angle 1.68^\circ\text{ V}} \implies \%VR = \dfrac{3591.93-3464.10}{3464.10}\times 100 = \mathbf{3.69\%}$
* $P_{\text{Fe},3\phi} = 3\cdot\dfrac{3591.93^2}{240000} = \mathbf{161.27\text{ W}}$, $\;P_{\text{Cu},3\phi} = 3(8.660^2\cdot 6.0) = \mathbf{1350.00\text{ W}}$, $\;\eta = \dfrac{25500}{25500 + 53.76 + 450.00}\times 100 = \mathbf{98.06\%}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** 3 fazlı transformatörlerin etiket gerilimleri aksi belirtilmedikçe **hat (fazlar arası) gerilimleridir**. Bağlantı Δ ise hat gerilimi faz gerilimine eşittir ($V_L = V_p$, akımda $\sqrt{3}$ çarpanı vardır); bağlantı Y ise hat akımı faz akımına eşittir ($I_L = I_p$, gerilimde $\sqrt{3}$ çarpanı vardır). 3 fazlı eşdeğer devre çözümünde ise her şey **tek bir eşdeğer faz (Y–Y eşdeğeri)** üzerinden çözülür.

**Bölüm A Çözümü:**
Her bir tek fazlı trafonun görünür gücü toplam 3 fazlı gücün **üçte biridir**:
$$S_{1\phi} = \frac{S_{3\phi}}{3} = \frac{300\text{ kVA}}{3} = 100\text{ kVA}$$

1. **Δ–Y Bağlantı:**
   * Primer (Δ): $V_{p1} = V_{L1} = 13800\text{ V}$, $\quad I_{p1} = \frac{S_{1\phi}}{V_{p1}} = \frac{100000}{13800} = 7.246\text{ A}$ $\quad (I_{L1} = \sqrt{3}\,I_{p1} = 12.55\text{ A})$.
   * Sekonder (Y): $V_{p2} = \frac{V_{L2}}{\sqrt{3}} = \frac{400}{\sqrt{3}} = 230.94\text{ V}$, $\quad I_{p2} = \frac{100000}{230.94} = 433.01\text{ A}$ $\quad (= I_{L2})$.
   * Dönüştürme oranı: $a = \frac{V_{p1}}{V_{p2}} = \frac{13800}{230.94} = 59.76$.

2. **Y–Δ Bağlantı:**
   * Primer (Y): $V_{p1} = \frac{13800}{\sqrt{3}} = 7967.43\text{ V}$, $\quad I_{p1} = \frac{100000}{7967.43} = 12.551\text{ A}$ $\quad (= I_{L1})$.
   * Sekonder (Δ): $V_{p2} = 400\text{ V}$, $\quad I_{p2} = \frac{100000}{400} = 250.00\text{ A}$ $\quad (I_{L2} = \sqrt{3}\times 250 = 433.01\text{ A})$.
   * Dönüştürme oranı: $a = \frac{7967.43}{400} = 19.92$.

**Bölüm B Çözümü:**
1. **Faz Başı Değerler ve Hat Akımları:**
   $$S_{1\phi} = \frac{90\text{ kVA}}{3} = 30\text{ kVA}, \qquad V_{p1} = \frac{V_{L1}}{\sqrt{3}} = \frac{6000}{\sqrt{3}} = 3464.10\text{ V}$$
   $$I_{p1} = I_{L1} = \frac{S_{1\phi}}{V_{p1}} = \frac{30000}{3464.10} = 8.660\text{ A}, \qquad I_{L2} = \frac{S_{3\phi}}{\sqrt{3}\,V_{L2}} = \frac{90000}{\sqrt{3}\times 400} = 129.90\text{ A}$$
   *(Eğer yük ya da seri empedans Δ bağlı sekonder tarafında verilseydi, faz başı Y eşdeğerine geçmek için $\hat{Z}_Y = \hat{Z}_\Delta / 3$ dönüşümü yapılacaktı.)*

2. **Faz Başı Gerilim ve $\%VR$ ($\theta = \cos^{-1}(0.85) = 31.79^\circ$):**
   $$\vec{V}_{2p}' = 3464.10\angle 0^\circ\text{ V}, \qquad \vec{I}_{p1} = 8.660\angle -31.79^\circ = 7.361 - j4.562\text{ A}$$
   $$\vec{V}_{1p} = 3464.10 + (7.361 - j4.562)(6.0 + j18.0) = 3464.10 + (44.17 + 82.12) + j(132.50 - 27.37)$$
   $$\vec{V}_{1p} = 3590.39 + j105.13 = 3591.93\angle 1.68^\circ\text{ V}$$
   $$\%VR = \frac{|\vec{V}_{1p}| - |\vec{V}_{2p}'|}{|\vec{V}_{2p}'|} \times 100 = \frac{3591.93 - 3464.10}{3464.10} \times 100 = 3.69\%$$

3. **Kayıplar (1 Faz ve 3 Faz) ve Verim:**
   $$P_{\text{Fe},1\phi} = \frac{V_{1p}^2}{R_{cH}} = \frac{(3591.93)^2}{240000} = 53.76\text{ W} \implies P_{\text{Fe},3\phi} = 3 \times 53.76 = 161.27\text{ W}$$
   $$P_{\text{Cu},1\phi} = I_{p1}^2 R_{eqH} = (8.660)^2 \times 6.0 = 450.00\text{ W} \implies P_{\text{Cu},3\phi} = 3 \times 450.00 = 1350.00\text{ W}$$
   $$P_{\text{out},1\phi} = 30000 \times 0.85 = 25500\text{ W} \implies \eta = \frac{25500}{25500 + 53.76 + 450.00} \times 100 = 98.06\%$$

> [!WARNING]
> **Kritik Tuzak:** Y–Δ bağlantıda $a_{\text{faz}} = V_{p1}/V_{p2} = 3464.10 / 400 = 8.660$ iken **hat gerilimleri oranı** $V_{L1}/V_{L2} = 6000/400 = 15$'tir ($15 = \sqrt{3} \times 8.660$). Faz başı güç daima toplam gücün $1/3$'üdür ($30\text{ kVA}$).

---

#### Soru 5.2: Ölçüm Transformatörleri (GT ve AT) ile Hat Ölçümü ve Güvenlik İlkesi

> **Sınav Etiketi:** ⚠️ Karma — (b) Akım trafosu sekonderi neden açık bırakılmaz **✅ Kesin Çıkmış** *(tam final sorusu)*; (a) GT/AT sayısal hat gücü hesabı **📘 Ek Pekiştirme** *(ders slaydı kaynaklı)*

Tek fazlı bir yüksek gerilim besleme hattına $15000/100\text{ V}$ oranlı bir Gerilim Trafosu (GT) ile $400/5\text{ A}$ oranlı bir Akım Trafosu (AT) bağlanmıştır. Sekonder taraftaki ölçü aletlerinde $V_{\text{ölç}} = 96\text{ V}$, $I_{\text{ölç}} = 3.5\text{ A}$ ve $P_{\text{ölç}} = 285.6\text{ W}$ okunmuştur.

* **a)** Hattın gerçek gerilimini ($V_{\text{hat}}$), gerçek akımını ($I_{\text{hat}}$), çekilen gerçek aktif gücü ($P_{\text{hat}}$) ve yükün güç faktörünü ($\cos\theta$) hesaplayınız.
* **b)** Ölçüm sırasında akım transformatörünün sekonder uçları neden **kesinlikle açık devre bırakılmamalıdır**? Fiziksel mekanizmasıyla açıklayınız.

##### Basit Çözüm

* **a)** $k_{\text{GT}} = \dfrac{15000}{100} = 150$, $\;k_{\text{AT}} = \dfrac{400}{5} = 80 \implies V_{\text{hat}} = 150(96) = \mathbf{14.4\text{ kV}}$, $\;I_{\text{hat}} = 80(3.5) = \mathbf{280\text{ A}}$, $\;P_{\text{hat}} = 150(80)(285.6) = \mathbf{3427.2\text{ kW}}$, $\;\cos\theta = \dfrac{3427200}{14400\cdot 280} = \mathbf{0.850}$
* **b)** AT sekonderi açılırsa $I_2 = 0 \implies$ tüm primer amper-sarımı ($N_1 I_1$) çekirdeği aşırı doyuma sokar; dik $d\Phi/dt$ geçişleri sekonderde **$\pm 2000\text{ V}$ ölümcül gerilim pikleri** ve yalıtım yanması doğurur (sökmeden önce kısa devre anahtarıyla köprülenir).

##### Konu Anlatımlı Çözüm

1. **a) Gerçek Hat Değerleri:**
   * Dönüştürme oranları: $k_{\text{GT}} = \frac{15000}{100} = 150$, $\quad k_{\text{AT}} = \frac{400}{5} = 80$.
   * Gerçek hat büyüklükleri:
     $$V_{\text{hat}} = k_{\text{GT}} \cdot V_{\text{ölç}} = 150 \times 96 = 14400\text{ V} = 14.4\text{ kV}$$
     $$I_{\text{hat}} = k_{\text{AT}} \cdot I_{\text{ölç}} = 80 \times 3.5 = 280\text{ A}$$
     $$P_{\text{hat}} = k_{\text{GT}} \cdot k_{\text{AT}} \cdot P_{\text{ölç}} = 150 \times 80 \times 285.6 = 3427200\text{ W} = 3427.2\text{ kW}$$
     $$\cos\theta = \frac{P_{\text{hat}}}{V_{\text{hat}} I_{\text{hat}}} = \frac{3427200}{14400 \times 280} = 0.850$$

2. **b) Akım Trafosu Sekonderinin Açık Bırakılmama Nedeni:**
   * AT primeri ana güç hattına **seri** bağlı olduğundan primer akımı $I_1$ yük tarafından dayatılır. Normal çalışmada sekonder amper-sarımı $N_2 I_2$ primer amper-sarımını $N_1 I_1$ neredeyse tamamen dengeler ve çekirdek akısı küçük kalır.
   * Sekonder açık devre edilirse $I_2 = 0$ olur; artık primer akımının tamamı ($N_1 I_1$) **mıknatıslama akımına** dönüşür. Bu durum çekirdeği aşırı derecede **doyuma** sürükler, düzleşen tepe ve dik geçişli akı dalgası ($d\Phi/dt$) sekonder uçlarda **$\pm 2000\text{ V}$'a varan ölümcül gerilim pikleri** indükler ve yüksek histerezis/girdap kayıpları nedeniyle izolasyonu yakar. Bu yüzden ampermetre sökülmeden önce sekonder uçlar mutlaka **kısa devre anahtarıyla** köprülenir.

---

### 13.6. Doğru Akım Motorları: Şönt, Serbest Uyartımlı ve Hız Kontrolü

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Finalin bir numaralı garanti sorusu:** Mıknatıslanma eğrisi ($n_0$ hızında $E_{A0}-I_F$) verilen şönt veya serbest uyartımlı DA motor için boşta hız, yüklü durumda $F_{AR}$ (endüvi reaksiyonu) etkisiyle hız, kompanzasyonlu vs kompanzasyonsuz **hesaplamadan karşılaştırma** ve istenen hedef hız için **tersinden $R_F$ bulma**.
> * **Sabit moment hız kontrolü:** Lineer akılı şönt motorda $R_F$ değiştirildiğinde ($\tau_{\text{ind}} = \text{sbt}$ şartıyla $I_{A2} = (\Phi_1/\Phi_2) I_{A1}$ hesabıyla!) yeni hızı bulma; serbest uyartımlı motorda $V_A$ gerilimiyle hız düşürme.

#### Soru 6.1: Mıknatıslanma Eğrili Şönt DA Motor — Endüvi Reaksiyonu, Kompanzasyon ve Alan Zayıflatma

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Kompanzasyonsuz $F_{AR}$ hesabı, kompanzasyonlu kıyas yorumu ve ters $R_F$ bulma dahil tamamı final/bütünlemelerde tekrar tekrar çıkmıştır)*

$240\text{ V}$, $40\text{ HP}$ anma değerlerine sahip şönt bir DA motorun endüvi devresi direnci $R_A = 0.12\,\Omega$, kutup başına şönt uyartım sarım sayısı $N_F = 1000\text{ sarım/kutup}$ ve başlangıçtaki toplam uyartım direnci $R_F + R_{\text{adj}} = 60\,\Omega$'dır. Motorun $n_0 = 1500\text{ d/d}$ sabit hızındaki mıknatıslanma eğrisi aşağıda verilmiştir.

* **a)** Motor boşta çalışırken (dönme kayıpları ve $I_{A,nl} \approx 0$ kabulüyle) boşta devir sayısını ($n_{nl}$) bulunuz.
* **b)** Motor **kompanzasyon sargısına sahip değilken** hattan $I_L = 124\text{ A}$ akım çektiğinde endüvi reaksiyonunun alanı zayıflatıcı MMK etkisi $\mathcal{F}_{AR} = 600\text{ As/kutup}$'tur. Bu çalışma noktasında motor hızını ($n_b$) ve indüklenen momenti ($\tau_{\text{ind},b}$) hesaplayınız.
* **c)** Motor aynı hat akımında ($I_L = 124\text{ A}$) **kompanzasyon sargılı** olsaydı hızı (b) şıkkına göre nasıl değişirdi? Önce **hesaplama yapmadan fiziksel olarak yorumlayınız**, ardından sayısal değerini ($n_c, \tau_{\text{ind},c}$) hesaplayarak doğrulayınız.
* **d)** Kompanzasyonlu motorda endüvi akımı $I_A = 120\text{ A}$'da sabit kalacak biçimde devir sayısını $n_d = 1800\text{ d/d}$ değerine yükseltmek için toplam uyartım direnci ($R_{F,\text{top}}$) kaç $\Omega$'a ayarlanmalıdır?

![Soru 6.1 ve 7.2 — DA Motor Mıknatıslanma Eğrisi (n₀ = 1500 d/d)](images/b13_da_motor_egrisi.svg)

##### Basit Çözüm

* **a)** $I_F = \dfrac{240}{60} = 4.0\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 240\text{ V} \implies n_{nl} = 1500\cdot\dfrac{240}{240} = \mathbf{1500\text{ d/d}}$
* **b)** $I_A = 124 - 4.0 = 120\text{ A}$, $\;E_A = 240 - 120(0.12) = 225.60\text{ V}$, $\;I_F^* = 4.0 - \dfrac{600}{1000} = 3.4\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 224\text{ V} \implies n_b = 1500\cdot\dfrac{225.60}{224} = \mathbf{1510.71\text{ d/d}}$, $\;\tau_{\text{ind},b} = \dfrac{225.60(120)}{2\pi(1510.71)/60} = \mathbf{171.12\text{ N}\cdot\text{m}}$
* **c)** Kompanzasyonlu ($\mathcal{F}_{AR}=0$): Akı korunduğundan **daha düşük hız, daha yüksek moment**; $E_{A0} = 240\text{ V} \implies n_c = 1500\cdot\dfrac{225.60}{240} = \mathbf{1410.00\text{ d/d}}$, $\;\tau_{\text{ind},c} = \dfrac{225.60(120)}{2\pi(1410)/60} = \mathbf{183.35\text{ N}\cdot\text{m}}$
* **d)** $E_{A0,d} = 225.60\cdot\dfrac{1500}{1800} = 188.00\text{ V} \xrightarrow{\text{eğri}} I_{F,d} = 2.5\text{ A} \implies R_{F,\text{top}} = \dfrac{240}{2.5} = \mathbf{96.0\,\Omega}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Şönt motorda uyartım devresi doğrudan kaynak gerilimine ($V_T = 240\text{ V}$) bağlıdır. Endüvi reaksiyonu net alan akısını sanki uyartım akımı $\Delta I_F = \mathcal{F}_{AR}/N_F$ kadar azalmış gibi zayıflatır; bu yüzden mıknatıslanma eğrisine $I_F$ yerine **etkin uyartım akımı $I_F^* = I_F - \mathcal{F}_{AR}/N_F$** ile girilir. Eğriden okunan $E_{A0}$ değeri daima $n_0 = 1500\text{ d/d}$ referansı içindir ve gerçek hıza $n = n_0 \frac{E_A}{E_{A0}}$ oranıyla geçilir.

1. **a) Boşta Çalışma Hızı:**
   * Uyartım akımı: $I_F = \frac{V_T}{R_F + R_{\text{adj}}} = \frac{240}{60} = 4.0\text{ A}$.
   * Boşta $I_A \approx 0 \implies E_{A,nl} = V_T = 240\text{ V}$.
   * Mıknatıslanma eğrisinde $I_F = 4.0\text{ A}$ için $E_{A0} = 240\text{ V}$ okunur:
     $$n_{nl} = n_0 \frac{E_{A,nl}}{E_{A0}} = 1500 \times \frac{240}{240} = 1500\text{ d/d}$$

2. **b) Kompanzasyonsuz ($F_{AR} = 600\text{ As}$) Yüklü Çalışma:**
   * Endüvi akımı ve zıt EMK:
     $$I_A = I_L - I_F = 124 - 4.0 = 120\text{ A}$$
     $$E_A = V_T - I_A R_A = 240 - 120 \times 0.12 = 240 - 14.4 = 225.60\text{ V}$$
   * Etkin uyartım akımı:
     $$I_F^* = I_F - \frac{\mathcal{F}_{AR}}{N_F} = 4.0 - \frac{600}{1000} = 3.4\text{ A}$$
   * Grafikte $I_F^* = 3.4\text{ A}$ değerine karşılık $E_{A0} = 224\text{ V}$ okunur. Hız ve indüklenen moment:
     $$n_b = 1500 \times \frac{225.60}{224} = 1510.71\text{ d/d}$$
     $$\omega_b = \frac{2\pi n_b}{60} = 158.20\text{ rad/s}, \qquad \tau_{\text{ind},b} = \frac{E_A I_A}{\omega_b} = \frac{225.60 \times 120}{158.20} = 171.12\text{ N}\cdot\text{m}$$

3. **c) Kompanzasyon Sargılı Durum ($\mathcal{F}_{AR} = 0$):**
   * **Fiziksel Yorum:** Endüvi reaksiyonu kutup akısını $\Phi$ azaltarak hızı yükseltici bir etki yapar ($\omega \propto E_A / \Phi$). Kompanzasyon sargısı $\mathcal{F}_{AR}$'yi ortadan kaldırınca akı yüksek değerinde korunur; dolayısıyla kompanzasyonlu motor **daha düşük hızda** ve daha yüksek momentle döner.
   * **Doğrulama:** $I_F^* = I_F = 4.0\text{ A} \implies E_{A0} = 240\text{ V}$:
     $$n_c = 1500 \times \frac{225.60}{240} = 1410.00\text{ d/d}, \qquad \tau_{\text{ind},c} = \frac{225.60 \times 120}{\frac{2\pi}{60}(1410)} = 183.35\text{ N}\cdot\text{m}$$

4. **d) $n_d = 1800\text{ d/d}$ Hedefi İçin Tersinden $R_{F,\text{top}}$ Ayarı:**
   * Endüvi akımı $I_A = 120\text{ A}$ sabit tutulduğundan $E_A = 225.60\text{ V}$ sabit kalır.
   * Hedef hızda eğrinin $1500\text{ d/d}$ referans karşılığı olan gerilim:
     $$E_{A0,d} = E_A \cdot \frac{n_0}{n_d} = 225.60 \times \frac{1500}{1800} = 188.00\text{ V}$$
   * Grafikte $E_{A0,d} = 188\text{ V}$ değerine karşılık gelen uyartım akımı $I_{F,d} = 2.5\text{ A}$ okunur:
     $$R_{F,\text{top}} = \frac{V_T}{I_{F,d}} = \frac{240}{2.5} = 96.0\,\Omega \quad (+36\,\Omega\text{ reosta eklenmelidir})$$

---

#### Soru 6.2: Sabit Moment Altında Hız Kontrolü (Alan Zayıflatma ve Endüvi Gerilimi Yöntemleri)

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Bölüm A ve Bölüm B finallerde doğrudan çıkmıştır)*

* **Bölüm A (Lineer Akılı Şönt Motorda Sabit Moment Altında $R_F$ Kontrolü):** Kompanzasyonlu bir şönt DA motor $V_T = 250\text{ V}$ kaynak altında $n_1 = 1200\text{ d/d}$ hızla çalışırken hattan $I_{L1} = 62.5\text{ A}$ akım çekmektedir. Motor parametreleri $R_A = 0.25\,\Omega$ ve $R_{F1} = 100\,\Omega$'dır. Mıknatıslanma eğrisinin **doğrusal ($\Phi \propto I_F$)** olduğu ve motor üzerindeki **yük momentinin sabit** kaldığı kabul edilerek, uyartım devresine seri $25\,\Omega$ ek direnç bağlandığında ($R_{F2} = 125\,\Omega$) motorun yeni çalışma hızını ($n_2$) bulunuz.
* **Bölüm B (Serbest Uyartımlı Motorda Sabit Moment Altında $V_A$ Kontrolü):** Kompanzasyonlu serbest uyartımlı bir DA motor sabit uyartım altında $V_{A1} = 240\text{ V}$ endüvi gerilimiyle $I_A = 80\text{ A}$ çekerek $n_1 = 1200\text{ d/d}$ hızda dönmektedir ($R_A = 0.20\,\Omega$). Sabit yük momenti altında motor hızını $n_2 = 900\text{ d/d}$ değerine düşürmek için uygulanması gereken yeni endüvi gerilimi ($V_{A2}$) kaç Volt olmalıdır?

##### Basit Çözüm

* **Bölüm A:** $I_{F1} = \dfrac{250}{100} = 2.5\text{ A}$, $\;I_{A1} = 62.5 - 2.5 = 60.0\text{ A}$, $\;E_{A1} = 250 - 60.0(0.25) = 235.00\text{ V}$; $\;I_{F2} = \dfrac{250}{125} = 2.0\text{ A} \implies \dfrac{\Phi_2}{\Phi_1} = 0.80 \implies I_{A2} = \dfrac{60.0}{0.80} = 75.0\text{ A}$, $\;E_{A2} = 250 - 75.0(0.25) = 231.25\text{ V} \implies n_2 = 1200\cdot\dfrac{231.25}{235.00}\cdot\dfrac{2.5}{2.0} = \mathbf{1476.06\text{ d/d}}$
* **Bölüm B:** $E_{A1} = 240 - 80(0.20) = 224.0\text{ V}$; $\;\Phi,\tau=\text{sbt} \implies I_A = 80\text{ A}$, $\;E_{A2} = 224.0\cdot\dfrac{900}{1200} = 168.0\text{ V} \implies V_{A2} = 168.0 + 80(0.20) = \mathbf{184.0\text{ V}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** İki yöntem arasındaki kritik fark **endüvi akımı $I_A$** davranışıdır:
* **$R_F$ kontrolünde** akı $\Phi$ azaldığı için sabit moment ($\tau = K\Phi I_A = \text{sbt}$) adına **endüvi akımı $I_A$ artmak zorundadır**!
* **$V_A$ kontrolünde** uyartım akısı $\Phi$ sabit tutulduğu için sabit moment ($K\Phi I_A = \text{sbt}$) doğrudan **$I_A$ akımını da sabit kılar** ($I_{A2} = I_{A1}$).

**Bölüm A Çözümü:**
1. **Başlangıç Durumu:**
   $$I_{F1} = \frac{250}{100} = 2.5\text{ A}, \qquad I_{A1} = I_{L1} - I_{F1} = 62.5 - 2.5 = 60.0\text{ A}$$
   $$E_{A1} = V_T - I_{A1} R_A = 250 - 60.0 \times 0.25 = 235.00\text{ V}$$
2. **Yeni Uyartım ve Sabit Momentten Gelen Yeni $I_{A2}$:**
   $$I_{F2} = \frac{250}{125} = 2.0\text{ A} \implies \frac{\Phi_2}{\Phi_1} = \frac{I_{F2}}{I_{F1}} = \frac{2.0}{2.5} = 0.80$$
   $$\tau_1 = \tau_2 \implies \Phi_1 I_{A1} = \Phi_2 I_{A2} \implies I_{A2} = I_{A1} \frac{\Phi_1}{\Phi_2} = \frac{60.0}{0.80} = 75.0\text{ A}$$
3. **Yeni Zıt EMK ve Hız:**
   $$E_{A2} = 250 - 75.0 \times 0.25 = 231.25\text{ V}$$
   $$n_2 = n_1 \cdot \frac{E_{A2}}{E_{A1}} \cdot \frac{\Phi_1}{\Phi_2} = 1200 \times \frac{231.25}{235.00} \times \frac{2.5}{2.0} = 1476.06\text{ d/d}$$
   *(Eğer dikkatsizce $I_A$ sabit sansaydık $E_{A2}=E_{A1}$ alıp $1200 \times 1.25 = 1500\text{ d/d}$ bulurduk; artan $I_A R_A$ düşümü yüzünden gerçek hız $1476.06\text{ d/d}$ çıkar.)*

**Bölüm B Çözümü:**
1. Başlangıç zıt EMK: $E_{A1} = V_{A1} - I_A R_A = 240 - 80 \times 0.20 = 224.0\text{ V}$.
2. Uyartım akısı $\Phi$ sabit ve yük momenti sabit olduğundan $I_A = 80\text{ A}$ değişmez:
   $$E_{A2} = E_{A1} \frac{n_2}{n_1} = 224.0 \times \frac{900}{1200} = 168.0\text{ V}$$
3. **Gerekli Terminal Gerilimi ($E_{A2}$ değil $V_{A2}$!):**
   $$V_{A2} = E_{A2} + I_A R_A = 168.0 + 80 \times 0.20 = 184.0\text{ V}$$

> [!WARNING]
> **Kritik Tuzak:** $V_A$ ile hız düşürme sorularında çözümlerin bir kısmında $E_{A2} = 168\text{ V}$ bulunup işlem yarıda bırakılmaktadır. Kaynaktan uygulanacak terminal gerilimi mutlaka $V_{A2} = E_{A2} + I_A R_A$ şeklinde tamamlanmalıdır.

---

### 13.7. Seri ve Kompunt DA Motorlar ile Verim/Kayıp Analizi

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Seri motor:** Hat akımı yarıya düştüğünde veya arttığında yeni hız ve moment (lineer bölgede $\tau \propto I_A^2$) ya da sabit moment altında endüvi devresine $R_{\text{ext}}$ direnci bağlandığında yeni hız.
> * **Uzun şönt kompunt motor:** Boşta $n_0$ hızına ayarlanan motorda **eklemeli** vs **diferansiyel** bağlantı için $I_F^* = I_F \pm \frac{N_{SE}}{N_F} I_A$ formülüyle hız ve hız regülasyonu ($SR$) kıyası.
> * **Deneysel verim sorusu:** Kilitli rotor testi + boşta çalışma testi + fırça düşümü ($V_{BD}$) + %1 dağılma kaybı verilerek tam güç akışının ve verimin çıkarılması.

#### Soru 7.1: Seri DA Motorda Akım Değişimi ve Sabit Momentte Harici Direnç Bağlantısı

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Tüm şıklar final ve bütünleme sınavlarında doğrudan çıkmıştır)*

$440\text{ V}$'luk bir şebekeden beslenen seri DA motorun endüvi direnci $R_A = 0.25\,\Omega$, seri alan direnci $R_S = 0.15\,\Omega$'dır. Motor tam yükte $I_{A1} = 100\text{ A}$ çekerek $n_1 = 800\text{ d/d}$ hızda dönmektedir. Manyetik devrenin **doymamış ($\Phi \propto I_A$ lineer)** bölgede çalıştığı kabul edilerek:

* **a)** Tam yükte zıt EMK'yı ($E_{A1}$), mekaniğe dönüştürülen gücü ($P_{\text{conv},1}$) ve indüklenen momenti ($\tau_{\text{ind},1}$) hesaplayınız.
* **b)** Yük azaltılıp akım $I_{A2} = 50\text{ A}$'e düştüğünde yeni hızı ($n_2$) ve yeni indüklenen momenti ($\tau_{\text{ind},2}$) bulunuz.
* **c)** Motor tam yükteki **sabit yük momentini** taşırken akımını/hızını sınırlandırmak için devreye $R_{\text{ext}} = 1.60\,\Omega$ değerinde harici bir seri direnç bağlanırsa yeni devir sayısı ($n_3$) kaç $\text{d/d}$ olur?

##### Basit Çözüm

* **a)** $E_{A1} = 440 - 100(0.40) = \mathbf{400\text{ V}}$, $\;P_{\text{conv},1} = 400(100) = \mathbf{40\text{ kW}}$, $\;\tau_{\text{ind},1} = \dfrac{40000}{2\pi(800)/60} = \mathbf{477.46\text{ N}\cdot\text{m}}$
* **b)** $E_{A2} = 440 - 50(0.40) = 420\text{ V}$, $\;\dfrac{\Phi_1}{\Phi_2} = \dfrac{100}{50} = 2 \implies n_2 = 800\cdot\dfrac{420}{400}\cdot 2 = \mathbf{1680.0\text{ d/d}}$, $\;\tau_{\text{ind},2} = \dfrac{477.46}{4} = \mathbf{119.37\text{ N}\cdot\text{m}}$
* **c)** $\tau = \text{sbt} \implies I_{A3} = 100\text{ A},\; \Phi_3 = \Phi_1 \implies E_{A3} = 440 - 100(2.00) = 240\text{ V} \implies n_3 = 800\cdot\dfrac{240}{400} = \mathbf{480.0\text{ d/d}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Seri motorda alan akımı endüvi akımının ta kendisidir ($I_F = I_A$). Akım değişirse akı da değişir ve $\tau_{\text{ind}} = K c I_A^2$ karesel bağıntısı geçerlidir. Tersine, **"yük momenti sabit"** denirse $\tau_{\text{ind}} = \text{sbt} \implies$ **akım $I_A$ ve akı $\Phi$ aynı anda sabit kalmak zorundadır** (bu kural seri motorun en pratik çözüm anahtarıdır!).

1. **a) Tam Yük ($I_{A1} = 100\text{ A}$):**
   $$E_{A1} = V_T - I_{A1}(R_A + R_S) = 440 - 100(0.25 + 0.15) = 440 - 40 = 400\text{ V}$$
   $$P_{\text{conv},1} = E_{A1} I_{A1} = 400 \times 100 = 40000\text{ W} = 40\text{ kW}$$
   $$\tau_{\text{ind},1} = \frac{40000}{\frac{2\pi}{60}(800)} = \frac{40000}{83.776} = 477.46\text{ N}\cdot\text{m}$$

2. **b) Akım Yarıya Düştüğünde ($I_{A2} = 50\text{ A}$):**
   $$E_{A2} = 440 - 50(0.40) = 420\text{ V}$$
   * Lineer bölgede $\frac{\Phi_1}{\Phi_2} = \frac{I_{A1}}{I_{A2}} = \frac{100}{50} = 2$:
     $$n_2 = n_1 \cdot \frac{E_{A2}}{E_{A1}} \cdot \frac{\Phi_1}{\Phi_2} = 800 \times \frac{420}{400} \times 2 = 1680.0\text{ d/d}$$
     $$\tau_{\text{ind},2} = \frac{E_{A2} I_{A2}}{\frac{2\pi}{60}(1680)} = \frac{420 \times 50}{175.93} = 119.37\text{ N}\cdot\text{m} \quad \left(= \frac{\tau_{\text{ind},1}}{4}\right)$$
   *(Akım yarıya inince akı da yarıya indiği için moment dörtte birine düşmüş, hız ise 2 katından biraz fazlaya fırlamıştır — seri motorun boşta tehlikeli hızlanma nedeni budur.)*

3. **c) Sabit Yük Momentinde $R_{\text{ext}} = 1.60\,\Omega$ Bağlanması:**
   * $\tau_{\text{ind}} = \text{sabit} \implies I_{A3} = I_{A1} = 100\text{ A}$ ve $\Phi_3 = \Phi_1$ sabit kalır!
     $$E_{A3} = V_T - I_{A3}(R_A + R_S + R_{\text{ext}}) = 440 - 100(0.40 + 1.60) = 440 - 200 = 240\text{ V}$$
     $$n_3 = n_1 \cdot \frac{E_{A3}}{E_{A1}} = 800 \times \frac{240}{400} = 480.0\text{ d/d}$$

---

#### Soru 7.2: Uzun Şönt Kompunt DA Motor — Eklemeli vs Diferansiyel Karşılaştırma

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Tüm şıklar final ve bütünlemelerde çok sık çıkmıştır)*

$240\text{ V}$ kaynakla çalışan, kompanzasyonlu ve ara kutuplu ($\mathcal{F}_{AR} = 0$) uzun şönt kompunt bir DA motorun toplam endüvi+seri alan direnci $R_A + R_S = 0.15\,\Omega$, şönt sarım sayısı $N_F = 1000\text{ sarım/kutup}$, seri sarım sayısı $N_{SE} = 10\text{ sarım/kutup}$'tur. Motorun boşta devir sayısı $R_{\text{adj}}$ yardımıyla $1500\text{ d/d}$'ya ayarlanmıştır. **Soru 6.1'deki $n_0 = 1500\text{ d/d}$ mıknatıslanma eğrisini** kullanarak:

* **a)** Boştaki şönt uyartım akımını ($I_F$) belirleyiniz.
* **b)** Motor **eklemeli (kümülatif) kompunt** bağlanıp $I_A = 100\text{ A}$ çektiğinde motor hızını ($n_{\text{ekl}}$) ve hız regülasyonunu ($SR_{\text{ekl}}$) bulunuz.
* **c)** Motor aynı $I_A = 100\text{ A}$ yükünde **diferansiyel (ters) kompunt** bağlansaydı hızı ($n_{\text{dif}}$) ve hız regülasyonu ($SR_{\text{dif}}$) ne olurdu? Kararlılık açısından yorumlayınız.

##### Basit Çözüm

* **a)** Boşta $E_A = 240\text{ V}$ ($1500\text{ d/d}$) $\xrightarrow{\text{eğri}} I_F = \mathbf{4.0\text{ A}}$
* **b) Eklemeli:** $E_A = 240 - 100(0.15) = 225\text{ V}$, $\;I_F^* = 4.0 + \dfrac{10(100)}{1000} = 5.0\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 260\text{ V}$
  * $n_{\text{ekl}} = 1500\cdot\dfrac{225}{260} = \mathbf{1298.08\text{ d/d}}$, $\;SR_{\text{ekl}} = \dfrac{1500 - 1298.08}{1298.08}\times 100 = \mathbf{+15.56\%}$
* **c) Diferansiyel:** $I_F^* = 4.0 - 1.0 = 3.0\text{ A} \xrightarrow{\text{eğri}} E_{A0} = 210\text{ V} \implies n_{\text{dif}} = 1500\cdot\dfrac{225}{210} = \mathbf{1607.14\text{ d/d}}$, $\;SR_{\text{dif}} = \mathbf{-6.67\%}$ (kararsız / hız kaçması)

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Uzun şönt bağlantıda şönt sargı kaynağın dış uçlarına bağlıdır, yani $I_F$ yükle değişmez. Yalnızca seri sargıdan geçen $I_A$ akımı, eklemeli modda uyartım MMK'sını güçlendirir ($+$), diferansiyel modda zayıflatır ($-$): $I_F^* = I_F \pm \frac{N_{SE}}{N_F} I_A$.

1. **a) Boştaki Şönt Akımı:**
   * Boşta $I_A \approx 0 \implies E_{A,nl} = V_T = 240\text{ V}$. Motor tam $n_0 = 1500\text{ d/d}$'da döndüğüne göre eğriden $E_{A0} = 240\text{ V}$ karşılığı $I_F = 4.0\text{ A}$ okunur.

2. **b) Eklemeli (Kümülatif) Kompunt ($I_A = 100\text{ A}$):**
   $$E_A = V_T - I_A(R_A + R_S) = 240 - 100 \times 0.15 = 225.0\text{ V}$$
   $$I_F^* = I_F + \frac{N_{SE}}{N_F} I_A = 4.0 + \frac{10 \times 100}{1000} = 4.0 + 1.0 = 5.0\text{ A}$$
   * Soru 6.1 grafiğinden $I_F^* = 5.0\text{ A}$ için $E_{A0} = 260\text{ V}$ okunur:
     $$n_{\text{ekl}} = 1500 \times \frac{225.0}{260} = 1298.08\text{ d/d}$$
     $$SR_{\text{ekl}} = \frac{1500 - 1298.08}{1298.08} \times 100 = +15.56\%$$

3. **c) Diferansiyel Kompunt ($I_A = 100\text{ A}$):**
   $$I_F^* = I_F - \frac{N_{SE}}{N_F} I_A = 4.0 - \frac{10 \times 100}{1000} = 3.0\text{ A}$$
   * Grafikte $I_F^* = 3.0\text{ A}$ için $E_{A0} = 210\text{ V}$ okunur ($E_A = 225.0\text{ V}$ aynıdır):
     $$n_{\text{dif}} = 1500 \times \frac{225.0}{210} = 1607.14\text{ d/d}$$
     $$SR_{\text{dif}} = \frac{1500 - 1607.14}{1607.14} \times 100 = -6.67\%$$
   * **Kararlılık Yorumu:** Diferansiyel kompundda yük arttıkça seri sargı ana akıyı zayıflatır; hız yükseldikçe motor daha fazla yük akımı ister, bu da akıyı daha da düşürerek **pozitif geri beslemeli hız kaçmasına (kararsızlığa)** sürükler. Bu yüzden motor olarak kullanılması sakıncalıdır.

---

#### Soru 7.3: Kilitli Rotor ve Boşta Çalışma Deneylerinden Tam Kayıp Ayrıştırma ve Verim

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Bütünleme sınavında doğrudan çıkmıştır)*

$240\text{ V}$ şebekeden beslenen şönt bir DA motorun tam yükteki endüvi akımı $I_A = 100\text{ A}$ ve uyartım akımı $I_F = 4.0\text{ A}$'dir. Motor üzerinde yapılan test verileri aşağıdadır:
* **Kilitli (durdurulmuş) rotor testi:** Endüvi uçlarına $V_{\text{kilit}} = 18.0\text{ V}$ DC uygulandığında (fırçalar hariç endüvi sargısı üzerinden) $I_{A,\text{kilit}} = 90.0\text{ A}$ akmaktadır.
* **Fırça gerilim düşümü:** $V_{BD} = 2.0\text{ V}$ sabit kabul edilecektir.
* **Boşta çalışma testi ($240\text{ V}$, aynı uyartımda):** Endüvi boşta $I_{A0} = 6.0\text{ A}$ çekmektedir.
* **Dağılma (ekstra) yük kaybı:** Giriş gücünün **%1'i** kabul edilmektedir.

Buna göre tüm kayıp bileşenlerini ayrı ayrı hesaplayarak motorun **net mekanik çıkış gücünü ($P_{\text{out}}$ in $\text{W}$ ve $\text{HP}$)** ve **verimini ($\eta$)** bulunuz.

##### Basit Çözüm

* $R_A = \dfrac{18}{90} = 0.20\,\Omega$, $\;R_F = \dfrac{240}{4} = 60\,\Omega$, $\;P_{\text{in}} = 240(100 + 4) = 24960\text{ W}$
* Kayıplar: $P_{\text{Cu},A} = 100^2(0.20) = 2000\text{ W}$, $\;P_{\text{Cu},F} = 4^2(60) = 960\text{ W}$, $\;P_{\text{fırça}} = 2(100) = 200\text{ W}$, $\;P_{\text{ekstra}} = 0.01(24960) = 249.6\text{ W}$, $\;P_{\text{dönme}} \approx 240(6) = 1440\text{ W}$
* $\sum P_{\text{kayıp}} = 4849.6\text{ W} \implies P_{\text{out}} = 24960 - 4849.6 = \mathbf{20110.4\text{ W} \approx 26.97\text{ HP}}$, $\;\eta = \dfrac{20110.4}{24960}\times 100 = \mathbf{80.57\%}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** DA motorlarda 5 temel kayıp kalemi vardır: (1) Endüvi bakır kaybı $I_A^2 R_A$, (2) Uyartım bakır kaybı $I_F^2 R_F = V_T I_F$, (3) Fırça temas kaybı $V_{BD} I_A$, (4) Dönme (demir + sürtünme + vantilasyon) kayıpları, (5) Dağılma (stray-load) kayıpları.

1. **Dirençler ve Giriş Gücü:**
   $$R_A = \frac{V_{\text{kilit}}}{I_{A,\text{kilit}}} = \frac{18.0}{90.0} = 0.20\,\Omega, \qquad R_F = \frac{V_T}{I_F} = \frac{240}{4.0} = 60.0\,\Omega$$
   $$P_{\text{in}} = V_T (I_A + I_F) = 240 \times (100 + 4.0) = 24960\text{ W}$$

2. **Beş Kayıp Bileşeninin Hesaplanması:**
   * **Endüvi bakır kaybı:** $P_{\text{Cu},A} = I_A^2 R_A = 100^2 \times 0.20 = 2000.0\text{ W}$.
   * **Uyartım bakır kaybı:** $P_{\text{Cu},F} = I_F^2 R_F = 4^2 \times 60 = 960.0\text{ W}$ *(dikkat: bu bir bakır kaybıdır, demir kaybı değildir)*.
   * **Fırça temas kaybı:** $P_{\text{fırça}} = V_{BD} \cdot I_A = 2.0 \times 100 = 200.0\text{ W}$.
   * **Ekstra (dağılma) kayıp:** $P_{\text{ekstra}} = 0.01 \cdot P_{\text{in}} = 0.01 \times 24960 = 249.6\text{ W}$.
   * **Dönme kayıpları ($P_{\text{Fe}} + P_{\text{mek}}$):** Boşta mekanik çıkış sıfır olduğundan endüviye giren gücün tamamı kayba gider. Yaklaşık yöntemde doğrudan $P_{\text{dönme}} \approx V_T I_{A0} = 240 \times 6.0 = 1440.0\text{ W}$ alınır. *(Hassas çözümde boşta endüvi bakır ve fırça kaybı düşülür: $1440 - 6^2(0.20) - 2(6) = 1420.8\text{ W}$.)*

3. **Çıkış Gücü ve Verim:**
   * Yaklaşık dönme kaybıyla ($1440.0\text{ W}$):
     $$\sum P_{\text{kayıp}} = 2000.0 + 960.0 + 200.0 + 249.6 + 1440.0 = 4849.6\text{ W}$$
     $$P_{\text{out}} = 24960 - 4849.6 = 20110.4\text{ W} \approx 26.97\text{ HP} \quad (1\text{ HP} = 745.7\text{ W})$$
     $$\eta = \frac{20110.4}{24960} \times 100 = 80.57\%$$
   *(Hassas dönme kaybı $1420.8\text{ W}$ ile $P_{\text{out}} = 20129.6\text{ W} \approx 26.99\text{ HP}$ ve $\eta = 80.65\%$ elde edilir.)*

---

### 13.8. Doğru Akım (DA) Generatörleri

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Serbest uyartımlı DA generatör (Sayısal ağırlıklı):** Mıknatıslanma eğrisi verilerek (1) farklı bir hızda $R_{\text{adj}}$ aralığıyla elde edilecek boşta $V_T$ gerilim aralığı, (2) yüklü çalışmada farklı hızda istenen $V_T$ için gerekli $I_F$, (3) endüvi reaksiyonu ($\mathcal{F}_{AR}$) varken $V_T$'yi boştaki değerde tutacak yeni $R_{\text{adj}}$ reosta ayarı.
> * **Şönt, Seri ve Kompunt DA generatörler (Özellikle sözel & karakteristik eğri ağırlıklı!):** Şönt generatörde kendiliğinden uyartım (**build-up**) şartları ve $R_{\text{kritik}}$, voltajın yükselmeme nedenleri, $V_T - I_L$ dış karakteristiklerinin çizilip kıyaslanması (ayrıca basit şönt düğüm hesabı $I_A = I_L + I_F$, $E_A = V_T + I_A R_A$).

#### Soru 8.1: Serbest Uyartımlı DA Generatörde Farklı Hızda Gerilim Aralığı ve Endüvi Reaksiyonu Telafisi

> **Sınav Etiketi:** ✅ Kesin Çıkmış Soru Kalıbı *(Farklı hızda boşta gerilim aralığı ve $F_{AR}$ varken geriye doğru $R_{\text{adj}}$ ayarı dahil tamamı finallerde en sık çıkan generatör kalıbıdır)*

$250\text{ V}$, $50\text{ kW}$, $200\text{ A}$, $1800\text{ d/d}$ anma değerlerine sahip serbest uyartımlı bir DA generatörün endüvi direnci $R_A = 0.08\,\Omega$'dır ve **kompanzasyon sargısı yoktur**. Uyartım devresi $V_F = 240\text{ V}$ sabit dış kaynaktan beslenmekte olup sargı direnci $R_F = 40\,\Omega$, seri ayar reostası $R_{\text{adj}} \in [0, 80]\,\Omega$ aralığında değişmekte ve kutup başına sarım sayısı $N_F = 800\text{ sarım/kutup}$'tur. Generatörün $n_0 = 1800\text{ d/d}$ hızındaki mıknatıslanma eğrisi aşağıdadır.

* **a)** Generatör **boşta** ve **$1500\text{ d/d}$** sabit tahrik hızında döndürülürken reosta ayarıyla elde edilebilecek minimum ve maksimum uç gerilimlerini ($V_{T,\min}, V_{T,\max}$) bulunuz.
* **b)** Tahrik hızı $1800\text{ d/d}$'ya getirilip $R_{\text{adj}} = 20\,\Omega$ ayarlandığında boştaki uç gerilimi ($V_{T,nl}$) kaç Volt olur?
* **c)** Generatör $1800\text{ d/d}$ hızda ve $I_A = 160\text{ A}$ yük akımı basarken endüvi reaksiyonunun alanı zayıflatıcı etkisi $\mathcal{F}_{AR} = 400\text{ As/kutup}$ olarak ölçülmüştür. Yük altında uç geriliminin tekrar (b) şıkkındaki değerde ($V_{T,nl}$) sabit kalabilmesi için uyartım reostası $R_{\text{adj}}$ kaç $\Omega$'a ayarlanmalıdır?

![Soru 8.1 — DA Generatör Mıknatıslanma Eğrisi (n₀ = 1800 d/d)](images/b13_da_gen_egrisi.svg)

##### Basit Çözüm

* **a)** $I_{F,\min} = \dfrac{240}{120} = 2.0\text{ A} \to E_{A0} = 174\text{ V}$, $\;I_{F,\max} = \dfrac{240}{40} = 6.0\text{ A} \to E_{A0} = 288\text{ V}$
  * $1500\text{ d/d}$'da: $V_{T,\min} = 174\cdot\dfrac{1500}{1800} = \mathbf{145.0\text{ V}}$, $\;V_{T,\max} = 288\cdot\dfrac{1500}{1800} = \mathbf{240.0\text{ V}}$
* **b)** $I_F = \dfrac{240}{40+20} = 4.0\text{ A} \xrightarrow{\text{eğri}} V_{T,nl} = \mathbf{252.0\text{ V}}$
* **c)** $E_A = 252.0 + 160(0.08) = 264.8\text{ V} \xrightarrow{\text{eğri}} I_F^* = 4.5\text{ A} \implies I_{F,\text{yeni}} = 4.5 + \dfrac{400}{800} = 5.0\text{ A} \implies R_{\text{adj,yeni}} = \dfrac{240}{5.0} - 40 = \mathbf{8.0\,\Omega}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Generatörde endüvi akımı dışarı doğru akar; bu nedenle iç gerilim uç geriliminden büyüktür: $E_A = V_T + I_A R_A$. (a) ve (b) şıklarında verilen dirençten **ileri yönde** gerilim bulunur. (c) şıkkında ise istenen hedef gerilimi elde etmek için **geriye doğru** akım aranır: önce $E_A$ bulunur, eğriden **etkin akım $I_F^*$** okunur, sonra gerçek uyartım akımı $I_F = I_F^* + \mathcal{F}_{AR}/N_F$ hesaplanır.

1. **a) $1500\text{ d/d}$ Hızda Boşta Gerilim Aralığı:**
   * Uyartım akımı sınırları:
     $$I_{F,\min} = \frac{V_F}{R_F + R_{\text{adj},\max}} = \frac{240}{40 + 80} = 2.0\text{ A}, \qquad I_{F,\max} = \frac{240}{40 + 0} = 6.0\text{ A}$$
   * $1800\text{ d/d}$ eğrisinden okunan açık devre gerilimleri: $E_{A0}(2.0\text{ A}) = 174\text{ V}$ ve $E_{A0}(6.0\text{ A}) = 288\text{ V}$.
   * $1500\text{ d/d}$ hızına ölçekleme ($V_{T,nl} = E_A = E_{A0} \cdot \frac{n}{n_0}$):
     $$V_{T,\min} = 174 \times \frac{1500}{1800} = 145.0\text{ V}, \qquad V_{T,\max} = 288 \times \frac{1500}{1800} = 240.0\text{ V}$$

2. **b) $1800\text{ d/d}$ Hızda ve $R_{\text{adj}} = 20\,\Omega$ İken Boşta Gerilim:**
   $$I_F = \frac{240}{40 + 20} = 4.0\text{ A} \implies \text{eğriden } V_{T,nl} = E_{A0}(4.0\text{ A}) = 252.0\text{ V}$$

3. **c) $I_A = 160\text{ A}$ Yükte Aynı $V_T = 252.0\text{ V}$ İçin Yeni $R_{\text{adj}}$:**
   * Gerekli iç indüklenen gerilim (**generatör denklemi + işareti!**):
     $$E_A = V_T + I_A R_A = 252.0 + 160 \times 0.08 = 252.0 + 12.8 = 264.8\text{ V}$$
   * Hız $n = n_0 = 1800\text{ d/d}$ olduğundan $E_{A0} = 264.8\text{ V}$ alınır. Eğriden bu gerilimi üreten **etkin uyartım akımı**:
     $$I_F^* = 4.5\text{ A}$$
   * Endüvi reaksiyonu $400/800 = 0.5\text{ A}$'lik uyartımı sildiği için gerçek uyartım akımı bundan $0.5\text{ A}$ **daha büyük** olmalıdır:
     $$I_{F,\text{yeni}} = I_F^* + \frac{\mathcal{F}_{AR}}{N_F} = 4.5 + \frac{400}{800} = 5.0\text{ A}$$
   * Gerekli reosta değeri:
     $$R_{\text{adj,yeni}} = \frac{V_F}{I_{F,\text{yeni}}} - R_F = \frac{240}{5.0} - 40 = 48.0 - 40 = 8.0\,\Omega$$
   * **Yorum:** Yük altında hem $I_A R_A$ direnç düşümünü hem de $\mathcal{F}_{AR}$ akı zayıflamasını telafi etmek için ayar reostası $20\,\Omega$'dan $8\,\Omega$'a **azaltılarak** uyartım akımı artırılmalıdır.

> [!WARNING]
> **Kritik Tuzak:** Soru 8.1(c) gibi ters problemlerde ilk baştaki $I_F = 4.0\text{ A}$'den $I_F^* = 4.0 - 0.5 = 3.5\text{ A}$ çıkarıp uç gerilimini bulmak yanlış yöne gitmektir; çünkü soru yeni $V_T$'yi değil **eski $V_T = 252\text{ V}$ değerini korumak için gereken yeni $R_{\text{adj}}$** direncini sormaktadır!

---

#### Soru 8.2: Şönt DA Generatör İç Güç Hesabı ve Kendiliğinden Uyartım (Build-Up) Koşulları

> **Sınav Etiketi:** ⚠️ Karma — Bölüm A (şönt generatör iç güç $P_{\text{conv}}$) **✅ Kesin Çıkmış**; Bölüm B (build-up / $R_{\text{kritik}}$ şartları) **📘 Beklenen Teorik Kalıp**

* **Bölüm A (Sayısal Düğüm Analizi):** $240\text{ V}$ uç geriliminde $24\text{ kW}$ yük besleyen şönt bir DA generatörün endüvi direnci $R_A = 0.15\,\Omega$ ve toplam uyartım devresi direnci $R_F = 60\,\Omega$'dır. Yük akımını ($I_L$), uyartım akımını ($I_F$), endüvi akımını ($I_A$), endüvide indüklenen gerilimi ($E_A$) ve mekanikten elektriğe dönüştürülen toplam iç gücü ($P_{\text{conv}}$) hesaplayınız.
* **Bölüm B (Teorik / Sınavda Beklenen Soru):** Bir şönt DA generatörün yüksüz olarak döndürüldüğünde uçlarında anma gerilimini kendi kendine oluşturabilmesi (**kendiliğinden uyartım / build-up**) için sağlanması gereken **3 temel koşulu** yazınız ve generatör gerilim üretemiyorsa sırayla ne yapılabileceğini açıklayınız.

##### Basit Çözüm

* **Bölüm A:** $I_L = \dfrac{24000}{240} = \mathbf{100.0\text{ A}}$, $\;I_F = \dfrac{240}{60} = \mathbf{4.0\text{ A}}$, $\;I_A = 100 + 4 = \mathbf{104.0\text{ A}}$
  * $E_A = 240 + 104(0.15) = \mathbf{255.60\text{ V}}$, $\;P_{\text{conv}} = 255.60 \times 104.0 = \mathbf{26582.4\text{ W} \approx 26.582\text{ kW}}$
* **Bölüm B (3 Şart):** (1) Artık akı ($\phi_{\text{res}} > 0$), (2) Uyartım sargısının artık akıyı destekleyici yönde bağlanması, (3) $R_F + R_{\text{adj}} < R_{\text{kritik}}$. *(Çözüm sırası: $R_{\text{adj}}\downarrow$ / hız kontrolü → uyartım uçlarını ters çevirme → harici DC ile alan flaşı.)*

##### Konu Anlatımlı Çözüm

**Bölüm A Çözümü:**
* Yük ve uyartım akımları:
  $$I_L = \frac{P_{\text{out}}}{V_T} = \frac{24000}{240} = 100.0\text{ A}, \qquad I_F = \frac{V_T}{R_F} = \frac{240}{60} = 4.0\text{ A}$$
* **Generatör düğüm denklemi** (motordan farklı olarak endüvi hem yükü hem kendi şönt sargısını besler):
  $$I_A = I_L + I_F = 100.0 + 4.0 = 104.0\text{ A}$$
* Endüvi iç gerilimi ve dönüştürülen toplam elektriksel güç:
  $$E_A = V_T + I_A R_A = 240 + 104.0 \times 0.15 = 240 + 15.6 = 255.60\text{ V}$$
  $$P_{\text{conv}} = E_A I_A = 255.60 \times 104.0 = 26582.4\text{ W} \approx 26.582\text{ kW}$$

**Bölüm B Çözümü (Kendiliğinden Uyartım Şartları):**
1. **Çekirdekte artık (kalıcı) mıknatıslık akısı bulunmalıdır:** Başlangıçta $I_F = 0$ iken tahrik dönmesiyle oluşan küçük $E_{\text{res}}$ gerilimi şönt akımını başlatır.
2. **Uyartım sargısının kutup bağlantısı artık akıyı destekleyici (artırıcı) yönde olmalıdır:** Ters bağlanırsa oluşan $I_F$ artık akıyı sıfırlar ve gerilim tamamen söner.
3. **Toplam uyartım devresi direnci kritik direncin altında kalmalıdır ($R_F + R_{\text{adj}} < R_{\text{kritik}}$):** $E_A = I_F R_{\text{top}}$ alanı doğrusu, mıknatıslanma eğrisinin doğrusal bölgesine teğet olan $R_{\text{kritik}}$ eğiminden daha yatık olmalıdır ki iki eğri doyma bölgesinde kesişip kararlı bir $V_{T,nl}$ üretebilsin.

* **Gerilim Oluşmama Durumunda Çözüm:** (a) $R_{\text{adj}}$ azaltılır ve nominal hız doğrulanır, (b) sorun sürerse uyartım uçları ters çevrilir, (c) artık akı tamamen silinmişse harici bir DC kaynakla kısa süreli **alan flaşı (flashing the field)** uygulanır.

---

### 13.9. Sözel, Kavramsal ve Grafik Çizim Soruları Bankası

Sınavların yaklaşık %25–35'ini oluşturan tüm sözel, kavramsal, karşılaştırma ve grafik çizimi kalıpları aşağıda tam cevaplarıyla derlenmiştir:

1. **[✅ Kesin Çıkmış] Artık (Kalıcı) Akı Nedir ve Nasıl Giderilir?**
   * *Cevap:* Ferromanyetik bir çekirdeğe uygulanan dış manyetik alan ($H$) tamamen sıfırlansa bile çekirdeğin içinde kalan manyetik akıya **artık akı** denir (şönt generatörlerin kendi kendine uyartımı buna dayanır). İstenmediği durumlarda gidermek için üç yöntem kullanılır: (1) malzemeyi Curie sıcaklığının üzerine **ısıtmak**, (2) güçlü **mekanik darbe/titreşim** uygulamak, (3) genliği giderek azalan **ters/alternatif manyetik alan** uygulamak.

2. **[✅ Kesin Çıkmış] Transformatörde Girdap (Eddy/Fuko) Akımı Kayıpları Neden Oluşur ve Nasıl Azaltılır?**
   * *Cevap:* Zamanla değişen çekirdek akısı, iletken olan demir çekirdeğin kendi kütlesi içinde dairesel kapalı akımlar (girdap akımları) indükler ve $I^2 R$ ısınmasına yol açar ($P_e \propto f^2 B_{\max}^2 t^2$). Bunu azaltmak için çekirdek tek parça dökme demir yerine **birbirinden vernik/oksit tabakasıyla yalıtılmış ince silisli sacların (laminasyonların)** akıya paralel istiflenmesiyle yapılır; böylece akım yolunun kesiti küçülüp direnci katlanarak artar (ayrıca %3–4 silis katkısı özdirenci yükseltir).

3. **[✅ Kesin Çıkmış] Kaçak Akı Nedir ve Eşdeğer Devrede Neden İdeal Bir Bobin ($jX$) ile Gösterilir?**
   * *Cevap:* Primer sargı akımının oluşturduğu akının büyük kısmı çekirdek üzerinden sekondere ulaşırken, hava üzerinden kapanıp yalnızca primer sargıyı halkalayan kısmına **primer kaçak akısı ($\Phi_{L1}$)** denir (sekonder akımının çekirdekten taşan kısmı da $\Phi_{L2}$'dir). Kaçak akının yolu büyük ölçüde **hava** olduğundan doymaya girmez ve akımla doğrusal orantılıdır ($\Phi_L = c \cdot i$); bu nedenle yarattığı gerilim düşümü $e_L = L \frac{di}{dt}$ tam anlamıyla **sabit değerli doğrusal bir endüktans (bobin $X = \omega L$)** gibi davranır.

4. **[✅ Kesin Çıkmış] Ototransformatörün Görünür Gücü Aynı Boyuttaki Çift Sargılı Trafoya Göre Neden Artar?**
   * *Cevap:* İki sargılı transformatörde gücün %100'ü manyetik akı üzerinden çekirdekten aktarılmak zorundadır. Ototransformatörde ise sargılar elektriksel olarak da birleştirildiği için gücün yalnızca $S_{2w}$ kadarı manyetik indüksiyonla çekirdekten geçer; geri kalan kısmı ($S_{\text{ilet}}$) çekirdeği hiç yormadan **doğrudan iletken bağlantısı üzerinden** yük tarafına aktarılır. Bu nedenle aynı kesit ve aynı çekirdekle $S_{oa} = S_{2w}\frac{V_H}{V_H - V_L}$ katı kadar daha yüksek güç iletilir. *(Dezavantajı: primer ile sekonder arasındaki **galvanik elektriksel izolasyon ortadan kalkar**.)*

5. **[✅ Kesin Çıkmış] Gerçek Bir Transformatörün Güç Akış Diyagramı ve Kayıp Bileşenleri Nelerdir?**
   * *Cevap:* Giriş elektrik gücü $P_{\text{in}} = V_1 I_1 \cos\theta_1 \longrightarrow$ **Primer bakır kaybı ($I_1^2 R_1$)** çıkar $\longrightarrow$ **Çekirdek kaybı ($P_{\text{Fe}} = P_{\text{histerezis}} + P_{\text{girdap}}$)** çıkar $\longrightarrow$ Hava aralığından/çekirdekten manyetik güç $P_{\text{akt}}$ geçer $\longrightarrow$ **Sekonder bakır kaybı ($I_2^2 R_2$)** çıkar $\longrightarrow$ Çıkış gücü $P_{\text{out}} = V_2 I_2 \cos\theta_2$ elde edilir.

6. **[📘 Ek Pekiştirme / Beklenen] Kısa Devre Deneyi Neden Genellikle YG Tarafında, Açık Devre Deneyi Neden AG Tarafında Yapılır?**
   * *Cevap:* Kısa devre deneyinde amaç anma akımını küçük bir gerilimle akıtmaktır; YG tarafının anma akımı daha küçük ve kısa devre empedans gerilimi ($\%4\text{–}8 \cdot V_H$) laboratuvarda rahatça üretilip hassas ölçülebilecek değerde olduğu için SC deneyi YG tarafında yapılır. Açık devre deneyinde ise anma gerilimi uygulamak gerektiğinden, $V_L$ gerilimini üretmek ve yalıtım/güvenlik açısından kullanmak çok daha kolay olduğu için OC deneyi AG tarafında yapılır.

7. **[📘 Ek Pekiştirme / Beklenen] Tek Fazlı Trafoda $V_1/V_2$ Gerilimi Sabit Tutularak Frekans Yükseltilirse/Düşürülürse Demir Kaybı ve $\Phi_{\max}$ Nasıl Değişir?**
   * *Cevap:* $V \approx 4.44 f N \Phi_{\max} \implies \Phi_{\max} \propto V/f$. Gerilim sabitken frekans düşürülürse $\Phi_{\max}$ artar, çekirdek **doyuma girip** mıknatıslama akımını aşırı büyütür ve histerezis/girdap dengesi bozulur. Frekans yükselirse $\Phi_{\max}$ ve mıknatıslama akımı düşer (ancak girdap $f^2 B^2$ dengesi korunur).

8. **[✅ Kesin Çıkmış] DA Motorlarında Endüvi Reaksiyonu (ER) Nedir? Moment–Hız Karakteristiğini Nasıl Etkiler ve Nasıl Önlenir?**
   * *Cevap:* Endüvi akımının yarattığı mıknatıslandırma kuvveti, ana kutupların manyetik alanını bozarak iki olumsuz sonuç doğurur: (1) **Manyetik nötr düzlem kayması** (fırçalarda ark/kıvılcım), (2) kutup uçlarının erken doyması nedeniyle **net akı zayıflaması ($\Phi \downarrow$)**. Şönt motorda akı zayıflayınca $\omega \propto E_A/\Phi$ nedeniyle yük arttıkça hız düşeceğine **yukarı doğru tırmanır ve kararsızlık doğurur**; ayrıca $\tau = K\Phi I_A$ azaldığı için akım başına üretilen moment düşer. **Önleme yolları:** Komütasyon sırasındaki $L\,di/dt$ kıvılcımını sönümlemek için **ara kutup (interpole)**, ana alan bozulmasını ve akı zayıflamasını tamamen gidermek için ise kutup pabucu oyuklarına endüvi akımına ters yönde sarılan **kompanzasyon sargısı** eklenir.

9. **[📘 Ek Pekiştirme / Beklenen] Şönt DA Motorda Hız Kontrolü İçin $V_A$ Kontrolü ile $R_F$ Kontrolü Hangi Hız Bölgelerinde Kullanılır ve Neden?**
   * *Cevap:* Anma hızının **altında ($0 \le n \le n_{\text{baz}}$)** uyartım akısı maksimum anma değerinde sabit tutulup endüvi gerilimi $V_A$ düşürülür; buna **sabit moment (sürekli tork) bölgesi** denir çünkü $I_A$ sınırında $\tau_{\max} = K\Phi_{\max} I_{A,n}$ korunur. Anma hızının **üzerinde ($n > n_{\text{baz}}$)** $V_A$ yalıtım nedeniyle daha fazla artırılamayacağından $R_F$ artırılarak uyartım akımı zayıflatılır (**alan zayıflatma**); hız yükseldikçe tork kapasitesi düşer ve **sabit güç ($P = \tau\omega \approx \text{sbt}$) bölgesi** oluşur.

10. **[📘 Ek Pekiştirme / Beklenen] Seri DA Motor Neden Asla Boşta (Yüksüz) Çalıştırılmamalıdır? Hangi Uygulamalarda Tercih Edilir?**
    * *Cevap:* Seri motorda $\Phi \propto I_A$ olduğundan yük boşaldığında $I_A \to 0$ ile birlikte kutup akısı $\Phi \to 0$ olur. $n \propto E_A/\Phi$ denkleminde payda sıfıra yaklaştığı için devir sayısı mekanik sınırların çok ötesine fırlar ve rotor santrifüj kuvvetle dağılabilir. Öte yandan $\tau \propto I_A^2$ olduğu için kalkışta **amper başına en yüksek başlangıç momentini** üretir; bu nedenle tramvay, metro cer motoru, vinç ve marş motorlarında kullanılır.

11. **[✅ Kesin Çıkmış] Kompunt DA Motorda Alan Zayıflatma (Hız Artışı) İle Eklemeli vs Diferansiyel Bağlantı Farkı Nedir?**
    * *Cevap:* Şönt motorda $R_F$ artırıldığında akı azalır ve hız artar. Kompunt motorda ise yük akımı arttığında: **eklemeli bağlantıda** seri sargı ana akıyı güçlendirdiği için hız boşta değerinin belirgin biçimde altına iner (güvenli ve kararlı hız düşüşü, yüksek kalkış momenti); **diferansiyel bağlantıda** ise seri sargı ana akıyı zayıflattığından yük bindikçe hız artar (negatif hız regülasyonu ve kaçma riski).

12. **[📘 Ek Pekiştirme / Beklenen] Komütatör ve Fırça Mekanizması DA Makinasında Tam Olarak Ne İş Yapar?**
    * *Cevap:* Dönen endüvi sargılarının her bir iletkeni bir N kutbu ve bir S kutbu önünden geçerken içinde fiziksel olarak **alternatif (AC) gerilim** indüklenir. Mekanik doğrultucu görevi gören bakır dilimli **komütatör** ve sabit karbon **fırçalar**, iletken kutup değiştirirken devreyi senkron şekilde ters çevirerek dış uçlarda gerilimi **tek yönlü doğru akıma (DC)** dönüştürür (motorda ise dış DC gerilimini sargı içinde AC'ye çevirerek tek yönlü sürekli tork üretir).

13. **[⚠️ Karma — Trafo Fazör, Kayıp/Verim ve Şönt $n$–$\tau$ ✅ Kesin Çıkmış; DA Generatör $V_T$–$I_L$ ve Seri/Kompunt Grafikleri 📘 Beklenen] Sınavda Çizilmesi İstenen 4 Temel Karakteristik Grafik Özeti (Hızlı Kontrol Listesi):**
    * **Geri vs İleri Güç Faktörü Fazör Diyagramı:** Referans $\vec{V}_2'$ yatay; geri PF'de $\vec{I}_p$ aşağıda ($-\theta$), $|\vec{V}_1| > V_2'$ ($\%VR > 0$); ileri PF'de $\vec{I}_p$ yukarıda ($+\theta$), $j\vec{I}_p X_{e1}$ sola döndüğü için $|\vec{V}_1| < V_2'$ olabilir ($\%VR < 0$).
    * **Trafo Kayıp & Verim – Yük (%) Grafiği:** $P_{\text{Fe}}$ yatay doğru, $P_{\text{Cu}}$ orijinden çıkan parabol; kesiştikleri $k = \sqrt{P_{\text{Fe}}/P_{\text{Cu,tam}}}$ noktasında $\eta(k)$ eğrisi tepe yapar.
    * **DA Motor Moment – Hız ($n - \tau_{\text{ind}}$) Karakteristikleri:**
      * *Eklemeli Kompunt:* Yüksek başlangıç momenti, yükle hız en belirgin şekilde düşer.
      * *Şönt / Serbest (kompanzasyonlu):* Yükle hız çok az ve doğrusal düşer (sert karakteristik).
      * *Seri Motor:* Hiperbolik ($n \propto 1/\sqrt{\tau}$), $\tau \to 0$'da hız sonsuza gider.
      * *Diferansiyel Kompunt:* Yük/moment arttıkça hız yükselir (yukarı eğimli, kararsız).
    * **DA Generatör Dış Karakteristiği ($V_T - I_L$):**
      * *Serbest uyartımlı:* En hafif düşüş ($I_A R_A + \mathcal{F}_{AR}$).
      * *Şönt:* $V_T$ düştükçe $I_F = V_T/R_F$ de düştüğü için eğri daha dik aşağı kıvrılır (devrilme/kısa devre akımı $I_{\max}$ sonrası geri döner).
      * *Aşırı Kompunt / Düz Kompunt / Eksik Kompunt:* Sırasıyla tam yükte $V_{fl} > V_{nl}$, $V_{fl} \approx V_{nl}$ ($VR \approx 0$), $V_{fl} < V_{nl}$ seyreder.
      * *Seri Generatör:* $I_L = 0$'da neredeyse sıfır, yük akımıyla yükselip doymaya girer ve ardından $I_A R$ düşümüyle aşağı bükülür.
      * *Diferansiyel Kompunt:* Yük akımı arttıkça hızla sıfıra çöker (ark kaynağı makinasında sabit akım sınırlaması amacıyla kullanılır).

14. **[📘 Ek Pekiştirme / Beklenen] DA Motor ve DA Generatör Denklem İşaretleri Tek Bakışta Nasıl Ayırt Edilir?**
    * *Cevap:* Enerjinin akış yönüne bakılır. **Motorda** şebeke besler, bu yüzden uç gerilimi iç gerilimden büyüktür ve hat akımı kollara ayrılır: $V_T = E_A + I_A R_A \implies E_A = V_T - I_A R_A$ ve $I_L = I_A + I_F$. **Generatörde** endüvi üretir, bu yüzden iç gerilim uç geriliminden büyüktür ve endüvi akımı hem yükü hem şöntü besler: $E_A = V_T + I_A R_A \implies V_T = E_A - I_A R_A$ ve $I_A = I_L + I_F$.

15. **[📘 Ek Pekiştirme / Beklenen] Şönt DA Motorda Çalışırken Uyarma Devresi Açılırsa Ne Olur? Yol Verme Direnci ve Uyarma Kaybı Rölesi Neden Kullanılır?**
    * *Cevap:* Motor çalışırken uyarma devresi koparsa $I_F = 0$ olur ve akı yalnızca küçük artık akıya ($\Phi_{\text{artık}}$) düşer; $n \propto E_A / \Phi$ nedeniyle motor hızı tehlikeli şekilde aşırı artar (**hız kaçması**). Bunu engellemek için şönt sargıya seri bir **uyarma kaybı rölesi** bağlanır ve $I_F$ kesildiğinde endüvi devresini anında açar. **Yol verme direnci** ise kalkış anında $n = 0 \implies E_A = 0$ olduğu için $I_{A,\text{kalkış}} = V_T / R_A$ akımı aşırı büyük (nominalin 10–20 katı) çıkacağından endüvi sargılarını ve komütatörü yakmamak amacıyla endüviye seri bağlanır ve hız arttıkça kademeli olarak devreden çıkarılır.

16. **[📘 Ek Pekiştirme / Beklenen] Serbest Uyartımlı, Şönt ve Seri DA Motorların Dönüş Yönü Nasıl Ters Çevrilir?**
    * *Cevap:* İndüklenen moment $\tau_{\text{ind}} = K \Phi I_A$ yönünün tersine dönmesi için **yalnızca uyartım akısının ($\Phi$)** ya da **yalnızca endüvi akımının ($I_A$)** yönü ters çevrilmelidir; ikisi birden ters çevrilirse $(-)\times(-)=(+)$ olduğundan motor aynı yönde dönmeye devam eder! Bu nedenle **şönt veya seri DA motorun ana şebeke uçlarını ($+ / -$) ters bağlamak dönüş yönünü değiştirmez**; mutlaka fırça/endüvi uçları ile alan sargısı uçlarından **yalnızca biri** kendi içinde ters bağlanmalıdır.

---

### 13.10. Resmi LMS Çalışma Soruları (6 Tam Çözümlü Soru)

> [!TIP]
> **⭐ Resmi LMS Çalışma Soruları Özeti:** Bu alt bölümdeki 6 soru resmi LMS çalışma soruları dokümanında yer alan (ve ders içinde çözülmüş) birincil çıkmış sorulardır. Aralarında önceki bölümlerde yer almayan şu 3 önemli sınav kalıbı özellikle öne çıkmaktadır: (1) **Soru S1** (duran seri motorda kalkış akımı ve lineer moment oranı), (2) **Soru S2** (grafik yerine **tablo hâlinde** verilen mıknatıslanma karakteristiği) ve (3) **Soru S4** (eşdeğer devreden **tersine giderek** boşta çalışma ve kısa devre deney ölçü aleti değerlerini bulma).

#### Soru S1: Seri DA Motorda Kalkış Akımı ve Lineer Moment Oranı

> **Sınav Etiketi:** ⭐ Resmi LMS — ✅ Kesin Çıkmış (Ders İçi Çözümlü)

Bir seri DC motorun endüvi ve uyartım dirençlerinin toplam değeri $R_A + R_S = 1.2\,\Omega$'dır. $V_T = 48\text{ V}$'luk kaynağa bağlandığında motor **duruyorken** ürettiği moment $1500\text{ N}\cdot\text{m}$'dir. *(Not: Motorun manyetik doyuma ulaşmadığı ve manyetik akının endüvi akımıyla doğrusal olarak değiştiği kabul edilecektir.)*

* **a)** Motor hareketsizken akan endüvi akımını hesaplayınız.
* **b)** Endüvi akımının $28.28\text{ A}$ olması durumunda üretilen momenti hesaplayınız.

##### Basit Çözüm

* **a)** Duruyorken $E_A = 0 \implies I_{A1} = \dfrac{48 - 0}{1.2} = \mathbf{40.0\text{ A}}$
* **b)** $T \propto I_A^2 \implies T_2 = 1500\left(\dfrac{28.28}{40}\right)^2 = 1500(0.50) = \mathbf{750.0\text{ N}\cdot\text{m}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Durmakta olan bir DA motorda açısal hız sıfır ($\omega = 0$) olduğu için endüvide indüklenen zıt EMK da sıfırdır ($E_A = K\Phi\omega = 0$). Seri motorda akı uyartım akımıyla (dolayısıyla $I_A$ ile) doğru orantılı olduğundan ($\Phi \propto I_A$), üretilen moment akımın **karesiyle** orantılıdır: $T = K\Phi I_A \implies T \propto I_A^2$.

1. **a) Motor Hareketsizken ($E_A = 0$) Endüvi Akımı:**
   $$I_{A1} = \frac{V_T - E_A}{R_A + R_S} = \frac{48 - 0}{1.2} = 40.0\text{ A}$$

2. **b) $I_{A2} = 28.28\text{ A}$ Akımında Üretilen Moment:**
   * Doymasız bölgede $\frac{T_2}{T_1} = \left(\frac{I_{A2}}{I_{A1}}\right)^2$ eşitliği kullanılır ($28.28 \approx 40 / \sqrt{2}$, yani $28.28/40 = 0.707$):
     $$\frac{T_2}{T_1} = \left(\frac{28.28}{40}\right)^2 = (0.707)^2 = 0.50$$
     $$T_2 = T_1 \times 0.50 = 1500 \times 0.50 = 750.0\text{ N}\cdot\text{m}$$

---

#### Soru S2: Tablo Karakteristikli Serbest Uyartımlı DA Motorda Hız Ölçekleme ve Moment

> **Sınav Etiketi:** ⭐ Resmi LMS — ✅ Kesin Çıkmış (Ders İçi Çözümlü)

Serbest uyartımlı bir DC motor $1000\text{ d/d}$ hızda dönmektedir. Bu hızda boşta çalışma durumunda endüvi uç geriliminin uyartım akımına göre değişimi aşağıdaki tabloda verilmiştir:

| $I_F$ ($\text{A}$) | $0.0$ | $0.1$ | $0.2$ | $0.3$ | $0.4$ | $0.5$ | $0.6$ | $0.7$ | $0.8$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $V_T = E_{A0}$ ($\text{V}$) | $0$ | $30$ | $60$ | $85$ | $102$ | $115$ | $124$ | $130$ | $134$ |

Uyartım sargısının besleme gerilimi $V_F = 24\text{ V}$'tur ve uyartım devresi ayarlı dirence sahiptir. Endüvi sargısının direnci $R_A = 0.2\,\Omega$ ve endüvi uç gerilimi $V_T = 130\text{ V}$'tur.

* **a)** Motorun yüksüz durumda $1000\text{ d/d}$ hızda çalışması hâlinde uyartım akımı değerini bulunuz.
* **b)** Motor $1200\text{ d/d}$ hızda dönerken bir yükü sürmektedir. Uyartım direncinin $R_F = 60\,\Omega$ olması durumunda $1200\text{ d/d}$ hızdaki endüvi gerilimini ($E_A$) bulunuz.
* **c)** (b) şıkkındaki çalışma durumundaki elektromanyetik momenti hesaplayınız.

##### Basit Çözüm

* **a)** Boşta $E_{A,\text{boş}} = V_T = 130\text{ V} \xrightarrow{\text{tablo}} I_F = \mathbf{0.7\text{ A}}$
* **b)** $I_F = \dfrac{24}{60} = 0.4\text{ A} \xrightarrow{\text{tablo}} E_{A1} = 102\text{ V} \implies E_{A2} = 102\cdot\dfrac{1200}{1000} = \mathbf{122.4\text{ V}}$
* **c)** $I_A = \dfrac{130 - 122.4}{0.2} = 38.0\text{ A}$, $\;\omega_m = \dfrac{2\pi(1200)}{60} = 125.66\text{ rad/s} \implies T = \dfrac{122.4 \times 38.0}{125.66} = \mathbf{37.01\text{ N}\cdot\text{m}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Bu soruda mıknatıslanma karakteristiği grafik yerine doğrudan sayısal tablo olarak verilmiştir ve hız tablosu $n_1 = 1000\text{ d/d}$ referansı içindir. Farklı bir hızdaki ($n_2 = 1200\text{ d/d}$) zıt EMK için her zamanki gibi $E_{A2} = E_{A1} \frac{n_2}{n_1}$ oranı uygulanır.

1. **a) $1000\text{ d/d}$ Boşta Çalışma Uyartım Akımı:**
   * Yüksüz durumda $I_A \approx 0 \implies E_{A,\text{boş}} = V_T = 130\text{ V}$.
   * $1000\text{ d/d}$ tablosunda $130\text{ V}$ değerine karşılık gelen uyartım akımı doğrudan **$I_F = 0.7\text{ A}$** okunur.

2. **b) $1200\text{ d/d}$ Hızda Endüvi İç Gerilimi ($E_A$):**
   * Uyartım akımı:
     $$I_F = \frac{V_F}{R_F} = \frac{24}{60} = 0.4\text{ A}$$
   * Tablodan $I_F = 0.4\text{ A}$ için $1000\text{ d/d}$ hızındaki gerilim $E_{A1} = 102\text{ V}$ okunur. Hız $1200\text{ d/d}$'ya çıktığından:
     $$E_{A2} = E_{A1} \cdot \frac{n_2}{n_1} = 102 \times \frac{1200}{1000} = 122.4\text{ V}$$

3. **c) $1200\text{ d/d}$ Hızdaki Elektromanyetik Moment:**
   $$I_A = \frac{V_T - E_{A2}}{R_A} = \frac{130 - 122.4}{0.2} = 38.0\text{ A}$$
   $$\omega_m = \frac{2\pi n_2}{60} = \frac{2\pi \times 1200}{60} = 125.66\text{ rad/s}$$
   $$T = \frac{E_{A2} I_A}{\omega_m} = \frac{122.4 \times 38.0}{125.66} = 37.01\text{ N}\cdot\text{m} \approx 37.0\text{ N}\cdot\text{m}$$

---

#### Soru S3: Kompanzasyonlu Şönt Motorda Belirli Hız İçin Giriş Akımı ve Moment

> **Sınav Etiketi:** ⭐ Resmi LMS — ✅ Kesin Çıkmış (Ders İçi Çözümlü)

$50\text{ hp}$, $250\text{ V}$, $1200\text{ d/d}$ anma değerlerine sahip, kompanzasyon sargılı bir şönt motorun endüvi direnci $0.06\,\Omega$'dur. Motorun uyartım devresi, motor yüksüz durumda $1200\text{ d/d}$ hızda dönecek şekilde $R_{\text{adj}} + R_F = 50\,\Omega$'lık toplam dirence sahiptir. Motorun uyartım direnci değiştirilmeden, hızının $1173\text{ d/d}$ olmasını sağlayacak $I_L$ giriş akımını ve bu çalışma durumunda motorun üreteceği elektromanyetik momenti hesaplayınız.

##### Basit Çözüm

* $I_F = \dfrac{250}{50} = 5.0\text{ A}$, $\;E_{A2} = 250\cdot\dfrac{1173}{1200} = 244.375\text{ V}$
* $I_A = \dfrac{250 - 244.375}{0.06} = 93.75\text{ A} \implies I_L = 93.75 + 5.0 = \mathbf{98.75\text{ A}}$
* $\omega_m = \dfrac{2\pi(1173)}{60} = 122.84\text{ rad/s} \implies T = \dfrac{244.375 \times 93.75}{122.84} = \mathbf{186.51\text{ N}\cdot\text{m}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Kompanzasyon sargısı bulunduğundan endüvi reaksiyonu yoktur ($\mathcal{F}_{AR} = 0$) ve uyartım direnci değiştirilmediği için kutup akısı sabit kalır ($\Phi = \text{sbt}$). Akı sabitken $E_A$ doğrudan hızla orantılı değişir; yüksüzde $E_{A1} = V_T = 250\text{ V}$ alınarak $E_{A2}$ bulunur.

1. **Uyartım Akımı ve $1173\text{ d/d}$ Hızındaki Zıt EMK:**
   $$I_F = \frac{V_T}{R_{\text{adj}} + R_F} = \frac{250}{50} = 5.0\text{ A}$$
   $$E_{A2} = E_{A1} \cdot \frac{n_2}{n_1} = 250 \times \frac{1173}{1200} = 244.375\text{ V}$$

2. **Endüvi Akımı ve Giriş Akımı ($I_L$):**
   $$I_A = \frac{V_T - E_{A2}}{R_A} = \frac{250 - 244.375}{0.06} = 93.75\text{ A}$$
   $$I_L = I_A + I_F = 93.75 + 5.0 = 98.75\text{ A}$$

3. **Üretilen Elektromanyetik Moment:**
   $$P_{\text{mek}} = E_{A2} I_A = 244.375 \times 93.75 = 22910.16\text{ W}$$
   $$\omega_m = \frac{2\pi n_2}{60} = \frac{2\pi \times 1173}{60} = 122.84\text{ rad/s}, \qquad T = \frac{22910.16}{122.84} = 186.51\text{ N}\cdot\text{m} \approx 186.5\text{ N}\cdot\text{m}$$

---

#### Soru S4: Eşdeğer Devreden Tersine Boşta Çalışma ve Kısa Devre Ölçü Aleti Değerleri

> **Sınav Etiketi:** ⭐ Resmi LMS — ✅ Kesin Çıkmış (Ders İçi Çözümlü)

$48\text{ kVA}$, $480/240\text{ V}$, $60\text{ Hz}$'lik iki sargılı tek fazlı bir transformatörün eşdeğer devre parametreleri $R_1 = 0.24\,\Omega$, $X_1 = 0.30\,\Omega$, $R_2 = 0.041\,\Omega$, $X_2 = 0.13\,\Omega$, $R_{cH} = 2.2\text{ k}\Omega$ ve $X_{mH} = 650\,\Omega$ olarak verilmiştir. Bu transformatöre primer taraftan kısa devre ve boşta çalışma deneyleri yapılırsa aşağıdaki tabloda verilen ölçü aletlerinin hangi değerleri göstermesi gerekir? Hesaplayınız. *(Hesaplamalarda yaklaşık eşdeğer devreyi kullanınız.)*

| Deney Türü | $P$ ($\text{W}$) | $U$ ($\text{V}$) | $I$ ($\text{A}$) | $\cos\theta$ |
| :--- | :---: | :---: | :---: | :---: |
| **Boşta Çalışma** | ? | ? | ? | ? |
| **Kısa Devre** | ? | ? | ? | ? |

##### Basit Çözüm

* **Boşta ($U_0 = 480\text{ V}$):** $I_c = \dfrac{480}{2200} = 0.2182\text{ A}$, $\;I_m = -\dfrac{j480}{650} = -j0.7385\text{ A} \implies I_0 = \mathbf{0.770\text{ A}}$
  * $P_0 = \dfrac{480^2}{2200} = \mathbf{104.73\text{ W}}$, $\;\cos\theta_0 = \dfrac{104.73}{480\times 0.770} = \mathbf{0.2834}$
* **Kısa Devre ($a = 2$, $I_{1n} = \dfrac{48000}{480} = 100\text{ A}$):** $R_{eq} = 0.24 + 4(0.041) = 0.404\,\Omega$, $\;X_{eq} = 0.30 + 4(0.130) = 0.820\,\Omega \implies |Z_{eq}| = 0.9141\,\Omega$
  * $U_{SC} = 100(0.9141) = \mathbf{91.41\text{ V}}$, $\;P_{SC} = 100^2(0.404) = \mathbf{4040\text{ W}}$, $\;\cos\theta_{SC} = \dfrac{4040}{91.41\times 100} = \mathbf{0.4420}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Standart OC/SC sorularının tam tersine burada devre parametreleri verilip deney sırasında okunacak ölçüm tablosu istenmektedir! Dikkat edilecek iki kural vardır: (1) Boşta çalışma deneyi primer **anma geriliminde ($V_1 = 480\text{ V}$)** yapılır ve yalnızca uyartım kolu akım çeker; (2) Kısa devre deneyi primer **anma akımında ($I_{1n} = S / V_1$)** yapılır ve yalnızca indirgenmiş seri empedans ($\hat{Z}_{eq}$) devrede kalır.

1. **Boşta Çalışma Deneyi (Primer $U_0 = V_1 = 480\text{ V}$):**
   * Şönt kol akımları ($R_{cH} = 2200\,\Omega$, $X_{mH} = 650\,\Omega$):
     $$I_c = \frac{V_1}{R_{cH}} = \frac{480}{2200} = 0.2182\text{ A}, \qquad I_m = \frac{V_1}{jX_{mH}} = \frac{480}{j650} = -j0.7385\text{ A}$$
     $$\vec{I}_0 = 0.2182 - j0.7385\text{ A} \implies |I_0| = \sqrt{0.2182^2 + 0.7385^2} = 0.770\text{ A}$$
   * Vatmetre gücü ve boşta güç faktörü:
     $$P_0 = \frac{V_1^2}{R_{cH}} = \frac{480^2}{2200} = 104.73\text{ W}, \qquad \cos\theta_0 = \frac{P_0}{V_1 I_0} = \frac{104.73}{480 \times 0.770} = 0.2834 \quad (\approx 0.2835)$$

2. **Kısa Devre Deneyi (Primer $I_{sc} = I_{1n}$):**
   * Dönüştürme oranı $a = \frac{480}{240} = 2$ ile primere indirgenmiş eşdeğer seri empedans:
     $$R_{eq} = R_1 + a^2 R_2 = 0.24 + 4 \times 0.041 = 0.404\,\Omega$$
     $$X_{eq} = X_1 + a^2 X_2 = 0.30 + 4 \times 0.130 = 0.820\,\Omega \implies |\hat{Z}_{eq}| = \sqrt{0.404^2 + 0.820^2} = 0.9141\,\Omega$$
   * Primer anma akımı ve kısa devre gerilimi:
     $$I_{1n} = \frac{S}{V_1} = \frac{48000}{480} = 100.0\text{ A}, \qquad U_{SC} = I_{1n} |\hat{Z}_{eq}| = 100 \times 0.9141 = 91.41\text{ V}$$
   * Kısa devre gücü ve güç faktörü:
     $$P_{SC} = I_{1n}^2 R_{eq} = 100^2 \times 0.404 = 4040.0\text{ W}, \qquad \cos\theta_{SC} = \frac{P_{SC}}{U_{SC} I_{1n}} = \frac{4040}{91.41 \times 100} = 0.4420$$

| Deney | $P$ ($\text{W}$) | $U$ ($\text{V}$) | $I$ ($\text{A}$) | $\cos\theta$ |
| :--- | :---: | :---: | :---: | :---: |
| **Boşta Çalışma** | $104.73$ | $480$ | $0.770$ | $0.2834$ |
| **Kısa Devre** | $4040$ | $91.41$ | $100$ | $0.442$ |

---

#### Soru S5: Şönt DA Generatör Tam Yük Akımları ve Üretilen Toplam Güç

> **Sınav Etiketi:** ⭐ Resmi LMS — ✅ Kesin Çıkmış (Ders İçi Çözümlü)

$30\text{ kW}$, $300\text{ V}$ DC şönt generatörün endüvi direnci $R_A = 0.05\,\Omega$, uyartım direnci $R_F = 100\,\Omega$'dır. Generatörün tam yükte bir yükü beslemesi durumu için: (a) yük akımını ($I_L$), (b) uyartım akımını ($I_F$), (c) endüvi akımını ($I_A$), (d) endüvide üretilen gerilimi ($E_A$) ve (e) endüvide üretilen toplam gücü ($P_{\text{ü}}$) bulunuz.

##### Basit Çözüm

* **a)** $I_L = \dfrac{30000}{300} = \mathbf{100.0\text{ A}}$; **b)** $I_F = \dfrac{300}{100} = \mathbf{3.0\text{ A}}$; **c)** $I_A = 100 + 3 = \mathbf{103.0\text{ A}}$
* **d)** $E_A = 300 + 103(0.05) = \mathbf{305.15\text{ V}}$; **e)** $P_{\text{ü}} = 305.15 \times 103 = \mathbf{31430.45\text{ W} \approx 31.43\text{ kW}}$

##### Konu Anlatımlı Çözüm

* **a) Yük akımı:** $I_L = \frac{P}{V_T} = \frac{30000}{300} = 100.0\text{ A}$
* **b) Uyartım akımı:** $I_F = \frac{V_T}{R_F} = \frac{300}{100} = 3.0\text{ A}$
* **c) Endüvi akımı (generatör düğüm kuralı):** $I_A = I_L + I_F = 100 + 3 = 103.0\text{ A}$
* **d) Endüvide üretilen gerilim:** $E_A = V_T + I_A R_A = 300 + (103 \times 0.05) = 305.15\text{ V}$
* **e) Endüvide üretilen toplam iç güç:** $P_{\text{ü}} = E_A I_A = 305.15 \times 103 = 31430.45\text{ W} \approx 31.43\text{ kW}$

---

#### Soru S6: Üç Adet Tek Fazlı Transformatör ile Delta–Yıldız Bağlantı Analizi

> **Sınav Etiketi:** ⭐ Resmi LMS — ✅ Kesin Çıkmış (Ders İçi Çözümlü)

$60\text{ VA}$, $120/208\text{ V}$ tek fazlı üç adet transformatör kullanılarak $\Delta$–Y bağlı üç fazlı bir transformatör oluşturulmuştur. Üç fazlı transformatörün **sargı bağlantılarını çizerek** primer ve sekonder taraftaki: (a) faz gerilimlerini, (b) hat gerilimlerini, (c) faz akımlarını, (d) hat akımlarını ve (e) güç kapasitelerini bulunuz.

![Soru S6 — Üç Fazlı Δ–Y Sargı Bağlantı Şeması](images/b13_10_s6_delta_y.svg)

##### Basit Çözüm

* **a) Faz gerilimleri:** $V_{1\phi} = \mathbf{120\text{ V}}\;(\Delta)$, $\;V_{2\phi} = \mathbf{208\text{ V}}\;(\text{Y})$
* **b) Hat gerilimleri:** $V_{L1} = \mathbf{120\text{ V}}$, $\;V_{L2} = \sqrt{3}(208) = \mathbf{360.27\text{ V}}$
* **c) Faz akımları:** $I_{1\phi} = \dfrac{60}{120} = \mathbf{0.500\text{ A}}$, $\;I_{2\phi} = \dfrac{60}{208} = \mathbf{0.2885\text{ A}}$
* **d) Hat akımları:** $I_{L1} = \sqrt{3}(0.500) = \mathbf{0.8660\text{ A}}$, $\;I_{L2} = \mathbf{0.2885\text{ A}}$
* **e) Güç:** Tek faz $\mathbf{60\text{ VA}}$, toplam $S_{3\phi} = 3\times 60 = \mathbf{180\text{ VA}}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Elimizde 3 adet **tek fazlı** transformatör bulunduğundan verilen $120/208\text{ V}$ ve $60\text{ VA}$ değerleri doğrudan **bir fazın (tek sargının)** anma değerleridir! Primeri $\Delta$ bağlamak sargıları üçgen döngüde kapatır ($V_{L1} = V_{1\phi}$, $I_{L1} = \sqrt{3}\,I_{1\phi}$); sekonderi Y bağlamak ise faz uçlarını ortak nötr $N$'de birleştirir ($V_{L2} = \sqrt{3}\,V_{2\phi}$, $I_{L2} = I_{2\phi}$).

* **a) Faz Gerilimleri:**
  $$V_{1\phi} = 120\text{ V} \quad (\Delta), \qquad V_{2\phi} = 208\text{ V} \quad (\text{Y})$$
* **b) Hat Gerilimleri:**
  $$V_{L1} = V_{1\phi} = 120\text{ V}, \qquad V_{L2} = \sqrt{3}\,V_{2\phi} = \sqrt{3} \times 208 = 360.27\text{ V}$$
* **c) Faz Akımları:**
  $$I_{1\phi} = \frac{S_{1\phi}}{V_{1\phi}} = \frac{60}{120} = 0.500\text{ A}, \qquad I_{2\phi} = \frac{S_{2\phi}}{V_{2\phi}} = \frac{60}{208} = 0.2885\text{ A}$$
* **d) Hat Akımları:**
  $$I_{L1} = \sqrt{3}\,I_{1\phi} = \sqrt{3} \times 0.500 = 0.8660\text{ A}, \qquad I_{L2} = I_{2\phi} = 0.2885\text{ A}$$
* **e) Güç Kapasiteleri:** Her bir tek fazlı trafo $60\text{ VA}$; toplam üç fazlı güç kapasitesi $S_{3\phi} = 3 \times 60 = 180\text{ VA}$.

| Büyüklük | Primer ($\Delta$) | Sekonder (Y) |
| :--- | :---: | :---: |
| **Faz Gerilimi ($\text{V}$)** | $120$ | $208$ |
| **Hat Gerilimi ($\text{V}$)** | $120$ | $360.27$ |
| **Faz Akımı ($\text{A}$)** | $0.500$ | $0.2885$ |
| **Hat Akımı ($\text{A}$)** | $0.8660$ | $0.2885$ |
| **Toplam Güç Kapasitesi ($\text{VA}$)** | $180$ | $180$ |

