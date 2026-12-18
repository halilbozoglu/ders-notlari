# 📐 ELEKTRİK MÜHENDİSLİĞİ MATEMATİĞİ — EKSİKSİZ KONU ANLATIMLI DERS NOTU

> [!IMPORTANT]
> **📌 Kapsam ve İçerik Notu:**
> * Bu çalışma notu; karmaşık sayılardan matris dönüşümlerine ve özdeğer analizine, Laplace dönüşümüyle diferansiyel denklem/sistem çözümlerinden sonsuz serilere, Fourier serileri ve Parseval güç teoreminden sürekli/ayrık Fourier dönüşümlerine (FD, AFD, Dairesel Konvolüsyon, HFD) kadar **Elektrik Mühendisliği Matematiği** müfredatının tüm konularını sıfırdan anlaşılır biçimde kapsayan eksiksiz konu anlatımı ve çözümlü örnek rehberidir.
> * 1. aşama kapsamında içerik yalnızca **teorik konu anlatımlarını**, **kavramsal mantığı**, **özet tabloları** ve **ders içi çözümlü örnekleri (`📌 Çözümlü Örnek`)** içerir; bağımsız çalışma soruları ve uygulama seti 2. aşamada son bölüme eklenecektir.
> * **✈️ Telegram Arşivi Ek İçeriği (LMS Dışı)** çerçevesiyle işaretlenen bölüm, konu ve çözümlü örnekler; LMS sistemine yüklenen temel ders dokümanlarında yer almayıp **ek ders arşivinden ve öğrenci defterlerinden** konuyu bütünleştirmek amacıyla derlenmiştir.

---

## 📑 İçindekiler

1. [Bölüm 1: Karmaşık Sayılar, Fazör Gösterimi ve AC Devre Uygulamaları](#bölüm-1-karmaşık-sayılar-fazör-gösterimi-ve-ac-devre-uygulamaları)
2. [Bölüm 2: Matrisler, Determinantlar ve Ters Matris](#bölüm-2-matrisler-determinantlar-ve-ters-matris)
3. [Bölüm 3: İki Boyutlu Matris Dönüşümleri](#bölüm-3-i̇ki-boyutlu-matris-dönüşümleri)
4. [Bölüm 4: Özdeğerler ve Özvektörler](#bölüm-4-özdeğerler-ve-özvektörler)
5. [Bölüm 5: Laplace Dönüşümü ve Temel Özellikleri](#bölüm-5-laplace-dönüşümü-ve-temel-özellikleri)
6. [Bölüm 6: Ters Laplace Dönüşümü, Kutup-Sıfır Analizi ve Diferansiyel Denklem Çözümleri](#bölüm-6-ters-laplace-dönüşümü-kutup-sıfır-analizi-ve-diferansiyel-denklem-çözümleri)
7. [Bölüm 7: Sonsuz Seriler, Kuvvet Serileri, Maclaurin ve Taylor Açılımları](#bölüm-7-sonsuz-seriler-kuvvet-serileri-maclaurin-ve-taylor-açılımları)
8. [Bölüm 8: Fourier Serileri, Simetri Özellikleri ve Parseval Teoremi](#bölüm-8-fourier-serileri-simetri-özellikleri-ve-parseval-teoremi)
9. [Bölüm 9: Sürekli Zamanlı Fourier Dönüşümü (FD)](#bölüm-9-sürekli-zamanlı-fourier-dönüşümü-fd)
10. [Bölüm 10: Ayrık Fourier Dönüşümü (AFD), Dairesel Konvolüsyon ve Hızlı Fourier Dönüşümü (HFD)](#bölüm-10-ayrık-fourier-dönüşümü-afd-dairesel-konvolüsyon-ve-hızlı-fourier-dönüşümü-hfd)
11. [Bölüm 11: Hızlı Başvuru Formül ve Kavram Özeti](#bölüm-11-hızlı-başvuru-formül-ve-kavram-özeti)
12. [Bölüm 12: Çalışma Soruları ve Uygulama Seti](#bölüm-12-çalışma-soruları-ve-uygulama-seti)

---

## Bölüm 1: Karmaşık Sayılar, Fazör Gösterimi ve AC Devre Uygulamaları

<!-- LMS_EXTRA_START: Bölüm 1 — Karmaşık Sayılar, Fazör Gösterimi ve AC Devre Uygulamaları (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Bu bölümün tamamı temel LMS slaytlarında yer almayıp **ek ders arşivi** kaynaklarından derlenmiştir.

### 1.1. Sistem Teorisi Yaklaşımı, j Operatörü ve Kompleks Düzlem

Elektrik ve elektronik mühendisliğinde karmaşık sayılar yalnızca soyut cebirsel sayılar değil, sinüzoidal alternatif akım (AC) devrelerinin **genlik** ve **faz kayması** davranışını tek bir sayı içine paketleyen doğal bir mühendislik dilidir.

* **Sistem Teorisi Motivasyonu:** Bir doğrusal sistem giriş ve çıkışı olan bir kutu (blok) olarak düşünülebilir. Kapasitör ($C$), indüktör ($L$) ve direnç ($R$) elemanlarından oluşan bir elektrik devresine $\cos(\omega t)$ gibi tek frekanslı bir sinüzoidal gerilim uygulandığında, kararlı durumda çıkışta yine **aynı frekansta**, ancak **genliği değişmiş** ve **fazı kaymış** bir sinüzoidal işaret elde edilir.
* **$j$ Operatörünün Fiziksel Anlamı:** Elektrik mühendisliğinde akım sembolü $i$ ile karışmaması için sanal birim $i = \sqrt{-1}$ yerine **$j$** kullanılır. Bir giriş işaretini $+90^\circ$ ($\frac{\pi}{2}\text{ rad}$) ileri faz kaydıran bir sistem bloğunu $[j]$ ile gösterirsek:
  * $1\angle 0^\circ$ fazlı giriş $\cos(\omega t)$ bu bloktan geçince $1\angle \frac{\pi}{2} = \cos(\omega t + \frac{\pi}{2})$ olur.
  * Aynı işareti art arda ikinci bir $[j]$ bloğundan geçirirsek toplam faz kayması $\pi$ ($180^\circ$) olur ve çıkış $-\cos(\omega t)$ hâline gelir.
  * Matematiksel olarak iki kez $j$ ile çarpmak işareti tersine çevirdiğinden karmaşık sayılar teorisinin temel özdeşliği doğar:

$$j \times j = -1 \implies j = \sqrt{-1}$$

![j Operatörünün Sistem Teorisi Yorumu ve 90 Derece Faz Kaydırma (Ek Arşiv)](images/b1_j_faz_kaydirici.svg)

* **Kartezyen (Dikdörtgensel) Tanım:** Bir $z$ karmaşık sayısı reel ve imajiner bileşenlerden oluşur:
  $$z = x + jy \qquad \operatorname{Re}(z) = x, \qquad \operatorname{Im}(z) = y$$
* **Kompleks Düzlem (Argand Düzlemi):** Yatay eksen **Reel** ($x$), düşey eksen **İmajiner** ($y$) olarak alınır. Örneğin $z = 1 - j2$ sayısı orijinden 4. bölgedeki $(1, -2)$ noktasına çizilen vektörle temsil edilir.

---

### 1.2. Kartezyen İşlemler, Kutupsal ve Üstel Gösterim

#### Karmaşık Sayılarda Dört İşlem

İki karmaşık sayı $z_1 = x_1 + jy_1$ ve $z_2 = x_2 + jy_2$ verildiğinde toplama ve çıkarma bileşen bazında yapılır; çarpmada $j^2 = -1$ kullanılır; bölmede ise payda **kompleks eşleniği** ($z_2^* = x_2 - jy_2$) ile çarpılarak gerçelleştirilir.

> **📌 Çözümlü Örnek 1.1: Kartezyen Formda Dört İşlem**
>
> $z_1 = 3 + j4$ ve $z_2 = 1 - j2$ sayıları için toplama, çıkarma, çarpma ve bölme işlemlerini yapınız.
>
> **Çözüm:**
> 1. **Toplama:** $z_1 + z_2 = (3 + 1) + j(4 - 2) = 4 + j2$
> 2. **Çıkarma:** $z_1 - z_2 = (3 - 1) + j(4 - (-2)) = 2 + j6$
> 3. **Çarpma:**
>    $$z_1 \cdot z_2 = (3 + j4)(1 - j2) = 3 - j6 + j4 - j^2 8 = 3 - j2 + 8 = 11 - j2$$
> 4. **Bölme:**
>    $$\frac{z_1}{z_2} = \frac{3 + j4}{1 - j2} = \frac{(3 + j4)(1 + j2)}{(1 - j2)(1 + j2)} = \frac{3 + j6 + j4 - 8}{1^2 + 2^2} = \frac{-5 + j10}{5} = -1 + j2$$

#### Kutupsal (r∠θ) ve Üstel (re^(jθ)) Gösterim

* **Kartezyenden Kutupsala Geçiş:** $z = x + jy$ için modül (genlik) $r = |z|$ ve argüman (faz açısı) $\theta$:
  $$r = \sqrt{x^2 + y^2}, \qquad \theta = \tan^{-1}\!\left(\frac{y}{x}\right) \quad (\text{bölge işaretine dikkat edilerek!})$$
* **Kutupsaldan Kartezyene Geçiş:**
  $$x = r\cos\theta, \qquad y = r\sin\theta \implies z = r(\cos\theta + j\sin\theta) = r\angle\theta$$
* **Euler Formülü ve Üstel Formun Kuvvet Serileriyle Türetimi:**
  Bilinen Maclaurin serilerinde $e^x$ açılımına $x = j\theta$ yazılıp $j^2 = -1$, $j^3 = -j$, $j^4 = 1$, $j^5 = j$ kullanıldığında:
  $$e^{j\theta} = 1 + j\theta + \frac{(j\theta)^2}{2!} + \frac{(j\theta)^3}{3!} + \frac{(j\theta)^4}{4!} + \cdots = \underbrace{\left(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \cdots\right)}_{\cos\theta} + j\underbrace{\left(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \cdots\right)}_{\sin\theta}$$
  Buradan **Euler özdeşlikleri** elde edilir:
  $$e^{j\theta} = \cos\theta + j\sin\theta, \qquad e^{-j\theta} = \cos\theta - j\sin\theta$$
  Dolayısıyla $z = r\angle\theta$ sayısı üstel formda $z = r e^{j\theta}$ şeklinde yazılır (örneğin $4\angle 30^\circ = 4e^{j\pi/6}$). Çarpma ve bölme işlemleri kutupsal/üstel formda çok hızlıdır:
  $$(r_1\angle\theta_1)(r_2\angle\theta_2) = (r_1 r_2)\angle(\theta_1 + \theta_2), \qquad \frac{r_1\angle\theta_1}{r_2\angle\theta_2} = \left(\frac{r_1}{r_2}\right)\angle(\theta_1 - \theta_2)$$

| Gösterim Biçimi | İfade | Mühendislik Avantajı |
| :--- | :--- | :--- |
| **Kartezyen (Dikgen)** | $z = a + jb$ | Toplama ve çıkarma işlemlerinde doğrudan kullanılır; $R + jX$ veya $G + jB$ bileşenlerini ayırır. |
| **Kutupsal** | $z = r(\cos\theta + j\sin\theta) = r\angle\theta$ | AC devrelerde genlik ve derece cinsinden faz farkı okumada ve çarpma/bölmede çok pratiktir. |
| **Üstel** | $z = r\,e^{j\theta}$ ($\theta$ radyan) | Türev, integral, De Moivre kuvvet/kök alma ve Fourier/Laplace dönüşümlerinde temel formdur. |

---

### 1.3. AC Lineer Devrelerde Fazör ve Admitans Uygulamaları

Sinüzoidal kararlı durumda ($\omega = 2\pi f$) pasif devre elemanlarının empedans ($Z$) ve admitans ($Y = 1/Z$) ifadeleri karmaşık sayılardır:
$$Z_R = R, \qquad Z_L = j\omega L = jX_L, \qquad Z_C = \frac{1}{j\omega C} = -j\frac{1}{\omega C} = -jX_C$$

![AC Lineer Devrelerde Admitans ve Gerilim Fazör Diyagramları (Ek Arşiv)](images/b1_ac_devre_fazorler.svg)

* **Seri R–L devresinde:** Akım $I$ referans ($0^\circ$) alındığında $V_R = IR$ aynı fazdadır, $V_L = j\omega L I$ akımdan $+90^\circ$ ileridedir; toplam gerilim $V = V_R + jV_L$ akımdan $+\theta$ kadar ileridedir.
* **Seri R–C devresinde:** $V_C = -j\frac{I}{\omega C}$ akımdan $-90^\circ$ geridedir; toplam gerilim $V = V_R - jV_C$ akımdan $-\theta$ kadar geridedir.

> **📌 Çözümlü Örnek 1.2: Paralel RLC (Bant Geçiren) Devre Admitansı ve Düğüm Gerilimi**
>
> $R = 300\,\Omega$, $L = 2\text{ mH}$ ve $C = 10\,\mu\text{F}$ elemanları paralel bağlanmıştır. Bu devre $f = 2\text{ kHz}$ frekansında genliği $12\text{ A}$ (fazı $0^\circ$) olan bir akım kaynağı ile beslenmektedir. Devrenin admitansını ($Y$) ve paralel uçlarındaki gerilimin ($V$) genlik ile fazını hesaplayınız.
>
> **Çözüm:**
> 1. Açısal frekans: $\omega = 2\pi f = 2\pi (2 \times 10^3) = 4000\pi\text{ rad/s} \approx 12\,566{,}37\text{ rad/s}$.
> 2. Paralel kollardaki admitansların toplamı:
>    $$Y = \frac{1}{R} + j\omega C - j\frac{1}{\omega L}$$
>    $$Y = \frac{1}{300} + j(4000\pi \times 10 \times 10^{-6}) - j\left(\frac{1}{4000\pi \times 2 \times 10^{-3}}\right)$$
>    $$Y \approx 0{,}003333 + j0{,}12566 - j0{,}03979 = 0{,}003333 + j0{,}08587\text{ S}$$
> 3. Kutupsal dönüşüm:
>    $$|Y| = \sqrt{0{,}003333^2 + 0{,}08587^2} \approx 0{,}086\text{ S}, \qquad \theta_Y = \tan^{-1}\!\left(\frac{0{,}08587}{0{,}003333}\right) \approx 87{,}78^\circ \approx 88^\circ$$
>    $$Y = 0{,}086\angle 88^\circ\text{ S}$$
> 4. Düğüm gerilimi ($V = Z \cdot I = I / Y$):
>    $$V = \frac{12\angle 0^\circ}{0{,}086\angle 88^\circ} \approx 139{,}6\angle -88^\circ\text{ V}$$
>    **Sonuç:** Gerilimin genliği **$139{,}6\text{ V}$**, fazı **$-88^\circ$**'dir.

> **📌 Çözümlü Örnek 1.3: Üç Kollu Paralel AC Devrede Toplam Akım**
>
> $240\text{ V}$, $50\text{ Hz}$'lik AC kaynak uçlarına üç paralel kol bağlanmıştır:
> * 1. Kol: $R_1 = 4\,\Omega$ ile seri $X_L = 3\,\Omega$
> * 2. Kol: $R_2 = 10\,\Omega$
> * 3. Kol: $R_3 = 12\,\Omega$ ile seri $X_C = 5\,\Omega$
>
> İlgili $L$ ve $C$ değerlerini bularak toplam kaynak akımını ($I_T$) kutupsal formda ifade ediniz.
>
> **Çözüm:**
> 1. Endüktans ve kapasitans değerleri ($f = 50\text{ Hz} \implies \omega = 100\pi\text{ rad/s}$):
>    $$L = \frac{X_L}{2\pi f} = \frac{3}{100\pi} \approx 9{,}55\text{ mH}, \qquad C = \frac{1}{2\pi f X_C} = \frac{1}{100\pi \times 5} \approx 636{,}62\,\mu\text{F}$$
> 2. Kol empedansları ve toplam admitans:
>    $$Z_1 = 4 + j3\,\Omega, \qquad Z_2 = 10\,\Omega, \qquad Z_3 = 12 - j5\,\Omega$$
>    $$Y_T = \frac{1}{4 + j3} + \frac{1}{10} + \frac{1}{12 - j5} = \left(\frac{4 - j3}{25}\right) + 0{,}1 + \left(\frac{12 + j5}{169}\right)$$
>    $$Y_T = (0{,}16 - j0{,}12) + 0{,}10 + (0{,}0710 + j0{,}0296) = 0{,}3310 - j0{,}0904\text{ S}$$
> 3. Toplam akım ($I_T = E \cdot Y_T$, kaynak $E = 240\angle 0^\circ\text{ V}$):
>    $$Y_T = 0{,}3431\angle -15{,}28^\circ\text{ S} \implies I_T = 240\angle 0^\circ \times 0{,}3431\angle -15{,}28^\circ \approx 82{,}32\angle -15{,}28^\circ\text{ A}$$

---

### 1.4. De Moivre Teoremi: Üs Alma ve n. Dereceden Kök Bulma

Kutupsal biçimdeki bir karmaşık sayının herhangi bir $n$ (pozitif, negatif veya kesirli) kuvveti **De Moivre Teoremi** ile hesaplanır:
$$[r\angle\theta]^n = r^n\angle(n\theta) \qquad \Longleftrightarrow \qquad [r(\cos\theta + j\sin\theta)]^n = r^n[\cos(n\theta) + j\sin(n\theta)]$$

* **Kök Bulma Kuralı:** Karmaşık bir sayının $n$'inci dereceden kökü alınırken ($z^{1/n}$), açının periyodikliği ($2\pi$ / $360^\circ$) kullanılarak farklı $k = 0, 1, \dots, n-1$ değerleri için tam **$n$ adet ayrı kök** elde edilir:
  $$w_k = r^{1/n}\angle\left(\frac{\theta + 360^\circ k}{n}\right), \qquad k = 0, 1, \dots, n-1$$

![De Moivre Teoremi: Bölge Açısı Düzeltmesi ve Karmaşık Köklerin Simetrisi (Ek Arşiv)](images/b1_demoivre_kokler.svg)

> **📌 Çözümlü Örnek 1.4: De Moivre Teoremi ile Üs Alma ve Bölge Kontrolü**
>
> $(-2 + j3)^6$ işleminin sonucunu kutupsal formda bulunuz.
>
> **Çözüm:**
> 1. Modül: $r = \sqrt{(-2)^2 + 3^2} = \sqrt{13}$.
> 2. Açı ve bölge kontrolü: Hesap makinesi $\tan^{-1}(3 / (-2)) = -56{,}31^\circ$ verir; ancak $x = -2 < 0$ ve $y = +3 > 0$ olduğundan sayı **2. bölgededir**. Bu nedenle gerçek açı:
>    $$\theta = 180^\circ - 56{,}31^\circ = 123{,}69^\circ \implies -2 + j3 = \sqrt{13}\angle 123{,}69^\circ$$
> 3. De Moivre uygulaması ($n = 6$):
>    $$(-2 + j3)^6 = (\sqrt{13})^6\angle(6 \times 123{,}69^\circ) = 13^3\angle 742{,}14^\circ = 2197\angle 742{,}14^\circ$$
> 4. Esas açı ($742{,}14^\circ - 2 \times 360^\circ = 22{,}14^\circ$):
>    $$(-2 + j3)^6 = 2197\angle 22{,}14^\circ$$

> **📌 Çözümlü Örnek 1.5: Karmaşık Sayının İki Karekökünü Bulma**
>
> $(5 + j12)$ sayısının sahip olduğu iki karekökü hem kutupsal hem kartezyen formda bulunuz.
>
> **Çözüm:**
> 1. Kutupsala çevirme (1. bölge):
>    $$r = \sqrt{5^2 + 12^2} = 13, \qquad \theta = \tan^{-1}\!\left(\frac{12}{5}\right) = 67{,}38^\circ$$
>    İki temsil: $13\angle 67{,}38^\circ$ ve $13\angle(67{,}38^\circ + 360^\circ) = 13\angle 427{,}38^\circ$.
> 2. **1. Karekök ($k = 0$):**
>    $$w_0 = \sqrt{13}\angle\left(\frac{67{,}38^\circ}{2}\right) = 3{,}61\angle 33{,}69^\circ = 3{,}61(\cos 33{,}69^\circ + j\sin 33{,}69^\circ) = 3 + j2$$
> 3. **2. Karekök ($k = 1$):**
>    $$w_1 = \sqrt{13}\angle\left(\frac{427{,}38^\circ}{2}\right) = 3{,}61\angle 213{,}69^\circ = 3{,}61(\cos 213{,}69^\circ + j\sin 213{,}69^\circ) = -3 - j2$$

<!-- LMS_EXTRA_END: Bölüm 1 — Karmaşık Sayılar, Fazör Gösterimi ve AC Devre Uygulamaları (Ek Arşiv) -->

---

## Bölüm 2: Matrisler, Determinantlar ve Ters Matris

<!-- LMS_EXTRA_START: Bölüm 2.1 — Lineer Sistemler ve Matris Toplama/Çıkarma (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Bu alt bölüm (2.1) temel LMS notlarında özet geçilip doğrudan çarpıma geçildiği için **ek ders arşivinden** giriş amacıyla derlenmiştir.

### 2.1. Lineer Sistemlerin Matris Gösterimi ve Temel İşlemler

Elektrik devre analizinde çevre akımları veya düğüm gerilimleri yöntemleri çok sayıda lineer denklem üretir. Lineer eşitliklerin katsayıları matris formatında yazılarak sistematik biçimde çözülebilir:
$$\begin{cases} x + 2y = 3 \\ 4x - 5y = 6 \end{cases} \quad \Longleftrightarrow \quad \begin{bmatrix} 1 & 2 \\ 4 & -5 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$$

* **Boyut ($m \times n$):** $m$ satır ve $n$ sütundan oluşan dikdörtgensel sayı tablosudur. Örneğin $2$ satır ve $3$ sütunlu bir matris $2 \times 3$'lük matristir.
* **Toplama ve Çıkarma:** Aynı boyuttaki iki matrisin karşılıklı elemanları toplanır veya çıkarılır:
  $$\begin{pmatrix} 2 & -1 \\ -7 & 4 \end{pmatrix} + \begin{pmatrix} -3 & 0 \\ 7 & -4 \end{pmatrix} = \begin{pmatrix} -1 & -1 \\ 0 & 0 \end{pmatrix}, \qquad \begin{pmatrix} -3 & 0 \\ 7 & -4 \end{pmatrix} - \begin{pmatrix} 2 & -1 \\ -7 & 4 \end{pmatrix} = \begin{pmatrix} -5 & 1 \\ 14 & -8 \end{pmatrix}$$

<!-- LMS_EXTRA_END: Bölüm 2.1 — Lineer Sistemler ve Matris Toplama/Çıkarma (Ek Arşiv) -->

### 2.2. Farklı Boyutlardaki Matrislerin Çarpımı

Bir $m \times n$ boyutlu $\mathbf{A} = [a_{jk}]$ matrisi ile $r \times p$ boyutlu $\mathbf{B} = [b_{jk}]$ matrisinin $\mathbf{C} = \mathbf{AB}$ çarpımı **ancak ve ancak $r = n$ ise** tanımlıdır; yani birinci matrisin **sütun sayısı ($n$)**, ikinci matrisin **satır sayısına ($r$)** eşit olmalıdır. Sonuç matrisi $\mathbf{C} = [c_{jk}]$, **$m \times p$** boyutludur ve elemanları şu formülle hesaplanır:

$$c_{jk} = \sum_{l=1}^{n} a_{jl}\,b_{lk} = a_{j1}b_{1k} + a_{j2}b_{2k} + \cdots + a_{jn}b_{nk} \qquad (j = 1, \dots, m; \quad k = 1, \dots, p)$$

$$\underbrace{\mathbf{A}}_{[m \times n]} \;\cdot\; \underbrace{\mathbf{B}}_{[n \times p]} \;=\; \underbrace{\mathbf{C}}_{[m \times p]}$$

> **📌 Çözümlü Örnek 2.1 (LMS): $3 \times 3$ ve $3 \times 4$ Matrislerin Çarpımı**
>
> $$\mathbf{AB} = \begin{bmatrix} 3 & 5 & -1 \\ 4 & 0 & 2 \\ -6 & -3 & 2 \end{bmatrix}_{3\times 3} \begin{bmatrix} 2 & -2 & 3 & 1 \\ 5 & 0 & 7 & 8 \\ 9 & -4 & 1 & 1 \end{bmatrix}_{3\times 4} = \begin{bmatrix} 22 & -2 & 43 & 42 \\ 26 & -16 & 14 & 6 \\ -9 & 4 & -37 & -28 \end{bmatrix}_{3\times 4}$$
>
> **Örnek Eleman Hesabı ($c_{23}$):** $\mathbf{A}$'nın 2. satırı $[4 \;\; 0 \;\; 2]$ ile $\mathbf{B}$'nin 3. sütunu $[3 \;\; 7 \;\; 1]^T$ skaler çarpılır:
> $$c_{23} = (4 \cdot 3) + (0 \cdot 7) + (2 \cdot 1) = 12 + 0 + 2 = 14$$

<!-- LMS_EXTRA_START: Bölüm 2.2b, 2.3 ve 2.4 — Çarpım Örnekleri, Matris Türleri, Determinant ve Ters Matris (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Matris çarpımında değişme özelliğinin geçersizliği, özel matris türleri, determinant/minör/kofaktör hesapları ve ters matris örnekleri **ek ders arşivinden** derlenmiştir.

> **📌 Çözümlü Örnek 2.2: Matris Çarpımında Değişme Özelliğinin Olmaması ($AB \neq BA$)**
>
> Cebirdeki $a \cdot b = b \cdot a$ eşitliği matrislerde genel olarak geçerli **değildir**. $A = \begin{pmatrix} 2 & 3 \\ 1 & 0 \end{pmatrix}$ ve $B = \begin{pmatrix} 2 & 3 \\ 0 & 1 \end{pmatrix}$ için:
> $$A \cdot B = \begin{pmatrix} 2\cdot 2 + 3\cdot 0 & 2\cdot 3 + 3\cdot 1 \\ 1\cdot 2 + 0\cdot 0 & 1\cdot 3 + 0\cdot 1 \end{pmatrix} = \begin{pmatrix} 4 & 9 \\ 2 & 3 \end{pmatrix}, \qquad B \cdot A = \begin{pmatrix} 2\cdot 2 + 3\cdot 1 & 2\cdot 3 + 3\cdot 0 \\ 0\cdot 2 + 1\cdot 1 & 0\cdot 3 + 1\cdot 0 \end{pmatrix} = \begin{pmatrix} 7 & 6 \\ 1 & 0 \end{pmatrix}$$
> Görüldüğü üzere $AB \neq BA$'dır. Ayrıca $3\times 3$ bir matrisin $3\times 1$ sütun vektörle çarpımına örnek:
> $$\begin{pmatrix} 3 & 4 & 0 \\ -2 & 6 & -3 \\ 7 & -4 & 1 \end{pmatrix} \begin{pmatrix} 2 \\ 5 \\ -1 \end{pmatrix} = \begin{pmatrix} 6 + 20 + 0 \\ -4 + 30 + 3 \\ 14 - 20 - 1 \end{pmatrix} = \begin{pmatrix} 26 \\ 29 \\ -7 \end{pmatrix}$$

---

### 2.3. Özel Matris Türleri ve Matris İşlemleri

| Matris Türü / İşlemi | Tanım ve Özellik | Eleman Bağıntısı | Örnek |
| :--- | :--- | :--- | :--- |
| **Birim Matris ($I$)** | Ana köşegeni $1$, diğer elemanları $0$ olan kare matris ($AI = IA = A$) | $\delta_{mn}$ | $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| **Transpoz Matris ($A^T$)** | Satırlar ile sütunların yer değiştirmesi ($(AB)^T = B^T A^T$) | $(A^T)_{mn} = A_{nm}$ | $\begin{bmatrix} 1 & 2+3j \\ e^{j\theta} & j \end{bmatrix}^T = \begin{bmatrix} 1 & e^{j\theta} \\ 2+3j & j \end{bmatrix}$ |
| **Simetrik Matris ($S$)** | Kendi transpozuna eşit kare matris ($S^T = S$) | $S_{mn} = S_{nm}$ | $\begin{bmatrix} 3 & 2j \\ 2j & 1 \end{bmatrix}$ |
| **Antisimetrik Matris** | Transpozu eksilisine eşit ($A^T = -A$, köşegen sıfır) | $A_{mn} = -A_{nm}$ | $\begin{bmatrix} 0 & 3+2j \\ -3-2j & 0 \end{bmatrix}$ |
| **Kompleks Eşlenik ($A^*$)** | Her elemanın kompleks eşleniği alınır ($(A^*)^* = A$) | $(A^*)_{mn} = A_{mn}^*$ | $\begin{bmatrix} 1 & 2-3j \\ e^{-j\theta} & -j \end{bmatrix}$ |
| **Hermitik Matris ($H$)** | Hermitik eşleniği ($H^\dagger = (H^T)^*$) kendisine eşit ($H^\dagger = H$) | $H_{mn} = H_{nm}^*$ | $\begin{bmatrix} 3 & 7+j2 \\ 7-j2 & -2 \end{bmatrix}$ |
| **Ortogonal Matris ($R$)** | Transpozu tersine eşit ($R^T = R^{-1} \iff R^T R = I$) | $\sum_k R_{mk} R_{nk} = \delta_{mn}$ | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ |

---

### 2.4. Determinant, Minör, Kofaktör ve Ters Matris

* **$2 \times 2$ Determinant:**
  $$\det A = \begin{vmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{vmatrix} = A_{11}A_{22} - A_{21}A_{12}$$
* **Minör ve Kofaktör (Eşçarpan):** $3 \times 3$ boyutlu $A = [a_{mn}]$ matrisinde $a_{mn}$ elemanının bulunduğu $m$'inci satır ve $n$'inci sütun silinerek elde edilen $2 \times 2$ alt matrisin determinantına **minör** ($M_{mn}$); işaretlenmiş hâline ise **kofaktör** denir:
  $$C_{mn} = (-1)^{m+n} M_{mn}, \qquad \text{İşaret Matrisi: } \begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$$
* **$3 \times 3$ Determinant Açılımı:** Herhangi bir satır veya sütun (sıfırı bol olanı seçmek işlem tasarrufu sağlar!) boyunca kofaktör açılımı yapılır:
  $$\det A = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13} = a_{11}M_{11} - a_{21}M_{21} + a_{31}M_{31}$$
* **Ters (İnvers) Matris ($A^{-1}$):** $A^{-1} \cdot A = I$ eşitliğini sağlayan matristir. $\det A = 0$ ise matrisin tersi **yoktur** (tekil matris). Tersi varsa $\det(A^{-1}) = \frac{1}{\det A}$'dır ve $A^{-1}$ eleman bazında doğrudan şu formülle veya 5 adımlı algoritmayla bulunur:
  $$(A^{-1})_{mn} = (-1)^{m+n} \frac{M_{nm}}{\det A} \qquad (\text{dikkat: indisler } nm \text{ şeklinde transpozedir!})$$
  1. Tüm $M_{mn}$ minörlerini hesapla ve minör matrisini oluştur.
  2. İşaret matrisini ($+,-,+; \dots$) uygula.
  3. Elde edilen kofaktör matrisinin **transpozunu** (ek/adjugate matrisini) al.
  4. $\det A$ değerini hesapla.
  5. Transpoze edilmiş kofaktör matrisini $\frac{1}{\det A}$ ile çarp.

> **📌 Çözümlü Örnek 2.3: $3 \times 3$ Gerçel Matrisin Tersini Bulma ve Doğrulama**
>
> $A = \begin{bmatrix} 4 & 0 & -4 \\ 3 & 4 & 2 \\ -1 & -1 & 1 \end{bmatrix}$ matrisinin tersini bulunuz ve $A \cdot A^{-1} = I$ eşitliğini doğrulayınız.
>
> **Çözüm:**
> 1. **Determinant (1. satır açılımı):**
>    $$\det A = 4\begin{vmatrix} 4 & 2 \\ -1 & 1 \end{vmatrix} - 0\begin{vmatrix} 3 & 2 \\ -1 & 1 \end{vmatrix} + (-4)\begin{vmatrix} 3 & 4 \\ -1 & -1 \end{vmatrix} = 4(4+2) - 4(-3+4) = 24 - 4 = 20$$
> 2. **Minörler ($M_{mn}$):**
>    $M_{11} = 6$, $M_{12} = 5$, $M_{13} = 1$; $\quad M_{21} = -4$, $M_{22} = 0$, $M_{23} = -4$; $\quad M_{31} = 16$, $M_{32} = 20$, $M_{33} = 16$.
> 3. **İşaretli Kofaktör Matrisi ve Transpozu:**
>    $$C = \begin{bmatrix} 6 & -5 & 1 \\ 4 & 0 & 4 \\ 16 & -20 & 16 \end{bmatrix} \implies C^T = \begin{bmatrix} 6 & 4 & 16 \\ -5 & 0 & -20 \\ 1 & 4 & 16 \end{bmatrix}$$
> 4. **Ters Matris:**
>    $$A^{-1} = \frac{1}{20}\begin{bmatrix} 6 & 4 & 16 \\ -5 & 0 & -20 \\ 1 & 4 & 16 \end{bmatrix} = \begin{bmatrix} 0{,}3 & 0{,}2 & 0{,}8 \\ -0{,}25 & 0 & -1 \\ 0{,}05 & 0{,}2 & 0{,}8 \end{bmatrix}$$
> 5. **Doğrulama ($A \cdot A^{-1}$):** 1. satır $\times$ sütunlar: $4(0{,}3)+0(-0{,}25)-4(0{,}05) = 1$, $4(0{,}2)+0-4(0{,}2) = 0$, $4(0{,}8)+0-4(0{,}8) = 0$. Diğer satırlar da benzer şekilde $I_3$ birim matrisini verir.

> **📌 Çözümlü Örnek 2.4: Diğer Önemli $3 \times 3$ Ters Matris Örnekleri**
>
> * **Örnek A:** $A_1 = \begin{bmatrix} 1 & 2 & 4 \\ -1 & 0 & 3 \\ 3 & 1 & -2 \end{bmatrix} \implies \det A_1 = 7$, minör matrisi $M = \begin{bmatrix} -3 & -7 & -1 \\ -8 & -14 & -5 \\ 6 & 7 & 2 \end{bmatrix} \implies A_1^{-1} = \frac{1}{7}\begin{bmatrix} -3 & 8 & 6 \\ 7 & -14 & -7 \\ -1 & 5 & 2 \end{bmatrix}$.
> * **Örnek B:** $A_2 = \begin{bmatrix} 1 & 5 & -2 \\ 3 & -1 & 4 \\ -3 & 6 & -7 \end{bmatrix} \implies \det A_2 = -2$, $C^T = \begin{bmatrix} -17 & 23 & 18 \\ 9 & -13 & -10 \\ 15 & -21 & -16 \end{bmatrix} \implies A_2^{-1} = \begin{bmatrix} 17/2 & -23/2 & -9 \\ -9/2 & 13/2 & 5 \\ -15/2 & 21/2 & 8 \end{bmatrix}$.
> * **Örnek C:** $A_3 = \begin{bmatrix} -1 & 2 & 3 \\ 6 & -1 & 2 \\ 4 & 0 & -1 \end{bmatrix} \implies \det A_3 = 39$, $M_{22} = (-1)(-1)-12 = -11 \implies A_3^{-1} = \frac{1}{39}\begin{bmatrix} 1 & 2 & 7 \\ 14 & -11 & 20 \\ 4 & 8 & -11 \end{bmatrix}$.

> **📌 Çözümlü Örnek 2.5: Kompleks Elemanlı $3 \times 3$ Determinantın Kutupsal Formda Hesabı**
>
> $$A = \begin{bmatrix} j2 & 1+j & 3 \\ 1-j & 1 & j \\ 0 & j4 & 5 \end{bmatrix}$$
> matrisinin determinantını kutupsal formda hesaplayınız.
>
> **Çözüm (1. sütundaki sıfırdan yararlanarak 1. sütuna göre açılım):**
> $$\det A = j2\begin{vmatrix} 1 & j \\ j4 & 5 \end{vmatrix} - (1-j)\begin{vmatrix} 1+j & 3 \\ j4 & 5 \end{vmatrix} + 0$$
> $$= j2(5 - j^2 4) - (1-j)(5 + j5 - j12) = j2(9) - (1-j)(5 - j7)$$
> $$= j18 - (5 - j7 - j5 + j^2 7) = j18 - (-2 - j12) = 2 + j30$$
> **Kutupsal Form:**
> $$|\det A| = \sqrt{2^2 + 30^2} = \sqrt{904} \approx 30{,}07, \qquad \theta = \tan^{-1}\!\left(\frac{30}{2}\right) \approx 86{,}19^\circ \implies \det A = 30{,}07\angle 86{,}19^\circ$$

> **📌 Çözümlü Örnek 2.6: Ters Matris ile Üç Bilinmeyenli Lineer Sistem Çözümü**
>
> $\begin{cases} 3x + 4y + 2z = 4 \\ x + 2y + 3z = 6 \\ 2x + 3y + 6z = 1 \end{cases}$ sistemini $V = A^{-1} b$ yöntemiyle çözünüz.
>
> **Çözüm:**
> $A = \begin{bmatrix} 3 & 4 & 2 \\ 1 & 2 & 3 \\ 2 & 3 & 6 \end{bmatrix}$, $\det A = 3(12-9) - 4(6-6) + 2(3-4) = 7$. Minörlerden $A^{-1} = \begin{bmatrix} 3/7 & -18/7 & 8/7 \\ 0 & 2 & -1 \\ -1/7 & -1/7 & 2/7 \end{bmatrix}$ bulunur.
> $$V = \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 3/7 & -18/7 & 8/7 \\ 0 & 2 & -1 \\ -1/7 & -1/7 & 2/7 \end{bmatrix}\begin{bmatrix} 4 \\ 6 \\ 1 \end{bmatrix} = \begin{bmatrix} (12 - 108 + 8)/7 \\ 0 + 12 - 1 \\ (-4 - 6 + 2)/7 \end{bmatrix} = \begin{bmatrix} -88/7 \\ 11 \\ -8/7 \end{bmatrix}$$

<!-- LMS_EXTRA_END: Bölüm 2.2b, 2.3 ve 2.4 — Çarpım Örnekleri, Matris Türleri, Determinant ve Ters Matris (Ek Arşiv) -->

---

## Bölüm 3: İki Boyutlu Matris Dönüşümleri

### 3.1. Koordinat Dönüşümleri ve Temel Dönüşüm Matrisleri

Bilgisayar grafiklerinde (özellikle GUI — *Grafiksel Kullanıcı Arayüzü* pencerelerinde) nesneler bir koordinat kümesiyle ifade edilir ve matrislerle üç temel geometrik dönüşüme tabi tutulur: **Döndürme (Rotasyon)**, **Yansıma (Reflection)** ve **Öteleme (Translation)**. İncelemelerde referans olarak köşeleri $A(0,0)$, $B(1,0)$, $C(1,1)$, $D(0,1)$ olan **birim kare** kullanılır; dönüşüm sonrası noktalar $A', B', C', D'$ (ardışıl dönüşümlerde $A'', A''', \dots$) ile gösterilir.

![Birim Kare Üzerinde İki Boyutlu Matris Dönüşümleri: Döndürme ve Yansıma](images/b3_rotasyon_yansima.svg)

| Dönüşüm Türü | İşlem Kuralı ($p = \begin{bmatrix} x \\ y \end{bmatrix}$) | Matris / Vektör İfadesi | Açıklama |
| :--- | :--- | :--- | :--- |
| **Orijin Etrafında Döndürme ($\theta$)** | $p' = R_{\text{orijin}}(\theta)\,p$ | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ | Nesne saat yönünün tersi (pozitif yönde) $\theta$ döner. |
| **$(Ox, Oy)$ Eksenleri Etrafında Döndürme** | $p' = R_{\text{eksen}}(\theta)\,p$ | $\begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$ | Koordinat eksenleri $+\theta$ döndüğünde yeni koordinatları verir. |
| **$x$-Ekseninde Yansıma** | $p' = M_x\,p$ | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ | $x$ aynı kalır, $y \to -y$ olur. |
| **$y$-Ekseninde Yansıma** | $p' = M_y\,p$ | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ | $y$ aynı kalır, $x \to -x$ olur. |
| **Öteleme ($t = \begin{bmatrix} t_x \\ t_y \end{bmatrix}$)** | $p' = p + t$ | $\begin{bmatrix} x \\ y \end{bmatrix} + \begin{bmatrix} t_x \\ t_y \end{bmatrix}$ | Çarpma değil **vektör toplamı** yapılır; geri almak için $-t$ eklenir. |

> [!WARNING]
> **Dönüşümlerin Sırası Önemlidir:** Matris çarpımı ile vektör toplama değişmeli olmadığından, **önce döndürüp sonra ötelemek** ($P' = R p + t$) ile **önce öteleyip sonra döndürmek** ($P'' = R(p + t) = Rp + Rt$) tamamen farklı konumlar üretir!

---

<!-- LMS_EXTRA_START: Bölüm 3.2 — Çözümlü Döndürme, Öteleme ve Bileşik Dönüşüm Örnekleri (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Aşağıdaki sayısal birim kare döndürme, öteleme ve bileşik dönüşüm örnekleri **ek ders arşivinden** derlenmiştir.

### 3.2. Çözümlü Dönüşüm ve Bileşik Dönüşüm Örnekleri

> **📌 Çözümlü Örnek 3.1: Birim Karenin $30^\circ$ Döndürülmesi ve Ötelenmesi**
>
> * **a) Orijin etrafında $30^\circ$ döndürme:** $\cos 30^\circ = 0{,}866$, $\sin 30^\circ = 0{,}5$ için
>   $$R(30^\circ)\,[A\; B\; C\; D] = \begin{bmatrix} 0{,}866 & -0{,}5 \\ 0{,}5 & 0{,}866 \end{bmatrix}\begin{bmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0{,}866 & 0{,}366 & -0{,}5 \\ 0 & 0{,}5 & 1{,}366 & 0{,}866 \end{bmatrix}$$
>   Sonuç: $A'(0,0)$, $B'(0{,}866;\, 0{,}5)$, $C'(0{,}366;\, 1{,}366)$, $D'(-0{,}5;\, 0{,}866)$.
> * **b) $(Ox, Oy)$ eksenleri etrafında $30^\circ$ döndürme:** $\begin{bmatrix} 0{,}866 & 0{,}5 \\ -0{,}5 & 0{,}866 \end{bmatrix}$ ile çarpılırsa $A'(0,0)$, $B'(0{,}866;\, -0{,}5)$, $C'(1{,}366;\, 0{,}366)$, $D'(0{,}5;\, 0{,}866)$ elde edilir.
> * **c) $(3, 4)^T$ vektörü ile öteleme:** Her köşeye $(3, 4)^T$ eklenerek $A'(3,4)$, $B'(4,4)$, $C'(4,5)$, $D'(3,5)$ bulunur. Orijinale döndürmek için $(-3, -4)^T$ ile öteleme yapılır.

> **📌 Çözümlü Örnek 3.2: Bileşik Dönüşümde Sıra Farkı ($50^\circ$ Döndürme ve $(-1, 2)$ Öteleme)**
>
> $ABCD$ birim karesi için $R(50^\circ) = \begin{bmatrix} 0{,}643 & -0{,}766 \\ 0{,}766 & 0{,}643 \end{bmatrix}$ ve $t = \begin{bmatrix} -1 \\ 2 \end{bmatrix}$ veriliyor.
> * **a) Önce $50^\circ$ döndür, sonra $(-1, 2)$ ötele ($P' = R p + t$):**
>   $$A' = (-1;\, 2), \quad B' = (-0{,}357;\, 2{,}766), \quad C' = (-1{,}123;\, 3{,}409), \quad D' = (-1{,}766;\, 2{,}643)$$
> * **b) Önce $(-1, 2)$ ötele, sonra $50^\circ$ döndür ($P'' = R(p + t)$):**
>   Ötelenmiş köşeler $(-1,2), (0,2), (0,3), (-1,3)$ üzerine $R(50^\circ)$ uygulandığında:
>   $$A'' = (-2{,}175;\, 0{,}520), \quad B'' = (-1{,}532;\, 1{,}286), \quad C'' = (-2{,}298;\, 1{,}929), \quad D'' = (-2{,}941;\, 1{,}163)$$

![Bileşik Dönüşümlerde Sıra Önemi (Ek Arşiv)](images/b3_bilesik_donusum.svg)

<!-- LMS_EXTRA_END: Bölüm 3.2 — Çözümlü Döndürme, Öteleme ve Bileşik Dönüşüm Örnekleri (Ek Arşiv) -->

---

## Bölüm 4: Özdeğerler ve Özvektörler

### 4.1. Fiziksel Anlam, Matematiksel Tanım ve Karakteristik Denklem

Bir $\mathbf{A}$ matrisi uzaydaki çoğu vektörü çarptığında yönünü değiştirir; ancak yalnızca uzunluğunu ölçekleyip **doğrultusunu hiç değiştirmediği** özel $\mathbf{x}$ vektörleri vardır. Fizikte ve mühendislikte **özdeğerler (karakteristik değerler)** bir sistemin doğal frekanslarını, enerji seviyelerini, kararlılık sınırlarını veya gerilme büyüklüklerini; **özvektörler** ise bu özel değerlere karşılık gelen titreşim modlarını, dalga fonksiyonlarını veya asal yönleri temsil eder.

* **Resmi Tanım:** $n \times n$ boyutlu kare $\mathbf{A}$ matrisi, bir $\lambda$ skaleri ve **sıfırdan farklı** ($\mathbf{x} \neq \mathbf{0}$) bir sütun vektörü için:
  $$\mathbf{A}\mathbf{x} = \lambda\mathbf{x} \quad \Longleftrightarrow \quad (\mathbf{A} - \lambda\mathbf{I})\mathbf{x} = \mathbf{0}$$
  eşitliği sağlanıyorsa $\lambda$ bir **özdeğer**, $\mathbf{x}$ ise bu özdeğere karşılık gelen **özvektördür**.
* **Karakteristik Denklem (Özdeğer Problemi):** $(\mathbf{A} - \lambda\mathbf{I})\mathbf{x} = \mathbf{0}$ homojen sisteminin sıfırdan farklı (sonsuz) çözüme sahip olabilmesi için katsayılar matrisinin determinantı sıfır olmalıdır:
  $$|\mathbf{A} - \lambda\mathbf{I}| = \det(\mathbf{A} - \lambda\mathbf{I}) = 0$$
* **Önemli Kurallar:**
  1. Özdeğer $\lambda = 0$ değerini **alabilir** (bu durumda $\mathbf{x}$ vektörü $\mathbf{A}$'nın sıfır uzayında yer alır ve $\det\mathbf{A} = 0$ olduğundan $\mathbf{A}$'nın tersi alınamaz; bir matrisin terslenebilir olması için **tüm özdeğerlerinin sıfırdan farklı** olması gerekir).
  2. Özvektör $\mathbf{x}$ **asla sıfır vektörü ($\mathbf{0}$) olamaz**; elemanlarından en az biri sıfırdan farklı olmalıdır ve bir özvektörün herhangi bir $k \neq 0$ skaler katı da yine özvektördür.
  3. $\det(\mathbf{A} - \lambda\mathbf{I}) = 0$ sağlandığı için $(\mathbf{A}-\lambda\mathbf{I})\mathbf{x}=\mathbf{0}$ denklemlerinden en az biri diğerlerinin lineer birleşimidir; bu yüzden serbest değişkene keyfi sıfır dışı değer verilerek özvektör yazılır.

---

<!-- LMS_EXTRA_START: Bölüm 4.2 — Özdeğer/Özvektör Hesaplama Örnekleri ve Elastik Zar Uygulaması (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** $2\times 2$ ve $3\times 3$ matrislerin özdeğer/özvektör çözümleri ile elastik zar uygulaması **ek ders arşivinden** derlenmiştir.

### 4.2. Çözümlü Özdeğer, Özvektör ve Mühendislik Uygulama Örnekleri

> **📌 Çözümlü Örnek 4.1: $2 \times 2$ Matrisin Özdeğer ve Özvektörleri**
>
> $A = \begin{bmatrix} 3/2 & 1/2 \\ 1/2 & 3/2 \end{bmatrix}$ matrisinin özdeğerlerini ve özvektörlerini bulunuz.
>
> **Çözüm:**
> 1. **Karakteristik denklem:**
>    $$\det(A - \lambda I) = \begin{vmatrix} \frac{3}{2}-\lambda & \frac{1}{2} \\ \frac{1}{2} & \frac{3}{2}-\lambda \end{vmatrix} = \left(\frac{3}{2}-\lambda\right)^2 - \frac{1}{4} = \lambda^2 - 3\lambda + 2 = (\lambda - 2)(\lambda - 1) = 0$$
>    Özdeğerler: $\lambda_1 = 2$, $\lambda_2 = 1$.
> 2. **$\lambda_1 = 2$ için özvektör:** $-\frac{1}{2}x + \frac{1}{2}y = 0 \implies y = x \implies \mathbf{v}_1 = k\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ (örneğin $[1, 1]^T$ veya $[3, 3]^T$).
> 3. **$\lambda_2 = 1$ için özvektör:** $\frac{1}{2}x + \frac{1}{2}y = 0 \implies y = -x \implies \mathbf{v}_2 = k\begin{bmatrix} -1 \\ 1 \end{bmatrix}$ (örneğin $[-1, 1]^T$ veya $[2, -2]^T$).

> **📌 Çözümlü Örnek 4.2: $3 \times 3$ Simetrik Matrisin Özdeğer ve Özvektörleri**
>
> $A = \begin{bmatrix} 2 & 3 & 3 \\ 3 & -1 & 0 \\ 3 & 0 & -1 \end{bmatrix}$ matrisinin özdeğerlerini ve özvektörlerini bulunuz.
>
> **Çözüm:**
> 1. **Karakteristik denklem:**
>    $$\det\begin{vmatrix} 2-\lambda & 3 & 3 \\ 3 & -1-\lambda & 0 \\ 3 & 0 & -1-\lambda \end{vmatrix} = (1+\lambda)(-\lambda^2 + \lambda + 20) = -(1+\lambda)(\lambda+4)(\lambda-5) = 0$$
>    Özdeğerler: $\lambda_1 = -4$, $\lambda_2 = -1$, $\lambda_3 = 5$.
> 2. **Özvektörler:**
>    * $\lambda_1 = -4$: $6x+3y+3z=0,\; 3x+3y=0,\; 3x+3z=0 \implies y = -x,\; z = -x \implies \mathbf{x}_1 = \begin{bmatrix} -1 \\ 1 \\ 1 \end{bmatrix}$.
>    * $\lambda_2 = -1$: $3x+3y+3z=0,\; 3x=0 \implies x = 0,\; y = -z \implies \mathbf{x}_2 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}$.
>    * $\lambda_3 = 5$: $-3x+3y+3z=0,\; 3x-6y=0,\; 3x-6z=0 \implies y = z,\; x = 2y \implies \mathbf{x}_3 = \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}$.

> **📌 Çözümlü Örnek 4.3: $3 \times 3$ Simetrik Olmayan Matrisin Özdeğer ve Özvektörleri**
>
> $A = \begin{bmatrix} 2 & 1 & 1 \\ 2 & 3 & 4 \\ -1 & -1 & -2 \end{bmatrix}$ matrisinin özdeğerlerini ve özvektörlerini hesaplayınız.
>
> **Çözüm:**
> 1. **Karakteristik denklem:** $\det(A - \lambda I) = -(\lambda + 1)(\lambda - 1)(\lambda - 3) = 0 \implies \lambda_1 = -1,\; \lambda_2 = 1,\; \lambda_3 = 3$.
> 2. **Özvektörler ($A\mathbf{x} = \lambda\mathbf{x}$ doğrulamasıyla):**
>    * $\lambda_1 = -1$: $(A+I)\mathbf{x}=\mathbf{0} \implies 3x+y+z=0,\; 2x+4y+4z=0 \implies x=0,\; y=-z \implies \mathbf{x}_1 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}$.
>    * $\lambda_2 = 1$: $(A-I)\mathbf{x}=\mathbf{0} \implies x+y+z=0,\; 2x+2y+4z=0 \implies z=0,\; y=-x \implies \mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}$.
>    * $\lambda_3 = 3$: $(A-3I)\mathbf{x}=\mathbf{0} \implies -x+y+z=0,\; 2x+4z=0 \implies x=-2z,\; y=x-z=-3z$. $z=-1$ seçilirse $\mathbf{x}_3 = \begin{bmatrix} 2 \\ 3 \\ -1 \end{bmatrix}$.

> **📌 Çözümlü Örnek 4.4: Elastik Zar (Membran) Gerilmesinde Temel Yönler Uygulaması**
>
> $x_1$–$x_2$ düzleminde birim çember ($x_1^2 + x_2^2 = 1$) üzerindeki bir elastik zar, $\mathbf{y} = \mathbf{A}\mathbf{x} = \begin{bmatrix} 5 & 3 \\ 3 & 5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$ dönüşümüyle gerilerek elips şeklini almaktadır. Gerilmenin **temel yönlerini** (asal eksenlerini) bulunuz.
>
> **Çözüm:**
> 1. $\det(A - \lambda I) = (5-\lambda)^2 - 9 = \lambda^2 - 10\lambda + 16 = (\lambda - 8)(\lambda - 2) = 0 \implies \lambda_1 = 8,\; \lambda_2 = 2$.
> 2. $\lambda_1 = 8$ için $-3x_1 + 3x_2 = 0 \implies x_2 = x_1 \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$ ($45^\circ$ yönünde 8 kat uzama).
> 3. $\lambda_2 = 2$ için $3x_1 + 3x_2 = 0 \implies x_2 = -x_1 \implies \mathbf{v}_2 = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$ ($135^\circ$ yönünde 2 kat uzama).

![Elastik Zar Gerilmesi: Özdeğer ve Özvektörlerle Temel Yönlerin Bulunması (Ek Arşiv)](images/b4_elastik_zar_ozvektor.svg)

<!-- LMS_EXTRA_END: Bölüm 4.2 — Özdeğer/Özvektör Hesaplama Örnekleri ve Elastik Zar Uygulaması (Ek Arşiv) -->

---

## Bölüm 5: Laplace Dönüşümü ve Temel Özellikleri

### 5.1. Laplace Dönüşümü Tanımı ve LMS Referans Tabloları

**Laplace dönüşümü**, zaman alanındaki ($t \ge 0$) diferansiyel denklemleri ve integro-diferansiyel devre ilişkilerini karmaşık frekans ($s = \sigma + j\omega$) alanındaki **basit cebirsel denklemlere** dönüştüren güçlü bir integral dönüşümdür:

$$F(s) = \mathcal{L}\{f(t)\} = \int_{0^-}^{\infty} f(t)\,e^{-st}\,dt$$

* **Doğrusallık (Lineerlik) Özelliği:** $a, b$ sabit olmak üzere $\mathcal{L}\{a\,f_1(t) + b\,f_2(t)\} = a\,F_1(s) + b\,F_2(s)$ sağlanır.
* **Gösterim Notu:** Aşağıdaki LMS referans tablosunda tüm zaman alanı fonksiyonları $t < 0$ için örtük olarak sıfır kabul edilir (birim basamak fonksiyonu $\gamma(t)$ veya $u(t)$ ile çarpılmıştır; diğer değişkenlerle karışmaması için basamak fonksiyonu tabloda $\gamma(t)$ ile gösterilmiştir).

#### Tablo 5.1: Yaygın Laplace Dönüşüm Çiftleri (LMS Referans)

| Sinyal / Fonksiyon Adı | Zaman Alanı $f(t)$ ($t \ge 0$) | Laplace Alanı $F(s)$ |
| :--- | :--- | :--- |
| **Birim Dürtü (Unit Impulse)** | $\delta(t)$ | $1$ |
| **Birim Basamak (Unit Step)** | $\gamma(t)$ (veya $u(t)$, $1$) | $\dfrac{1}{s}$ |
| **Birim Rampa (Unit Ramp)** | $t$ | $\dfrac{1}{s^2}$ |
| **Parabol / $n$. Kuvvet** | $t^2 \;\big/\; t^n$ | $\dfrac{2}{s^3} \;\Big/\; \dfrac{n!}{s^{n+1}}$ |
| **Üstel (Exponential)** | $e^{-at} \;\big/\; e^{at}$ | $\dfrac{1}{s+a} \;\Big/\; \dfrac{1}{s-a}$ |
| **Asimptotik Üstel** | $\dfrac{1}{a}(1 - e^{-at})$ | $\dfrac{1}{s(s+a)}$ |
| **Çift Üstel (Dual Exponential)** | $\dfrac{1}{b-a}\left(e^{-at} - e^{-bt}\right)$ | $\dfrac{1}{(s+a)(s+b)}$ |
| **Asimptotik Çift Üstel** | $\dfrac{1}{ab}\left[1 + \dfrac{1}{a-b}\left(be^{-at} - ae^{-bt}\right)\right]$ | $\dfrac{1}{s(s+a)(s+b)}$ |
| **Zamanla Çarpılmış Üstel** | $t\,e^{-at} \;\big/\; t^n e^{at}$ | $\dfrac{1}{(s+a)^2} \;\Big/\; \dfrac{n!}{(s-a)^{n+1}}$ |
| **Sinüs ve Kosinüs** | $\sin(\omega_0 t) \;\big/\; \cos(\omega_0 t)$ | $\dfrac{\omega_0}{s^2+\omega_0^2} \;\Big/\; \dfrac{s}{s^2+\omega_0^2}$ |
| **Hiperbolik Sinüs ve Kosinüs** | $\sinh(at) \;\big/\; \cosh(at)$ | $\dfrac{a}{s^2-a^2} \;\Big/\; \dfrac{s}{s^2-a^2}$ |
| **Sönümlenen Sinüs** | $e^{-at}\sin(\omega_d t)$ | $\dfrac{\omega_d}{(s+a)^2 + \omega_d^2}$ |
| **Sönümlenen Kosinüs** | $e^{-at}\cos(\omega_d t)$ | $\dfrac{s+a}{(s+a)^2 + \omega_d^2}$ |
| **Genel Salınımlı Sönüm** | $e^{-at}\left[B\cos(\omega_d t) + \dfrac{C - aB}{\omega_d}\sin(\omega_d t)\right]$ | $\dfrac{Bs + C}{(s+a)^2 + \omega_d^2}$ |
| **2. Derece Eksik Sönümlü Dürtü Tepkisi** | $\dfrac{\omega_0}{\sqrt{1-\zeta^2}}\,e^{-\zeta\omega_0 t}\sin\!\left(\omega_0\sqrt{1-\zeta^2}\,t\right)$ | $\dfrac{\omega_0^2}{s^2 + 2\zeta\omega_0 s + \omega_0^2}$ |
| **2. Derece Eksik Sönümlü Basamak Tepkisi** | $1 - \dfrac{1}{\sqrt{1-\zeta^2}}\,e^{-\zeta\omega_0 t}\sin\!\left(\omega_0\sqrt{1-\zeta^2}\,t + \phi\right),\;\phi=\tan^{-1}\!\left(\dfrac{\sqrt{1-\zeta^2}}{\zeta}\right)$ | $\dfrac{\omega_0^2}{s(s^2 + 2\zeta\omega_0 s + \omega_0^2)}$ |

#### Tablo 5.2: Yaygın Laplace Dönüşüm Özellikleri (LMS Referans)

| Özellik | Zaman Alanı | Laplace Alanı |
| :--- | :--- | :--- |
| **Dönüşüm Tanımı** | $f(t)$ | $\displaystyle\int_{0^-}^{\infty} f(t)e^{-st}\,dt$ |
| **Doğrusallık** | $A f_1(t) + B f_2(t)$ | $A F_1(s) + B F_2(s)$ |
| **Birinci Türev** | $\dfrac{df(t)}{dt}$ | $sF(s) - f(0^-)$ |
| **İkinci Türev** | $\dfrac{d^2 f(t)}{dt^2}$ | $s^2 F(s) - s f(0^-) - \dot{f}(0^-)$ |
| **$n$. Dereceden Türev** | $\dfrac{d^n f(t)}{dt^n}$ | $s^n F(s) - \displaystyle\sum_{i=1}^{n} s^{n-i} f^{(i-1)}(0^-)$ |
| **İntegral** | $\displaystyle\int_{0}^{t} f(\lambda)\,d\lambda$ | $\dfrac{1}{s}F(s)$ |
| **Zamanla Çarpma ($s$-Türevi)** | $t\,f(t)$ | $-\dfrac{dF(s)}{ds}$ |
| **Zaman Gecikmesi** | $f(t-a)\gamma(t-a)$ | $e^{-as}F(s)$ |
| **Karmaşık Kaydırma ($s$-Öteleme)** | $f(t)\,e^{-at}$ (veya $e^{at}f(t)$) | $F(s+a)$ (veya $F(s-a)$) |
| **Ölçekleme** | $f(t/a)$ | $a\,F(as)$ |
| **Konvolüsyon (Evrişim)** | $f_1(t) * f_2(t)$ | $F_1(s)\cdot F_2(s)$ |
| **Başlangıç Değeri Teoremi** *(pay derecesi < payda derecesi ise)* | $\displaystyle\lim_{t\to 0^+} f(t)$ | $\displaystyle\lim_{s\to\infty} s\,F(s)$ |
| **Son Değer Teoremi** *(tüm kutuplar sol yarı düzlemdeyse, $s=0$ dahil basit olabilir)* | $\displaystyle\lim_{t\to\infty} f(t)$ | $\displaystyle\lim_{s\to 0} s\,F(s)$ |

---

<!-- LMS_EXTRA_START: Bölüm 5.2–5.4 — İntegral Türetimleri, Standart Örnekler, Kayma Teoremi, Türevler ve IVT/FVT (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Temel dönüşümlerin integral türetimi, standart/kayma teoremi örnekleri, türevlerin Laplace dönüşümü ile başlangıç ve son değer teoremi örnekleri **ek ders arşivinden** derlenmiştir.

### 5.2. Temel Dönüşümlerin Türetimi ve Standart Örnekler

* **Doğrudan İntegral Türetimleri:**
  * $\mathcal{L}\{1\} = \int_0^\infty e^{-st}\,dt = \left[\frac{e^{-st}}{-s}\right]_0^\infty = \frac{1}{s}$ ($s > 0$).
  * $\mathcal{L}\{e^{at}\} = \int_0^\infty e^{-(s-a)t}\,dt = \frac{1}{s-a}$ ($s > a$).
  * $\mathcal{L}\{\sinh(at)\} = \mathcal{L}\left\{\frac{e^{at}-e^{-at}}{2}\right\} = \frac{1}{2}\left(\frac{1}{s-a} - \frac{1}{s+a}\right) = \frac{a}{s^2 - a^2}$ ($s > |a|$).
  * Kısmi integrasyon ile $\mathcal{L}\{t\} = \frac{1}{s^2}$ ve $\mathcal{L}\{\cos(at)\} = \left[\frac{e^{-st}}{s^2+a^2}(a\sin at - s\cos at)\right]_0^\infty = \frac{s}{s^2+a^2}$ elde edilir.

> **📌 Çözümlü Örnek 5.1: Standart Laplace Dönüşümü Örnekleri (7 Çözüm)**
>
> 1. $\mathcal{L}\left\{1 + 2t - \dfrac{1}{3}t^4\right\} = \dfrac{1}{s} + \dfrac{2}{s^2} - \dfrac{1}{3}\cdot\dfrac{4!}{s^5} = \dfrac{1}{s} + \dfrac{2}{s^2} - \dfrac{8}{s^5}$
> 2. $\mathcal{L}\{5e^{2t} - 3e^{-t}\} = \dfrac{5}{s-2} - \dfrac{3}{s+1} = \dfrac{5(s+1) - 3(s-2)}{(s-2)(s+1)} = \dfrac{2s + 11}{s^2 - s - 2}$
> 3. $\mathcal{L}\{6\sin 3t - 4\cos 5t\} = \dfrac{18}{s^2+9} - \dfrac{4s}{s^2+25} = \dfrac{-4s^3 + 18s^2 - 36s + 450}{s^4 + 34s^2 + 225}$
> 4. **Kare İndirgeme Tekniği:** $\sin^2 t = \frac{1}{2}(1 - \cos 2t)$ kullanılarak:
>    $$\mathcal{L}\{\sin^2 t\} = \frac{1}{2s} - \frac{s}{2(s^2+4)} = \frac{2}{s(s^2+4)}$$
> 5. **Hiperbolik Kare İndirgeme:** $\cosh^2 3x = \frac{1}{2}(1 + \cosh 6x)$ kullanılarak:
>    $$\mathcal{L}\{\cosh^2 3x\} = \frac{1}{2s} + \frac{s}{2(s^2-36)} = \frac{s^2 - 18}{s(s^2 - 36)}$$
> 6. **Faz Kaymalı Sinüs Açılımı:** $\sin(\omega t + \alpha) = \sin(\omega t)\cos\alpha + \cos(\omega t)\sin\alpha$:
>    $$\mathcal{L}\{3\sin(\omega t + \alpha)\} = \frac{3(\omega\cos\alpha + s\sin\alpha)}{s^2 + \omega^2}$$
> 7. **Hiperbolik Sinüs Karesi:** $2\sinh^2(2\theta) = \cosh(4\theta) - 1$ özdeşliğiyle:
>    $$\mathcal{L}\{2\sinh^2(2\theta)\} = \mathcal{L}\{-1 + \cosh 4\theta\} = -\frac{1}{s} + \frac{s}{s^2 - 16} = \frac{16}{s(s^2 - 16)}$$

---

### 5.3. Birinci Kayma Teoremi (s-Öteleme)

Zaman domeninde $e^{at}$ ile çarpma, Laplace domeninde $s$ değişkenini $s - a$ ile kaydırmaya karşılık gelir:
$$\mathcal{L}\{e^{at} f(t)\} = F(s - a) \qquad (a \in \mathbb{R})$$

> **📌 Çözümlü Örnek 5.2: Birinci Kayma Teoremi Uygulamaları**
>
> 1. $\mathcal{L}\{2t^4 e^{3t}\} = 2\cdot\dfrac{4!}{(s-3)^5} = \dfrac{48}{(s-3)^5}$
> 2. $\mathcal{L}\{4e^{3t}\cos 5t\} = \dfrac{4(s-3)}{(s-3)^2 + 25}$
> 3. $\mathcal{L}\{2e^{3t}(4\cos 2t - 5\sin 2t)\} = \dfrac{8(s-3) - 20}{(s-3)^2 + 4} = \dfrac{8s - 44}{s^2 - 6s + 13}$
> 4. $\mathcal{L}\{3e^{-x/2}\sin^2 x\} = \dfrac{3}{2}\mathcal{L}\{e^{-x/2}(1 - \cos 2x)\} = \dfrac{3}{2(s+\frac{1}{2})} - \dfrac{3(s+\frac{1}{2})}{2\big[(s+\frac{1}{2})^2 + 4\big]} = \dfrac{48}{(2s+1)(4s^2 + 4s + 17)}$
> 5. $\mathcal{L}\{5e^{-2t}\cos 3t\} = \dfrac{5(s+2)}{s^2 + 4s + 13}$
> 6. $\mathcal{L}\{3e^{2t}\cosh 4t\} = \dfrac{3(s-2)}{(s-2)^2 - 16} = \dfrac{3(s-2)}{s^2 - 4s - 12}$
> 7. $\mathcal{L}\{3e^{-2t}(\sinh 2t - 2\cosh 2t)\} = \dfrac{6 - 6(s+2)}{(s+2)^2 - 4} = \dfrac{-6(s+1)}{s(s+4)}$

---

### 5.4. Türevlerin Laplace Dönüşümü, Başlangıç ve Son Değer Teoremleri

* **Türev Kuralları:**
  $$\mathcal{L}\{f'(t)\} = s\,\mathcal{L}\{f(t)\} - f(0), \qquad \mathcal{L}\{f''(t)\} = s^2\,\mathcal{L}\{f(t)\} - s\,f(0) - f'(0)$$
  *Bu bağıntılar yalnızca diferansiyel denklem çözmekte değil, temel Laplace dönüşümlerini türetmekte de kullanılabilir:*
  * $f(t) = 2t \implies f'(t) = 2,\; f(0)=0 \implies \mathcal{L}\{2\} = s\,\mathcal{L}\{2t\} - 0 \implies \frac{2}{s} = s\,\mathcal{L}\{2t\} \implies \mathcal{L}\{2t\} = \frac{2}{s^2}$.
  * $f(t) = \cos(at) \implies f(0)=1,\; f'(0)=0,\; f''(t)=-a^2\cos(at) \implies -a^2\mathcal{L}\{\cos at\} = s^2\mathcal{L}\{\cos at\} - s \implies \mathcal{L}\{\cos at\} = \frac{s}{s^2+a^2}$.
* **Başlangıç Değer Teoremi (IVT):** $\displaystyle\lim_{t\to 0} f(t) = \lim_{s\to\infty} \big[s\,F(s)\big]$
* **Son Değer Teoremi (FVT):** $\displaystyle\lim_{t\to\infty} f(t) = \lim_{s\to 0} \big[s\,F(s)\big]$

> **📌 Çözümlü Örnek 5.3: Başlangıç ve Son Değer Teoremleri**
>
> 1. **Gerilim Fonksiyonu İlk Değeri:** $f(t) = 5 + 2\cos 3t$ için $F(s) = \frac{5}{s} + \frac{2s}{s^2+9}$.
>    $$\lim_{s\to\infty}\left[s\left(\frac{5}{s} + \frac{2s}{s^2+9}\right)\right] = \lim_{s\to\infty}\left[5 + \frac{2}{1 + 9/s^2}\right] = 5 + 2 = 7\text{ V} \quad (\text{doğrudan: } f(0) = 5 + 2\cos 0 = 7\text{ V})$$
> 2. **Üstel Sönüm:** $f(t) = 3e^{-4t} \implies \lim_{s\to 0}\left[s\cdot\frac{3}{s+4}\right] = 0$.
> 3. **Parçanın Son Durum Yer Değiştirmesi:** $f(t) = (2 + 3e^{-2t}\sin 4t)\text{ cm}$ için:
>    $$F(s) = \frac{2}{s} + \frac{12}{(s+2)^2 + 16} \implies \lim_{t\to\infty} f(t) = \lim_{s\to 0}\left[2 + \frac{12s}{(s+2)^2+16}\right] = 2\text{ cm}$$

<!-- LMS_EXTRA_END: Bölüm 5.2–5.4 — İntegral Türetimleri, Standart Örnekler, Kayma Teoremi, Türevler ve IVT/FVT (Ek Arşiv) -->

---

## Bölüm 6: Ters Laplace Dönüşümü, Kutup-Sıfır Analizi ve Diferansiyel Denklem Çözümleri

<!-- LMS_EXTRA_START: Bölüm 6 — Ters Laplace, Parçalı Kesirler, Kutuplar/Sıfırlar, ODE ve Sistemler (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Bu bölümün tamamı temel LMS tablolarının devamı niteliğinde olup **ek ders arşivi** ve öğrenci defterlerinden derlenmiştir.

### 6.1. Doğrudan Tablo Okuma ve Tam Kareye Tamamlama

$f(t) = \mathcal{L}^{-1}\{F(s)\}$ ters dönüşümü, verilen $F(s)$ kesrini Tablo 5.1'deki standart kalıplara benzeterek elde edilir. İkinci dereceden paydalarda çarpanlara ayrılma yoksa **tam kareye tamamlama** ($s^2 + bs + c = (s + \frac{b}{2})^2 + (c - \frac{b^2}{4})$) ve payı $(s + \frac{b}{2})$ cinsinden düzenleme uygulanır.

> **📌 Çözümlü Örnek 6.1: Doğrudan ve Tam Kareye Tamamlama ile Ters Laplace (8 Örnek)**
>
> 1. $\mathcal{L}^{-1}\left\{\dfrac{1}{s^2+9}\right\} = \dfrac{1}{3}\mathcal{L}^{-1}\left\{\dfrac{3}{s^2+3^2}\right\} = \dfrac{1}{3}\sin 3t$
> 2. $\mathcal{L}^{-1}\left\{\dfrac{5}{3s-1}\right\} = \dfrac{5}{3}\mathcal{L}^{-1}\left\{\dfrac{1}{s - 1/3}\right\} = \dfrac{5}{3}e^{t/3}$
> 3. $\mathcal{L}^{-1}\left\{\dfrac{3}{s^4}\right\} = \dfrac{1}{2}\mathcal{L}^{-1}\left\{\dfrac{3!}{s^4}\right\} = \dfrac{1}{2}t^3$
> 4. $\mathcal{L}^{-1}\left\{\dfrac{3}{s^2-7}\right\} = \dfrac{3}{\sqrt{7}}\mathcal{L}^{-1}\left\{\dfrac{\sqrt{7}}{s^2-(\sqrt{7})^2}\right\} = \dfrac{3}{\sqrt{7}}\sinh(\sqrt{7}\,t)$
> 5. $\mathcal{L}^{-1}\left\{\dfrac{2(s+1)}{s^2+2s+10}\right\} = \mathcal{L}^{-1}\left\{\dfrac{2(s+1)}{(s+1)^2+3^2}\right\} = 2e^{-t}\cos 3t$
> 6. $\mathcal{L}^{-1}\left\{\dfrac{5}{s^2+2s-3}\right\} = \dfrac{5}{2}\mathcal{L}^{-1}\left\{\dfrac{2}{(s+1)^2-2^2}\right\} = \dfrac{5}{2}e^{-t}\sinh 2t$
> 7. $\mathcal{L}^{-1}\left\{\dfrac{4s-3}{s^2-4s-5}\right\} = \mathcal{L}^{-1}\left\{\dfrac{4(s-2)+5}{(s-2)^2-3^2}\right\} = e^{2t}\left(4\cosh 3t + \dfrac{5}{3}\sinh 3t\right)$
> 8. $\mathcal{L}^{-1}\left\{\dfrac{3s+2}{s^2-8s+25}\right\} = \mathcal{L}^{-1}\left\{\dfrac{3(s-4)+14}{(s-4)^2+3^2}\right\} = e^{4t}\left(3\cos 3t + \dfrac{14}{3}\sin 3t\right)$

---

### 6.2. Parçalı Kesirlere Ayırma Yöntemi

$F(s) = \frac{\phi(s)}{\theta(s)}$ kesinlikle uygun bir rasyonel kesir ($\deg\phi < \deg\theta$) olduğunda, payda $\theta(s)$ çarpanlarına göre basit kesirlere ayrılır:

| Payda Çarpanı | Parçalı Kesir Açılımı | Ters Laplace Karşılığı |
| :--- | :--- | :--- |
| **Basit gerçel kök:** $(s - a)$ | $\dfrac{A}{s - a}$ | $A\,e^{at}$ |
| **$m$. katlı kök:** $(s - a)^m$ | $\dfrac{A_1}{s-a} + \dfrac{A_2}{(s-a)^2} + \cdots + \dfrac{A_m}{(s-a)^m}$ | $e^{at}\left(A_1 + A_2 t + \cdots + \dfrac{A_m t^{m-1}}{(m-1)!}\right)$ |
| **İndirgenemez 2. derece:** $(s+\alpha)^2 + \omega^2$ | $\dfrac{Bs + C}{(s+\alpha)^2 + \omega^2}$ | $e^{-\alpha t}\left(B\cos\omega t + \dfrac{C - \alpha B}{\omega}\sin\omega t\right)$ |

> **📌 Çözümlü Örnek 6.2: Basit, Katlı ve Kompleks Köklerde Parçalı Kesirler**
>
> * **a) Basit Kökler:** $F(s) = \dfrac{4s-5}{s^2-s-2} = \dfrac{A}{s-2} + \dfrac{B}{s+1} \implies 4s-5 = A(s+1) + B(s-2)$.
>   $s=2 \implies 3 = 3A \implies A=1$; $\quad s=-1 \implies -9 = -3B \implies B=3$.
>   $$\mathcal{L}^{-1}\{F(s)\} = e^{2t} + 3e^{-t}$$
> * **b) Katlı Kök:** $F(s) = \dfrac{3s^3+s^2+12s+2}{(s-3)(s+1)^3} = \dfrac{A}{s-3} + \dfrac{B}{s+1} + \dfrac{C}{(s+1)^2} + \dfrac{D}{(s+1)^3}$.
>   $s=3 \implies 128 = 64A \implies A=2$; $\quad s=-1 \implies -12 = -4D \implies D=3$;
>   $s^3$ katsayılarından $3 = A + B \implies B=1$; sabit terimlerden $2 = A - 3B - 3C - 3D \implies C=-4$.
>   $$\mathcal{L}^{-1}\{F(s)\} = 2e^{3t} + e^{-t} - 4t e^{-t} + \frac{3}{2}t^2 e^{-t}$$
> * **c) İndirgenemez İkinci Derece Çarpan:** $F(s) = \dfrac{7s+13}{s(s^2+4s+13)} = \dfrac{A}{s} + \dfrac{Bs+C}{s^2+4s+13}$.
>   $s=0 \implies A=1$; $s^2$ katsayısından $0 = A+B \implies B=-1$; $s$ katsayısından $7 = 4A+C \implies C=3$.
>   $$F(s) = \frac{1}{s} + \frac{-(s+2) + 5}{(s+2)^2 + 3^2} \implies f(t) = 1 - e^{-2t}\cos 3t + \frac{5}{3}e^{-2t}\sin 3t$$
> * **d) Alıştırma Sonuçları:**
>   $$\mathcal{L}^{-1}\left\{\frac{3s^2+16s+15}{(s+3)^3}\right\} = e^{-3t}(3 - 2t - 3t^2), \qquad \mathcal{L}^{-1}\left\{\frac{3+6s+4s^2-2s^3}{s^2(s^2+3)}\right\} = 2 + t - 4\cos(\sqrt{3}\,t) + \sqrt{3}\sin(\sqrt{3}\,t)$$

---

### 6.3. Transfer Fonksiyonu, Kutuplar ve Sıfırlar

Mühendislik problemlerinde sistemin giriş-çıkış ilişkisi $H(s) = \frac{\phi(s)}{\theta(s)}$ ($\deg\phi < \deg\theta$) biçiminde bir **transfer fonksiyonu** ile ifade edilir:

* **Kutuplar (`×`):** Payda polinomu $\theta(s) = 0$'ın kökleridir; $F(s)$'i **sonsuz ($\infty$)** yaparlar ve sistemin zaman yanıtının üstel/salınımlı karakterini (kararlılığını) belirlerler.
* **Sıfırlar (`○`):** Pay polinomu $\phi(s) = 0$'ın kökleridir; $F(s)$'i **sıfır** yaparlar.
* **$s$-Düzlemi (Kutup–Sıfır Haritası):** Reel eksen $\sigma$, sanal eksen $j\omega$ olacak şekilde kutuplar `×`, sıfırlar `○` ile işaretlenir.

![s-Düzleminde Kutup ve Sıfır Haritaları (Ek Arşiv)](images/b6_kutup_sifir_haritasi.svg)

> **📌 Çözümlü Örnek 6.3: Kutupların ve Sıfırların Belirlenmesi**
>
> * **1)** $\dfrac{s-4}{(s+1)(s-2)} \implies$ Basit kutuplar: $s = -1,\; 2$; Sıfır: $s = 4$.
> * **2)** $\dfrac{s+3}{(s+1)^2(2s+5)} \implies$ Çift katlı kutup: $s = -1$; Basit kutup: $s = -\dfrac{5}{2}$; Sıfır: $s = -3$.
> * **3)** $R(s) = \dfrac{400(s+10)}{s(s+25)(s^2+10s+125)}$ için:
>   Sıfır: $s = -10$. Kutuplar: $s = 0$, $s = -25$ ve $s^2+10s+125=0 \implies s = \dfrac{-10 \pm \sqrt{-400}}{2} = -5 \pm j10$.
> * **4)** $F(s) = \dfrac{(s+3)(s-2)}{(s+4)(s^2+2s+2)}$ için:
>   Sıfırlar: $s = -3,\; 2$. Kutuplar: $s = -4$ ve $s = \dfrac{-2 \pm \sqrt{-4}}{2} = -1 \pm j$.

---

### 6.4. Laplace Dönüşümü ile Adi Diferansiyel Denklemlerin (ODE) Çözümü

Laplace yöntemi, sabit katsayılı lineer diferansiyel denklemleri başlangıç koşullarıyla ($y(0), y'(0)$) birlikte doğrudan cebirsel denkleme indirger:

```mermaid
flowchart LR
    A["Adım 1 — ODE ve Başlangıç Koşulları y(0), y'(0)"] --> B["Adım 2 — İki Tarafın Laplace Dönüşümü ℒ{·}"]
    B --> C["Adım 3 — Cebirsel Denklemden Ara Çözüm Y(s) = ℒ{y}"]
    C --> D["Adım 4 — Parçalı Kesirler / Tam Kare Düzenleme"]
    D --> E["Adım 5 — Ters Laplace ℒ⁻¹{Y(s)} ile Tam Çözüm y(t)"]
```

> **📌 Çözümlü Örnek 6.4: İkinci Derece Adi Diferansiyel Denklemler (3 Örnek)**
>
> * **Örnek A (Gerçel Kökler):** $2y'' + 5y' - 3y = 0$, $\;y(0) = 4,\; y'(0) = 9$.
>   Laplace dönüşümü alınırsa:
>   $$2\big[s^2 Y(s) - 4s - 9\big] + 5\big[s Y(s) - 4\big] - 3Y(s) = 0 \implies (2s^2 + 5s - 3)Y(s) = 8s + 38$$
>   $$Y(s) = \frac{8s + 38}{(2s - 1)(s + 3)} = \frac{12}{2s - 1} - \frac{2}{s + 3} = \frac{6}{s - 1/2} - \frac{2}{s + 3} \implies y(x) = 6e^{x/2} - 2e^{-3x}$$
> * **Örnek B (Kompleks Eşlenik Kutuplar):** $y'' + 6y' + 13y = 0$, $\;y(0) = 3,\; y'(0) = 7$.
>   $$\big[s^2 Y - 3s - 7\big] + 6\big[sY - 3\big] + 13Y = 0 \implies Y(s) = \frac{3s + 25}{s^2 + 6s + 13} = \frac{3(s+3) + 16}{(s+3)^2 + 2^2}$$
>   $$y(x) = e^{-3x}\left(3\cos 2x + 8\sin 2x\right)$$
> * **Örnek C (Sabit Zorlamalı):** $y'' - 3y' = 9$, $\;y(0) = 0,\; y'(0) = 0$.
>   $$(s^2 - 3s)Y(s) = \frac{9}{s} \implies Y(s) = \frac{9}{s^2(s-3)} = -\frac{1}{s} - \frac{3}{s^2} + \frac{1}{s-3} \implies y(x) = e^{3x} - 3x - 1$$

---

### 6.5. Laplace Dönüşümü ile Eşzamanlı Diferansiyel Denklem Sistemleri

Kuplajlı endüktörler ($L_1 i_1' + M i_2' + R_1 i_1 = E$, $\;L_2 i_2' + M i_1' + R_2 i_2 = 0$) gibi çok gözlü elektrik devrelerinde birden fazla bilinmeyen fonksiyon aynı anda birbirine bağlı türev denklemleri oluşturur. Her denklemin Laplace dönüşümü alınarak $X(s)$ ve $Y(s)$ için 2 bilinmeyenli cebirsel denklem sistemi çözülür.

> **📌 Çözümlü Örnek 6.5: Eşzamanlı Diferansiyel Denklem Sistemleri (3 Örnek)**
>
> * **Sistem 1:** $\dfrac{dy}{dt} + x = 1$, $\;\dfrac{dx}{dt} - y + 4e^t = 0$, $\;x(0) = 0,\; y(0) = 0$.
>   1. Laplace dönüşümü: $s Y(s) + X(s) = \dfrac{1}{s}$ ve $s X(s) - Y(s) = -\dfrac{4}{s-1}$.
>   2. Yok etme ile ara çözümler:
>      $$X(s) = \frac{-4s^2 + s - 1}{s(s-1)(s^2+1)} = \frac{1}{s} - \frac{2}{s-1} + \frac{s-2}{s^2+1} \implies x(t) = 1 - 2e^t + \cos t - 2\sin t$$
>      $$Y(s) = \frac{s + 3}{(s-1)(s^2+1)} = \frac{2}{s-1} - \frac{2s + 1}{s^2+1} \implies y(t) = 2e^t - 2\cos t - \sin t$$
> * **Sistem 2:** $x'' - x = y$, $\;y'' + y = -x$, $\;x(0) = 2,\; x'(0) = 0,\; y(0) = -1,\; y'(0) = 0$.
>   1. Laplace dönüşümü: $(s^2 - 1)X(s) - Y(s) = 2s$ ve $X(s) + (s^2 + 1)Y(s) = -s$.
>   2. Determinant $\Delta = (s^2-1)(s^2+1) + 1 = s^4$ bulunur. Paylardan:
>      $$X(s) = \frac{2s^3 + s}{s^4} = \frac{2}{s} + \frac{1}{s^3} \implies x(t) = 2 + \frac{1}{2}t^2, \qquad Y(s) = \frac{-(s^3 + s)}{s^4} = -\frac{1}{s} - \frac{1}{s^3} \implies y(t) = -1 - \frac{1}{2}t^2$$
> * **Sistem 3:** $3x' - 5y' + 2x = 6$, $\;2y' - x' - y = -1$, $\;x(0) = 8,\; y(0) = 3$.
>   1. Laplace dönüşümü:
>      $$(3s + 2)X(s) - 5s Y(s) = 3(8) - 5(3) + \frac{6}{s} = 9 + \frac{6}{s}$$
>      $$-s X(s) + (2s - 1)Y(s) = 2(3) - 8 - \frac{1}{s} = -2 - \frac{1}{s}$$
>   2. Sistem matrisi determinantı: $\Delta(s) = (3s+2)(2s-1) - 5s^2 = s^2 + s - 2 = (s-1)(s+2)$.
>   3. Cramer kuralıyla $X(s)$ ve $Y(s)$:
>      $$X(s) = \frac{(9 + 6/s)(2s-1) + 5s(-2 - 1/s)}{(s-1)(s+2)} = \frac{8s^2 - 2s - 6}{s(s-1)(s+2)} = \frac{2(4s+3)}{s(s+2)} = \frac{3}{s} + \frac{5}{s+2}$$
>      $$Y(s) = \frac{(3s+2)(-2 - 1/s) + s(9 + 6/s)}{(s-1)(s+2)} = \frac{3s^2 - s - 2}{s(s-1)(s+2)} = \frac{3s + 2}{s(s+2)} = \frac{1}{s} + \frac{2}{s+2}$$
>   4. Ters Laplace ile tam çözüm:
>      $$x(t) = 3 + 5e^{-2t}, \qquad y(t) = 1 + 2e^{-2t}$$
>   *(Doğrulama: $t=0 \implies x(0)=8,\; y(0)=3$; $\;3x'-5y'+2x = -30e^{-2t}+20e^{-2t}+6+10e^{-2t}=6$ ve $2y'-x'-y = -8e^{-2t}+10e^{-2t}-1-2e^{-2t}=-1$ tamamen sağlanır.)*

<!-- LMS_EXTRA_END: Bölüm 6 — Ters Laplace, Parçalı Kesirler, Kutuplar/Sıfırlar, ODE ve Sistemler (Ek Arşiv) -->

---

## Bölüm 7: Sonsuz Seriler, Kuvvet Serileri, Maclaurin ve Taylor Açılımları

### 7.1. Seri Kavramı, Genel Terim ve Kısmi Toplamlar

Bir kurala bağlı sayı dizisinin terimlerinin toplamına **seri** denir. Terim sayısı sonlu ise **sonlu seri**, sonsuz ise **sonsuz seri** adını alır:
$$u_1 + u_2 + \cdots + u_n + \cdots = \sum_{n=1}^{\infty} u_n$$
Burada $u_n$ serinin **genel terimi**dir. Serinin ilk $n$ teriminin toplamına **$n$'inci kısmi toplam ($s_n$)** denir:
$$s_n = u_1 + u_2 + \cdots + u_n = \sum_{k=1}^{n} u_k$$

* **Yakınsaklık Kriteri:** $\displaystyle\lim_{n\to\infty} s_n = s$ sonlu bir gerçel sayı olarak mevcutsa seri **yakınsaktır** ve $s$ değerine serinin toplamı denir. Limit sonsuza gidiyor veya salınıyorsa seri **ıraksaktır**.

> **📌 Çözümlü Örnek 7.1 (LMS): Genel Terim Bulma ve Kısmi Toplamlarla Yakınsaklık**
>
> * **1. Genel terim:** $\dfrac{3}{1\cdot 2} + \dfrac{4}{2\cdot 3} + \dfrac{5}{3\cdot 4} + \cdots \implies u_n = \dfrac{n+2}{n(n+1)}$ ($n \ge 1$).
> * **2. Genel terim:** $\dfrac{1}{2} + \dfrac{3}{4} + \dfrac{5}{6} + \cdots \implies u_n = \dfrac{2n-1}{2n}$ ($n \ge 1$).
> * **3. Geometrik Seri:** $1 + \dfrac{1}{2} + \dfrac{1}{4} + \cdots + \dfrac{1}{2^n} + \cdots$ için ortak çarpan $r = \dfrac{1}{2}$'dir.
>   $$s_n = \frac{1 - (1/2)^n}{1 - 1/2} = 2 - \frac{2}{2^n} \implies \lim_{n\to\infty} s_n = 2 \quad (\text{yakınsak, toplam } s = 2)$$
> * **4. Doğal Sayılar Toplamı:** $1 + 2 + 3 + \cdots + n + \cdots \implies s_n = \dfrac{n(n+1)}{2} \implies \lim_{n\to\infty} s_n = \infty$ (**ıraksak**).
> * **5. Salınan Seri:** $1 - 1 + 1 - 1 + \cdots \implies n$ çift ise $s_n = 0$, tek ise $s_n = 1$; limit mevcut olmadığından **ıraksaktır**.

---

### 7.2. Pozitif Terimli Seriler ve D'Alembert Oran Kuralı

Her seri için $s_n$ kısmi toplamını kapalı formda bulmak mümkün değildir. Pozitif terimli $\sum u_n$ serileri için **D'Alembert Oran Kuralı** pratik bir test sunar:

$$\lim_{n\to\infty} \frac{u_{n+1}}{u_n} = R \implies \begin{cases} R < 1 & \text{seri yakınsaktır} \\ R > 1 & \text{seri ıraksaktır} \\ R = 1 & \text{karar verilemez (test sonuçsuzdur)} \end{cases}$$

> **📌 Çözümlü Örnek 7.2 (LMS): D'Alembert Oran Kuralı Uygulamaları**
>
> * **1)** $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$ için:
>   $$R = \lim_{n\to\infty} \frac{n+1}{2^{n+1}} \cdot \frac{2^n}{n} = \lim_{n\to\infty} \frac{1}{2}\cdot\frac{n+1}{n} = \frac{1}{2} < 1 \implies \textbf{yakınsaktır.}$$
> * **2)** $1 + \dfrac{1}{10} + \dfrac{1\cdot 2}{10^2} + \dfrac{1\cdot 2\cdot 3}{10^3} + \cdots$ serisinde genel terim $u_n = \dfrac{n!}{10^n}$'dir:
>   $$R = \lim_{n\to\infty} \frac{(n+1)!}{10^{n+1}} \cdot \frac{10^n}{n!} = \lim_{n\to\infty} \frac{n+1}{10} = \infty > 1 \implies \textbf{ıraksaktır.}$$

---

### 7.3. Kuvvet Serileri, Yakınsaklık Yarıçapı ve Aralığı

Değişken $x$'in kuvvetlerini içeren serilere **kuvvet serileri** denir:
$$\sum_{n=0}^{\infty} c_n x^n \qquad \text{veya} \qquad \sum_{n=0}^{\infty} c_n (x - a)^n$$
Mutlak D'Alembert oran kuralı uygulandığında $\displaystyle\lim_{n\to\infty}\left|\frac{u_{n+1}}{u_n}\right| = R|x| < 1 \iff |x| < \frac{1}{R}$ bulunur. $\frac{1}{R}$ sayısına **yakınsaklık yarıçapı**, $\left(-\frac{1}{R}, \frac{1}{R}\right)$ aralığına ise **yakınsaklık aralığı** denir. Uç noktalarda ($x = \pm 1/R$) test $1$ verdiğinden bu noktalar **ayrıca test edilmelidir**.

> **📌 Çözümlü Örnek 7.3 (LMS): Kuvvet Serilerinde Yakınsaklık Aralığı**
>
> * **1)** $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n}$ serisinin yakınsaklık aralığı:
>   $$\lim_{n\to\infty}\left|\frac{x^{n+1}}{n+1}\cdot\frac{n}{x^n}\right| = |x| < 1 \implies -1 < x < 1$$
>   Uç noktalar: $x = 1$ için $1 + \frac{1}{2} + \frac{1}{3} + \cdots$ (harmonik seri, **ıraksak**); $x = -1$ için $-1 + \frac{1}{2} - \frac{1}{3} + \frac{1}{4} - \cdots$ (alterne harmonik seri; Leibniz testine göre **yakınsak**). Dolayısıyla kesin yakınsaklık aralığı $-1 \le x < 1$'dir (açık aralıkta $-1 < x < 1$ garantidir).
> * **2)** $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n (x+1)^n}{2^n \cdot n^2}$ serisinin yakınsaklık aralığı:
>   $$\lim_{n\to\infty}\left|\frac{(x+1)^{n+1}}{2^{n+1}(n+1)^2}\cdot\frac{2^n n^2}{(x+1)^n}\right| = \frac{1}{2}|x+1| < 1 \implies -2 < x+1 < 2$$
>   Uç noktalar: $x+1 = -2$ için $\sum \frac{1}{n^2}$ ($p=2 > 1$, **yakınsak**); $x+1 = 2$ için $\sum \frac{(-1)^n}{n^2}$ (mutlak **yakınsak**).
>   Sonuç: $-2 \le x+1 \le 2 \implies \mathbf{-3 \le x \le 1}$.

---

### 7.4. Maclaurin ve Taylor Serileri

Bir $f(x)$ fonksiyonu ve tüm mertebeden türevleri $x = a$ noktasında tanımlı ve sürekli ise, $f(x)$ fonksiyonu $(x-a)$ kuvvetlerine göre **Taylor Serisine** açılabilir ($a = 0$ özel durumu **Maclaurin Serisidir**):

$$\textbf{Taylor Serisi: } f(x) = f(a) + \frac{x-a}{1!}f'(a) + \frac{(x-a)^2}{2!}f''(a) + \cdots + \frac{(x-a)^n}{n!}f^{(n)}(a) + \cdots$$
$$\textbf{Maclaurin Serisi ($a=0$): } f(x) = f(0) + \frac{x}{1!}f'(0) + \frac{x^2}{2!}f''(0) + \cdots + \frac{x^n}{n!}f^{(n)}(0) + \cdots$$
$$\textbf{Artım Formu ($x = a+h$): } f(a+h) = f(a) + \frac{h}{1!}f'(a) + \frac{h^2}{2!}f''(a) + \cdots$$

| Fonksiyon | Maclaurin / Taylor Açılımı | Geçerlilik Aralığı |
| :--- | :--- | :--- |
| **$e^x$** | $1 + \dfrac{x}{1!} + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots$ ($x=1 \implies e = \sum \frac{1}{n!}$) | Tüm $x \in \mathbb{R}$ |
| **$\sin x$** | $x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots + \dfrac{(-1)^{n-1}x^{2n-1}}{(2n-1)!} + \cdots$ | Tüm $x \in \mathbb{R}$ |
| **$\cos x$** | $1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots + \dfrac{(-1)^n x^{2n}}{(2n)!} + \cdots$ | Tüm $x \in \mathbb{R}$ |
| **$\ln x$ ($x-1$ etrafında)** | $(x-1) - \dfrac{(x-1)^2}{2} + \dfrac{(x-1)^3}{3} - \dfrac{(x-1)^4}{4} + \cdots$ | $0 < x \le 2$ |
| **$e^x$ ($x-2$ etrafında)** | $e^2\left[1 + \dfrac{x-2}{1!} + \dfrac{(x-2)^2}{2!} + \dfrac{(x-2)^3}{3!} + \cdots\right]$ | Tüm $x \in \mathbb{R}$ |

> **📌 Çözümlü Örnek 7.4 (LMS): Taylor Serisi ile Yaklaşık Hesap ($\sin 61^\circ$)**
>
> $\sin 60^\circ = \dfrac{\sqrt{3}}{2}$ bilgisiyle $\sin 61^\circ$ değerini Taylor serisi yardımıyla yaklaşık olarak hesaplayınız.
>
> **Çözüm:** $a = 60^\circ = \frac{\pi}{3}\text{ rad}$ ve $h = 1^\circ = \frac{\pi}{180}\text{ rad}$ alınır ($f(x) = \sin x$):
> * $f(a) = \sin 60^\circ = \frac{\sqrt{3}}{2}$, $\;f'(a) = \cos 60^\circ = \frac{1}{2}$, $\;f''(a) = -\frac{\sqrt{3}}{2}$, $\;f'''(a) = -\frac{1}{2}$.
> $$\sin 61^\circ \approx \frac{\sqrt{3}}{2} + \frac{\pi}{180}\cdot\frac{1}{2} - \frac{1}{2!}\left(\frac{\pi}{180}\right)^2\frac{\sqrt{3}}{2} - \frac{1}{3!}\left(\frac{\pi}{180}\right)^3\frac{1}{2}$$
> $$\approx 0{,}8660 + 0{,}00873 - 0{,}00013 - \cdots \approx \mathbf{0{,}8746}$$

---

## Bölüm 8: Fourier Serileri, Simetri Özellikleri ve Parseval Teoremi

### 8.1. Harmonik Yaklaşım, Periyodik İşaretler ve Tek/Çift Simetri

Taylor ve Maclaurin serileri sürekli ve her mertebeden türevlenebilir fonksiyonlar gerektirirken, **Fourier Serilerinin en büyük mühendislik avantajı** hem **sürekli** hem de ani zıplamalar/kesmeler içeren **süreksiz (parçalı düzgün)** periyodik sinyallere (kare dalga, testere dişi, doğrultulmuş akım/gerilim, akustik dalga) uygulanabilmesidir. Bir karmaşık dalga biçimini temel frekans ve onun tam katlarındaki sinüzoidal bileşenlerin toplamı olarak görmek (tıpkı bir müzik akorundaki tekil notaları ve ses şiddetlerini ayırmak gibi), bir devrenin her harmoniğe nasıl tepki vereceğini öngörmeyi sağlar.

* **Temel Parametreler:** $x(t + T_0) = x(t)$ şartını sağlayan en küçük pozitif $T_0$ **temel periyot**, $f_0 = \frac{1}{T_0}$ ($\text{Hz}$) **temel frekans**, $\omega_0 = \frac{2\pi}{T_0}$ ($\text{rad/s}$) **temel açısal frekans**, $n \cdot f_0$ ise **$n$'inci harmonik**tir.
* **Tek Fonksiyon ($f(-x) = -f(x)$):** Grafiği **orijine göre simetriktir** ($y=x^3,\; y=\sin x$).
* **Çift Fonksiyon ($f(-x) = f(x)$):** Grafiği **$y$-eksenine göre simetriktir** (ayna görüntüsü: $y=x^2,\; y=\cos x$).

![Tek ve Çift Fonksiyonlarda Simetri Özellikleri](images/b8_tek_cift_simetri.svg)

---

### 8.2. Fourier Katsayıları, Genlik-Faz Formu, Dirichlet Yakınsaması ve Gibbs Olayı

Periyodu $2\pi$ olan (veya $2\pi$ genişliğindeki bir aralıkta tanımlanıp dışarıda periyodik tekrarlanan) $f(x)$ fonksiyonunun trigonometrik Fourier serisi:

$$f(x) = a_0 + \sum_{n=1}^{\infty} \big(a_n\cos(nx) + b_n\sin(nx)\big)$$

$$a_0 = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\,dx \quad (\text{DC bileşen / ortalama değer}), \qquad a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(nx)\,dx, \qquad b_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(nx)\,dx$$

> [!NOTE]
> **Gösterim Uyarısı ($a_0$ ve $a_0/2$):** Bazı kaynaklarda seri $a_0 + \sum(\dots)$ yerine $\frac{a_0}{2} + \sum(\dots)$ biçiminde yazılır; bu durumda $a_0 = \frac{1}{\pi}\int f(x)\,dx$ tanımlanır ve iki kat büyür, ancak ilk terim olan **DC ortalama değer her iki gösterimde de birebir aynıdır!** Dersimizde birincil olarak $a_0$ doğrudan ortalama değer olacak şekilde kullanılır; Parseval gibi formüllerde $\frac{a_0}{2}$ notasyonu geçerse ortalamanın karesi olarak tutarlı biçimde uygulanır.

* **Genlik–Faz (Harmonik) Gösterimi:** $a_n\cos(nx) + b_n\sin(nx) = C_n\sin(nx + \alpha_n)$ özdeşliğiyle:
  $$f(x) = a_0 + \sum_{n=1}^{\infty} C_n\sin(nx + \alpha_n), \qquad C_n = \sqrt{a_n^2 + b_n^2}, \qquad \alpha_n = \tan^{-1}\!\left(\frac{a_n}{b_n}\right)$$
  (Alternatif kosinüs fazında $C_n\cos(nx + \phi_n)$ olarak yazılırsa $\phi_n = -\tan^{-1}(b_n / a_n)$ olur.)
* **Dirichlet Yakınsama Özelliği:** Parçalı düzgün bir sinyalin Fourier serisi; süreklilik noktalarında $f(x)$ değerine, **sıçrama (süreksizlik) noktalarında ise sağ ve sol limitlerin aritmetik ortalamasına** yakınsar:
  $$S(x_0) = \frac{f(x_0^-) + f(x_0^+)}{2}$$
  Fonksiyonun tekil süreksizlik noktalarındaki değerini değiştirmek integralleri ve Fourier katsayılarını değiştirmez.
* **Gibbs Olayı:** Süreksizlik sıçramalarının hemen yanında kısmi toplam $S_N(x)$ eğrisinde bir **taşma (overshoot)** oluşur. Terim sayısı $N$ arttıkça bu taşma süreksizlik noktasına doğru sıkışır ancak kaybolmaz; çok büyük $N$ değerlerinde bile bir taraftaki tepe taşması, **toplam sıçrama yüksekliğinin yaklaşık %9'u** kadar kalır.

![Kare Dalga Fourier Kısmi Toplamları ve Gibbs Olayı](images/b8_kare_dalga_gibbs.svg)

---

### 8.3. Temel 2π Periyotlu Çözümlü Örnekler ve Önemli Trigonometrik İpuçları

İntegrallerde sık kullanılan tam sayı $n$ değerleri: $\sin(n\pi) = 0$, $\;\cos(n\pi) = (-1)^n$, $\;\cos(2n\pi) = 1$.

> **📌 Çözümlü Örnek 8.1 (LMS): İki Seviyeli Kare Dalga ve Nokta Nokta Toplam**
>
> $f(x) = \begin{cases} -k, & -\pi < x < 0 \\ +k, & 0 < x < \pi \end{cases}$ ($2\pi$ periyotlu) fonksiyonunu Fourier serisine açınız ($k = 1$ ve $k = \pi$ durumlarını inceleyiniz).
>
> **Çözüm:**
> 1. Tek fonksiyon simetrisinden $a_0 = 0$ ve $a_n = 0$'dır.
> 2. $b_n = \frac{2}{\pi}\int_0^\pi k\sin(nx)\,dx = \frac{2k}{n\pi}[1 - (-1)^n]$. Çift $n$ için $b_n = 0$, tek $n$ için $b_n = \frac{4k}{n\pi}$:
>    $$f(x) = \frac{4k}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$$
> 3. $k = 1$ için $f(x) = \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$ olur (süreksizlik noktaları $x = m\pi$'de seri $0$'a yakınsar).
> 4. $k = \pi$ için ilk üç terim toplamı $S_3(x) = 4\sin x + \frac{4}{3}\sin 3x + \frac{4}{5}\sin 5x$ olup $x = \pi/2$'de:
>    $$S_3\!\left(\frac{\pi}{2}\right) = 4(1) + \frac{4}{3}(-1) + \frac{4}{5}(1) = \frac{52}{15} \approx 3{,}4667$$

![Fourier Serisi Uygulamalarında Tipik Periyodik Dalga Şekilleri](images/b8_dalga_sekilleri_fs.svg)

> **📌 Çözümlü Örnek 8.2 (LMS): Parçalı Rampa Fonksiyonu, Harmonik Fazı ve Sayısal Seri Toplamı**
>
> $2\pi$ periyotlu $f(x) = \begin{cases} x, & 0 < x < \pi \\ 0, & \pi < x < 2\pi \end{cases}$ fonksiyonu için:
> (a) Fourier serisini bulunuz, (b) $x = \pi$ noktasındaki seri toplamını belirleyiniz, (c) 3. harmoniğin genlik ve faz açısını bulunuz, (d) $x = 0$ yazarak $\frac{\pi^2}{8}$ toplamını elde ediniz.
>
> **Çözüm ($[0, 2\pi]$ aralığı seçilerek):**
> * **a)**
>   $$a_0 = \frac{1}{2\pi}\int_0^\pi x\,dx = \frac{\pi}{4}$$
>   $$a_n = \frac{1}{\pi}\int_0^\pi x\cos(nx)\,dx = \frac{1}{\pi}\left[\frac{x\sin(nx)}{n} + \frac{\cos(nx)}{n^2}\right]_0^\pi = \frac{\cos(n\pi) - 1}{n^2\pi} \implies a_{\text{çift}} = 0,\quad a_{\text{tek}} = -\frac{2}{\pi n^2}$$
>   $$b_n = \frac{1}{\pi}\int_0^\pi x\sin(nx)\,dx = \frac{1}{\pi}\left[-\frac{x\cos(nx)}{n} + \frac{\sin(nx)}{n^2}\right]_0^\pi = -\frac{\cos(n\pi)}{n} = \frac{(-1)^{n+1}}{n}$$
>   $$f(x) = \frac{\pi}{4} - \frac{2}{\pi}\left(\cos x + \frac{\cos 3x}{9} + \frac{\cos 5x}{25} + \cdots\right) + \left(\sin x - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \cdots\right)$$
> * **b) Süreksizlik noktası ($x = \pi$):** Sol limit $\pi$, sağ limit $0 \implies S(\pi) = \dfrac{\pi + 0}{2} = \dfrac{\pi}{2}$.
> * **c) 3. Harmonik:** $-\frac{2}{9\pi}\cos 3x + \frac{1}{3}\sin 3x = C_3\sin(3x + \alpha_3)$ için:
>   $$C_3 = \sqrt{\left(-\frac{2}{9\pi}\right)^2 + \left(\frac{1}{3}\right)^2} = 0{,}341, \qquad \alpha_3 = \tan^{-1}\!\left(\frac{-2/(9\pi)}{1/3}\right) = -11{,}98^\circ = -0{,}209\text{ rad}$$
>   $$\text{3. Harmonik} = 0{,}341\sin(3x - 0{,}209)$$
> * **d) Seri Toplamı ($x = 0$):** $x = 0$ sürekli noktasında $f(0) = 0$'dır. Sinüs terimleri sıfırlanır ($\cos 0 = 1$):
>   $$0 = \frac{\pi}{4} - \frac{2}{\pi}\left(1 + \frac{1}{9} + \frac{1}{25} + \frac{1}{49} + \cdots\right) \implies \frac{\pi^2}{8} = 1 + \frac{1}{3^2} + \frac{1}{5^2} + \frac{1}{7^2} + \cdots$$
> * **Ek LMS Alıştırma Notu:** $0 < \theta < 2\pi$ aralığında $f(\theta) = \theta^2$ serisi:
>   $$\theta^2 = \frac{4\pi^2}{3} + 4\left(\cos\theta + \frac{\cos 2\theta}{2^2} + \frac{\cos 3\theta}{3^2} + \cdots\right) - 4\pi\left(\sin\theta + \frac{\sin 2\theta}{2} + \frac{\sin 3\theta}{3} + \cdots\right)$$
>   $\theta = \pi$ yazılırsa $\dfrac{\pi^2}{12} = 1 - \dfrac{1}{2^2} + \dfrac{1}{3^2} - \dfrac{1}{4^2} + \cdots$ elde edilir.

<!-- LMS_EXTRA_START: Bölüm 8.3b — Doğrultulmuş Sinüs Dalgası ve Testere Dişi Örnekleri (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Tam dalga doğrultulmuş sinüs ve $f(x)=2x$ testere dişi örnekleri **ek ders arşivinden** derlenmiştir.

> **📌 Çözümlü Örnek 8.3: Tam Dalga Doğrultulmuş Sinüs Dalgası ($i(\theta) = 5\sin(\theta/2)$)**
>
> $0 < \theta < 2\pi$ aralığında $i(\theta) = 5\sin(\theta/2)$ olan $2\pi$ periyotlu doğrultulmuş akımın Fourier serisini bulunuz.
>
> **Çözüm:**
> 1. $a_0 = \frac{1}{2\pi}\int_0^{2\pi} 5\sin(\theta/2)\,d\theta = \frac{5}{2\pi}\left[-2\cos(\theta/2)\right]_0^{2\pi} = \frac{10}{\pi}$.
> 2. $\sin A \cos B = \frac{1}{2}[\sin(A+B)+\sin(A-B)]$ özdeşliğiyle:
>    $$a_n = \frac{1}{\pi}\int_0^{2\pi} 5\sin\left(\frac{\theta}{2}\right)\cos(n\theta)\,d\theta = \frac{5}{\pi}\left(\frac{1}{\frac{1}{2}+n} + \frac{1}{\frac{1}{2}-n}\right) = \frac{-20}{\pi(4n^2 - 1)}$$
>    ($a_1 = -\frac{20}{3\pi}$, $a_2 = -\frac{20}{15\pi}$, $a_3 = -\frac{20}{35\pi}$).
> 3. $\sin A \sin B = -\frac{1}{2}[\cos(A+B)-\cos(A-B)]$ özdeşliğinden tüm $n$'ler için $b_n = 0$ çıkar (grafik $y$-eksenine göre çifttir).
>    $$i(\theta) = \frac{20}{\pi}\left(\frac{1}{2} - \frac{1}{1\cdot 3}\cos\theta - \frac{1}{3\cdot 5}\cos 2\theta - \frac{1}{5\cdot 7}\cos 3\theta - \cdots\right)$$

> **📌 Çözümlü Örnek 8.4: Periyodik Olmayan $f(x) = 2x$ Fonksiyonunun $(-\pi, \pi)$ Açılımı**
>
> Tek fonksiyon olduğundan $a_0 = a_n = 0$'dır. Kısmi integrasyonla:
> $$b_n = \frac{2}{\pi}\int_0^\pi 2x\sin(nx)\,dx = -\frac{4}{n}\cos(n\pi) \implies f(x) = 4\left(\sin x - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \frac{\sin 4x}{4} + \cdots\right) \quad (-\pi < x < \pi)$$

<!-- LMS_EXTRA_END: Bölüm 8.3b — Doğrultulmuş Sinüs Dalgası ve Testere Dişi Örnekleri (Ek Arşiv) -->

---

### 8.4. Simetri Kısayolları ve Yarım Aralık Açılımları

| Simetri / Uzatma Türü | Sıfırlanan Katsayılar | İntegral Kısayolları ($T = 2L$; $2\pi$ periyot için $L = \pi$) |
| :--- | :--- | :--- |
| **Çift Fonksiyon / Fourier Kosinüs Serisi** | $b_n = 0$ | $a_0^{\text{ort}} = \dfrac{1}{L}\displaystyle\int_0^L f(x)\,dx$, $\quad a_n = \dfrac{2}{L}\displaystyle\int_0^L f(x)\cos\left(\dfrac{n\pi x}{L}\right)dx$ |
| **Tek Fonksiyon / Fourier Sinüs Serisi** | $a_0 = 0,\; a_n = 0$ | $b_n = \dfrac{2}{L}\displaystyle\int_0^L f(x)\sin\left(\dfrac{n\pi x}{L}\right)dx$ |

> **📌 Çözümlü Örnek 8.5 (LMS): Çift/Tek Simetri ve Yarım Aralık Açılımları (4 Örnek)**
>
> * **a) Çift Kare Dalga:** $f(x) = 2$ ($|x| < \pi/2$), $f(x) = -2$ ($\pi/2 < |x| < \pi$). Çift olduğundan $b_n = 0$; $a_0 = 0$, $a_n = \frac{8}{\pi n}\sin\left(\frac{n\pi}{2}\right)$:
>   $$f(x) = \frac{8}{\pi}\left(\cos x - \frac{\cos 3x}{3} + \frac{\cos 5x}{5} - \frac{\cos 7x}{7} + \cdots\right)$$
> * **b) Üçgen Dalga $f(x) = |x|$ ($-\pi < x < \pi$):** Çift fonksiyon ($b_n = 0$, $L = \pi$). Ortalama değer $\frac{\pi}{2}$ ve $a_n = \frac{2}{\pi n^2}[(-1)^n - 1]$:
>   $$|x| = \frac{\pi}{2} - \frac{4}{\pi}\left(\cos x + \frac{\cos 3x}{9} + \frac{\cos 5x}{25} + \cdots\right)$$
> * **c) Yarım Aralık Sinüs Serisi:** $0 < x < 2$ aralığında $f(x) = x(2-x)$ ($L = 2$, tek uzatma $\implies a_0 = a_n = 0$). Ardışık kısmi integrasyonla:
>   $$b_n = \int_0^2 (2x - x^2)\sin\left(\frac{n\pi x}{2}\right)dx = \frac{16}{n^3\pi^3}\big[1 - (-1)^n\big] \implies f(x) = \frac{32}{\pi^3}\sum_{k=1}^{\infty}\frac{1}{(2k-1)^3}\sin\left(\frac{(2k-1)\pi x}{2}\right)$$
> * **d) Yarım Aralık Kosinüs Serisi:** $0 < x < \pi$ aralığında $f(x) = e^x$ ($L = \pi$, çift uzatma $\implies b_n = 0$).
>   $\int e^{ax}\cos(bx)\,dx = \frac{e^{ax}}{a^2+b^2}[a\cos(bx)+b\sin(bx)]$ formülü kullanılarak:
>   $$e^x = \frac{e^\pi - 1}{\pi} + \frac{2}{\pi}\sum_{n=1}^{\infty}\left[\frac{(-1)^n e^\pi - 1}{n^2 + 1}\right]\cos(nx)$$

---

### 8.5. Keyfi Periyot (L veya T₀) ve Üstel (Kompleks) Fourier Serisi

* **Keyfi Periyot ($L$):** Periyodu $2\pi$ yerine $L$ olan bir fonksiyon için açısal frekans $\frac{2\pi}{L}$ olur:
  $$f(x) = a_0 + \sum_{n=1}^{\infty}\left[a_n\cos\left(\frac{2\pi n x}{L}\right) + b_n\sin\left(\frac{2\pi n x}{L}\right)\right]$$
  $$a_0 = \frac{1}{L}\int_{-L/2}^{L/2} f(x)\,dx, \qquad a_n = \frac{2}{L}\int_{-L/2}^{L/2} f(x)\cos\left(\frac{2\pi n x}{L}\right)dx, \qquad b_n = \frac{2}{L}\int_{-L/2}^{L/2} f(x)\sin\left(\frac{2\pi n x}{L}\right)dx$$

> **📌 Çözümlü Örnek 8.6 (LMS): Keyfi Periyotlu Gerilim ve Testere Dişi Sinyalleri**
>
> * **a) $L = 8\text{ ms}$ Periyotlu Kare Dalga Gerilimi:** $V(t) = 0$ ($-4 < t < 0$), $V(t) = 10\text{ V}$ ($0 < t < 4\text{ ms}$).
>   $a_0 = \frac{1}{8}\int_0^4 10\,dt = 5\text{ V}$, $a_n = 0$, $b_n = \frac{1}{4}\int_0^4 10\sin\left(\frac{n\pi t}{4}\right)dt = \frac{10}{n\pi}[1 - (-1)^n]$:
>   $$V(t) = 5 + \frac{20}{\pi}\left[\sin\left(\frac{\pi t}{4}\right) + \frac{1}{3}\sin\left(\frac{3\pi t}{4}\right) + \frac{1}{5}\sin\left(\frac{5\pi t}{4}\right) + \cdots\right]$$
> * **b) $L = 3$ Periyotlu Testere Dişi:** $f(t) = t$ ($0 < t < 3$).
>   $a_0 = \frac{1}{3}\int_0^3 t\,dt = \frac{3}{2}$, $a_n = 0$, $b_n = \frac{2}{3}\int_0^3 t\sin\left(\frac{2\pi n t}{3}\right)dt = -\frac{3}{\pi n}$:
>   $$f(t) = \frac{3}{2} - \frac{3}{\pi}\left[\sin\left(\frac{2\pi t}{3}\right) + \frac{1}{2}\sin\left(\frac{4\pi t}{3}\right) + \frac{1}{3}\sin\left(\frac{6\pi t}{3}\right) + \cdots\right]$$

* **Üstel (Kompleks) Fourier Serisi:** Euler formülüyle pozitif ve negatif frekanslar birleştirilir ($T_0$ periyotlu $x(t)$):
  $$x(t) = \sum_{n=-\infty}^{\infty} X_n\,e^{j 2\pi \frac{n}{T_0} t} = X_0 + 2\sum_{n=1}^{\infty} |X_n|\cos\left(2\pi\frac{n}{T_0}t + \angle X_n\right)$$
  $$X_n = \frac{1}{T_0}\int_{\alpha}^{\alpha + T_0} x(t)\,e^{-j 2\pi \frac{n}{T_0} t}\,dt = \frac{a_n}{2} - j\frac{b_n}{2}, \qquad |X_n| = \frac{1}{2}\sqrt{a_n^2 + b_n^2}, \qquad \angle X_n = -\arctan\left(\frac{b_n}{a_n}\right)$$

---

### 8.6. Parseval Teoremi ile Sinyal Gücü ve Seri Toplamları

Elektrik mühendisliğinde periyodik bir $x(t)$ sinyalinin $1\,\Omega$ direnç üzerinde harcadığı ortalama güç zaman domeninde de frekans domeninde de (harmoniklerin kareleri toplamı) **birebir aynıdır**:

$$P_{\text{ort}} = \frac{1}{T}\int_{t_0}^{t_0+T} |x(t)|^2\,dt = \underbrace{\left(\frac{a_0^{\text{ikili}}}{2}\right)^2}_{a_0^{\text{ort}\,2}} + \frac{1}{2}\sum_{n=1}^{\infty}\left(a_n^2 + b_n^2\right) = \sum_{n=-\infty}^{\infty} |c_n|^2$$

![Parseval Teoremi: 10 V Kare Dalganın Harmonik Güç Dağılımı](images/b8_parseval_harmonik_guc.svg)

> **📌 Çözümlü Örnek 8.7 (LMS): Parseval Teoremi ile Harmonik Güç Oranı**
>
> Genliği $V_0 = 10\text{ V}$ olan simetrik kare dalga ($+10\text{ V}$ ve $-10\text{ V}$) $1\,\Omega$ yüke uygulanıyor. İlk üç tek harmoniğin ($n=1, 3, 5$) taşıdığı gücün toplam güce oranını (%) bulunuz.
>
> **Çözüm:**
> * **Zaman Domeninde Toplam Güç:** $P_{\text{toplam}} = \frac{1}{T}\left(\int_0^{T/2} 100\,dt + \int_{T/2}^T 100\,dt\right) = 100\text{ W}$.
> * **Frekans Domeninde Harmonik Güçler:** $b_n = \frac{4V_0}{n\pi} = \frac{40}{n\pi}$ ($n = 1, 3, 5, \dots$) ve $P_n = \frac{1}{2}b_n^2$:
>   * $P_1 = \frac{1}{2}(40/\pi)^2 \approx 81{,}06\text{ W}$
>   * $P_3 = \frac{1}{2}(40/(3\pi))^2 \approx 9{,}01\text{ W}$
>   * $P_5 = \frac{1}{2}(40/(5\pi))^2 \approx 3{,}24\text{ W}$
> * **Oran:** $P_{\{1,3,5\}} = 81{,}06 + 9{,}01 + 3{,}24 = 93{,}31\text{ W} \implies \text{Oran} = \dfrac{93{,}31}{100} \times 100 = \mathbf{\%93{,}31}$.

> **📌 Çözümlü Örnek 8.8 (LMS): Testere Dişi Sinyalinde Parseval ile $\sum_{n=1}^{\infty} \frac{1}{n^2}$ İspatı**
>
> $2\pi$ periyotlu ve $(-\pi, \pi)$ aralığında $i(t) = t\text{ A}$ testere dişi akım sinyali veriliyor.
>
> **Çözüm:**
> * **a) Kompleks Katsayılar ($\omega_0 = 1$):** $c_0 = \frac{1}{2\pi}\int_{-\pi}^\pi t\,dt = 0$; $\;n \neq 0$ için:
>   $$c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} t e^{-jnt}\,dt = \frac{1}{2\pi}\left[\frac{t e^{-jnt}}{-jn} - \frac{e^{-jnt}}{(-jn)^2}\right]_{-\pi}^{\pi} = \frac{(-1)^n}{-jn} = \frac{j(-1)^n}{n} \implies |c_n|^2 = \frac{1}{n^2}$$
> * **b) Parseval Eşitlemesi:**
>   $$P_{\text{ort}} = \frac{1}{2\pi}\int_{-\pi}^{\pi} t^2\,dt = \frac{1}{2\pi}\left[\frac{t^3}{3}\right]_{-\pi}^{\pi} = \frac{\pi^2}{3}$$
>   Frekans domeninde $P_{\text{ort}} = |c_0|^2 + \sum_{n\neq 0}|c_n|^2 = 2\sum_{n=1}^{\infty}\frac{1}{n^2}$ olduğundan:
>   $$2\sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{3} \implies \sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6}$$

---

## Bölüm 9: Sürekli Zamanlı Fourier Dönüşümü (FD)

### 9.1. Fourier Dönüşümünün Tanımı ve Temel Dönüşüm Çiftleri

Fourier serileri sonlu bir $T_0$ periyoduyla tekrarlayan periyodik sinyaller için geçerlidir. Bir sinyal **periyodik değilse** ve tüm $(-\infty, \infty)$ zaman ekseninde tanımlıysa ($T_0 \to \infty$ limiti), ayrık harmonik katsayılar sürekli bir frekans fonksiyonu olan **Fourier Dönüşümüne (FD)** dönüşür. $X(f)$ genellikle karmaşıktır; genliği ve fazı, işaretin her frekanstaki bileşeninin büyüklüğünü ve faz açısını temsil eder. Elektrik mühendisliğinde $X(f)$ güç spektrumundan ayırt etmek için zaman zaman **gerilim spektrumu (tayf)** olarak da adlandırılır.

* **$f$ ($\text{Hz}$) Formu (Birincil Gösterim):**
  $$X(f) = \mathcal{F}\{x(t)\} = \int_{-\infty}^{\infty} x(t)\,e^{-j2\pi f t}\,dt, \qquad x(t) = \mathcal{F}^{-1}\{X(f)\} = \int_{-\infty}^{\infty} X(f)\,e^{j2\pi f t}\,df$$
* **$\omega = 2\pi f$ ($\text{rad/s}$) Formu:**
  $$X(\omega) = \int_{-\infty}^{\infty} x(t)\,e^{-j\omega t}\,dt, \qquad x(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty} X(\omega)\,e^{j\omega t}\,d\omega$$
* **Çift Gösterimi:** $x(t) \Longleftrightarrow X(f)$.

![Temel Fourier Dönüşümü Çiftleri: Dikdörtgen Darbe ve Dürtü](images/b9_rect_sinc_delta.svg)

> **📌 Çözümlü Örnek 9.1 (LMS): Dikdörtgen Darbe $\Pi(t) \Longleftrightarrow \operatorname{sinc}(f)$**
>
> $t \in \left[-\frac{1}{2}, \frac{1}{2}\right]$ aralığında $x(t) = 1$, dışında $0$ olan birim dikdörtgen darbe işaretinin Fourier dönüşümünü bulunuz.
>
> **Çözüm:**
> $$\mathcal{F}\{x(t)\} = \int_{-1/2}^{1/2} 1 \cdot e^{-j2\pi f t}\,dt = \left[\frac{e^{-j2\pi f t}}{-j2\pi f}\right]_{-1/2}^{1/2} = \frac{e^{-j\pi f} - e^{j\pi f}}{-j2\pi f} = \frac{e^{j\pi f} - e^{-j\pi f}}{j2\pi f} = \frac{\sin(\pi f)}{\pi f} = \operatorname{sinc}(f)$$

> **📌 Çözümlü Örnek 9.2 (LMS): Birim Dürtü Fonksiyonu $\delta(t) \Longleftrightarrow 1$**
>
> $\delta(t)$ dürtü (impals) fonksiyonunun eleme (sifting) özelliği kullanılırsa:
> $$\mathcal{F}\{\delta(t)\} = \int_{-\infty}^{\infty} \delta(t)\,e^{-j2\pi f t}\,dt = e^{0} = 1$$
> Benzer şekilde $\int_{-\infty}^{\infty} \delta(f)\,e^{j2\pi f t}\,df = 1$ sağlanır. **Fiziksel Yorum:** Bir dürtü sinyalinin tayfında **birim genlik** ve **sıfır faz** ile **tüm frekanslar** eşit ağırlıkta mevcuttur.

> **📌 Çözümlü Örnek 9.3 (LMS): Signum (İşaret) Fonksiyonu $\operatorname{sgn}(t) \Longleftrightarrow \frac{1}{j\pi f}$**
>
> $t > 0$ için $+1$, $t < 0$ için $-1$ olan $\operatorname{sgn}(t)$ işaretinin Fourier dönüşümünü limit yaklaşımıyla bulunuz.
>
> **Çözüm:** Mutlak integrallenebilir yaklaşım dizisi $x_n(t) = \begin{cases} e^{-t/n}, & t > 0 \\ -e^{t/n}, & t < 0 \\ 0, & t = 0 \end{cases}$ tanımlanır:
> $$X_n(f) = -\int_{-\infty}^{0} e^{t\left(\frac{1}{n} - j2\pi f\right)}\,dt + \int_{0}^{\infty} e^{-t\left(\frac{1}{n} + j2\pi f\right)}\,dt = \frac{-1}{\frac{1}{n} - j2\pi f} + \frac{1}{\frac{1}{n} + j2\pi f} = \frac{-j4\pi f}{\frac{1}{n^2} + 4\pi^2 f^2}$$
> $n \to \infty$ limiti alınırsa:
> $$\mathcal{F}\{\operatorname{sgn}(t)\} = \lim_{n\to\infty} X_n(f) = \frac{-j4\pi f}{4\pi^2 f^2} = \frac{-j}{\pi f} = \frac{1}{j\pi f}$$
> Genlik tayfı $|\mathcal{F}\{\operatorname{sgn}(t)\}| = \frac{1}{\pi |f|}$ çift simetrik hiperbolik eğri, faz tayfı ise $f < 0$ için $+\frac{\pi}{2}$ ve $f > 0$ için $-\frac{\pi}{2}$ olan tek fonksiyondur.

![Signum İşareti ve Genlik ile Faz Tayfları](images/b9_sgn_spektrum.svg)

---

<!-- LMS_EXTRA_START: Bölüm 9.2 — Hermitik Simetri, Bant Genişliği ve Fourier Dönüşümünün 11 Temel Özelliği (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Sürekli zamanlı Fourier dönüşümünün Hermitik simetrisi, bant genişliği tanımı, 11 temel özelliği ve 8 çözümlü örneği **ek ders arşivinden** derlenmiştir.

### 9.2. Hermitik Simetri, Bant Genişliği ve FD'nin 11 Temel Özelliği

* **Hermitik Simetri (Gerçel Sinyaller İçin):** $x(t) \in \mathbb{R}$ ise $X(-f) = X^*(f)$ sağlanır; yani $\operatorname{Re}[X(f)]$ ve $|X(f)|$ **çift**, $\operatorname{Im}[X(f)]$ ve $\angle X(f)$ **tek** fonksiyonlardır.
* **İşaret Bant Genişliği ($BW$):** Pozitif frekans ekseninde sinyalin içerdiği en yüksek ve en düşük frekans arasındaki farktır: $BW = W_{\max} - W_{\min}$.

| Özellik | Zaman Alanı | Frekans Alanı ($f$ Domeni) |
| :--- | :--- | :--- |
| **1. Doğrusallık** | $a\,x_1(t) + b\,x_2(t)$ | $a\,X_1(f) + b\,X_2(f)$ |
| **2. Çifteşlik (Duality)** | $X(t)$ | $x(-f)$ $\;\big($ve $X(-t) \leftrightarrow x(f)\big)$ |
| **3. Zamanda Öteleme** | $x(t - t_0)$ | $e^{-j2\pi f t_0}\,X(f)$ *(genliği değiştirmez, doğrusal faz ekler)* |
| **4. Zamanda Ölçekleme** | $x(at)$ ($a \neq 0$) | $\dfrac{1}{|a|} X\!\left(\dfrac{f}{a}\right)$ |
| **5. Konvolüsyon (Evrişim)** | $x(t) * y(t) = \int x(\tau)y(t-\tau)d\tau$ | $X(f)\cdot Y(f)$ *(DZD sistem analizi için temel araç)* |
| **6. Modülasyon (Frekans Öteleme)** | $x(t)\,e^{j2\pi f_0 t}$ | $X(f - f_0)$ |
| **7. Otokorelasyon (Özilişki)** | $R_x(\tau) = \int x(t)x^*(t-\tau)\,dt$ | $|X(f)|^2$ *(enerji tayfı yoğunluğu)* |
| **8. Zamanda Türev** | $\dfrac{d^n}{dt^n}x(t)$ | $(j2\pi f)^n\,X(f)$ |
| **9. Frekansta Türev** | $t^n\,x(t)$ | $\left(\dfrac{j}{2\pi}\right)^n \dfrac{d^n}{df^n}X(f)$ |
| **10. Zamanda İntegral** | $\displaystyle\int_{-\infty}^{t} x(\tau)\,d\tau$ | $\dfrac{X(f)}{j2\pi f} + \dfrac{1}{2}X(0)\,\delta(f)$ |
| **11. Momentler** | $\displaystyle\int_{-\infty}^{\infty} t^n x(t)\,dt$ | $\left.\left(\dfrac{j}{2\pi}\right)^n \dfrac{d^n}{df^n}X(f)\right|_{f=0}$ |

![Modülasyon Özelliği ve Tayfın Kayması (Ek Arşiv)](images/b9_modulasyon_tayfi.svg)

> **📌 Çözümlü Örnek 9.4: FD Özellikleri ile 8 Örnek Uygulaması**
>
> 1. **Birim Basamak ($u(t)$):** $u(t) = \frac{1}{2} + \frac{1}{2}\operatorname{sgn}(t)$ olduğundan doğrusallıkla:
>    $$\mathcal{F}\{u(t)\} = \frac{1}{2}\delta(f) + \frac{1}{j2\pi f}$$
> 2. **Çifteşlik ile $\operatorname{sinc}(t)$:** $\Pi(t) \leftrightarrow \operatorname{sinc}(f)$ bilindiğinden çifteşlikle $\mathcal{F}\{\operatorname{sinc}(t)\} = \Pi(-f) = \Pi(f)$ (çift simetri).
> 3. **Ötelenmiş Dikdörtgen Darbe:** $t \in [1, 2]$ aralığında $1$ olan darbe $\Pi(t - \frac{3}{2})$ şeklindedir. Zamanda öteleme özelliğiyle:
>    $$\mathcal{F}\!\left\{\Pi\!\left(t - \frac{3}{2}\right)\right\} = e^{-j3\pi f}\operatorname{sinc}(f)$$
> 4. **Genleşmiş ve Ötelenmiş Darbe:** $0 \le t \le 4$ aralığında $x(t) = 3$ olan darbe $3\Pi\left(\frac{t-2}{4}\right)$ biçimindedir. Ölçekleme ($a = 1/4$) ve öteleme ($t_0 = 2$) ile:
>    $$\mathcal{F}\!\left\{3\Pi\!\left(\frac{t-2}{4}\right)\right\} = 3\,e^{-j4\pi f}\mathcal{F}\!\left\{\Pi\!\left(\frac{t}{4}\right)\right\} = 12\,e^{-j4\pi f}\operatorname{sinc}(4f)$$
> 5. **Kompleks Üstel:** $\mathcal{F}\{e^{j2\pi f_0 t}\} = \delta(f - f_0)$ *(işaret karmaşık olduğu için tayf Hermitik simetrik değildir!)*.
> 6. **Kosinüs Taşıyıcı:** $\cos(2\pi f_0 t) = \frac{1}{2}(e^{j2\pi f_0 t} + e^{-j2\pi f_0 t}) \implies \mathcal{F}\{\cos(2\pi f_0 t)\} = \frac{1}{2}\delta(f - f_0) + \frac{1}{2}\delta(f + f_0)$.
> 7. **Genlik Modülasyonu:** $\mathcal{F}\{x(t)\cos(2\pi f_0 t)\} = \frac{1}{2}X(f - f_0) + \frac{1}{2}X(f + f_0)$.
> 8. **Kesilmiş Kosinüs Darbesi:** $|t| \le \frac{1}{2}$ için $x(t) = \cos(\pi t)$, dışında $0$ ise $x(t) = \Pi(t)\cos(2\pi \cdot \frac{1}{2} t)$ olur ($f_0 = \frac{1}{2}$):
>    $$\mathcal{F}\{\Pi(t)\cos(\pi t)\} = \frac{1}{2}\operatorname{sinc}\!\left(f - \frac{1}{2}\right) + \frac{1}{2}\operatorname{sinc}\!\left(f + \frac{1}{2}\right)$$

<!-- LMS_EXTRA_END: Bölüm 9.2 — Hermitik Simetri, Bant Genişliği ve Fourier Dönüşümünün 11 Temel Özelliği (Ek Arşiv) -->

---

## Bölüm 10: Ayrık Fourier Dönüşümü (AFD), Dairesel Konvolüsyon ve Hızlı Fourier Dönüşümü (HFD)

<!-- LMS_EXTRA_START: Bölüm 10.1 — Ayrık Fourier Dönüşümü (AFD / DFT) ve Temel Özellikleri (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** AFD (DFT) ve Ters AFD tanımları, 3-noktalı AFD örneği ve AFD özellikleri **ek ders arşivinden** derlenmiştir. (Dairesel konvolüsyon LMS örnekleri 10.2 alt bölümünde LMS ana metni olarak yer almaktadır.)

### 10.1. Ayrık Fourier Dönüşümü (AFD / DFT) ve Özellikleri

Dijital sinyal işlemede sonlu uzunlukta ($N$ örnekli) bir ayrık zamanlı $x[n]$ dizisinin frekans bileşenlerini ($N$ adet eşit aralıklı ayrık frekans noktasında) hesaplamak için **Ayrık Fourier Dönüşümü (AFD / DFT)** kullanılır:

$$\textbf{İleri AFD: } X[k] = \sum_{n=0}^{N-1} x[n]\,e^{-j\frac{2\pi}{N}k n}, \qquad k = 0, 1, \dots, N-1$$
$$\textbf{Ters AFD (IDFT): } x[n] = \frac{1}{N}\sum_{k=0}^{N-1} X[k]\,e^{+j\frac{2\pi}{N}k n}, \qquad n = 0, 1, \dots, N-1$$

* **Temel AFD Özellikleri:**
  * **Doğrusallık:** $a\,x_1[n] + b\,x_2[n] \xleftrightarrow{\text{AFD}} a\,X_1[k] + b\,X_2[k]$.
  * **Dairesel Öteleme:** $N$ noktalı dizide bir uçtan dışarı kayan örnekler çembersel olarak diğer uçtan içeri girer.
  * **Çifteşlik:** $x[n] \xleftrightarrow{\text{AFD}} X[k] \implies X[n] \xleftrightarrow{\text{AFD}} N\,x[-k]_{\bmod N}$.
  * **Dairesel Konvolüsyon:** $x_3[n] = \displaystyle\sum_{m=0}^{N-1} x_1[m]\,x_2[(n - m)_{\bmod N}] \xleftrightarrow{\text{AFD}} X_3[k] = X_1[k]\cdot X_2[k]$.

> **📌 Çözümlü Örnek 10.1: 3-Noktalı AFD ve Genlik–Faz Spektrumları**
>
> $x[n] = [2,\; 3,\; 1]$ ($N = 3$) dizisinin AFD'sini ($X[k]$) hesaplayarak genlik ($|X[k]|$) ve faz ($\angle X[k]$) spektrumlarını belirleyiniz.
>
> **Çözüm ($\frac{2\pi}{N} = \frac{2\pi}{3}$):**
> * **$k = 0$ ($\Omega = 0$):** $X[0] = 2 + 3 + 1 = 6 \implies |X[0]| = 6,\; \angle X[0] = 0$.
> * **$k = 1$ ($\Omega = \frac{2\pi}{3}$):**
>   $$X[1] = 2 + 3e^{-j\frac{2\pi}{3}} + 1e^{-j\frac{4\pi}{3}} = 2 + 3(-0{,}5 - j0{,}866) + (-0{,}5 + j0{,}866) = -j1{,}732 = 1{,}732\,e^{-j\pi/2}$$
> * **$k = 2$ ($\Omega = \frac{4\pi}{3}$):**
>   $$X[2] = 2 + 3e^{-j\frac{4\pi}{3}} + 1e^{-j\frac{8\pi}{3}} = 2 + 3(-0{,}5 + j0{,}866) + (-0{,}5 - j0{,}866) = +j1{,}732 = 1{,}732\,e^{+j\pi/2}$$

![3-Noktalı AFD ve Genlik/Faz Spektrumları (Ek Arşiv)](images/b10_afd_3nokta_spektrum.svg)

<!-- LMS_EXTRA_END: Bölüm 10.1 — Ayrık Fourier Dönüşümü (AFD / DFT) ve Temel Özellikleri (Ek Arşiv) -->

---

### 10.2. Dairesel Konvolüsyon: Eş Merkezli Çemberler Yöntemi ve Frekans Doğrulaması

Farklı uzunluktaki iki ayrık dizi ($N_1$ ve $N_2$) dairesel konvolüsyona sokulmadan önce, kısa olan dizinin sonuna **sıfır eklenerek (zero-padding)** her iki dizinin uzunluğu $N = \max(N_1, N_2)$'ye eşitlenir. Zaman alanında $x_3[n] = x_1[n] \circledast_N x_2[n]$ sonucunu hatasız bulmak için **Eş Merkezli Çemberler Yöntemi** uygulanır:

1. **İç Çember ($x_1[n]$ — Sabit):** Saat $3$ konumundan başlayarak **saat yönünde (CW)** $x_1[0], x_1[1], \dots, x_1[N-1]$ değerleri yerleştirilir ve tüm adımlarda sabit kalır.
2. **Dış Çember ($x_2[n]$ — Döner):** $n = 0$ adımında $x_2[0]$, saat $3$ konumunda $x_1[0]$ ile hizalanır; kalan elemanlar ($x_2[1], \dots, x_2[N-1]$) **saat yönünün tersinde (CCW)** dizilir.
3. **Çarp–Topla ve Döndür:** Her adımda hizalanan iç–dış eleman çiftleri çarpılıp toplanarak $x_3[n]$ bulunur. Bir sonraki $n$ değerine geçerken dış çember ($x_2$) **saat yönünde 1 adım** döndürülür.
4. **Frekans Domeni Doğrulaması:** $X_3[k]$ sonucu doğrudan $x_3[n]$'in AFD'si alınarak veya $X_1[k] \cdot X_2[k]$ noktasal çarpımıyla kontrol edilebilir.

![Eş Merkezli Çemberler Yöntemiyle Dairesel Konvolüsyon](images/b10_dairesel_konvolusyon_cember.svg)

> **📌 Çözümlü Örnek 10.2 (LMS): 4-Noktalı Dairesel Konvolüsyon ve $X_1[k]\cdot X_2[k]$ Doğrulaması**
>
> $x_1[n] = [1,\; 0,\; 2,\; 1]$ ve $x_2[n] = [1,\; 2,\; 3,\; 4]$ ($N = 4$) için $x_3[n] = x_1[n] \circledast_4 x_2[n]$ dizisini ve AFD'si $X_3[k]$'yı iki ayrı yöntemle bulunuz.
>
> **Yöntem 1 — Eş Merkezli Çemberlerle Zaman Domeni:**
> İç çember sabit (saat 3, 6, 9, 12): $(1,\; 0,\; 2,\; 1)$. Dış çember $n=0$'da CCW (saat 3, 6, 9, 12): $(1,\; 4,\; 3,\; 2)$.
> * $n = 0$: $x_3[0] = (1\cdot 1) + (0\cdot 4) + (2\cdot 3) + (1\cdot 2) = 9$
> * $n = 1$ (1 adım CW $\to (2, 1, 4, 3)$): $x_3[1] = (1\cdot 2) + (0\cdot 1) + (2\cdot 4) + (1\cdot 3) = 13$
> * $n = 2$ (1 adım CW $\to (3, 2, 1, 4)$): $x_3[2] = (1\cdot 3) + (0\cdot 2) + (2\cdot 1) + (1\cdot 4) = 9$
> * $n = 3$ (1 adım CW $\to (4, 3, 2, 1)$): $x_3[3] = (1\cdot 4) + (0\cdot 3) + (2\cdot 2) + (1\cdot 1) = 9$
> $$\implies x_3[n] = [9,\; 13,\; 9,\; 9]$$
> Buradan doğrudan AFD ($\frac{2\pi}{4} = \frac{\pi}{2}$):
> * $X_3[0] = 9 + 13 + 9 + 9 = 40$
> * $X_3[1] = 9 + 13(-j) + 9(-1) + 9(+j) = -j4$
> * $X_3[2] = 9 - 13 + 9 - 9 = -4$
> * $X_3[3] = 9 + 13(+j) + 9(-1) + 9(-j) = +j4$
> $$\implies X_3[k] = [40,\; -j4,\; -4,\; j4]$$
>
> **Yöntem 2 — Frekans Domeni Çarpımıyla Doğrulama ($X_3[k] = X_1[k]\cdot X_2[k]$):**
> * $X_1[k] = \text{AFD}\{[1, 0, 2, 1]\} = [4,\; -1+j,\; 2,\; -1-j]$
> * $X_2[k] = \text{AFD}\{[1, 2, 3, 4]\} = [10,\; -2+j2,\; -2,\; -2-j2]$
> * Noktasal çarpım:
>   $$X_3[k] = [4\cdot 10,\; (-1+j)(-2+j2),\; 2(-2),\; (-1-j)(-2-j2)] = [40,\; -j4,\; -4,\; j4] \;\checkmark$$

> **📌 Çözümlü Örnek 10.3 (LMS): Sıfır Eklemeli Dairesel Konvolüsyon**
>
> $x_1[n] = [1,\; 0,\; 2,\; -1]$ ($N_1=4$) ve $x_2[n] = [0,\; 2,\; 3]$ ($N_2=3$) için $x_3$'ün AFD'sini bulunuz.
>
> **Çözüm:**
> 1. Uzunluk eşitleme (zero-padding): $x_2[n] = [0,\; 2,\; 3,\; 0]$ ($N = 4$).
> 2. Eş merkezli çemberler ($x_1$: $(1, 0, 2, -1)$; $x_2$ başlangıçta $(0, 0, 3, 2)$):
>    * $n = 0$: $1\cdot 0 + 0\cdot 0 + 2\cdot 3 + (-1)\cdot 2 = 4$
>    * $n = 1$: $1\cdot 2 + 0\cdot 0 + 2\cdot 0 + (-1)\cdot 3 = -1$
>    * $n = 2$: $1\cdot 3 + 0\cdot 2 + 2\cdot 0 + (-1)\cdot 0 = 3$
>    * $n = 3$: $1\cdot 0 + 0\cdot 3 + 2\cdot 2 + (-1)\cdot 0 = 4$
>    $$\implies x_3[n] = [4,\; -1,\; 3,\; 4]$$
> 3. $X_3[k]$ hesabı ve doğrulaması:
>    * $X_3[k] = \text{AFD}\{[4, -1, 3, 4]\} = [10,\; 1+j5,\; 4,\; 1-j5]$.
>    * Kontrol: $X_1[k] = [2,\; -1-j,\; 4,\; -1+j]$ ve $X_2[k] = [5,\; -3-j2,\; 1,\; -3+j2]$ noktasal çarpıldığında:
>      $(-1-j)(-3-j2) = 1+j5$ ve $(-1+j)(-3+j2) = 1-j5 \implies X_3[k] = [10,\; 1+j5,\; 4,\; 1-j5] \;\checkmark$.

<!-- LMS_EXTRA_START: Bölüm 10.2b ve 10.3 — Ek Konvolüsyon Örneği ve Hızlı Fourier Dönüşümü (HFD / FFT) (Ek Arşiv) -->

> [!EXTRA]
> **Kaynak Notu:** Aşağıdaki üçüncü dairesel konvolüsyon örneği ile **Hızlı Fourier Dönüşümü (HFD / Radix-2 DIT-FFT)** konu anlatımı ve 8-noktalı çözümlü örneği **ek ders arşivinden** derlenmiştir.

> **📌 Çözümlü Örnek 10.4: Ek Dairesel Konvolüsyon Örneği ($[1,2,3,4] \circledast [1,1]$)**
>
> $x_1[n] = [1,\; 2,\; 3,\; 4]$ ve $x_2[n] = [1,\; 1] \xrightarrow{\text{zero-pad}} [1,\; 1,\; 0,\; 0]$ ($N=4$) için:
> * Çemberlerle: $x_3[0] = 5$, $x_3[1] = 3$, $x_3[2] = 5$, $x_3[3] = 7 \implies x_3[n] = [5,\; 3,\; 5,\; 7]$.
> * Doğrulama: $X_1[k] = [10,\; -2+j2,\; -2,\; -2-j2]$ ve $X_2[k] = [2,\; 1-j,\; 0,\; 1+j] \implies X_3[k] = [20,\; j4,\; 0,\; -j4]$.

---

### 10.3. Hızlı Fourier Dönüşümü (HFD / Radix-2 DIT-FFT)

Doğrudan $N$-noktalı AFD hesabı $N^2$ karmaşık çarpma gerektirir ($N=1024$ için bir milyonun üzerinde işlem!). **Hızlı Fourier Dönüşümü (HFD / FFT)**, **döndürme / faz faktörü (twiddle factor)** $W_N = e^{-j\frac{2\pi}{N}}$ kullanarak *"böl ve yönet"* stratejisiyle bu maliyeti $\frac{N}{2}\log_2 N$ kelebek işlemine düşürür. İki ana HFD ailesi vardır: **Zamanda Örnek Seyreltme (DIT)** ve **Frekansta Örnek Seyreltme (DIF)**; dersimizde Radix-2 DIT yöntemi kullanılır.

#### Radix-2 DIT Kelebek Bağıntıları ve Bit-Tersleme Sıralaması

Dizi çift indisli $x_1[n] = x[2n]$ ve tek indisli $x_2[n] = x[2n+1]$ olarak iki $N/2$'lik alt diziye bölünürse:
$$X[k] = \sum_{n=0}^{\frac{N}{2}-1} x_1[n]\,W_{N/2}^{kn} + W_N^k \sum_{n=0}^{\frac{N}{2}-1} x_2[n]\,W_{N/2}^{kn} = X_1[k] + W_N^k\,X_2[k]$$
Periyodiklik ($X_1[k+N/2] = X_1[k]$) ve döndürme faktörü simetrisi ($W_N^{k+N/2} = -W_N^k$) kullanıldığında her $k = 0, 1, \dots, \frac{N}{2}-1$ için tek bir $W_N^k X_2[k]$ çarpımıyla **iki çıkış birden** hesaplanır:

$$X[k] = X_1[k] + W_N^k\,X_2[k], \qquad X\!\left[k + \frac{N}{2}\right] = X_1[k] - W_N^k\,X_2[k]$$

> [!NOTE]
> **Ders Notlarındaki İsimlendirme Notu:** Bazı el yazısı ders notlarında $0$-tabanlı çift indisli $(0, 2, 4, 6)$ elemanlar $1$-tabanlı sırada *1., 3., 5., 7. terimler* olduğu için $x_t$ ("tek sıra"), $0$-tabanlı tek indisli $(1, 3, 5, 7)$ elemanlar ise $x_{\text{ç}}$ ("çift sıra") olarak adlandırılmıştır ($x[0]$ daima ilk gruptadır). Matematiksel bölünme ve aşağıdaki **bit-tersleme (bit-reversal)** giriş sırası standart Radix-2 DIT ile birebir aynıdır!

| Doğal İndis $n$ | İkili (3-bit) | Bit-Terslenmiş İkili | Giriş Sırası (Bit-Ters İndis) |
| :---: | :---: | :---: | :---: |
| $0$ | `000` | `000` | **$0$** |
| $1$ | `001` | `100` | **$4$** |
| $2$ | `010` | `010` | **$2$** |
| $3$ | `011` | `110` | **$6$** |
| $4$ | `100` | `001` | **$1$** |
| $5$ | `101` | `101` | **$5$** |
| $6$ | `110` | `011` | **$3$** |
| $7$ | `111` | `111` | **$7$** |

![8-Noktalı Radix-2 DIT-HFD Bölünme ve Kelebek Birleştirme Ağacı (Ek Arşiv)](images/b10_hfd_8nokta_agaci.svg)

> **📌 Çözümlü Örnek 10.5: 8-Noktalı Radix-2 DIT-HFD Uygulaması**
>
> $x[n] = [1,\; 3,\; 0,\; 2,\; 4,\; 1,\; 0,\; 2]$ ($N = 8$) dizisinin HFD'sini zamanda örnek seyreltme (DIT) yöntemiyle hesaplayınız.
>
> **Çözüm:**
> 1. **Bit-Terslenmiş $2$-Noktalı Alt Diziler ve $N=2$ AFD ($[a+b,\; a-b]$):**
>    * $x_{tt} = [x[0], x[4]] = [1, 4] \implies X_{tt} = [5,\; -3]$
>    * $x_{t\text{ç}} = [x[2], x[6]] = [0, 0] \implies X_{t\text{ç}} = [0,\; 0]$
>    * $x_{\text{ç}t} = [x[1], x[5]] = [3, 1] \implies X_{\text{ç}t} = [4,\; 2]$
>    * $x_{\text{ç}\text{ç}} = [x[3], x[7]] = [2, 2] \implies X_{\text{ç}\text{ç}} = [4,\; 0]$
> 2. **$N=4$ Birleştirme ($W_4^0 = 1,\; W_4^1 = e^{-j\pi/2} = -j$):**
>    * $X_t[0] = 5 + 1(0) = 5,\; X_t[1] = -3 + (-j)(0) = -3,\; X_t[2] = 5,\; X_t[3] = -3 \implies X_t = [5,\; -3,\; 5,\; -3]$
>    * $X_{\text{ç}}[0] = 4 + 1(4) = 8,\; X_{\text{ç}}[1] = 2 + (-j)(0) = 2,\; X_{\text{ç}}[2] = 4 - 4 = 0,\; X_{\text{ç}}[3] = 2 - 0 = 2 \implies X_{\text{ç}} = [8,\; 2,\; 0,\; 2]$
> 3. **$N=8$ Nihai Birleştirme ($W_8^k = e^{-j\frac{\pi}{4}k}$, $k = 0, 1, 2, 3$):**
>    * $X[0] = 5 + 8(1) = 13$, $\qquad X[4] = 5 - 8(1) = -3$
>    * $X[1] = -3 + 2e^{-j\pi/4} = -3 + 2(0{,}7071 - j0{,}7071) = -1{,}586 - j1{,}414$, $\qquad X[5] = -3 - 2e^{-j\pi/4} = -4{,}414 + j1{,}414$
>    * $X[2] = 5 + 0(-j) = 5$, $\qquad X[6] = 5 - 0(-j) = 5$
>    * $X[3] = -3 + 2e^{-j3\pi/4} = -3 + 2(-0{,}7071 - j0{,}7071) = -4{,}414 - j1{,}414$, $\qquad X[7] = -3 - 2e^{-j3\pi/4} = -1{,}586 + j1{,}414$

<!-- LMS_EXTRA_END: Bölüm 10.2b ve 10.3 — Ek Konvolüsyon Örneği ve Hızlı Fourier Dönüşümü (HFD / FFT) (Ek Arşiv) -->

---

## Bölüm 11: Hızlı Başvuru Formül ve Kavram Özeti

### 11.1. Fourier Ailesi ve Dönüşüm Seçim Haritası

```mermaid
flowchart TD
    S["Verilen İşaret / Sistem Analizi"] --> Q1{"Zaman ve Periyot Yapısı?"}
    Q1 -->|"Sürekli ve Periyodik (T₀)"| FS["Fourier Serisi (FS) → Ayrık Spektrum cₙ"]
    Q1 -->|"Sürekli ve Periyodik Değil"| FD["Sürekli Fourier Dönüşümü (FD) → Sürekli Tayf X(f)"]
    Q1 -->|"Ayrık ve Sonlu N Örnek"| AFD["Ayrık Fourier Dönüşümü (AFD) → N Noktalı X[k]"]
    Q1 -->|"Doğrusal ODE / Başlangıç Değeri"| LAP["Laplace Dönüşümü ℒ → s-Düzlemi Cebiri"]
    AFD -->|"N = 2ᵐ ve Hızlı Hesap"| HFD["HFD (Radix-2 DIT) → Kelebek İşlemi (N/2)·log₂N"]
    AFD -->|"İki Dizinin Çembersel Tepkisi"| DK["Dairesel Konvolüsyon (⊛) ↔ X₁[k]·X₂[k]"]
    FS -->|"Sinyal Gücü / Seri Toplamı"| PAR["Parseval Teoremi: Ort. Güç = ∑|cₙ|²"]
```

### 11.2. Tüm Bölümler İçin Temel Formül Özeti

| Konu Alanı | Kritik Bağıntılar ve Kurallar |
| :--- | :--- |
| **Karmaşık Sayılar ve De Moivre** | $j^2 = -1$; $\;z = x+jy = r\angle\theta = r e^{j\theta}$ ($r=\sqrt{x^2+y^2}$, $\theta$ bölgeye göre!); $\;[r\angle\theta]^n = r^n\angle n\theta$; $\;n$. kökün $n$ çözümü vardır. |
| **Matris ve Determinant** | $\mathbf{A}_{m\times n}\mathbf{B}_{n\times p}=\mathbf{C}_{m\times p}$ ($AB \neq BA$); $\;A^\dagger = (A^T)^*$; $\;(A^{-1})_{mn} = (-1)^{m+n}\dfrac{M_{nm}}{\det A}$ ($\det A \neq 0$ olmalı). |
| **2B Matris Dönüşümleri** | Orijin rotasyonu: $\begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$; $\;M_x=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$, $\;M_y=\begin{bmatrix}-1&0\\0&1\end{bmatrix}$; öteleme $+t$; **sıra önemlidir**. |
| **Özdeğer ve Özvektör** | $\mathbf{Ax} = \lambda\mathbf{x}$ ($\mathbf{x}\neq \mathbf{0}$), karakteristik denklem $\det(\mathbf{A}-\lambda\mathbf{I})=0$; $\lambda=0$ varsa $\mathbf{A}$ terslenemez. |
| **Laplace ve Türevler** | $\mathcal{L}\{e^{at}f(t)\}=F(s-a)$; $\;\mathcal{L}\{f'\}=sF(s)-f(0)$; $\;\mathcal{L}\{f''\}=s^2F(s)-sf(0)-f'(0)$. |
| **IVT, FVT ve Kutup-Sıfır** | $\lim_{t\to 0^+}f(t)=\lim_{s\to\infty}sF(s)$; $\;\lim_{t\to\infty}f(t)=\lim_{s\to 0}sF(s)$; Payda kökleri = Kutup (`×`), Pay kökleri = Sıfır (`○`). |
| **Seriler ve Taylor/Maclaurin** | D'Alembert: $\lim \left|\frac{u_{n+1}}{u_n}\right| = R < 1 \implies$ yakınsak; $\;f(x)=\sum \frac{f^{(n)}(a)}{n!}(x-a)^n$. |
| **Fourier Serisi ve Parseval** | $a_0=\frac{1}{L}\int_{-L/2}^{L/2}f(x)dx$, $\;a_n,b_n=\frac{2}{L}\int f(x)\cos/\sin(\frac{2\pi n x}{L})dx$; Dirichlet: sıçramada ortalamaya yakınsar (~%9 Gibbs taşması); $P_{\text{ort}}=a_0^2+\frac{1}{2}\sum(a_n^2+b_n^2)=\sum|c_n|^2$. |
| **Sürekli FD ($f$ Domeni)** | $X(f)=\int x(t)e^{-j2\pi ft}dt$; $\;\Pi(t)\leftrightarrow\operatorname{sinc}(f)$; $\;\delta(t)\leftrightarrow 1$; $\;\operatorname{sgn}(t)\leftrightarrow\frac{1}{j\pi f}$; $\;x(at)\leftrightarrow\frac{1}{|a|}X(\frac{f}{a})$; $\;x*y\leftrightarrow XY$. |
| **AFD, Konvolüsyon, HFD** | $X[k]=\sum_{n=0}^{N-1}x[n]W_N^{kn}$, $\;W_N=e^{-j2\pi/N}$; Konvolüsyon için kısa diziye **sıfır ekle** ($x_1$ iç CW sabit, $x_2$ dış CCW başlar ve CW döner); HFD kelebek: $X_1[k]\pm W_N^k X_2[k]$. |

---

## Bölüm 12: Çalışma Soruları ve Uygulama Seti

> [!NOTE]
> **2. Aşama Yer Tutucusu:** Bu bölüm, ders kapsamındaki tüm konular için özgünleştirilmiş pekiştirme problemlerini, klasik uygulama sorularını ve adım adım çözümlerini içerecek şekilde **2. aşamada** doldurulacaktır. 1. aşamada konu bütünlüğünü ve sıfırdan öğrenme akışını korumak adına yalnızca konu anlatımı ve ders içi çözümlü örneklere yer verilmiştir.
