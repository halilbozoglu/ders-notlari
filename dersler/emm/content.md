# 📐 ELEKTRİK MÜHENDİSLİĞİ MATEMATİĞİ — EKSİKSİZ KONU ANLATIMLI DERS NOTU

> [!IMPORTANT]
> **📌 Kapsam ve İçerik Notu:**
> * Bu çalışma notu; karmaşık sayılardan matris dönüşümlerine ve özdeğer analizine, Laplace dönüşümüyle diferansiyel denklem/sistem çözümlerinden Fourier serileri ve Parseval güç teoremine, sürekli/ayrık Fourier dönüşümlerine (FD, AFD, Dairesel Konvolüsyon, HFD) kadar **Elektrik Mühendisliği Matematiği** müfredatının tüm konularını sıfırdan anlaşılır biçimde kapsayan eksiksiz konu anlatımı ve çözümlü örnek rehberidir.
> * İçerik; **teorik konu anlatımlarını**, **kavramsal mantığı**, **özet tabloları**, **ders içi çözümlü örnekleri (`📌 Çözümlü Örnek`)** ve son bölümdeki **bağımsız çalışma soruları ile uygulama setini** eksiksiz biçimde kapsar.
> * **Ek Kaynak** çerçevesiyle işaretlenen bölüm, konu ve çözümlü örnekler; temel konu anlatımını bütünleştirmek ve uygulamalı pekiştirme sağlamak amacıyla ek akademik kaynaklardan derlenmiştir.

---

## 📑 İçindekiler

1. [Bölüm 1: Karmaşık Sayılar, Fazör Gösterimi ve AC Devre Uygulamaları](#bölüm-1-karmaşık-sayılar-fazör-gösterimi-ve-ac-devre-uygulamaları)
2. [Bölüm 2: Matrisler, Determinantlar ve Ters Matris](#bölüm-2-matrisler-determinantlar-ve-ters-matris)
3. [Bölüm 3: İki Boyutlu Matris Dönüşümleri](#bölüm-3-iki-boyutlu-matris-dönüşümleri)
4. [Bölüm 4: Özdeğerler ve Özvektörler](#bölüm-4-özdeğerler-ve-özvektörler)
5. [Bölüm 5: Laplace Dönüşümü ve Temel Özellikleri](#bölüm-5-laplace-dönüşümü-ve-temel-özellikleri)
6. [Bölüm 6: Ters Laplace Dönüşümü, Kutup-Sıfır Analizi ve Diferansiyel Denklem Çözümleri](#bölüm-6-ters-laplace-dönüşümü-kutup-sıfır-analizi-ve-diferansiyel-denklem-çözümleri)
7. [Bölüm 7: Fourier Serileri, Simetri Özellikleri ve Parseval Teoremi](#bölüm-7-fourier-serileri-simetri-özellikleri-ve-parseval-teoremi)
8. [Bölüm 8: Sürekli Zamanlı Fourier Dönüşümü (FD)](#bölüm-8-sürekli-zamanlı-fourier-dönüşümü-fd)
9. [Bölüm 9: Ayrık Fourier Dönüşümü (AFD), Dairesel Konvolüsyon ve Hızlı Fourier Dönüşümü (HFD)](#bölüm-9-ayrık-fourier-dönüşümü-afd-dairesel-konvolüsyon-ve-hızlı-fourier-dönüşümü-hfd)
10. [Bölüm 10: Hızlı Başvuru Formül ve Kavram Özeti](#bölüm-10-hızlı-başvuru-formül-ve-kavram-özeti)
11. [Bölüm 11: Çalışma Soruları ve Uygulama Seti](#bölüm-11-çalışma-soruları-ve-uygulama-seti)

<!-- TOPIC_DIVIDER: 1 | ⚡ | KARMAŞIK SAYILAR VE AC FAZÖRLER | Bölüm 1 • Kompleks Düzlem, Fazör Analizi ve De Moivre -->

## Bölüm 1: Karmaşık Sayılar, Fazör Gösterimi ve AC Devre Uygulamaları

<!-- LMS_EXTRA_START: Bölüm 1 — Karmaşık Sayılar, Fazör Gösterimi ve AC Devre Uygulamaları (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Bu bölümün tamamı temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

### 1.1. Sistem Teorisi Yaklaşımı, j Operatörü ve Kompleks Düzlem

Elektrik ve elektronik mühendisliğinde karmaşık sayılar yalnızca soyut cebirsel sayılar değil, sinüzoidal alternatif akım (AC) devrelerinin **genlik** ve **faz kayması** davranışını tek bir sayı içine paketleyen doğal bir mühendislik dilidir.

* **Sistem Teorisi Motivasyonu:** Bir doğrusal sistem giriş ve çıkışı olan bir kutu (blok) olarak düşünülebilir. Kapasitör ($C$), indüktör ($L$) ve direnç ($R$) elemanlarından oluşan bir elektrik devresine $\cos(\omega t)$ gibi tek frekanslı bir sinüzoidal gerilim uygulandığında, kararlı durumda çıkışta yine **aynı frekansta**, ancak **genliği değişmiş** ve **fazı kaymış** bir sinüzoidal işaret elde edilir.
* **$j$ Operatörünün Fiziksel Anlamı:** Elektrik mühendisliğinde akım sembolü $i$ ile karışmaması için sanal birim $i = \sqrt{-1}$ yerine **$j$** kullanılır. Bir giriş işaretini $+90^\circ$ ($\frac{\pi}{2}\text{ rad}$) ileri faz kaydıran bir sistem bloğunu $[j]$ ile gösterirsek:
  * $1\angle 0^\circ$ fazlı $\cos(\omega t)$ girişi bu bloktan geçince fazörü $1\angle 90^\circ$ ($1\angle \frac{\pi}{2}\text{ rad}$), zaman işareti ise $\cos(\omega t + \frac{\pi}{2})$ olur.
  * Aynı işareti art arda ikinci bir $[j]$ bloğundan geçirirsek toplam faz kayması $\pi$ ($180^\circ$) olur ve çıkış $-\cos(\omega t)$ hâline gelir.
  * Matematiksel olarak iki kez $j$ ile çarpmak işareti tersine çevirdiğinden karmaşık sayılar teorisinin temel özdeşliği doğar:

$$j \times j = -1 \implies j = \sqrt{-1}$$

![j Operatörünün Sistem Teorisi Yorumu ve 90 Derece Faz Kaydırma](images/b1_j_faz_kaydirici.svg)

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
> **Basit Çözüm:**
> * $z_1 + z_2 = (3+1) + j(4-2) = 4 + j2$
> * $z_1 - z_2 = (3-1) + j(4+2) = 2 + j6$
> * $z_1 z_2 = (3+j4)(1-j2) = 3 - j6 + j4 + 8 = 11 - j2$
> * $z_1/z_2 = \dfrac{(3+j4)(1+j2)}{1^2+2^2} = \dfrac{-5+j10}{5} = -1 + j2$
>
> **Çözüm:**
> 1. **Toplama:** $z_1 + z_2 = (3 + 1) + j(4 - 2) = 4 + j2$
> 2. **Çıkarma:** $z_1 - z_2 = (3 - 1) + j(4 - (-2)) = 2 + j6$
> 3. **Çarpma:**
>    $$z_1 \cdot z_2 = (3 + j4)(1 - j2) = 3 - j6 + j4 - j^2 8 = 3 - j2 + 8 = 11 - j2$$
> 4. **Bölme:**
>    $$\frac{z_1}{z_2} = \frac{3 + j4}{1 - j2} = \frac{(3 + j4)(1 + j2)}{(1 - j2)(1 + j2)} = \frac{3 + j6 + j4 - 8}{1^2 + 2^2} = \frac{-5 + j10}{5} = -1 + j2$$

#### Kutupsal (r∠θ) ve Üstel (reʲᶿ) Gösterim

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

![AC Lineer Devrelerde Admitans ve Gerilim Fazör Diyagramları](images/b1_ac_devre_fazorler.svg)

* **Seri R–L devresinde:** Akım $I$ referans ($0^\circ$) alındığında $V_R = IR$ aynı fazdadır, $V_L = j\omega L I$ akımdan $+90^\circ$ ileridedir; toplam gerilim fazörü $V = V_R + V_L = IR + j\omega L I$ akımdan $+\theta$ kadar ileridedir.
* **Seri R–C devresinde:** $V_C = -j\frac{I}{\omega C}$ akımdan $-90^\circ$ geridedir; toplam gerilim fazörü $V = V_R + V_C = IR - j\frac{I}{\omega C}$ akımdan $-\theta$ kadar geridedir.

> **📌 Çözümlü Örnek 1.2: Paralel RLC (Bant Geçiren) Devre Admitansı ve Düğüm Gerilimi**
>
> $R = 300\,\Omega$, $L = 2\text{ mH}$ ve $C = 10\,\mu\text{F}$ elemanları paralel bağlanmıştır. Bu devre $f = 2\text{ kHz}$ frekansında genliği $12\text{ A}$ (fazı $0^\circ$) olan bir akım kaynağı ile beslenmektedir. Devrenin admitansını ($Y$) ve paralel uçlarındaki gerilimin ($V$) genlik ile fazını hesaplayınız.
>
> **Basit Çözüm:**
> * $\omega = 2\pi(2000) = 4000\pi\text{ rad/s}$
> * $Y = \dfrac{1}{300} + j\omega(10\,\mu\text{F}) - \dfrac{j}{\omega(2\text{ mH})} \approx 0{,}003333 + j0{,}08587 \approx 0{,}08594\angle 87{,}78^\circ\text{ S}$
> * $V = \dfrac{I}{Y} = \dfrac{12\angle 0^\circ}{0{,}08594\angle 87{,}78^\circ} \approx 139{,}6\angle -87{,}78^\circ\text{ V}$
>
> **Çözüm:**
> 1. Açısal frekans: $\omega = 2\pi f = 2\pi (2 \times 10^3) = 4000\pi\text{ rad/s} \approx 12\,566{,}37\text{ rad/s}$.
> 2. Paralel kollardaki admitansların toplamı:
>    $$Y = \frac{1}{R} + j\omega C - j\frac{1}{\omega L}$$
>    $$Y = \frac{1}{300} + j(4000\pi \times 10 \times 10^{-6}) - j\left(\frac{1}{4000\pi \times 2 \times 10^{-3}}\right)$$
>    $$Y \approx 0{,}003333 + j0{,}12566 - j0{,}03979 = 0{,}003333 + j0{,}08587\text{ S}$$
> 3. Kutupsal dönüşüm:
>    $$|Y| = \sqrt{0{,}003333^2 + 0{,}08587^2} \approx 0{,}08594\text{ S} \;(\approx 0{,}086\text{ S}), \qquad \theta_Y = \tan^{-1}\!\left(\frac{0{,}08587}{0{,}003333}\right) \approx 87{,}78^\circ$$
>    $$Y \approx 0{,}08594\angle 87{,}78^\circ\text{ S}$$
> 4. Düğüm gerilimi ($V = Z \cdot I = I / Y$):
>    $$V = \frac{12\angle 0^\circ}{0{,}08594\angle 87{,}78^\circ} \approx 139{,}6\angle -87{,}78^\circ\text{ V}$$
>    **Sonuç:** Gerilimin genliği **$139{,}6\text{ V}$**, fazı **$-87{,}78^\circ$** ($\approx -88^\circ$)'dir.

> **📌 Çözümlü Örnek 1.3: Üç Kollu Paralel AC Devrede Toplam Akım**
>
> $240\text{ V}$, $50\text{ Hz}$'lik AC kaynak uçlarına üç paralel kol bağlanmıştır:
> * 1. Kol: $R_1 = 4\,\Omega$ ile seri $X_L = 3\,\Omega$
> * 2. Kol: $R_2 = 10\,\Omega$
> * 3. Kol: $R_3 = 12\,\Omega$ ile seri $X_C = 5\,\Omega$
>
> İlgili $L$ ve $C$ değerlerini bularak toplam kaynak akımını ($I_T$) kutupsal formda ifade ediniz.
>
> **Basit Çözüm:**
> * $L = \dfrac{3}{100\pi} \approx 9{,}55\text{ mH}$, $C = \dfrac{1}{500\pi} \approx 636{,}62\,\mu\text{F}$
> * $Y_T = \dfrac{1}{4+j3} + \dfrac{1}{10} + \dfrac{1}{12-j5} = 0{,}3310 - j0{,}0904 \approx 0{,}3431\angle -15{,}28^\circ\text{ S}$
> * $I_T = E Y_T = 240\angle 0^\circ \cdot 0{,}3431\angle -15{,}28^\circ \approx 82{,}34\angle -15{,}28^\circ\text{ A}$ *(yuvarlamasız $82{,}35\text{ A}$)*
>
> **Çözüm:**
> 1. Endüktans ve kapasitans değerleri ($f = 50\text{ Hz} \implies \omega = 100\pi\text{ rad/s}$):
>    $$L = \frac{X_L}{2\pi f} = \frac{3}{100\pi} \approx 9{,}55\text{ mH}, \qquad C = \frac{1}{2\pi f X_C} = \frac{1}{100\pi \times 5} \approx 636{,}62\,\mu\text{F}$$
> 2. Kol empedansları ve toplam admitans:
>    $$Z_1 = 4 + j3\,\Omega, \qquad Z_2 = 10\,\Omega, \qquad Z_3 = 12 - j5\,\Omega$$
>    $$Y_T = \frac{1}{4 + j3} + \frac{1}{10} + \frac{1}{12 - j5} = \left(\frac{4 - j3}{25}\right) + 0{,}1 + \left(\frac{12 + j5}{169}\right)$$
>    $$Y_T = (0{,}16 - j0{,}12) + 0{,}10 + (0{,}0710 + j0{,}0296) = 0{,}3310 - j0{,}0904\text{ S}$$
> 3. Toplam akım ($I_T = E \cdot Y_T$, kaynak $E = 240\angle 0^\circ\text{ V}$):
>    $$Y_T \approx 0{,}3431\angle -15{,}28^\circ\text{ S} \implies I_T = 240\angle 0^\circ \times 0{,}3431\angle -15{,}28^\circ \approx 82{,}34\angle -15{,}28^\circ\text{ A} \quad (\text{yuvarlamasız } |Y_T|\text{ ile } 82{,}35\text{ A})$$

---

### 1.4. De Moivre Teoremi: Üs Alma ve n. Dereceden Kök Bulma

Kutupsal biçimdeki bir karmaşık sayının herhangi bir $n$ (pozitif, negatif veya kesirli) kuvveti **De Moivre Teoremi** ile hesaplanır:
$$[r\angle\theta]^n = r^n\angle(n\theta) \qquad \Longleftrightarrow \qquad [r(\cos\theta + j\sin\theta)]^n = r^n[\cos(n\theta) + j\sin(n\theta)]$$

* **Kök Bulma Kuralı:** Karmaşık bir sayının $n$'inci dereceden kökü alınırken ($z^{1/n}$), açının periyodikliği ($2\pi$ / $360^\circ$) kullanılarak farklı $k = 0, 1, \dots, n-1$ değerleri için tam **$n$ adet ayrı kök** elde edilir:
  $$w_k = r^{1/n}\angle\left(\frac{\theta + 360^\circ k}{n}\right), \qquad k = 0, 1, \dots, n-1$$

![De Moivre Teoremi: Bölge Açısı Düzeltmesi ve Karmaşık Köklerin Simetrisi](images/b1_demoivre_kokler.svg)

> **📌 Çözümlü Örnek 1.4: De Moivre Teoremi ile Üs Alma ve Bölge Kontrolü**
>
> $(-2 + j3)^6$ işleminin sonucunu kutupsal formda bulunuz.
>
> **Basit Çözüm:**
> * $r = \sqrt{(-2)^2+3^2} = \sqrt{13}$, $\theta = 180^\circ - \tan^{-1}(3/2) = 123{,}69^\circ$ (2. bölge)
> * $(-2+j3)^6 = (\sqrt{13})^6\angle(6\cdot 123{,}69^\circ) = 2197\angle 742{,}14^\circ = 2197\angle 22{,}14^\circ$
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
> **Basit Çözüm:**
> * $5+j12 = 13\angle 67{,}38^\circ \implies w_k = \sqrt{13}\angle\!\left(\dfrac{67{,}38^\circ + 360^\circ k}{2}\right)$
> * $k=0:\; w_0 \approx 3{,}61\angle 33{,}69^\circ = 3 + j2$
> * $k=1:\; w_1 \approx 3{,}61\angle 213{,}69^\circ = -3 - j2$
>
> **Çözüm:**
> 1. Kutupsala çevirme (1. bölge):
>    $$r = \sqrt{5^2 + 12^2} = 13, \qquad \theta = \tan^{-1}\!\left(\frac{12}{5}\right) \approx 67{,}38^\circ$$
>    İki temsil: $13\angle 67{,}38^\circ$ ve $13\angle(67{,}38^\circ + 360^\circ) = 13\angle 427{,}38^\circ$.
> 2. **1. Karekök ($k = 0$):**
>    $$w_0 = \sqrt{13}\angle\left(\frac{67{,}38^\circ}{2}\right) \approx 3{,}61\angle 33{,}69^\circ \approx 3{,}61(\cos 33{,}69^\circ + j\sin 33{,}69^\circ) \approx 3 + j2 \quad (\text{tam kök: } 3 + j2)$$
> 3. **2. Karekök ($k = 1$):**
>    $$w_1 = \sqrt{13}\angle\left(\frac{427{,}38^\circ}{2}\right) \approx 3{,}61\angle 213{,}69^\circ \approx 3{,}61(\cos 213{,}69^\circ + j\sin 213{,}69^\circ) \approx -3 - j2 \quad (\text{tam kök: } -3 - j2)$$

<!-- LMS_EXTRA_END: Bölüm 1 — Karmaşık Sayılar, Fazör Gösterimi ve AC Devre Uygulamaları (Ek Kaynak) -->

<!-- TOPIC_DIVIDER: 2 | 🧮 | LİNEER CEBİR: MATRİSLER, DÖNÜŞÜMLER VE ÖZDEĞERLER | Bölüm 2–4 • Determinant, Ters Matris, 2B Dönüşümler ve Özvektörler -->

## Bölüm 2: Matrisler, Determinantlar ve Ters Matris

<!-- LMS_EXTRA_START: Bölüm 2.1 — Lineer Sistemler ve Matris Toplama/Çıkarma (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Bu alt bölüm (2.1), temel konu anlatımını bütünleştirmek ve matris işlemlerine giriş sağlamak amacıyla ek kaynaklardan derlenmiştir.

### 2.1. Lineer Sistemlerin Matris Gösterimi ve Temel İşlemler

Elektrik devre analizinde çevre akımları veya düğüm gerilimleri yöntemleri çok sayıda lineer denklem üretir. Lineer eşitliklerin katsayıları matris formatında yazılarak sistematik biçimde çözülebilir:
$$\begin{cases} x + 2y = 3 \\ 4x - 5y = 6 \end{cases} \quad \Longleftrightarrow \quad \begin{bmatrix} 1 & 2 \\ 4 & -5 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$$

* **Boyut ($m \times n$):** $m$ satır ve $n$ sütundan oluşan dikdörtgensel sayı tablosudur. Örneğin $2$ satır ve $3$ sütunlu bir matris $2 \times 3$'lük matristir.
* **Toplama ve Çıkarma:** Aynı boyuttaki iki matrisin karşılıklı elemanları toplanır veya çıkarılır:
  $$\begin{pmatrix} 2 & -1 \\ -7 & 4 \end{pmatrix} + \begin{pmatrix} -3 & 0 \\ 7 & -4 \end{pmatrix} = \begin{pmatrix} -1 & -1 \\ 0 & 0 \end{pmatrix}, \qquad \begin{pmatrix} -3 & 0 \\ 7 & -4 \end{pmatrix} - \begin{pmatrix} 2 & -1 \\ -7 & 4 \end{pmatrix} = \begin{pmatrix} -5 & 1 \\ 14 & -8 \end{pmatrix}$$

<!-- LMS_EXTRA_END: Bölüm 2.1 — Lineer Sistemler ve Matris Toplama/Çıkarma (Ek Kaynak) -->

### 2.2. Farklı Boyutlardaki Matrislerin Çarpımı

Bir $m \times n$ boyutlu $\mathbf{A} = [a_{jk}]$ matrisi ile $r \times p$ boyutlu $\mathbf{B} = [b_{jk}]$ matrisinin $\mathbf{C} = \mathbf{AB}$ çarpımı **ancak ve ancak $r = n$ ise** tanımlıdır; yani birinci matrisin **sütun sayısı ($n$)**, ikinci matrisin **satır sayısına ($r$)** eşit olmalıdır. Sonuç matrisi $\mathbf{C} = [c_{jk}]$, **$m \times p$** boyutludur ve elemanları şu formülle hesaplanır:

$$c_{jk} = \sum_{l=1}^{n} a_{jl}\,b_{lk} = a_{j1}b_{1k} + a_{j2}b_{2k} + \cdots + a_{jn}b_{nk} \qquad (j = 1, \dots, m; \quad k = 1, \dots, p)$$

$$\underbrace{\mathbf{A}}_{[m \times n]} \;\cdot\; \underbrace{\mathbf{B}}_{[n \times p]} \;=\; \underbrace{\mathbf{C}}_{[m \times p]}$$

> **📌 Çözümlü Örnek 2.1: $3 \times 3$ ve $3 \times 4$ Matrislerin Çarpımı**
>
> $$\mathbf{AB} = \begin{bmatrix} 3 & 5 & -1 \\ 4 & 0 & 2 \\ -6 & -3 & 2 \end{bmatrix}_{3\times 3} \begin{bmatrix} 2 & -2 & 3 & 1 \\ 5 & 0 & 7 & 8 \\ 9 & -4 & 1 & 1 \end{bmatrix}_{3\times 4} = \begin{bmatrix} 22 & -2 & 43 & 42 \\ 26 & -16 & 14 & 6 \\ -9 & 4 & -37 & -28 \end{bmatrix}_{3\times 4}$$
>
> **Basit Çözüm:**
> * Boyut kontrolü: $(3\times 3)(3\times 4) = 3\times 4$.
> * $c_{jk} = \sum_{l=1}^3 a_{jl}b_{lk}$ uygulanır; örneğin $c_{23} = 4(3)+0(7)+2(1) = 14$.
> * Sonuç: $\mathbf{AB} = \begin{bmatrix} 22 & -2 & 43 & 42 \\ 26 & -16 & 14 & 6 \\ -9 & 4 & -37 & -28 \end{bmatrix}$.
>
> **Örnek Eleman Hesabı ($c_{23}$):** $\mathbf{A}$'nın 2. satırı $[4 \;\; 0 \;\; 2]$ ile $\mathbf{B}$'nin 3. sütunu $[3 \;\; 7 \;\; 1]^T$ skaler çarpılır:
> $$c_{23} = (4 \cdot 3) + (0 \cdot 7) + (2 \cdot 1) = 12 + 0 + 2 = 14$$

<!-- LMS_EXTRA_START: Bölüm 2.2b, 2.3 ve 2.4 — Çarpım Örnekleri, Matris Türleri, Determinant ve Ters Matris (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Matris çarpımında değişme özelliğinin geçersizliği, özel matris türleri, determinant/minör/kofaktör hesapları ve ters matris örnekleri temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

> **📌 Çözümlü Örnek 2.2: Matris Çarpımında Değişme Özelliğinin Olmaması ($AB \neq BA$)**
>
> **Basit Çözüm:**
> * $AB = \begin{pmatrix} 4 & 9 \\ 2 & 3 \end{pmatrix}$, $BA = \begin{pmatrix} 7 & 6 \\ 1 & 0 \end{pmatrix} \implies AB \neq BA$.
> * $3\times 3$ ile $3\times 1$ çarpımı: $\begin{pmatrix} 26 & 29 & -7 \end{pmatrix}^T$.
>
> **Çözüm:**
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
> **Basit Çözüm:**
> * $\det A = 4(4+2) - 4(-3+4) = 20$.
> * $A^{-1} = \dfrac{C^T}{\det A} = \dfrac{1}{20}\begin{bmatrix} 6 & 4 & 16 \\ -5 & 0 & -20 \\ 1 & 4 & 16 \end{bmatrix} = \begin{bmatrix} 0{,}3 & 0{,}2 & 0{,}8 \\ -0{,}25 & 0 & -1 \\ 0{,}05 & 0{,}2 & 0{,}8 \end{bmatrix}$.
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
> **Basit Çözüm:**
> * Her matriste $A^{-1} = \dfrac{C^T}{\det A}$ uygulanır:
> * **A:** $\det A_1 = 7 \implies A_1^{-1} = \frac{1}{7}\begin{bmatrix} -3 & 8 & 6 \\ 7 & -14 & -7 \\ -1 & 5 & 2 \end{bmatrix}$
> * **B:** $\det A_2 = -2 \implies A_2^{-1} = \begin{bmatrix} 17/2 & -23/2 & -9 \\ -9/2 & 13/2 & 5 \\ -15/2 & 21/2 & 8 \end{bmatrix}$
> * **C:** $\det A_3 = 39 \implies A_3^{-1} = \frac{1}{39}\begin{bmatrix} 1 & 2 & 7 \\ 14 & -11 & 20 \\ 4 & 8 & -11 \end{bmatrix}$
>
> **Çözüm:**
> * **Örnek A:** $A_1 = \begin{bmatrix} 1 & 2 & 4 \\ -1 & 0 & 3 \\ 3 & 1 & -2 \end{bmatrix} \implies \det A_1 = 7$, minör matrisi $M = \begin{bmatrix} -3 & -7 & -1 \\ -8 & -14 & -5 \\ 6 & 7 & 2 \end{bmatrix} \implies A_1^{-1} = \frac{1}{7}\begin{bmatrix} -3 & 8 & 6 \\ 7 & -14 & -7 \\ -1 & 5 & 2 \end{bmatrix}$.
> * **Örnek B:** $A_2 = \begin{bmatrix} 1 & 5 & -2 \\ 3 & -1 & 4 \\ -3 & 6 & -7 \end{bmatrix} \implies \det A_2 = -2$, $C^T = \begin{bmatrix} -17 & 23 & 18 \\ 9 & -13 & -10 \\ 15 & -21 & -16 \end{bmatrix} \implies A_2^{-1} = \begin{bmatrix} 17/2 & -23/2 & -9 \\ -9/2 & 13/2 & 5 \\ -15/2 & 21/2 & 8 \end{bmatrix}$.
> * **Örnek C:** $A_3 = \begin{bmatrix} -1 & 2 & 3 \\ 6 & -1 & 2 \\ 4 & 0 & -1 \end{bmatrix} \implies \det A_3 = 39$, $M_{22} = (-1)(-1)-12 = -11 \implies A_3^{-1} = \frac{1}{39}\begin{bmatrix} 1 & 2 & 7 \\ 14 & -11 & 20 \\ 4 & 8 & -11 \end{bmatrix}$.

> **📌 Çözümlü Örnek 2.5: Kompleks Elemanlı $3 \times 3$ Determinantın Kutupsal Formda Hesabı**
>
> $$A = \begin{bmatrix} j2 & 1+j & 3 \\ 1-j & 1 & j \\ 0 & j4 & 5 \end{bmatrix}$$
> matrisinin determinantını kutupsal formda hesaplayınız.
>
> **Basit Çözüm:**
> * 1. sütun açılımı: $\det A = j2(9) - (1-j)(5-j7) = 2 + j30$.
> * Kutupsal: $|\det A| = \sqrt{2^2+30^2} = \sqrt{904} \approx 30{,}07$, $\theta = \tan^{-1}(30/2) \approx 86{,}19^\circ \implies 30{,}07\angle 86{,}19^\circ$.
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
> **Basit Çözüm:**
> * $\det A = 7 \implies A^{-1} = \frac{1}{7}\begin{bmatrix} 3 & -18 & 8 \\ 0 & 14 & -7 \\ -1 & -1 & 2 \end{bmatrix}$.
> * $V = A^{-1}\begin{bmatrix} 4 & 6 & 1 \end{bmatrix}^T = \begin{bmatrix} -88/7 & 11 & -8/7 \end{bmatrix}^T$.
>
> **Çözüm:**
> $A = \begin{bmatrix} 3 & 4 & 2 \\ 1 & 2 & 3 \\ 2 & 3 & 6 \end{bmatrix}$, $\det A = 3(12-9) - 4(6-6) + 2(3-4) = 7$. Minörlerden $A^{-1} = \begin{bmatrix} 3/7 & -18/7 & 8/7 \\ 0 & 2 & -1 \\ -1/7 & -1/7 & 2/7 \end{bmatrix}$ bulunur.
> $$V = \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 3/7 & -18/7 & 8/7 \\ 0 & 2 & -1 \\ -1/7 & -1/7 & 2/7 \end{bmatrix}\begin{bmatrix} 4 \\ 6 \\ 1 \end{bmatrix} = \begin{bmatrix} (12 - 108 + 8)/7 \\ 0 + 12 - 1 \\ (-4 - 6 + 2)/7 \end{bmatrix} = \begin{bmatrix} -88/7 \\ 11 \\ -8/7 \end{bmatrix}$$

<!-- LMS_EXTRA_END: Bölüm 2.2b, 2.3 ve 2.4 — Çarpım Örnekleri, Matris Türleri, Determinant ve Ters Matris (Ek Kaynak) -->

---

<!-- LMS_EXTRA_START: Bölüm 2.5 — Matrisle Lineer Eğri Uydurma ve Determinantla Üçgen Alanı (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Aşağıdaki **En Küçük Kareler ile lineer eğri uydurma** ve **determinantla üçgen alanı** uygulamaları temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

### 2.5. Matrisle Lineer Eğri Uydurma (En Küçük Kareler) ve Determinantla Üçgen Alanı

Deneysel veya ölçüm kaynaklı $(x_1, y_1), (x_2, y_2), \dots, (x_n, y_n)$ veri noktalarından tam geçen bir doğru çoğu zaman yoktur. Hata karelerinin toplamını ($\sum (y_i - (ax_i + b))^2$) en küçük yapan **$y = ax + b$** en iyi yaklaşım doğrusu, **normal denklem** matris formülüyle tek adımda bulunur:

$$X = \begin{bmatrix} 1 & x_1 \\ 1 & x_2 \\ \vdots & \vdots \\ 1 & x_n \end{bmatrix}, \qquad Y = \begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix}, \qquad A = \begin{bmatrix} b \\ a \end{bmatrix} = (X^T X)^{-1}(X^T Y)$$

Burada $X^T X = \begin{bmatrix} n & \sum x_i \\ \sum x_i & \sum x_i^2 \end{bmatrix}$ ve $X^T Y = \begin{bmatrix} \sum y_i \\ \sum x_i y_i \end{bmatrix}$ biçiminde her zaman **$2 \times 2$ boyutunda simetrik bir matris** elde edilir.

> [!WARNING]
> **Sıra Tuzağı ($b$ Üstte, $a$ Altta!):** $X$ matrisinin **birinci sütunu $1$'lerden** oluştuğu için $A = (X^T X)^{-1}(X^T Y)$ vektörünün **üst satırı $b$ (sabit terim / $y$-kesişimi)**, **alt satırı ise $a$ (eğim)** değeridir. Satırların yerini karıştırmayınız!

> **📌 Çözümlü Örnek 2.7: En Küçük Kareler Metodu ile Lineer Eğri Uydurma**
>
> $(1,1)$, $(2,2)$, $(3,4)$, $(4,4)$ ve $(5,6)$ noktalarına en küçük kareler yöntemiyle en uygun $y = ax + b$ doğrusunu bulunuz.
>
> **Basit Çözüm:**
> * $X^T X = \begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix}$, $X^T Y = \begin{bmatrix} 17 \\ 63 \end{bmatrix}$, $\det(X^T X) = 50$.
> * $\begin{bmatrix} b \\ a \end{bmatrix} = \frac{1}{50}\begin{bmatrix} 55 & -15 \\ -15 & 5 \end{bmatrix}\begin{bmatrix} 17 \\ 63 \end{bmatrix} = \begin{bmatrix} -0{,}2 \\ 1{,}2 \end{bmatrix} \implies y = 1{,}2x - 0{,}2$.
>
> **Çözüm:**
> 1. $X$ ve $Y$ matrisleri ($n = 5$):
>    $$X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \\ 1 & 5 \end{bmatrix}, \qquad Y = \begin{bmatrix} 1 \\ 2 \\ 4 \\ 4 \\ 6 \end{bmatrix}$$
> 2. $X^T X$ ve $X^T Y$ çarpımları:
>    $$X^T X = \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \\ 1 & 5 \end{bmatrix} = \begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix}$$
>    $$X^T Y = \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 4 \\ 4 \\ 6 \end{bmatrix} = \begin{bmatrix} 17 \\ 63 \end{bmatrix}$$
> 3. Determinant ve ters matris: $\det(X^T X) = 5 \cdot 55 - 15^2 = 275 - 225 = 50$.
>    $$(X^T X)^{-1} = \frac{1}{50}\begin{bmatrix} 55 & -15 \\ -15 & 5 \end{bmatrix}$$
> 4. Katsayı vektörü $A = \begin{bmatrix} b \\ a \end{bmatrix}$:
>    $$A = \frac{1}{50}\begin{bmatrix} 55 & -15 \\ -15 & 5 \end{bmatrix}\begin{bmatrix} 17 \\ 63 \end{bmatrix} = \frac{1}{50}\begin{bmatrix} 935 - 945 \\ -255 + 315 \end{bmatrix} = \frac{1}{50}\begin{bmatrix} -10 \\ 60 \end{bmatrix} = \begin{bmatrix} -0{,}2 \\ 1{,}2 \end{bmatrix}$$
>    **Sonuç:** $b = -0{,}2$ ve $a = 1{,}2$ olduğundan yaklaşım doğrusu **$\mathbf{y = 1{,}2x - 0{,}2}$** bulunur. *(Doğru üzerindeki değerler: $x=0 \to -0{,}2;\; x=1 \to 1;\; x=2 \to 2{,}2;\; x=3 \to 3{,}4;\; x=4 \to 4{,}6;\; x=5 \to 5{,}8$.)*

> **📌 Çözümlü Örnek 2.8: Determinant ile Üçgen Alanı Hesabı**
>
> Köşeleri $P_1(1, 0)$, $P_2(2, 2)$ ve $P_3(4, 3)$ noktaları olan üçgenin alanını determinant yöntemiyle hesaplayınız.
>
> **Basit Çözüm:**
> * $\det\begin{bmatrix} 1 & 0 & 1 \\ 2 & 2 & 1 \\ 4 & 3 & 1 \end{bmatrix} = (2-3)+(6-8) = -3$.
> * $\text{Alan} = \frac{1}{2}|-3| = \frac{3}{2} = 1{,}5\text{ br}^2$.
>
> **Çözüm:**
> $$A = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 2 & 1 \\ 4 & 3 & 1 \end{bmatrix} \implies \det A = 1\begin{vmatrix} 2 & 1 \\ 3 & 1 \end{vmatrix} - 0\begin{vmatrix} 2 & 1 \\ 4 & 1 \end{vmatrix} + 1\begin{vmatrix} 2 & 2 \\ 4 & 3 \end{vmatrix} = (2 - 3) + (6 - 8) = -3$$
> Alan negatif olamayacağından mutlak değer alınır:
> $$\text{Alan} = \frac{1}{2}|\det A| = \frac{1}{2}|-3| = \mathbf{\frac{3}{2} = 1{,}5\text{ br}^2}$$

![Matrisle Lineer Eğri Uydurma (En Küçük Kareler) ve Determinantla Üçgen Alanı](images/b2_lineer_egri_uydurma.svg)

<!-- LMS_EXTRA_END: Bölüm 2.5 — Matrisle Lineer Eğri Uydurma ve Determinantla Üçgen Alanı (Ek Kaynak) -->

---

## Bölüm 3: İki Boyutlu Matris Dönüşümleri

### 3.1. Koordinat Dönüşümleri ve Temel Dönüşüm Matrisleri

Bilgisayar grafiklerinde (özellikle GUI — *Grafiksel Kullanıcı Arayüzü* pencerelerinde) nesneler bir koordinat kümesiyle ifade edilir ve matrislerle üç temel geometrik dönüşüme tabi tutulur: **Döndürme (Rotasyon)**, **Yansıma (Reflection)** ve **Öteleme (Translation)**. İncelemelerde referans olarak köşeleri $A(0,0)$, $B(1,0)$, $C(1,1)$, $D(0,1)$ olan **birim kare** kullanılır; dönüşüm sonrası noktalar $A', B', C', D'$ (ardışıl dönüşümlerde $A'', A''', \dots$) ile gösterilir.

![Birim Kare Üzerinde İki Boyutlu Matris Dönüşümleri: Döndürme ve Yansıma](images/b3_rotasyon_yansima.svg)

| Dönüşüm Türü | İşlem Kuralı ($p = \begin{bmatrix} x \\ y \end{bmatrix}$) | Matris / Vektör İfadesi | Açıklama |
| :--- | :--- | :--- | :--- |
| **Orijin Etrafında Döndürme ($\theta$)** | $p' = R_{\text{orijin}}(\theta)\,p$ | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ | Nesne saat yönünün tersinde (pozitif yönde) $\theta$ açısı kadar döner. |
| **$(Ox, Oy)$ Eksenlerinin Döndürülmesi** | $p' = R_{\text{eksen}}(\theta)\,p$ | $\begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$ | Koordinat eksenleri $+\theta$ döndüğünde yeni koordinatları verir. |
| **$x$-Ekseninde Yansıma** | $p' = M_x\,p$ | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ | $x$ aynı kalır, $y \to -y$ olur. |
| **$y$-Ekseninde Yansıma** | $p' = M_y\,p$ | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ | $y$ aynı kalır, $x \to -x$ olur. |
| **Öteleme ($t = \begin{bmatrix} t_x \\ t_y \end{bmatrix}$)** | $p' = p + t$ | $\begin{bmatrix} x \\ y \end{bmatrix} + \begin{bmatrix} t_x \\ t_y \end{bmatrix}$ | Çarpma değil **vektör toplamı** yapılır; geri almak için $-t$ eklenir. |

> [!WARNING]
> **Dönüşümlerin Sırası Önemlidir:** Matris çarpımı ile vektör toplama değişmeli olmadığından, **önce döndürüp sonra ötelemek** ($p' = R p + t$) ile **önce öteleyip sonra döndürmek** ($p'' = R(p + t) = Rp + Rt$) tamamen farklı konumlar üretir!

---

<!-- LMS_EXTRA_START: Bölüm 3.2 — Çözümlü Döndürme, Öteleme ve Bileşik Dönüşüm Örnekleri (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Aşağıdaki sayısal birim kare döndürme, öteleme ve bileşik dönüşüm örnekleri temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

### 3.2. Çözümlü Dönüşüm ve Bileşik Dönüşüm Örnekleri

> **📌 Çözümlü Örnek 3.1: Birim Karenin $30^\circ$ Döndürülmesi ve Ötelenmesi**
>
> **Basit Çözüm:**
> * **a)** $p' = R(30^\circ)p \implies A'(0,0),\; B'(0{,}866;\, 0{,}5),\; C'(0{,}366;\, 1{,}366),\; D'(-0{,}5;\, 0{,}866)$.
> * **b)** $p' = R_{\text{eksen}}(30^\circ)p \implies A'(0,0),\; B'(0{,}866;\, -0{,}5),\; C'(1{,}366;\, 0{,}366),\; D'(0{,}5;\, 0{,}866)$.
> * **c)** $p' = p + (3,4)^T \implies A'(3,4),\; B'(4,4),\; C'(4,5),\; D'(3,5)$.
>
> **Çözüm:**
> * **a) Orijin etrafında $30^\circ$ döndürme:** $\cos 30^\circ = 0{,}866$, $\sin 30^\circ = 0{,}5$ için
>   $$R(30^\circ)\,[A\; B\; C\; D] = \begin{bmatrix} 0{,}866 & -0{,}5 \\ 0{,}5 & 0{,}866 \end{bmatrix}\begin{bmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0{,}866 & 0{,}366 & -0{,}5 \\ 0 & 0{,}5 & 1{,}366 & 0{,}866 \end{bmatrix}$$
>   Sonuç: $A'(0,0)$, $B'(0{,}866;\, 0{,}5)$, $C'(0{,}366;\, 1{,}366)$, $D'(-0{,}5;\, 0{,}866)$.
> * **b) $(Ox, Oy)$ eksenlerinin $30^\circ$ döndürülmesi:** $\begin{bmatrix} 0{,}866 & 0{,}5 \\ -0{,}5 & 0{,}866 \end{bmatrix}$ ile çarpılırsa $A'(0,0)$, $B'(0{,}866;\, -0{,}5)$, $C'(1{,}366;\, 0{,}366)$, $D'(0{,}5;\, 0{,}866)$ elde edilir.
> * **c) $(3, 4)^T$ vektörü ile öteleme:** Her köşeye $(3, 4)^T$ eklenerek $A'(3,4)$, $B'(4,4)$, $C'(4,5)$, $D'(3,5)$ bulunur. Orijinale döndürmek için $(-3, -4)^T$ ile öteleme yapılır.

> **📌 Çözümlü Örnek 3.2: Bileşik Dönüşümde Sıra Farkı ($50^\circ$ Döndürme ve $(-1, 2)$ Öteleme)**
>
> $ABCD$ birim karesi için $R(50^\circ) = \begin{bmatrix} 0{,}643 & -0{,}766 \\ 0{,}766 & 0{,}643 \end{bmatrix}$ ve $t = \begin{bmatrix} -1 \\ 2 \end{bmatrix}$ veriliyor.
>
> **Basit Çözüm:**
> * **a) $p' = Rp + t$:** $A'(-1;\,2),\; B'(-0{,}357;\,2{,}766),\; C'(-1{,}123;\,3{,}409),\; D'(-1{,}766;\,2{,}643)$.
> * **b) $p'' = R(p+t)$:** $A''(-2{,}175;\,0{,}520),\; B''(-1{,}532;\,1{,}286),\; C''(-2{,}298;\,1{,}929),\; D''(-2{,}941;\,1{,}163)$.
>
> **Çözüm:**
> * **a) Önce $50^\circ$ döndür, sonra $(-1, 2)$ ötele ($p' = R p + t$):**
>   $$A' = (-1;\, 2), \quad B' = (-0{,}357;\, 2{,}766), \quad C' = (-1{,}123;\, 3{,}409), \quad D' = (-1{,}766;\, 2{,}643)$$
> * **b) Önce $(-1, 2)$ ötele, sonra $50^\circ$ döndür ($p'' = R(p + t)$):**
>   Ötelenmiş köşeler $(-1,2), (0,2), (0,3), (-1,3)$ üzerine $R(50^\circ)$ uygulandığında:
>   $$A'' = (-2{,}175;\, 0{,}520), \quad B'' = (-1{,}532;\, 1{,}286), \quad C'' = (-2{,}298;\, 1{,}929), \quad D'' = (-2{,}941;\, 1{,}163)$$

![Bileşik Dönüşümlerde Sıra Önemi](images/b3_bilesik_donusum.svg)

<!-- LMS_EXTRA_END: Bölüm 3.2 — Çözümlü Döndürme, Öteleme ve Bileşik Dönüşüm Örnekleri (Ek Kaynak) -->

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

<!-- LMS_EXTRA_START: Bölüm 4.2 — Özdeğer/Özvektör Hesaplama Örnekleri ve Elastik Zar Uygulaması (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** $2\times 2$ ve $3\times 3$ matrislerin özdeğer/özvektör çözümleri ile elastik zar uygulaması temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

### 4.2. Çözümlü Özdeğer, Özvektör ve Mühendislik Uygulama Örnekleri

> **📌 Çözümlü Örnek 4.1: $2 \times 2$ Matrisin Özdeğer ve Özvektörleri**
>
> $A = \begin{bmatrix} 3/2 & 1/2 \\ 1/2 & 3/2 \end{bmatrix}$ matrisinin özdeğerlerini ve özvektörlerini bulunuz.
>
> **Basit Çözüm:**
> * $\det(A-\lambda I) = (\lambda-2)(\lambda-1) = 0 \implies \lambda_1 = 2,\; \lambda_2 = 1$.
> * $(A-\lambda I)\mathbf{v} = \mathbf{0} \implies \mathbf{v}_1 = k\begin{bmatrix} 1 & 1 \end{bmatrix}^T,\; \mathbf{v}_2 = k\begin{bmatrix} -1 & 1 \end{bmatrix}^T$ ($k\neq 0$).
>
> **Çözüm:**
> 1. **Karakteristik denklem:**
>    $$\det(A - \lambda I) = \begin{vmatrix} \frac{3}{2}-\lambda & \frac{1}{2} \\ \frac{1}{2} & \frac{3}{2}-\lambda \end{vmatrix} = \left(\frac{3}{2}-\lambda\right)^2 - \frac{1}{4} = \lambda^2 - 3\lambda + 2 = (\lambda - 2)(\lambda - 1) = 0$$
>    Özdeğerler: $\lambda_1 = 2$, $\lambda_2 = 1$.
> 2. **$\lambda_1 = 2$ için özvektör:** $-\frac{1}{2}x + \frac{1}{2}y = 0 \implies y = x \implies \mathbf{v}_1 = k\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ ($k \neq 0$, örneğin $[1, 1]^T$ veya $[3, 3]^T$).
> 3. **$\lambda_2 = 1$ için özvektör:** $\frac{1}{2}x + \frac{1}{2}y = 0 \implies y = -x \implies \mathbf{v}_2 = k\begin{bmatrix} -1 \\ 1 \end{bmatrix}$ ($k \neq 0$, örneğin $[-1, 1]^T$ veya $[2, -2]^T$).

> **📌 Çözümlü Örnek 4.2: $3 \times 3$ Simetrik Matrisin Özdeğer ve Özvektörleri**
>
> $A = \begin{bmatrix} 2 & 3 & 3 \\ 3 & -1 & 0 \\ 3 & 0 & -1 \end{bmatrix}$ matrisinin özdeğerlerini ve özvektörlerini bulunuz.
>
> **Basit Çözüm:**
> * $\det(A-\lambda I) = -(\lambda+1)(\lambda+4)(\lambda-5) = 0 \implies \lambda = -4,\; -1,\; 5$.
> * $(A-\lambda I)\mathbf{x}=\mathbf{0} \implies \mathbf{x}_1 = [-1,\;1,\;1]^T,\; \mathbf{x}_2 = [0,\;1,\;-1]^T,\; \mathbf{x}_3 = [2,\;1,\;1]^T$.
>
> **Çözüm:**
> 1. **Karakteristik denklem:**
>    $$\det(A - \lambda I) = \begin{vmatrix} 2-\lambda & 3 & 3 \\ 3 & -1-\lambda & 0 \\ 3 & 0 & -1-\lambda \end{vmatrix} = (1+\lambda)(-\lambda^2 + \lambda + 20) = -(1+\lambda)(\lambda+4)(\lambda-5) = 0$$
>    Özdeğerler: $\lambda_1 = -4$, $\lambda_2 = -1$, $\lambda_3 = 5$.
> 2. **Özvektörler:**
>    * $\lambda_1 = -4$: $6x+3y+3z=0,\; 3x+3y=0,\; 3x+3z=0 \implies y = -x,\; z = -x \implies \mathbf{x}_1 = \begin{bmatrix} -1 \\ 1 \\ 1 \end{bmatrix}$.
>    * $\lambda_2 = -1$: $3x+3y+3z=0,\; 3x=0 \implies x = 0,\; y = -z \implies \mathbf{x}_2 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}$.
>    * $\lambda_3 = 5$: $-3x+3y+3z=0,\; 3x-6y=0,\; 3x-6z=0 \implies y = z,\; x = 2y \implies \mathbf{x}_3 = \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}$.

> **📌 Çözümlü Örnek 4.3: $3 \times 3$ Simetrik Olmayan Matrisin Özdeğer ve Özvektörleri**
>
> $A = \begin{bmatrix} 2 & 1 & 1 \\ 2 & 3 & 4 \\ -1 & -1 & -2 \end{bmatrix}$ matrisinin özdeğerlerini ve özvektörlerini hesaplayınız.
>
> **Basit Çözüm:**
> * $\det(A-\lambda I) = -(\lambda+1)(\lambda-1)(\lambda-3) = 0 \implies \lambda = -1,\; 1,\; 3$.
> * $(A-\lambda I)\mathbf{x}=\mathbf{0} \implies \mathbf{x}_1 = [0,\;1,\;-1]^T,\; \mathbf{x}_2 = [1,\;-1,\;0]^T,\; \mathbf{x}_3 = [2,\;3,\;-1]^T$.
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
> **Basit Çözüm:**
> * $(5-\lambda)^2 - 9 = 0 \implies \lambda_1 = 8,\; \lambda_2 = 2$.
> * $\mathbf{v}_1 = [1,\;1]^T$ ($45^\circ$, 8 kat), $\mathbf{v}_2 = [-1,\;1]^T$ ($135^\circ$, 2 kat).
>
> **Çözüm:**
> 1. $\det(A - \lambda I) = (5-\lambda)^2 - 9 = \lambda^2 - 10\lambda + 16 = (\lambda - 8)(\lambda - 2) = 0 \implies \lambda_1 = 8,\; \lambda_2 = 2$.
> 2. $\lambda_1 = 8$ için $-3x_1 + 3x_2 = 0 \implies x_2 = x_1 \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$ ($45^\circ$ yönünde 8 kat uzama).
> 3. $\lambda_2 = 2$ için $3x_1 + 3x_2 = 0 \implies x_2 = -x_1 \implies \mathbf{v}_2 = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$ ($135^\circ$ yönünde 2 kat uzama).

![Elastik Zar Gerilmesi: Özdeğer ve Özvektörlerle Temel Yönlerin Bulunması](images/b4_elastik_zar_ozvektor.svg)

<!-- LMS_EXTRA_END: Bölüm 4.2 — Özdeğer/Özvektör Hesaplama Örnekleri ve Elastik Zar Uygulaması (Ek Kaynak) -->

<!-- TOPIC_DIVIDER: 3 | 🔄 | LAPLACE DÖNÜŞÜMÜ VE DİFERANSİYEL DENKLEMLER | Bölüm 5–6 • İleri/Ters Laplace, Kutup-Sıfır Haritası ve ODE Sistemleri -->

## Bölüm 5: Laplace Dönüşümü ve Temel Özellikleri

### 5.1. Laplace Dönüşümü Tanımı ve Temel Referans Tabloları

**Laplace dönüşümü**, zaman alanındaki ($t \ge 0$) diferansiyel denklemleri ve integro-diferansiyel devre ilişkilerini karmaşık frekans ($s = \sigma + j\omega$) alanındaki **basit cebirsel denklemlere** dönüştüren güçlü bir integral dönüşümdür:

$$F(s) = \mathcal{L}\{f(t)\} = \int_{0^-}^{\infty} f(t)\,e^{-st}\,dt$$

* **Doğrusallık (Lineerlik) Özelliği:** $a, b$ sabit olmak üzere $\mathcal{L}\{a\,f_1(t) + b\,f_2(t)\} = a\,F_1(s) + b\,F_2(s)$ sağlanır.
* **Gösterim Notu:** Aşağıdaki referans tablosunda tüm zaman alanı fonksiyonları $t < 0$ için örtük olarak sıfır kabul edilir (birim basamak fonksiyonu $\gamma(t)$ veya $u(t)$ ile çarpılmıştır; diğer değişkenlerle karışmaması için basamak fonksiyonu tabloda $\gamma(t)$ ile gösterilmiştir).

#### Tablo 5.1: Yaygın Laplace Dönüşüm Çiftleri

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

#### Tablo 5.2: Yaygın Laplace Dönüşüm Özellikleri

| Özellik | Zaman Alanı | Laplace Alanı |
| :--- | :--- | :--- |
| **Dönüşüm Tanımı** | $f(t)$ | $\displaystyle\int_{0^-}^{\infty} f(t)e^{-st}\,dt$ |
| **Doğrusallık** | $A f_1(t) + B f_2(t)$ | $A F_1(s) + B F_2(s)$ |
| **Birinci Türev** | $\dfrac{df(t)}{dt}$ | $sF(s) - f(0^-)$ |
| **İkinci Türev** | $\dfrac{d^2 f(t)}{dt^2}$ | $s^2 F(s) - s f(0^-) - \dot{f}(0^-)$ |
| **$n$. Dereceden Türev** | $\dfrac{d^n f(t)}{dt^n}$ | $s^n F(s) - \displaystyle\sum_{i=1}^{n} s^{n-i} f^{(i-1)}(0^-)$ |
| **İntegral** | $\displaystyle\int_{0}^{t} f(\lambda)\,d\lambda$ | $\dfrac{1}{s}F(s)$ |
| **Zamanla Çarpma ($s$-Türevi)** | $t\,f(t)$ | $-\dfrac{dF(s)}{ds}$ |
| **Zaman Gecikmesi** | $f(t-a)\gamma(t-a)$ ($a \ge 0$) | $e^{-as}F(s)$ |
| **Karmaşık Kaydırma ($s$-Öteleme)** | $f(t)\,e^{-at}$ (veya $e^{at}f(t)$) | $F(s+a)$ (veya $F(s-a)$) |
| **Ölçekleme** | $f(t/a)$ ($a > 0$) | $a\,F(as)$ |
| **Konvolüsyon (Evrişim)** | $f_1(t) * f_2(t)$ | $F_1(s)\cdot F_2(s)$ |
| **Başlangıç Değeri Teoremi** *(pay derecesi < payda derecesi ise)* | $\displaystyle\lim_{t\to 0^+} f(t)$ | $\displaystyle\lim_{s\to\infty} s\,F(s)$ |
| **Son Değer Teoremi** *(tüm kutuplar sol yarı düzlemdeyse, $s=0$ dahil basit olabilir)* | $\displaystyle\lim_{t\to\infty} f(t)$ | $\displaystyle\lim_{s\to 0} s\,F(s)$ |

---

<!-- LMS_EXTRA_START: Bölüm 5.2–5.4 — İntegral Türetimleri, Standart Örnekler, Kayma Teoremi, Türevler ve IVT/FVT (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Temel dönüşümlerin integral türetimi, standart/kayma teoremi örnekleri, türevlerin Laplace dönüşümü ile başlangıç ve son değer teoremi örnekleri temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

### 5.2. Temel Dönüşümlerin Türetimi ve Standart Örnekler

* **Doğrudan İntegral Türetimleri:**
  * $\mathcal{L}\{1\} = \int_0^\infty e^{-st}\,dt = \left[\frac{e^{-st}}{-s}\right]_0^\infty = \frac{1}{s}$ ($s > 0$).
  * $\mathcal{L}\{e^{at}\} = \int_0^\infty e^{-(s-a)t}\,dt = \frac{1}{s-a}$ ($s > a$).
  * $\mathcal{L}\{\sinh(at)\} = \mathcal{L}\left\{\frac{e^{at}-e^{-at}}{2}\right\} = \frac{1}{2}\left(\frac{1}{s-a} - \frac{1}{s+a}\right) = \frac{a}{s^2 - a^2}$ ($s > |a|$).
  * Kısmi integrasyon ile $\mathcal{L}\{t\} = \frac{1}{s^2}$ ve $\mathcal{L}\{\cos(at)\} = \left[\frac{e^{-st}}{s^2+a^2}(a\sin at - s\cos at)\right]_0^\infty = \frac{s}{s^2+a^2}$ elde edilir.

> **📌 Çözümlü Örnek 5.1: Standart Laplace Dönüşümü Örnekleri (7 Çözüm)**
>
> **Basit Çözüm:**
> * 1) $\frac{1}{s} + \frac{2}{s^2} - \frac{8}{s^5}$ $\quad$ 2) $\frac{2s+11}{s^2-s-2}$ $\quad$ 3) $\frac{-4s^3+18s^2-36s+450}{s^4+34s^2+225}$
> * 4) $\frac{2}{s(s^2+4)}$ $\quad$ 5) $\frac{s^2-18}{s(s^2-36)}$ $\quad$ 6) $\frac{3(\omega\cos\alpha+s\sin\alpha)}{s^2+\omega^2}$ $\quad$ 7) $\frac{16}{s(s^2-16)}$
>
> **Çözüm:**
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
> **Basit Çözüm:**
> * Her terimde $s \to s-a$ kaydırması uygulanır:
> * 1) $\frac{48}{(s-3)^5}$ $\quad$ 2) $\frac{4(s-3)}{(s-3)^2+25}$ $\quad$ 3) $\frac{8s-44}{s^2-6s+13}$ $\quad$ 4) $\frac{48}{(2s+1)(4s^2+4s+17)}$
> * 5) $\frac{5(s+2)}{s^2+4s+13}$ $\quad$ 6) $\frac{3(s-2)}{s^2-4s-12}$ $\quad$ 7) $\frac{-6(s+1)}{s(s+4)}$
>
> **Çözüm:**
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
* **Başlangıç Değeri Teoremi (IVT):** $\displaystyle\lim_{t\to 0^+} f(t) = \lim_{s\to\infty} \big[s\,F(s)\big]$
* **Son Değer Teoremi (FVT):** $\displaystyle\lim_{t\to\infty} f(t) = \lim_{s\to 0} \big[s\,F(s)\big]$

> **📌 Çözümlü Örnek 5.3: Başlangıç ve Son Değer Teoremleri**
>
> **Basit Çözüm:**
> * 1) $\lim_{s\to\infty} s\!\left(\frac{5}{s}+\frac{2s}{s^2+9}\right) = 5+2 = 7\text{ V}$.
> * 2) $\lim_{s\to 0} s\cdot\frac{3}{s+4} = 0$.
> * 3) $\lim_{s\to 0} \left[2+\frac{12s}{(s+2)^2+16}\right] = 2\text{ cm}$.
>
> **Çözüm:**
> 1. **Gerilim Fonksiyonu İlk Değeri:** $f(t) = 5 + 2\cos 3t$ için $F(s) = \frac{5}{s} + \frac{2s}{s^2+9}$.
>    $$\lim_{s\to\infty}\left[s\left(\frac{5}{s} + \frac{2s}{s^2+9}\right)\right] = \lim_{s\to\infty}\left[5 + \frac{2}{1 + 9/s^2}\right] = 5 + 2 = 7\text{ V} \quad (\text{doğrudan: } f(0) = 5 + 2\cos 0 = 7\text{ V})$$
> 2. **Üstel Sönüm:** $f(t) = 3e^{-4t} \implies \lim_{s\to 0}\left[s\cdot\frac{3}{s+4}\right] = 0$.
> 3. **Parçanın Son Durum Yer Değiştirmesi:** $f(t) = (2 + 3e^{-2t}\sin 4t)\text{ cm}$ için:
>    $$F(s) = \frac{2}{s} + \frac{12}{(s+2)^2 + 16} \implies \lim_{t\to\infty} f(t) = \lim_{s\to 0}\left[2 + \frac{12s}{(s+2)^2+16}\right] = 2\text{ cm}$$

<!-- LMS_EXTRA_END: Bölüm 5.2–5.4 — İntegral Türetimleri, Standart Örnekler, Kayma Teoremi, Türevler ve IVT/FVT (Ek Kaynak) -->

---

## Bölüm 6: Ters Laplace Dönüşümü, Kutup-Sıfır Analizi ve Diferansiyel Denklem Çözümleri

<!-- LMS_EXTRA_START: Bölüm 6 — Ters Laplace, Parçalı Kesirler, Kutuplar/Sıfırlar, ODE ve Sistemler (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Bu bölümün tamamı temel Laplace tablolarının devamı niteliğinde olup konuyu bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

### 6.1. Doğrudan Tablo Okuma ve Tam Kareye Tamamlama

$f(t) = \mathcal{L}^{-1}\{F(s)\}$ ters dönüşümü, verilen $F(s)$ kesri Tablo 5.1'deki standart kalıplara benzetilerek elde edilir. İkinci dereceden paydalarda çarpanlara ayrılma yoksa **tam kareye tamamlama** ($s^2 + bs + c = (s + \frac{b}{2})^2 + (c - \frac{b^2}{4})$) ve payı $(s + \frac{b}{2})$ cinsinden düzenleme uygulanır.

> **📌 Çözümlü Örnek 6.1: Doğrudan ve Tam Kareye Tamamlama ile Ters Laplace (8 Örnek)**
>
> **Basit Çözüm:**
> * 1) $\frac{1}{3}\sin 3t$ $\quad$ 2) $\frac{5}{3}e^{t/3}$ $\quad$ 3) $\frac{1}{2}t^3$ $\quad$ 4) $\frac{3}{\sqrt{7}}\sinh(\sqrt{7}\,t)$
> * 5) $2e^{-t}\cos 3t$ $\quad$ 6) $\frac{5}{2}e^{-t}\sinh 2t$ $\quad$ 7) $e^{2t}(4\cosh 3t + \frac{5}{3}\sinh 3t)$ $\quad$ 8) $e^{4t}(3\cos 3t + \frac{14}{3}\sin 3t)$
>
> **Çözüm:**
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
> **Basit Çözüm:**
> * **a)** $A=1, B=3 \implies e^{2t} + 3e^{-t}$.
> * **b)** $A=2, B=1, C=-4, D=3 \implies 2e^{3t} + e^{-t} - 4te^{-t} + \frac{3}{2}t^2 e^{-t}$.
> * **c)** $A=1, B=-1, C=3 \implies 1 - e^{-2t}\cos 3t + \frac{5}{3}e^{-2t}\sin 3t$.
> * **d)** $e^{-3t}(3-2t-3t^2)$ ve $2+t-4\cos(\sqrt{3}\,t)+\sqrt{3}\sin(\sqrt{3}\,t)$.
>
> **Çözüm:**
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

* **Kutuplar (`×`):** Payda polinomu $\theta(s) = 0$'ın kökleridir; $H(s)$'i **sonsuz ($\infty$)** yaparlar ve sistemin zaman yanıtının üstel/salınımlı karakterini (kararlılığını) belirlerler.
* **Sıfırlar (`○`):** Pay polinomu $\phi(s) = 0$'ın kökleridir; $H(s)$'i **sıfır** yaparlar.
* **$s$-Düzlemi (Kutup–Sıfır Haritası):** Reel eksen $\sigma$, sanal eksen $j\omega$ olacak şekilde kutuplar `×`, sıfırlar `○` ile işaretlenir.

![s-Düzleminde Kutup ve Sıfır Haritaları](images/b6_kutup_sifir_haritasi.svg)

> **📌 Çözümlü Örnek 6.3: Kutupların ve Sıfırların Belirlenmesi**
>
> **Basit Çözüm:**
> * Pay $=0 \to$ sıfırlar; payda $=0 \to$ kutuplar:
> * **1)** Sıfır: $4$; Kutuplar: $-1,\; 2$. $\quad$ **2)** Sıfır: $-3$; Kutuplar: $-1$ (çift), $-5/2$.
> * **3)** Sıfır: $-10$; Kutuplar: $0,\; -25,\; -5\pm j10$. $\quad$ **4)** Sıfırlar: $-3,\; 2$; Kutuplar: $-4,\; -1\pm j$.
>
> **Çözüm:**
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
> **Basit Çözüm:**
> * **A)** $Y(s) = \frac{12}{2s-1}-\frac{2}{s+3} \implies y(t) = 6e^{t/2} - 2e^{-3t}$.
> * **B)** $Y(s) = \frac{3(s+3)+16}{(s+3)^2+4} \implies y(t) = e^{-3t}(3\cos 2t + 8\sin 2t)$.
> * **C)** $Y(s) = -\frac{1}{s}-\frac{3}{s^2}+\frac{1}{s-3} \implies y(t) = e^{3t} - 3t - 1$.
>
> **Çözüm:**
> * **Örnek A (Gerçel Kökler):** $2y'' + 5y' - 3y = 0$, $\;y(0) = 4,\; y'(0) = 9$.
>   Laplace dönüşümü alınırsa:
>   $$2\big[s^2 Y(s) - 4s - 9\big] + 5\big[s Y(s) - 4\big] - 3Y(s) = 0 \implies (2s^2 + 5s - 3)Y(s) = 8s + 38$$
>   $$Y(s) = \frac{8s + 38}{(2s - 1)(s + 3)} = \frac{12}{2s - 1} - \frac{2}{s + 3} = \frac{6}{s - 1/2} - \frac{2}{s + 3} \implies y(t) = 6e^{t/2} - 2e^{-3t}$$
> * **Örnek B (Kompleks Eşlenik Kutuplar):** $y'' + 6y' + 13y = 0$, $\;y(0) = 3,\; y'(0) = 7$.
>   $$\big[s^2 Y - 3s - 7\big] + 6\big[sY - 3\big] + 13Y = 0 \implies Y(s) = \frac{3s + 25}{s^2 + 6s + 13} = \frac{3(s+3) + 16}{(s+3)^2 + 2^2}$$
>   $$y(t) = e^{-3t}\left(3\cos 2t + 8\sin 2t\right)$$
> * **Örnek C (Sabit Zorlamalı):** $y'' - 3y' = 9$, $\;y(0) = 0,\; y'(0) = 0$.
>   $$(s^2 - 3s)Y(s) = \frac{9}{s} \implies Y(s) = \frac{9}{s^2(s-3)} = -\frac{1}{s} - \frac{3}{s^2} + \frac{1}{s-3} \implies y(t) = e^{3t} - 3t - 1$$

---

### 6.5. Laplace Dönüşümü ile Eşzamanlı Diferansiyel Denklem Sistemleri

Kuplajlı endüktörler ($L_1 i_1' + M i_2' + R_1 i_1 = E$, $\;L_2 i_2' + M i_1' + R_2 i_2 = 0$) gibi çok gözlü elektrik devrelerinde birden fazla bilinmeyen fonksiyon aynı anda birbirine bağlı türev denklemleri oluşturur. Her denklemin Laplace dönüşümü alınarak $X(s)$ ve $Y(s)$ için 2 bilinmeyenli cebirsel denklem sistemi çözülür.

> **📌 Çözümlü Örnek 6.5: Eşzamanlı Diferansiyel Denklem Sistemleri (3 Örnek)**
>
> **Basit Çözüm:**
> * **Sistem 1:** $x(t) = 1 - 2e^t + \cos t - 2\sin t$, $\;y(t) = 2e^t - 2\cos t - \sin t$.
> * **Sistem 2:** $x(t) = 2 + \frac{1}{2}t^2$, $\;y(t) = -1 - \frac{1}{2}t^2$.
> * **Sistem 3:** $X(s)=\frac{3}{s}+\frac{5}{s+2},\; Y(s)=\frac{1}{s}+\frac{2}{s+2} \implies x(t) = 3 + 5e^{-2t}$, $\;y(t) = 1 + 2e^{-2t}$.
>
> **Çözüm:**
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

<!-- LMS_EXTRA_END: Bölüm 6 — Ters Laplace, Parçalı Kesirler, Kutuplar/Sıfırlar, ODE ve Sistemler (Ek Kaynak) -->

<!-- TOPIC_DIVIDER: 4 | 🌊 | FOURİER ANALİZİ: SERİLER, FD, AFD VE HFD | Bölüm 7–9 • Fourier Serileri, Parseval, Sürekli FD, Dairesel Konvolüsyon & HFD -->

## Bölüm 7: Fourier Serileri, Simetri Özellikleri ve Parseval Teoremi

### 7.1. Harmonik Yaklaşım, Periyodik İşaretler ve Tek/Çift Simetri

Taylor ve Maclaurin serileri sürekli ve her mertebeden türevlenebilir fonksiyonlar gerektirirken, **Fourier Serilerinin en büyük mühendislik avantajı** hem **sürekli** hem de ani zıplamalar/kesmeler içeren **süreksiz (parçalı düzgün)** periyodik sinyallere (kare dalga, testere dişi, doğrultulmuş akım/gerilim, akustik dalga) uygulanabilmesidir. Bir karmaşık dalga biçimini temel frekans ve onun tam katlarındaki sinüzoidal bileşenlerin toplamı olarak görmek (tıpkı bir müzik akorundaki tekil notaları ve ses şiddetlerini ayırmak gibi), bir devrenin her harmoniğe nasıl tepki vereceğini öngörmeyi sağlar.

* **Temel Parametreler:** $x(t + T_0) = x(t)$ şartını sağlayan en küçük pozitif $T_0$ **temel periyot**, $f_0 = \frac{1}{T_0}$ ($\text{Hz}$) **temel frekans**, $\omega_0 = \frac{2\pi}{T_0}$ ($\text{rad/s}$) **temel açısal frekans**, $n \cdot f_0$ ise **$n$'inci harmonik**tir.
* **Tek Fonksiyon ($f(-x) = -f(x)$):** Grafiği **orijine göre simetriktir** ($y=x^3,\; y=\sin x$).
* **Çift Fonksiyon ($f(-x) = f(x)$):** Grafiği **$y$-eksenine göre simetriktir** (ayna görüntüsü: $y=x^2,\; y=\cos x$).

![Tek ve Çift Fonksiyonlarda Simetri Özellikleri](images/b8_tek_cift_simetri.svg)

---

### 7.2. Fourier Katsayıları, Genlik-Faz Formu, Dirichlet Yakınsaması ve Gibbs Olayı

Periyodu $2\pi$ olan (veya $2\pi$ genişliğindeki bir aralıkta tanımlanıp dışarıda periyodik tekrarlanan) $f(x)$ fonksiyonunun trigonometrik Fourier serisi:

$$f(x) = a_0 + \sum_{n=1}^{\infty} \big(a_n\cos(nx) + b_n\sin(nx)\big)$$

$$a_0 = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\,dx \quad (\text{DC bileşen / ortalama değer}), \qquad a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(nx)\,dx, \qquad b_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(nx)\,dx$$

> [!NOTE]
> **Gösterim Uyarısı ($a_0$ ve $a_0/2$):** Bazı kaynaklarda seri $a_0 + \sum(\dots)$ yerine $\frac{a_0}{2} + \sum(\dots)$ biçiminde yazılır; bu durumda $a_0 = \frac{1}{\pi}\int f(x)\,dx$ tanımlanır ve iki kat büyür, ancak ilk terim olan **DC ortalama değer her iki gösterimde de bire bir aynıdır!** Dersimizde birincil olarak $a_0$ doğrudan ortalama değer olacak şekilde kullanılır; Parseval gibi formüllerde $\frac{a_0}{2}$ notasyonu geçerse ortalamanın karesi olarak tutarlı biçimde uygulanır.

* **Genlik–Faz (Harmonik) Gösterimi:** $a_n\cos(nx) + b_n\sin(nx) = C_n\sin(nx + \alpha_n)$ özdeşliğiyle:
  $$f(x) = a_0 + \sum_{n=1}^{\infty} C_n\sin(nx + \alpha_n), \qquad C_n = \sqrt{a_n^2 + b_n^2}, \qquad \alpha_n = \operatorname{atan2}(a_n, b_n) \;\Big(\text{yani } \tan^{-1}\!\frac{a_n}{b_n},\; b_n < 0\text{ ise }\pm\pi\text{ bölge düzeltmesiyle}\Big)$$
  (Alternatif kosinüs fazında $C_n\cos(nx + \phi_n)$ olarak yazılırsa $\phi_n = \operatorname{atan2}(-b_n, a_n)$ olur; $a_n < 0$ iken bölge düzeltmesi uygulanır.)
* **Dirichlet Yakınsama Özelliği:** Parçalı düzgün bir sinyalin Fourier serisi; süreklilik noktalarında $f(x)$ değerine, **sıçrama (süreksizlik) noktalarında ise sağ ve sol limitlerin aritmetik ortalamasına** yakınsar:
  $$S(x_0) = \frac{f(x_0^-) + f(x_0^+)}{2}$$
  Fonksiyonun tekil süreksizlik noktalarındaki değerini değiştirmek integralleri ve Fourier katsayılarını değiştirmez.
* **Gibbs Olayı:** Süreksizlik sıçramalarının hemen yanında kısmi toplam $S_N(x)$ eğrisinde bir **taşma (overshoot)** oluşur. Terim sayısı $N$ arttıkça bu taşma süreksizlik noktasına doğru sıkışır ancak kaybolmaz; çok büyük $N$ değerlerinde bile bir taraftaki tepe taşması, **toplam sıçrama yüksekliğinin yaklaşık %9'u** kadar kalır.

![Kare Dalga Fourier Kısmi Toplamları ve Gibbs Olayı](images/b8_kare_dalga_gibbs.svg)

---

### 7.3. Temel 2π Periyotlu Çözümlü Örnekler ve Önemli Trigonometrik İpuçları

İntegrallerde sık kullanılan tam sayı $n$ değerleri: $\sin(n\pi) = 0$, $\;\cos(n\pi) = (-1)^n$, $\;\cos(2n\pi) = 1$.

> **📌 Çözümlü Örnek 7.1: İki Seviyeli Kare Dalga ve Nokta Nokta Toplam**
>
> $f(x) = \begin{cases} -k, & -\pi < x < 0 \\ +k, & 0 < x < \pi \end{cases}$ ($2\pi$ periyotlu) fonksiyonunu Fourier serisine açınız ($k = 1$ ve $k = \pi$ durumlarını inceleyiniz).
>
> **Basit Çözüm:**
> * Tek simetri: $a_0 = a_n = 0$; $b_n = \frac{2k}{n\pi}[1-(-1)^n]$ (tek $n$ için $\frac{4k}{n\pi}$).
> * $f(x) = \frac{4k}{\pi}\!\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$.
> * $k=\pi,\; x=\frac{\pi}{2}$ için $S_3(\frac{\pi}{2}) = 4 - \frac{4}{3} + \frac{4}{5} = \frac{52}{15} \approx 3{,}4667$.
>
> **Çözüm:**
> 1. Tek fonksiyon simetrisinden $a_0 = 0$ ve $a_n = 0$'dır.
> 2. $b_n = \frac{2}{\pi}\int_0^\pi k\sin(nx)\,dx = \frac{2k}{n\pi}[1 - (-1)^n]$. Çift $n$ için $b_n = 0$, tek $n$ için $b_n = \frac{4k}{n\pi}$:
>    $$f(x) = \frac{4k}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$$
> 3. $k = 1$ için $f(x) = \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$ olur (süreksizlik noktaları $x = m\pi$'de seri $0$'a yakınsar).
> 4. $k = \pi$ için ilk üç terim toplamı $S_3(x) = 4\sin x + \frac{4}{3}\sin 3x + \frac{4}{5}\sin 5x$ olup $x = \pi/2$'de:
>    $$S_3\!\left(\frac{\pi}{2}\right) = 4(1) + \frac{4}{3}(-1) + \frac{4}{5}(1) = \frac{52}{15} \approx 3{,}4667$$

![Fourier Serisi Uygulamalarında Tipik Periyodik Dalga Şekilleri](images/b8_dalga_sekilleri_fs.svg)

> **📌 Çözümlü Örnek 7.2: Parçalı Rampa Fonksiyonu, Harmonik Fazı ve Sayısal Seri Toplamı**
>
> $2\pi$ periyotlu $f(x) = \begin{cases} x, & 0 < x < \pi \\ 0, & \pi < x < 2\pi \end{cases}$ fonksiyonu için:
> (a) Fourier serisini bulunuz, (b) $x = \pi$ noktasındaki seri toplamını belirleyiniz, (c) 3. harmoniğin genlik ve faz açısını bulunuz, (d) $x = 0$ yazarak $\frac{\pi^2}{8}$ toplamını elde ediniz.
>
> **Basit Çözüm:**
> * **a)** $a_0=\frac{\pi}{4}$, $a_{\text{tek}}=-\frac{2}{\pi n^2}$, $b_n=\frac{(-1)^{n+1}}{n}$:
>   $f(x)=\frac{\pi}{4}-\frac{2}{\pi}\!\left(\cos x+\frac{\cos 3x}{9}+\cdots\right)+\left(\sin x-\frac{\sin 2x}{2}+\frac{\sin 3x}{3}-\cdots\right)$.
> * **b)** $S(\pi)=\frac{\pi+0}{2}=\frac{\pi}{2}$. **c)** $C_3=0{,}341,\; \alpha_3=-0{,}209\text{ rad}$. **d)** $x=0 \implies \frac{\pi^2}{8} = 1+\frac{1}{3^2}+\frac{1}{5^2}+\cdots$.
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
> * **Ek Alıştırma Notu:** $0 < \theta < 2\pi$ aralığında $f(\theta) = \theta^2$ serisi:
>   $$\theta^2 = \frac{4\pi^2}{3} + 4\left(\cos\theta + \frac{\cos 2\theta}{2^2} + \frac{\cos 3\theta}{3^2} + \cdots\right) - 4\pi\left(\sin\theta + \frac{\sin 2\theta}{2} + \frac{\sin 3\theta}{3} + \cdots\right)$$
>   $\theta = \pi$ yazılırsa $\dfrac{\pi^2}{12} = 1 - \dfrac{1}{2^2} + \dfrac{1}{3^2} - \dfrac{1}{4^2} + \cdots$ elde edilir.

<!-- LMS_EXTRA_START: Bölüm 7.3b — Doğrultulmuş Sinüs Dalgası ve Testere Dişi Örnekleri (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Tam dalga doğrultulmuş sinüs ve $f(x)=2x$ testere dişi örnekleri temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

> **📌 Çözümlü Örnek 7.3: Tam Dalga Doğrultulmuş Sinüs Dalgası ($i(\theta) = 5\sin(\theta/2)$)**
>
> $0 < \theta < 2\pi$ aralığında $i(\theta) = 5\sin(\theta/2)$ olan $2\pi$ periyotlu doğrultulmuş akımın Fourier serisini bulunuz.
>
> **Basit Çözüm:**
> * $a_0 = \frac{10}{\pi}$, $b_n = 0$, $a_n = \frac{-20}{\pi(4n^2-1)}$.
> * $i(\theta) = \frac{20}{\pi}\!\left(\frac{1}{2} - \frac{1}{3}\cos\theta - \frac{1}{15}\cos 2\theta - \frac{1}{35}\cos 3\theta - \cdots\right)$.
>
> **Çözüm:**
> 1. $a_0 = \frac{1}{2\pi}\int_0^{2\pi} 5\sin(\theta/2)\,d\theta = \frac{5}{2\pi}\left[-2\cos(\theta/2)\right]_0^{2\pi} = \frac{10}{\pi}$.
> 2. $\sin A \cos B = \frac{1}{2}[\sin(A+B)+\sin(A-B)]$ özdeşliğiyle:
>    $$a_n = \frac{1}{\pi}\int_0^{2\pi} 5\sin\left(\frac{\theta}{2}\right)\cos(n\theta)\,d\theta = \frac{5}{\pi}\left(\frac{1}{\frac{1}{2}+n} + \frac{1}{\frac{1}{2}-n}\right) = \frac{-20}{\pi(4n^2 - 1)}$$
>    ($a_1 = -\frac{20}{3\pi}$, $a_2 = -\frac{20}{15\pi}$, $a_3 = -\frac{20}{35\pi}$).
> 3. $\sin A \sin B = -\frac{1}{2}[\cos(A+B)-\cos(A-B)]$ özdeşliğinden tüm $n$'ler için $b_n = 0$ çıkar (grafik $y$-eksenine göre çifttir).
>    $$i(\theta) = \frac{20}{\pi}\left(\frac{1}{2} - \frac{1}{1\cdot 3}\cos\theta - \frac{1}{3\cdot 5}\cos 2\theta - \frac{1}{5\cdot 7}\cos 3\theta - \cdots\right)$$

> **📌 Çözümlü Örnek 7.4: Periyodik Olmayan $f(x) = 2x$ Fonksiyonunun $(-\pi, \pi)$ Açılımı**
>
> **Basit Çözüm:**
> * Tek simetri: $a_0 = a_n = 0$, $b_n = -\frac{4}{n}(-1)^n$.
> * $f(x) = 4\!\left(\sin x - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \frac{\sin 4x}{4} + \cdots\right)$.
>
> **Çözüm:**
> Tek fonksiyon olduğundan $a_0 = a_n = 0$'dır. Kısmi integrasyonla:
> $$b_n = \frac{2}{\pi}\int_0^\pi 2x\sin(nx)\,dx = -\frac{4}{n}\cos(n\pi) \implies f(x) = 4\left(\sin x - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \frac{\sin 4x}{4} + \cdots\right) \quad (-\pi < x < \pi)$$

<!-- LMS_EXTRA_END: Bölüm 7.3b — Doğrultulmuş Sinüs Dalgası ve Testere Dişi Örnekleri (Ek Kaynak) -->

---

### 7.4. Simetri Kısayolları ve Yarım Aralık Açılımları

| Simetri / Uzatma Türü | Sıfırlanan Katsayılar | İntegral Kısayolları ($T = 2L$; $2\pi$ periyot için $L = \pi$) |
| :--- | :--- | :--- |
| **Çift Fonksiyon / Fourier Kosinüs Serisi** | $b_n = 0$ | $a_0^{\text{ort}} = \dfrac{1}{L}\displaystyle\int_0^L f(x)\,dx$, $\quad a_n = \dfrac{2}{L}\displaystyle\int_0^L f(x)\cos\left(\dfrac{n\pi x}{L}\right)dx$ |
| **Tek Fonksiyon / Fourier Sinüs Serisi** | $a_0 = 0,\; a_n = 0$ | $b_n = \dfrac{2}{L}\displaystyle\int_0^L f(x)\sin\left(\dfrac{n\pi x}{L}\right)dx$ |

> **📌 Çözümlü Örnek 7.5: Çift/Tek Simetri ve Yarım Aralık Açılımları (4 Örnek)**
>
> **Basit Çözüm:**
> * **a)** $f(x) = \frac{8}{\pi}\!\left(\cos x - \frac{\cos 3x}{3} + \frac{\cos 5x}{5} - \cdots\right)$
> * **b)** $|x| = \frac{\pi}{2} - \frac{4}{\pi}\!\left(\cos x + \frac{\cos 3x}{9} + \frac{\cos 5x}{25} + \cdots\right)$
> * **c)** $f(x) = \frac{32}{\pi^3}\sum_{k=1}^{\infty}\frac{1}{(2k-1)^3}\sin\!\left(\frac{(2k-1)\pi x}{2}\right)$
> * **d)** $e^x = \frac{e^\pi-1}{\pi} + \frac{2}{\pi}\sum_{n=1}^{\infty}\frac{(-1)^n e^\pi - 1}{n^2+1}\cos(nx)$
>
> **Çözüm:**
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

### 7.5. Keyfi Periyot (L veya T₀) ve Üstel (Kompleks) Fourier Serisi

* **Keyfi Periyot ($L$):** Periyodu $2\pi$ yerine $L$ olan bir fonksiyon için açısal frekans $\frac{2\pi}{L}$ olur:
  $$f(x) = a_0 + \sum_{n=1}^{\infty}\left[a_n\cos\left(\frac{2\pi n x}{L}\right) + b_n\sin\left(\frac{2\pi n x}{L}\right)\right]$$
  $$a_0 = \frac{1}{L}\int_{-L/2}^{L/2} f(x)\,dx, \qquad a_n = \frac{2}{L}\int_{-L/2}^{L/2} f(x)\cos\left(\frac{2\pi n x}{L}\right)dx, \qquad b_n = \frac{2}{L}\int_{-L/2}^{L/2} f(x)\sin\left(\frac{2\pi n x}{L}\right)dx$$

> **📌 Çözümlü Örnek 7.6: Keyfi Periyotlu Gerilim ve Testere Dişi Sinyalleri**
>
> **Basit Çözüm:**
> * **a) $L=8\text{ ms}$:** $V(t) = 5 + \frac{20}{\pi}\!\left[\sin\!\left(\frac{\pi t}{4}\right) + \frac{1}{3}\sin\!\left(\frac{3\pi t}{4}\right) + \frac{1}{5}\sin\!\left(\frac{5\pi t}{4}\right) + \cdots\right]$.
> * **b) $L=3$:** $f(t) = \frac{3}{2} - \frac{3}{\pi}\!\left[\sin\!\left(\frac{2\pi t}{3}\right) + \frac{1}{2}\sin\!\left(\frac{4\pi t}{3}\right) + \frac{1}{3}\sin\!\left(\frac{6\pi t}{3}\right) + \cdots\right]$.
>
> **Çözüm:**
> * **a) $L = 8\text{ ms}$ Periyotlu Kare Dalga Gerilimi:** $V(t) = 0$ ($-4 < t < 0$), $V(t) = 10\text{ V}$ ($0 < t < 4\text{ ms}$).
>   $a_0 = \frac{1}{8}\int_0^4 10\,dt = 5\text{ V}$, $a_n = 0$, $b_n = \frac{1}{4}\int_0^4 10\sin\left(\frac{n\pi t}{4}\right)dt = \frac{10}{n\pi}[1 - (-1)^n]$:
>   $$V(t) = 5 + \frac{20}{\pi}\left[\sin\left(\frac{\pi t}{4}\right) + \frac{1}{3}\sin\left(\frac{3\pi t}{4}\right) + \frac{1}{5}\sin\left(\frac{5\pi t}{4}\right) + \cdots\right] \quad (t\text{ ms cinsinden})$$
> * **b) $L = 3$ Periyotlu Testere Dişi:** $f(t) = t$ ($0 < t < 3$).
>   $a_0 = \frac{1}{3}\int_0^3 t\,dt = \frac{3}{2}$, $a_n = 0$, $b_n = \frac{2}{3}\int_0^3 t\sin\left(\frac{2\pi n t}{3}\right)dt = -\frac{3}{\pi n}$:
>   $$f(t) = \frac{3}{2} - \frac{3}{\pi}\left[\sin\left(\frac{2\pi t}{3}\right) + \frac{1}{2}\sin\left(\frac{4\pi t}{3}\right) + \frac{1}{3}\sin\left(\frac{6\pi t}{3}\right) + \cdots\right]$$

* **Üstel (Kompleks) Fourier Serisi:** Euler formülüyle pozitif ve negatif frekanslar birleştirilir (reel değerli, $T_0$ periyotlu $x(t)$ için):
  $$x(t) = \sum_{n=-\infty}^{\infty} X_n\,e^{j 2\pi \frac{n}{T_0} t} = X_0 + 2\sum_{n=1}^{\infty} |X_n|\cos\left(2\pi\frac{n}{T_0}t + \angle X_n\right)$$
  $$X_n = \frac{1}{T_0}\int_{\alpha}^{\alpha + T_0} x(t)\,e^{-j 2\pi \frac{n}{T_0} t}\,dt, \qquad X_0 = a_0, \qquad X_n = \frac{a_n - j b_n}{2}\;(n \ge 1), \qquad X_{-n} = X_n^* = \frac{a_n + j b_n}{2}$$
  $$|X_n| = \frac{1}{2}\sqrt{a_n^2 + b_n^2}, \qquad \angle X_n = \operatorname{atan2}(-b_n, a_n) \qquad (n \ge 1)$$

---

### 7.6. Parseval Teoremi ile Sinyal Gücü ve Seri Toplamları

Elektrik mühendisliğinde periyodik bir $x(t)$ sinyalinin $1\,\Omega$ direnç üzerinde harcadığı ortalama güç zaman domeninde de frekans domeninde de (harmoniklerin kareleri toplamı) **bire bir aynıdır** ($c_n \equiv X_n$):

$$P_{\text{ort}} = \frac{1}{T}\int_{t_0}^{t_0+T} |x(t)|^2\,dt = \underbrace{\left(\frac{a_0^{\text{ikili}}}{2}\right)^2}_{a_0^{\text{ort}\,2}} + \frac{1}{2}\sum_{n=1}^{\infty}\left(a_n^2 + b_n^2\right) = \sum_{n=-\infty}^{\infty} |c_n|^2$$

![Parseval Teoremi: 10 V Kare Dalganın Harmonik Güç Dağılımı](images/b8_parseval_harmonik_guc.svg)

> **📌 Çözümlü Örnek 7.7: Parseval Teoremi ile Harmonik Güç Oranı**
>
> Genliği $V_0 = 10\text{ V}$ olan simetrik kare dalga ($+10\text{ V}$ ve $-10\text{ V}$) $1\,\Omega$ yüke uygulanıyor. İlk üç tek harmoniğin ($n=1, 3, 5$) taşıdığı gücün toplam güce oranını (%) bulunuz.
>
> **Basit Çözüm:**
> * $P_{\text{toplam}} = 10^2 = 100\text{ W}$, $P_n = \frac{1}{2}\!\left(\frac{40}{n\pi}\right)^2$.
> * $P_1 + P_3 + P_5 = 81{,}06 + 9{,}01 + 3{,}24 = 93{,}31\text{ W} \implies \mathbf{\%93{,}31}$.
>
> **Çözüm:**
> * **Zaman Domeninde Toplam Güç:** $P_{\text{toplam}} = \frac{1}{T}\left(\int_0^{T/2} 100\,dt + \int_{T/2}^T 100\,dt\right) = 100\text{ W}$.
> * **Frekans Domeninde Harmonik Güçler:** $b_n = \frac{4V_0}{n\pi} = \frac{40}{n\pi}$ ($n = 1, 3, 5, \dots$) ve $P_n = \frac{1}{2}b_n^2$:
>   * $P_1 = \frac{1}{2}(40/\pi)^2 \approx 81{,}06\text{ W}$
>   * $P_3 = \frac{1}{2}(40/(3\pi))^2 \approx 9{,}01\text{ W}$
>   * $P_5 = \frac{1}{2}(40/(5\pi))^2 \approx 3{,}24\text{ W}$
> * **Oran:** $P_{\{1,3,5\}} = 81{,}06 + 9{,}01 + 3{,}24 = 93{,}31\text{ W} \implies \text{Oran} = \dfrac{93{,}31}{100} \times 100 = \mathbf{\%93{,}31}$.

> **📌 Çözümlü Örnek 7.8: Testere Dişi Sinyalinde Parseval ile $\sum_{n=1}^{\infty} \frac{1}{n^2}$ İspatı**
>
> $2\pi$ periyotlu ve $(-\pi, \pi)$ aralığında $i(t) = t\text{ A}$ testere dişi akım sinyali veriliyor.
>
> **Basit Çözüm:**
> * $c_0 = 0$, $|c_n|^2 = \frac{1}{n^2}$; $P_{\text{ort}} = \frac{1}{2\pi}\int_{-\pi}^\pi t^2\,dt = \frac{\pi^2}{3}$.
> * $2\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{3} \implies \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$.
>
> **Çözüm:**
> * **a) Kompleks Katsayılar ($\omega_0 = 1$):** $c_0 = \frac{1}{2\pi}\int_{-\pi}^\pi t\,dt = 0$; $\;n \neq 0$ için:
>   $$c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} t e^{-jnt}\,dt = \frac{1}{2\pi}\left[\frac{t e^{-jnt}}{-jn} - \frac{e^{-jnt}}{(-jn)^2}\right]_{-\pi}^{\pi} = \frac{(-1)^n}{-jn} = \frac{j(-1)^n}{n} \implies |c_n|^2 = \frac{1}{n^2}$$
> * **b) Parseval Eşitlemesi:**
>   $$P_{\text{ort}} = \frac{1}{2\pi}\int_{-\pi}^{\pi} t^2\,dt = \frac{1}{2\pi}\left[\frac{t^3}{3}\right]_{-\pi}^{\pi} = \frac{\pi^2}{3}$$
>   Frekans domeninde $P_{\text{ort}} = |c_0|^2 + \sum_{n\neq 0}|c_n|^2 = 2\sum_{n=1}^{\infty}\frac{1}{n^2}$ olduğundan:
>   $$2\sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{3} \implies \sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6}$$

---

## Bölüm 8: Sürekli Zamanlı Fourier Dönüşümü (FD)

### 8.1. Fourier Dönüşümünün Tanımı ve Temel Dönüşüm Çiftleri

Fourier serileri sonlu bir $T_0$ periyoduyla tekrarlayan periyodik sinyaller için geçerlidir. Bir sinyal **periyodik değilse** ve tüm $(-\infty, \infty)$ zaman ekseninde tanımlıysa ($T_0 \to \infty$ limiti), ayrık harmonik katsayılar sürekli bir frekans fonksiyonu olan **Fourier Dönüşümüne (FD)** dönüşür. $X(f)$ genellikle karmaşıktır; genliği ve fazı, işaretin her frekanstaki bileşeninin büyüklüğünü ve faz açısını temsil eder. Elektrik mühendisliğinde $X(f)$, güç spektrumundan ayırt edilmek için zaman zaman **gerilim spektrumu (tayf)** olarak da adlandırılır.

* **$f$ ($\text{Hz}$) Formu (Birincil Gösterim):**
  $$X(f) = \mathcal{F}\{x(t)\} = \int_{-\infty}^{\infty} x(t)\,e^{-j2\pi f t}\,dt, \qquad x(t) = \mathcal{F}^{-1}\{X(f)\} = \int_{-\infty}^{\infty} X(f)\,e^{j2\pi f t}\,df$$
* **$\omega = 2\pi f$ ($\text{rad/s}$) Formu:**
  $$X(\omega) = \int_{-\infty}^{\infty} x(t)\,e^{-j\omega t}\,dt, \qquad x(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty} X(\omega)\,e^{j\omega t}\,d\omega$$
* **Çift Gösterimi:** $x(t) \Longleftrightarrow X(f)$.

![Temel Fourier Dönüşümü Çiftleri: Dikdörtgen Darbe ve Dürtü](images/b9_rect_sinc_delta.svg)

> **📌 Çözümlü Örnek 8.1: Dikdörtgen Darbe $\Pi(t) \Longleftrightarrow \operatorname{sinc}(f)$**
>
> $t \in \left[-\frac{1}{2}, \frac{1}{2}\right]$ aralığında $x(t) = 1$, dışında $0$ olan birim dikdörtgen darbe işaretinin Fourier dönüşümünü bulunuz.
>
> **Basit Çözüm:**
> * $\int_{-1/2}^{1/2} e^{-j2\pi ft}\,dt = \dfrac{e^{j\pi f}-e^{-j\pi f}}{j2\pi f} = \dfrac{\sin(\pi f)}{\pi f} = \operatorname{sinc}(f)$.
>
> **Çözüm:**
> $$\mathcal{F}\{x(t)\} = \int_{-1/2}^{1/2} 1 \cdot e^{-j2\pi f t}\,dt = \left[\frac{e^{-j2\pi f t}}{-j2\pi f}\right]_{-1/2}^{1/2} = \frac{e^{-j\pi f} - e^{j\pi f}}{-j2\pi f} = \frac{e^{j\pi f} - e^{-j\pi f}}{j2\pi f} = \frac{\sin(\pi f)}{\pi f} = \operatorname{sinc}(f)$$

> **📌 Çözümlü Örnek 8.2: Birim Dürtü Fonksiyonu $\delta(t) \Longleftrightarrow 1$**
>
> **Basit Çözüm:**
> * Eleme özelliği ($t=0$): $\mathcal{F}\{\delta(t)\} = \int_{-\infty}^{\infty} \delta(t)e^{-j2\pi ft}\,dt = e^0 = 1$.
>
> **Çözüm:**
> $\delta(t)$ dürtü (impuls) fonksiyonunun eleme (sifting) özelliği kullanılırsa:
> $$\mathcal{F}\{\delta(t)\} = \int_{-\infty}^{\infty} \delta(t)\,e^{-j2\pi f t}\,dt = e^{0} = 1$$
> Benzer şekilde $\int_{-\infty}^{\infty} \delta(f)\,e^{j2\pi f t}\,df = 1$ sağlanır. **Fiziksel Yorum:** Bir dürtü sinyalinin tayfında **birim genlik** ve **sıfır faz** ile **tüm frekanslar** eşit ağırlıkta mevcuttur.

> **📌 Çözümlü Örnek 8.3: Signum (İşaret) Fonksiyonu $\operatorname{sgn}(t) \Longleftrightarrow \frac{1}{j\pi f}$**
>
> $t > 0$ için $+1$, $t < 0$ için $-1$ olan $\operatorname{sgn}(t)$ işaretinin Fourier dönüşümünü limit yaklaşımıyla bulunuz.
>
> **Basit Çözüm:**
> * $X_n(f) = \dfrac{-j4\pi f}{1/n^2 + 4\pi^2 f^2} \xrightarrow{n\to\infty} \dfrac{-j}{\pi f} = \dfrac{1}{j\pi f}$.
> * Genlik: $\frac{1}{\pi |f|}$; faz: $f<0$ için $+\frac{\pi}{2}$, $f>0$ için $-\frac{\pi}{2}$.
>
> **Çözüm:** Mutlak integrallenebilir yaklaşım dizisi $x_n(t) = \begin{cases} e^{-t/n}, & t > 0 \\ -e^{t/n}, & t < 0 \\ 0, & t = 0 \end{cases}$ tanımlanır:
> $$X_n(f) = -\int_{-\infty}^{0} e^{t\left(\frac{1}{n} - j2\pi f\right)}\,dt + \int_{0}^{\infty} e^{-t\left(\frac{1}{n} + j2\pi f\right)}\,dt = \frac{-1}{\frac{1}{n} - j2\pi f} + \frac{1}{\frac{1}{n} + j2\pi f} = \frac{-j4\pi f}{\frac{1}{n^2} + 4\pi^2 f^2}$$
> $n \to \infty$ limiti alınırsa:
> $$\mathcal{F}\{\operatorname{sgn}(t)\} = \lim_{n\to\infty} X_n(f) = \frac{-j4\pi f}{4\pi^2 f^2} = \frac{-j}{\pi f} = \frac{1}{j\pi f}$$
> Genlik tayfı $|\mathcal{F}\{\operatorname{sgn}(t)\}| = \frac{1}{\pi |f|}$ çift simetrik hiperbolik eğri, faz tayfı ise $f < 0$ için $+\frac{\pi}{2}$ ve $f > 0$ için $-\frac{\pi}{2}$ olan tek fonksiyondur.

![Signum İşareti ve Genlik ile Faz Tayfları](images/b9_sgn_spektrum.svg)

---

<!-- LMS_EXTRA_START: Bölüm 8.2 — Hermitik Simetri, Bant Genişliği ve Fourier Dönüşümünün 11 Temel Özelliği (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Sürekli zamanlı Fourier dönüşümünün Hermitik simetrisi, bant genişliği tanımı, 11 temel özelliği ve 8 çözümlü örneği temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

### 8.2. Hermitik Simetri, Bant Genişliği ve FD'nin 11 Temel Özelliği

* **Hermitik Simetri (Gerçel Sinyaller İçin):** $x(t) \in \mathbb{R}$ ise $X(-f) = X^*(f)$ sağlanır; yani $\operatorname{Re}[X(f)]$ ve $|X(f)|$ **çift**, $\operatorname{Im}[X(f)]$ ve $\angle X(f)$ **tek** fonksiyonlardır.
* **İşaret Bant Genişliği ($BW$):** Pozitif frekans ekseninde sinyalin içerdiği en yüksek ve en düşük frekans arasındaki farktır: $BW = W_{\max} - W_{\min}$.

| Özellik | Zaman Alanı | Frekans Alanı ($f$ Domeni) |
| :--- | :--- | :--- |
| **1. Doğrusallık** | $a\,x_1(t) + b\,x_2(t)$ | $a\,X_1(f) + b\,X_2(f)$ |
| **2. Çifteşlik (Duality)** | $X(t)$ | $x(-f)$ *(ve $X(-t) \leftrightarrow x(f)$)* |
| **3. Zamanda Öteleme** | $x(t - t_0)$ | $e^{-j2\pi f t_0}\,X(f)$ *(genliği değiştirmez, doğrusal faz ekler)* |
| **4. Zamanda Ölçekleme** | $x(at)$ ($a \neq 0$) | $\dfrac{1}{\lvert a\rvert} X\!\left(\dfrac{f}{a}\right)$ |
| **5. Konvolüsyon (Evrişim)** | $x(t) * y(t) = \int_{-\infty}^{\infty} x(\tau)y(t-\tau)\,d\tau$ | $X(f)\cdot Y(f)$ *(DZD sistem analizi için temel araç)* |
| **6. Modülasyon (Frekans Öteleme)** | $x(t)\,e^{j2\pi f_0 t}$ | $X(f - f_0)$ |
| **7. Otokorelasyon (Özilişki)** | $R_x(\tau) = \int_{-\infty}^{\infty} x(t)x^*(t-\tau)\,dt$ | $\lvert X(f)\rvert^2$ *(enerji tayfı yoğunluğu)* |
| **8. Zamanda Türev** | $\dfrac{d^n}{dt^n}x(t)$ | $(j2\pi f)^n\,X(f)$ |
| **9. Frekansta Türev** | $t^n\,x(t)$ | $\left(\dfrac{j}{2\pi}\right)^n \dfrac{d^n}{df^n}X(f)$ |
| **10. Zamanda İntegral** | $\displaystyle\int_{-\infty}^{t} x(\tau)\,d\tau$ | $\dfrac{X(f)}{j2\pi f} + \dfrac{1}{2}X(0)\,\delta(f)$ |
| **11. Momentler** | $\displaystyle\int_{-\infty}^{\infty} t^n x(t)\,dt$ | $\left.\left(\dfrac{j}{2\pi}\right)^n \dfrac{d^n}{df^n}X(f)\right\rvert_{f=0}$ |

![Modülasyon Özelliği ve Tayfın Kayması](images/b9_modulasyon_tayfi.svg)

> **📌 Çözümlü Örnek 8.4: FD Özellikleri ile 8 Örnek Uygulaması**
>
> **Basit Çözüm:**
> * 1) $\frac{1}{2}\delta(f) + \frac{1}{j2\pi f}$ $\quad$ 2) $\Pi(f)$ $\quad$ 3) $e^{-j3\pi f}\operatorname{sinc}(f)$ $\quad$ 4) $12e^{-j4\pi f}\operatorname{sinc}(4f)$
> * 5) $\delta(f-f_0)$ $\quad$ 6) $\frac{1}{2}[\delta(f-f_0)+\delta(f+f_0)]$ $\quad$ 7) $\frac{1}{2}[X(f-f_0)+X(f+f_0)]$ $\quad$ 8) $\frac{1}{2}[\operatorname{sinc}(f-\frac{1}{2})+\operatorname{sinc}(f+\frac{1}{2})]$
>
> **Çözüm:**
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

<!-- LMS_EXTRA_END: Bölüm 8.2 — Hermitik Simetri, Bant Genişliği ve Fourier Dönüşümünün 11 Temel Özelliği (Ek Kaynak) -->

---

## Bölüm 9: Ayrık Fourier Dönüşümü (AFD), Dairesel Konvolüsyon ve Hızlı Fourier Dönüşümü (HFD)

<!-- LMS_EXTRA_START: Bölüm 9.1 — Ayrık Fourier Dönüşümü (AFD / DFT) ve Temel Özellikleri (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** AFD (DFT) ve Ters AFD tanımları, 3-noktalı AFD örneği ve AFD özellikleri temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir. (Dairesel konvolüsyon örnekleri 9.2 alt bölümünde ana metin olarak yer almaktadır.)

### 9.1. Ayrık Fourier Dönüşümü (AFD / DFT) ve Özellikleri

Dijital sinyal işlemede sonlu uzunlukta ($N$ örnekli) bir ayrık zamanlı $x[n]$ dizisinin frekans bileşenlerini ($N$ adet eşit aralıklı ayrık frekans noktasında) hesaplamak için **Ayrık Fourier Dönüşümü (AFD / DFT)** kullanılır:

$$\textbf{İleri AFD: } X[k] = \sum_{n=0}^{N-1} x[n]\,e^{-j\frac{2\pi}{N}k n}, \qquad k = 0, 1, \dots, N-1$$
$$\textbf{Ters AFD (IDFT): } x[n] = \frac{1}{N}\sum_{k=0}^{N-1} X[k]\,e^{+j\frac{2\pi}{N}k n}, \qquad n = 0, 1, \dots, N-1$$

* **Temel AFD Özellikleri:**
  * **Doğrusallık:** $a\,x_1[n] + b\,x_2[n] \xleftrightarrow{\text{AFD}} a\,X_1[k] + b\,X_2[k]$.
  * **Dairesel Öteleme:** $N$ noktalı dizide bir uçtan dışarı kayan örnekler çembersel olarak diğer uçtan içeri girer.
  * **Çifteşlik:** $x[n] \xleftrightarrow{\text{AFD}} X[k] \implies X[n] \xleftrightarrow{\text{AFD}} N\,x[(-k)_{\bmod N}]$.
  * **Dairesel Konvolüsyon:** $x_3[n] = \displaystyle\sum_{m=0}^{N-1} x_1[m]\,x_2[(n - m)_{\bmod N}] \xleftrightarrow{\text{AFD}} X_3[k] = X_1[k]\cdot X_2[k]$.

> **📌 Çözümlü Örnek 9.1: 3-Noktalı AFD ve Genlik–Faz Spektrumları**
>
> $x[n] = [2,\; 3,\; 1]$ ($N = 3$) dizisinin AFD'sini ($X[k]$) hesaplayarak genlik ($|X[k]|$) ve faz ($\angle X[k]$) spektrumlarını belirleyiniz.
>
> **Basit Çözüm:**
> * $X[0] = 2+3+1 = 6\angle 0$.
> * $X[1] = 2 + 3e^{-j2\pi/3} + e^{-j4\pi/3} = -j1{,}732 = 1{,}732e^{-j\pi/2}$.
> * $X[2] = X^*[1] = +j1{,}732 = 1{,}732e^{+j\pi/2}$.
>
> **Çözüm ($\frac{2\pi}{N} = \frac{2\pi}{3}$):**
> * **$k = 0$ ($\Omega = 0$):** $X[0] = 2 + 3 + 1 = 6 \implies |X[0]| = 6,\; \angle X[0] = 0$.
> * **$k = 1$ ($\Omega = \frac{2\pi}{3}$):**
>   $$X[1] = 2 + 3e^{-j\frac{2\pi}{3}} + 1e^{-j\frac{4\pi}{3}} = 2 + 3(-0{,}5 - j0{,}866) + (-0{,}5 + j0{,}866) = -j1{,}732 = 1{,}732\,e^{-j\pi/2}$$
> * **$k = 2$ ($\Omega = \frac{4\pi}{3}$):**
>   $$X[2] = 2 + 3e^{-j\frac{4\pi}{3}} + 1e^{-j\frac{8\pi}{3}} = 2 + 3(-0{,}5 + j0{,}866) + (-0{,}5 - j0{,}866) = +j1{,}732 = 1{,}732\,e^{+j\pi/2}$$

![3-Noktalı AFD ve Genlik/Faz Spektrumları](images/b10_afd_3nokta_spektrum.svg)

<!-- LMS_EXTRA_END: Bölüm 9.1 — Ayrık Fourier Dönüşümü (AFD / DFT) ve Temel Özellikleri (Ek Kaynak) -->

---

### 9.2. Dairesel Konvolüsyon: Eş Merkezli Çemberler Yöntemi ve Frekans Doğrulaması

Farklı uzunluktaki iki ayrık dizi ($N_1$ ve $N_2$) dairesel konvolüsyona sokulmadan önce, kısa olan dizinin sonuna **sıfır eklenerek (zero-padding)** her iki dizinin uzunluğu $N = \max(N_1, N_2)$'ye eşitlenir. Zaman alanında $x_3[n] = x_1[n] \circledast_N x_2[n]$ sonucunu hatasız bulmak için **Eş Merkezli Çemberler Yöntemi** uygulanır:

1. **İç Çember ($x_1[n]$ — Sabit):** Saat $3$ konumundan başlayarak **saat yönünde (CW)** $x_1[0], x_1[1], \dots, x_1[N-1]$ değerleri yerleştirilir ve tüm adımlarda sabit kalır.
2. **Dış Çember ($x_2[n]$ — Döner):** $n = 0$ adımında $x_2[0]$, saat $3$ konumunda $x_1[0]$ ile hizalanır; kalan elemanlar ($x_2[1], \dots, x_2[N-1]$) **saat yönünün tersinde (CCW)** dizilir.
3. **Çarp–Topla ve Döndür:** Her adımda hizalanan iç–dış eleman çiftleri çarpılıp toplanarak $x_3[n]$ bulunur. Bir sonraki $n$ değerine geçerken dış çember ($x_2$) **saat yönünde 1 adım** döndürülür.
4. **Frekans Domeni Doğrulaması:** $X_3[k]$ sonucu doğrudan $x_3[n]$'in AFD'si alınarak veya $X_1[k] \cdot X_2[k]$ noktasal çarpımıyla kontrol edilebilir.

![Eş Merkezli Çemberler Yöntemiyle Dairesel Konvolüsyon](images/b10_dairesel_konvolusyon_cember.svg)

> **📌 Çözümlü Örnek 9.2: 4-Noktalı Dairesel Konvolüsyon ve $X_1[k]\cdot X_2[k]$ Doğrulaması**
>
> $x_1[n] = [1,\; 0,\; 2,\; 1]$ ve $x_2[n] = [1,\; 2,\; 3,\; 4]$ ($N = 4$) için $x_3[n] = x_1[n] \circledast_4 x_2[n]$ dizisini ve AFD'si $X_3[k]$'yı iki ayrı yöntemle bulunuz.
>
> **Basit Çözüm:**
> * Çemberlerle: $x_3[n] = [9,\; 13,\; 9,\; 9]$.
> * AFD ($W_4^1=-j$): $X_3[k] = [40,\; -j4,\; -4,\; j4] = X_1[k]\cdot X_2[k]$.
>
> **Çözüm:**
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

> **📌 Çözümlü Örnek 9.3: Sıfır Eklemeli Dairesel Konvolüsyon**
>
> $x_1[n] = [1,\; 0,\; 2,\; -1]$ ($N_1=4$) ve $x_2[n] = [0,\; 2,\; 3]$ ($N_2=3$) için $x_3$'ün AFD'sini bulunuz.
>
> **Basit Çözüm:**
> * Sıfır ekleme: $x_2 = [0, 2, 3, 0] \implies$ çemberlerle $x_3[n] = [4,\; -1,\; 3,\; 4]$.
> * AFD: $X_3[k] = [10,\; 1+j5,\; 4,\; 1-j5]$.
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

<!-- LMS_EXTRA_START: Bölüm 9.2b ve 9.3 — Ek Konvolüsyon Örneği ve Hızlı Fourier Dönüşümü (HFD / FFT) (Ek Kaynak) -->

> [!EXTRA]
> **Ek Kaynak Notu:** Aşağıdaki üçüncü dairesel konvolüsyon örneği ile **Hızlı Fourier Dönüşümü (HFD / Radix-2 DIT-FFT)** konu anlatımı ve 8-noktalı çözümlü örneği temel konu anlatımını bütünleştirmek amacıyla ek kaynaklardan derlenmiştir.

> **📌 Çözümlü Örnek 9.4: Ek Dairesel Konvolüsyon Örneği ($[1,2,3,4] \circledast [1,1]$)**
>
> **Basit Çözüm:**
> * $x_2 = [1, 1, 0, 0] \implies x_3[n] = [5,\; 3,\; 5,\; 7]$.
> * $X_3[k] = X_1[k]\cdot X_2[k] = [20,\; j4,\; 0,\; -j4]$.
>
> **Çözüm:**
> $x_1[n] = [1,\; 2,\; 3,\; 4]$ ve $x_2[n] = [1,\; 1] \xrightarrow{\text{zero-pad}} [1,\; 1,\; 0,\; 0]$ ($N=4$) için:
> * Çemberlerle: $x_3[0] = 5$, $x_3[1] = 3$, $x_3[2] = 5$, $x_3[3] = 7 \implies x_3[n] = [5,\; 3,\; 5,\; 7]$.
> * Doğrulama: $X_1[k] = [10,\; -2+j2,\; -2,\; -2-j2]$ ve $X_2[k] = [2,\; 1-j,\; 0,\; 1+j] \implies X_3[k] = [20,\; j4,\; 0,\; -j4]$.

---

### 9.3. Hızlı Fourier Dönüşümü (HFD / Radix-2 DIT-FFT)

Doğrudan $N$-noktalı AFD hesabı $N^2$ karmaşık çarpma gerektirir ($N=1024$ için bir milyonun üzerinde işlem!). **Hızlı Fourier Dönüşümü (HFD / FFT)**, **döndürme / faz faktörü (twiddle factor)** $W_N = e^{-j\frac{2\pi}{N}}$ kullanarak *"böl ve yönet"* stratejisiyle bu maliyeti $\frac{N}{2}\log_2 N$ kelebek işlemine düşürür. İki ana HFD ailesi vardır: **Zamanda Örnek Seyreltme (DIT)** ve **Frekansta Örnek Seyreltme (DIF)**; dersimizde Radix-2 DIT yöntemi kullanılır.

#### Radix-2 DIT Kelebek Bağıntıları ve Bit-Tersleme Sıralaması

Dizi çift indisli $x_1[n] = x[2n]$ ve tek indisli $x_2[n] = x[2n+1]$ olarak iki $N/2$'lik alt diziye bölünürse:
$$X[k] = \sum_{n=0}^{\frac{N}{2}-1} x_1[n]\,W_{N/2}^{kn} + W_N^k \sum_{n=0}^{\frac{N}{2}-1} x_2[n]\,W_{N/2}^{kn} = X_1[k] + W_N^k\,X_2[k]$$
Periyodiklik ($X_1[k+N/2] = X_1[k]$) ve döndürme faktörü simetrisi ($W_N^{k+N/2} = -W_N^k$) kullanıldığında her $k = 0, 1, \dots, \frac{N}{2}-1$ için tek bir $W_N^k X_2[k]$ çarpımıyla **iki çıkış birden** hesaplanır:

$$X[k] = X_1[k] + W_N^k\,X_2[k], \qquad X\!\left[k + \frac{N}{2}\right] = X_1[k] - W_N^k\,X_2[k]$$

> [!NOTE]
> **İsimlendirme Notu:** Bazı kaynaklarda $0$-tabanlı çift indisli $(0, 2, 4, 6)$ elemanlar $1$-tabanlı sırada *1., 3., 5., 7. terimler* olduğu için $x_t$ ("tek sıra"), $0$-tabanlı tek indisli $(1, 3, 5, 7)$ elemanlar ise $x_{\text{ç}}$ ("çift sıra") olarak adlandırılmıştır ($x[0]$ daima ilk gruptadır). Matematiksel bölünme ve aşağıdaki **bit-tersleme (bit-reversal)** giriş sırası standart Radix-2 DIT ile bire bir aynıdır!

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

![8-Noktalı Radix-2 DIT-HFD Bölünme ve Kelebek Birleştirme Ağacı](images/b10_hfd_8nokta_agaci.svg)

> **📌 Çözümlü Örnek 9.5: 8-Noktalı Radix-2 DIT-HFD Uygulaması**
>
> $x[n] = [1,\; 3,\; 0,\; 2,\; 4,\; 1,\; 0,\; 2]$ ($N = 8$) dizisinin HFD'sini zamanda örnek seyreltme (DIT) yöntemiyle hesaplayınız.
>
> **Basit Çözüm:**
> * $N=2$: $X_{tt}=[5,-3],\; X_{t\text{ç}}=[0,0],\; X_{\text{ç}t}=[4,2],\; X_{\text{ç}\text{ç}}=[4,0]$.
> * $N=4$: $X_t=[5,-3,5,-3],\; X_{\text{ç}}=[8,2,0,2]$.
> * $N=8$ kelebekleri: $X[k] = [13,\; -1{,}586-j1{,}414,\; 5,\; -4{,}414-j1{,}414,\; -3,\; -4{,}414+j1{,}414,\; 5,\; -1{,}586+j1{,}414]$.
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

<!-- LMS_EXTRA_END: Bölüm 9.2b ve 9.3 — Ek Konvolüsyon Örneği ve Hızlı Fourier Dönüşümü (HFD / FFT) (Ek Kaynak) -->

<!-- TOPIC_DIVIDER: 5 | 🎯 | HIZLI ÖZET VE SINAV ÇALIŞMA SETİ | Bölüm 10–11 • Formül Özeti, Sınav Stratejisi, 16 Problem ve Kavram Bankası -->

## Bölüm 10: Hızlı Başvuru Formül ve Kavram Özeti

### 10.1. Fourier Ailesi ve Dönüşüm Seçim Haritası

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

### 10.2. Tüm Bölümler İçin Temel Formül Özeti

| Konu Alanı | Kritik Bağıntılar ve Kurallar |
| :--- | :--- |
| **Karmaşık Sayılar ve De Moivre** | $j^2 = -1$; $\;z = x+jy = r\angle\theta = r e^{j\theta}$ ($r=\sqrt{x^2+y^2}$, $\theta$ bölgeye göre!); $\;[r\angle\theta]^n = r^n\angle n\theta$; $\;n$. kökün $n$ çözümü vardır. |
| **Matris ve Determinant** | $\mathbf{A}_{m\times n}\mathbf{B}_{n\times p}=\mathbf{C}_{m\times p}$ ($AB \neq BA$); $\;A^\dagger = (A^T)^*$; $\;(A^{-1})_{mn} = (-1)^{m+n}\dfrac{M_{nm}}{\det A}$ ($\det A \neq 0$ olmalı); $\;A=(X^T X)^{-1}X^T Y$ (eğri uydurma); $\;\text{Alan}=\frac{1}{2}\lvert\det A\rvert$. |
| **2B Matris Dönüşümleri** | Orijin rotasyonu: $\begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$; $\;M_x=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$, $\;M_y=\begin{bmatrix}-1&0\\0&1\end{bmatrix}$; öteleme $+t$; **sıra önemlidir**. |
| **Özdeğer ve Özvektör** | $\mathbf{Ax} = \lambda\mathbf{x}$ ($\mathbf{x}\neq \mathbf{0}$), karakteristik denklem $\det(\mathbf{A}-\lambda\mathbf{I})=0$; $\lambda=0$ varsa $\mathbf{A}$ terslenemez. |
| **Laplace ve Türevler** | $\mathcal{L}\{e^{at}f(t)\}=F(s-a)$; $\;\mathcal{L}\{f'\}=sF(s)-f(0)$; $\;\mathcal{L}\{f''\}=s^2F(s)-sf(0)-f'(0)$. |
| **IVT, FVT ve Kutup-Sıfır** | $\lim_{t\to 0^+}f(t)=\lim_{s\to\infty}sF(s)$; $\;\lim_{t\to\infty}f(t)=\lim_{s\to 0}sF(s)$ ($sF(s)$ kutupları $\operatorname{Re}(s)<0$ ise); Payda kökleri = Kutup (`×`), Pay kökleri = Sıfır (`○`). |
| **Fourier Serisi ve Parseval** | $a_0=\frac{1}{L}\int_{-L/2}^{L/2}f(x)\,dx$, $\;a_n,b_n=\frac{2}{L}\int_{-L/2}^{L/2} f(x)\cos/\sin\!\left(\frac{2\pi n x}{L}\right)dx$; Dirichlet: sıçramada ortalamaya yakınsar (~%9 Gibbs taşması); $P_{\text{ort}}=a_0^2+\frac{1}{2}\sum_{n=1}^{\infty}(a_n^2+b_n^2)=\sum_{n=-\infty}^{\infty}\lvert c_n\rvert^2$. |
| **Sürekli FD ($f$ Domeni)** | $X(f)=\int_{-\infty}^{\infty} x(t)e^{-j2\pi ft}\,dt$; $\;\Pi(t)\leftrightarrow\operatorname{sinc}(f)$; $\;\delta(t)\leftrightarrow 1$; $\;\operatorname{sgn}(t)\leftrightarrow\frac{1}{j\pi f}$; $\;x(at)\leftrightarrow\frac{1}{\lvert a\rvert}X\!\left(\frac{f}{a}\right)$; $\;x*y\leftrightarrow XY$. |
| **AFD, Konvolüsyon, HFD** | $X[k]=\sum_{n=0}^{N-1}x[n]W_N^{kn}$, $\;W_N=e^{-j2\pi/N}$; Dairesel konvolüsyon için kısa diziye **sıfır ekle** ($x_1$ iç CW sabit, $x_2$ dış CCW başlar ve CW döner); HFD kelebek: $X[k]=X_1[k]+W_N^k X_2[k]$, $X[k+N/2]=X_1[k]-W_N^k X_2[k]$. |

---

## Bölüm 11: Çalışma Soruları ve Uygulama Seti

> [!IMPORTANT]
> **Bu Bölüm Nasıl Hazırlandı?**
> Bu bölümde Elektrik Mühendisliği Matematiği müfredatındaki temel soru arketipleri, uygulama örnekleri ve kavram soruları konu bazında kategorize edilmiştir. Tekrar eden aynı mantıktaki sorular birleştirilerek **tamamen özgün sayısal verilere sahip 17 kapsamlı problem (11.1–11.9)**, **13 sözel/kavramsal/yorum sorusu (11.10)** ve **4 ek ispat ve özel uygulama sorusu (11.11)** oluşturulmuştur. Her çözümde **Basit Çözüm**, **Çözüm Stratejisi + Adım Adım KaTeX Hesaplama + Kritik Tuzak** yer alır ve tüm sayısal sonuçlar ayrı ayrı doğrulanmıştır.
>
> **Etiket Rehberi:**
> * **`🎯 Temel Konu Kalıbı`:** Müfredatın çekirdek kazanımlarını ve ana hesaplama yöntemlerini ölçen temel soru kalıpları.
> * **`🎯 Karma (Temel Konu Kalıbı + Pekiştirme)`:** Ana gövdesi temel konu kalıbı olup konuyu bütüncül pekiştirmek için ek alt şık içeren sorular.
> * **`📘 Pekiştirme`:** Konuyu derinleştiren, ispat veya ek uygulama içeren pekiştirici soru kalıpları.

---

### 11.0. Sınav Stratejisi: Hangi Konudan Ne Tip Sorular Çıkar?

Elektrik Mühendisliği Matematiği sınavları genellikle **4 veya 5 klasik yazılı sorudan** oluşur (zaman zaman ilk 3 soru zorunlu, 4. ve 5. sorudan biri seçmeli olacak şekilde düzenlenir; süre 90–100 dakikadır). Hesap makinesinin yasak olduğu sınavlarda $\cos 45^\circ = \sin 45^\circ = 0{,}707$ gibi trigonometrik değerler soru metninde verilir. Aşağıdaki matris her konu kategorisinin sınav ağırlığını ve temel tuzağını özetler:

| Konu Kategorisi | Vize Olasılığı | Final Olasılığı | Beklenen Ana Soru Kalıpları | En Kritik Sınav Tuzağı |
| :--- | :---: | :---: | :--- | :--- |
| **Karmaşık Sayılar & AC Fazörler** | **Yüksek** *(doğrudan + matris içi)* | **Orta** *(matris/AFD içi)* | $\ln z$, De Moivre üs/kök, paralel RLC admitans ve gerilim fazörü | $\ln z$'de açıyı derece yerine radyan almamak; 2./3. bölge faz hatası |
| **3×3 Matris Determinant, Ters Matris ve Ax = b** | **Çok Yüksek (Garanti)** | **Çok Yüksek** | Kompleks $3\times 3$ matriste $\det A$, kutupsal form, $A^{-1}$; gerçel $A^{-1}$ ile $V = A^{-1}b$; en küçük kareler doğrusu $A=(X^T X)^{-1}X^T Y$ ve üçgen alanı | Kofaktör matrisinin **transpozunu** unutmak; $V = A^{-1}b$ yerine $A^{-1}V = b$ çözmek; eğri uydurmada $(b,a)$ sırasını karıştırmak |
| **2B Matris Dönüşümleri** | **Çok Yüksek** | **Düşük–Orta** | Birim kareye öteleme + döndürme uygulayıp koordinat düzleminde çizme | Bileşik işlem sırasını ters uygulamak ($R(p+t) \neq Rp+t$) |
| **Özdeğerler, Özvektörler ve Elastik Zar** | **Yüksek** | **Yüksek** | $3\times 3$ karakteristik denklem ($\lambda_1$ rasyonel + gerçel/kompleks kökler) ve seçilen özdeğer için özvektör; elastik zar temel yönleri | Bir bileşen sıfır çıkınca tüm vektörü $\mathbf{0}$ yazmak; $(a-\lambda)(b-\lambda)$ işaret hatası |
| **İleri & Ters Laplace, Kutup-Sıfır, IVT/FVT** | **Çok Yüksek (Garanti)** | **Yüksek** | Kayma teoremi ($e^{at}\cos/\sinh$), tam kareye tamamlama, katlı/basit kök parçalı kesirler, FVT ile son değer | Katlı kökte $1/(n-1)!$ faktörünü unutmak; $\frac{k}{as-b}$'de payda katsayısını $1$ yapmamak |
| **Laplace ile 2. Derece ODE & Eşzamanlı Sistemler** | *Genellikle Vize Dışı* | **Çok Yüksek (Garanti)** | 2. derece sabit katsayılı ODE; 1. veya 2. derece kuplajlı $(x,y)$ sistemi çözümü | $\mathcal{L}\{y''\}$ içinde başlangıç koşullarını $Y(s)$ parantezine yanlış sokmak |
| **Fourier Serileri & Parseval Teoremi** | *Vize Dışı* | **Çok Yüksek** | Grafik/parçalı fonksiyondan $a_0, a_n, b_n$, ilk 3 terim veya $n$. harmonik, süreksizlik toplamı, Parseval güç oranı | "3. harmonik ($n=3$)" ile "3. sıfır dışı terimi ($n=5$)" karıştırmak; $2/T_0$ ölçek hatası |
| **Sürekli Zamanlı Fourier Dönüşümü (FD)** | *Vize Dışı* | **Orta–Yüksek** | Modülatör çarpıcı bloğu ($x_1\cdot x_2$) genlik tayfı çizimi; ötelenmiş/genleşmiş dikdörtgen darbe FD | Kısa adlandırmada FD (sürekli) ile AFD (ayrık) ayrımını karıştırmak |
| **AFD, Dairesel Konvolüsyon & 8-Noktalı HFD** | *Vize Dışı* | **Çok Yüksek (Garanti)** | $N=4$ AFD + genlik/faz spektrumu; eş merkezli çemberlerle konvolüsyon; $N=8$ Radix-2 DIT-HFD | Genlikte $j$'yi kare içine almak; konvolüsyonda sıfır eklememe / ters döndürme; HFD'de $W_4^1=-j$'yi atlamak |

> [!WARNING]
> **Sınavlarda En Sık Yapılan 10 Kritik Hata ve Tuzak:**
> 1. **Hesap Makinesi Modu Tuzağı:** AFD/FFT ve fazör hesaplarında makineyi **RADYAN** yerine **DERECE (DEG)** modunda unutmak ($\cos(\pi/2)$ yerine $\cos(1{,}57^\circ) \approx 0{,}999$ bulmak!).
> 2. **Kompleks Genlikte $j^2$ Hatası:** $X[k] = a + jb$ sayısının genliğini hesaplarken $|X[k]| = \sqrt{a^2 + b^2}$ yerine yanlışlıkla $\sqrt{a^2 + (jb)^2} = \sqrt{a^2 - b^2}$ yazmak!
> 3. **Euler İşareti ve Faz Bölgesi:** $e^{-j\theta} = \cos\theta - j\sin\theta$ ifadesindeki eksi işaretini artı almak; 2. ve 3. bölgedeki karmaşık sayıların açısına $\pm\pi$ eklemeyi unutmak ve $-2$ gibi negatif gerçel bir sayının fazını $\pm\pi$ ($180^\circ$) yerine $0^\circ$ yazmak.
> 4. **Kofaktör Transpozu ve $A^{-1}V = b$ Hatası:** $A^{-1}$ hesabında işaretli kofaktör matrisinin **transpozunu** almayı unutmak veya lineer sistem çözerken $V = A^{-1}b$ çarpması yapmak yerine $A^{-1}V = b$ çözmeye çalışmak.
> 5. **2B Dönüşüm Sırası:** Önce öteleyip sonra döndürmek ($P' = R(p+t)$) ile önce döndürüp sonra ötelemek ($P'' = Rp + t$) aynı değildir; soru metnindeki sırayı adım adım izleyin.
> 6. **Sıfır Özvektör Yanılgısı:** Homojen $(A-\lambda I)\mathbf{x}=\mathbf{0}$ sisteminde bir değişken $z = 0$ çıkınca tüm özvektörü $\mathbf{0} = [0,0,0]^T$ sanmak! Özvektör asla sıfır olamaz; $x+y=0$ ilişkisi varsa serbest değişkene $1$ verilir ($\mathbf{x} = [1,-1,0]^T$).
> 7. **Katlı Kutup Faktöriyeli ve $s$ Katsayısı:** $\mathcal{L}^{-1}\left\{\frac{1}{(s+a)^3}\right\} = \frac{t^2}{2!}e^{-at}$ dönüşümünde $2!$ bölmesini unutmak ve $\frac{9}{3s-1}$ gibi ifadede paydayı $3(s - 1/3)$ yapmadan okumak.
> 8. **Türev Laplace İşareti ve $Y(s)$ Parantezi:** $\mathcal{L}\{f'(t)\} = sF(s) - f(0)$ formülünde $-f(0)$ yerine $+f(0)$ yazmak veya ODE çözerken başlangıç koşullarını yanlışlıkla $Y(s)$ çarpanının içine almak.
> 9. **Harmonik Sayısı ve İntegral İşaret Kayması:** Çift harmonikleri sıfır olan bir kare dalgada **3. harmonik** $n=3$ terimidir (2. sıfır dışı terim!); 3. sıfır dışı terim olan $n=5$ ile karıştırmayın. Kısmi integrasyonda $\left[-\frac{x\cos(nx)}{n}\right]_0^\pi$ başındaki eksiyi düşürmeyin.
> 10. **Dairesel Konvolüsyon ve HFD Kelebekleri:** Kısa diziye sıfır eklemeyi (zero-padding), dış çembere $x_2$'yi ters yönde dizip her adımda **saat yönünde** çevirmeyi ve 8-noktalı DIT-HFD'nin orta $N=4$ aşamasındaki $W_4^1 = -j$ çarpanını kesinlikle atlamayın.

---

### 11.1. Karmaşık Sayılar, Doğal Logaritma ve AC Fazör Devreleri

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * Karmaşık sayıların kutupsal, üstel ve kartezyen dönüşümleri; özellikle $\ln(a+jb) = \ln r + j\theta$ ($\theta$ radyan!) ifadesinin kutupsal forma çevrilmesi.
> * De Moivre teoremiyle yüksek kuvvet veya $n$'inci dereceden kök alma (bölge açısı tuzağıyla).
> * Paralel veya seri RLC devrelerinde admitans $Y = G + j(\omega C - \frac{1}{\omega L})$ ile gerilim/akım fazörü hesabı veya verilen empedans fazöründen $R, L, C$ eleman değerlerinin bulunması.
> * **Not:** Karmaşık sayılar ayrıca $3\times 3$ matris determinant/tersi ve AFD sorularının içinde doğrudan gömülü olarak test edilir.

#### Soru 1.1: De Moivre Kuvveti, Karmaşık Logaritma ve Paralel RLC Fazör Analizi

> **Sınav Etiketi:** 🎯 Karma — (a) ve (b) şıkları **🎯 Temel Konu Kalıbı**; (c) şıkkı **📘 Pekiştirme**

* **a)** $z_1 = -3 + j4$ karmaşık sayısı için De Moivre teoremiyle $z_1^4$ değerini (kutupsal ve kartezyen formda) hesaplayınız; ardından $w = \ln(-3 - j4)$ karmaşık sayısını $\theta \in [0, 2\pi)$ esas açısı kullanarak **kutupsal formda** ifade ediniz.
* **b)** $R = 200\,\Omega$, $L = 5\text{ mH}$ ve $C = 8\,\mu\text{F}$ elemanlarının paralel bağlandığı bir AC devreye $f = 1\text{ kHz}$ frekansında $I = 10\angle 0^\circ\text{ A}$ akım kaynağı uygulanmaktadır. Devrenin toplam admitansını ($Y$) ve paralel uçlardaki gerilimin ($V$) genlik ile faz açısını hesaplayınız.
* **c)** $f = 50\text{ Hz}$'de ölçülen bir yük empedansı $Z = 10\angle -36{,}87^\circ\,\Omega$ ise, bu yükün eşdeğer seri $R$ direncini ve $L$ veya $C$ reaktif eleman değerini bulunuz.

##### Basit Çözüm

* **a)** $z_1 = 5\angle 126{,}87^\circ$ (2. bölge) $\implies z_1^4 = 625\angle 507{,}48^\circ = \mathbf{625\angle 147{,}48^\circ = -527 + j336}$.
  $z_2 = 5e^{j4{,}0689}$ (3. bölge, radyan) $\implies w = \ln 5 + j4{,}0689 = 1{,}6094 + j4{,}0689 = \mathbf{4{,}3756\angle 68{,}42^\circ}$.
* **b)** $\omega = 2000\pi \implies Y = 0{,}005 + j(0{,}050265 - 0{,}031831) = \mathbf{0{,}0191\angle 74{,}82^\circ\text{ S}}$.
  $V = \dfrac{10\angle 0^\circ}{0{,}0191005\angle 74{,}82^\circ} \approx \mathbf{523{,}55\angle -74{,}82^\circ\text{ V}}$.
* **c)** $Z = 10\angle -36{,}87^\circ = 8 - j6\,\Omega \implies R = \mathbf{8\,\Omega},\; C = \dfrac{1}{100\pi\cdot 6} \approx \mathbf{530{,}52\,\mu\text{F}}$.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Karmaşık sayılarda açı hesaplarken daima reel ve imajiner eksenlerin işaretlerine bakılarak doğru çeyrek (bölge) seçilir. $\ln(r e^{j\theta}) = \ln r + j\theta$ kuralında ise $\theta$'nın **kesinlikle radyan** cinsinden yazılması zorunludur. Paralel AC devrede $Y_L = \frac{1}{j\omega L} = -j\frac{1}{\omega L}$ ve $Y_C = +j\omega C$ işaretlerine dikkat edilir.

1. **a) De Moivre Kuvveti ($z_1^4$) ve Doğal Logaritma ($\ln(-3-j4)$):**
   * $z_1 = -3 + j4$ için $r = \sqrt{(-3)^2 + 4^2} = 5$. Sayı **2. bölgede** ($x<0, y>0$) olduğundan:
     $$\theta_1 = 180^\circ - \tan^{-1}\!\left(\frac{4}{3}\right) = 180^\circ - 53{,}13^\circ = 126{,}87^\circ \implies z_1 = 5\angle 126{,}87^\circ$$
   * De Moivre teoremiyle ($n = 4$):
     $$z_1^4 = 5^4\angle(4 \times 126{,}87^\circ) = 625\angle 507{,}48^\circ \equiv 625\angle(507{,}48^\circ - 360^\circ) = \mathbf{625\angle 147{,}48^\circ}$$
     Kartezyen form: $625(\cos 147{,}48^\circ + j\sin 147{,}48^\circ) = \mathbf{-527 + j336}$ *(doğrudan $(-3+j4)^2 = -7-j24 \implies (-7-j24)^2 = 49 - 576 + j336 = -527 + j336$)*.
   * $z_2 = -3 - j4$ için $r = 5$, sayı **3. bölgededir** ($\theta \in [0, 2\pi)$ için $\theta_2 = \pi + \tan^{-1}(4/3) = 3{,}1416 + 0{,}9273 = 4{,}0689\text{ rad}$):
     $$w = \ln(5 e^{j4{,}0689}) = \ln 5 + j4{,}0689 = 1{,}6094 + j4{,}0689$$
     Kutupsal dönüşüm: $|w| = \sqrt{1{,}6094^2 + 4{,}0689^2} = 4{,}3756$, $\;\phi = \tan^{-1}\!\left(\frac{4{,}0689}{1{,}6094}\right) = 68{,}42^\circ$:
     $$\ln(-3 - j4) = \mathbf{4{,}3756\angle 68{,}42^\circ}$$

2. **b) Paralel RLC Admitans ve Gerilim Fazörü ($f = 1\text{ kHz}$):**
   * Açısal frekans: $\omega = 2\pi f = 2000\pi \approx 6283{,}19\text{ rad/s}$.
   * İletkenlik ve süseptanslar:
     $$G = \frac{1}{200} = 0{,}005\text{ S}, \qquad B_C = \omega C = (2000\pi)(8 \times 10^{-6}) = 0{,}050265\text{ S}$$
     $$B_L = -\frac{1}{\omega L} = -\frac{1}{(2000\pi)(5 \times 10^{-3})} = -0{,}031831\text{ S}$$
   * Toplam admitans:
     $$Y = 0{,}005 + j(0{,}050265 - 0{,}031831) = 0{,}005 + j0{,}018434\text{ S} = \mathbf{0{,}0191\angle 74{,}82^\circ\text{ S}}$$
   * Düğüm gerilimi ($V = I / Y$):
     $$V = \frac{10\angle 0^\circ}{0{,}0191005\angle 74{,}82^\circ} \approx \mathbf{523{,}55\angle -74{,}82^\circ\text{ V}} \quad (= 137{,}05 - j505{,}29\text{ V})$$

3. **c) Empedans Fazöründen Seri Eleman Değerleri ($f = 50\text{ Hz}$):**
   * $Z = 10(\cos(-36{,}87^\circ) + j\sin(-36{,}87^\circ)) = 8 - j6\,\Omega$.
   * Reel kısım $R = \mathbf{8\,\Omega}$; sanal kısım negatif olduğu için eleman **kapasitiftir** ($X_C = 6\,\Omega$):
     $$C = \frac{1}{2\pi f X_C} = \frac{1}{100\pi \times 6} \approx \mathbf{530{,}52\,\mu\text{F}}$$

> [!WARNING]
> **Kritik Tuzak:** Doğal logaritma hesabında $\ln(-3 - j4) = \ln 5 + j233{,}13^\circ$ yazmak sık yapılan ve tamamen yanlış olan bir hatadır; açı mutlaka **radyana** ($4{,}0689\text{ rad}$) çevrilip $\ln 5$ ile toplanmalıdır! Ayrıca paralel RLC'de $\frac{1}{j\omega L} = -j\frac{1}{\omega L}$ olduğu için negatif sanal eksen endüktiftir.

---

### 11.2. Matrisler, Determinantlar, Ters Matris ve Lineer Sistemler

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Hem Vize hem Finalin banko sorusu:** Kompleks elemanlı ($j, 1+j, 1-j$) $3\times 3$ matrisin determinantını (gerekirse kutupsal formda) ve ters matrisini ($A^{-1}$) kofaktör-ek matris yöntemiyle bulma.
> * **Lineer sistem çözümü:** 3 bilinmeyenli ($x, y, z$) denklem sistemini katsayı matrisi $A$'nın tersini hesaplayarak $V = A^{-1} b$ çarpımıyla çözme (bazen $A$ tam sayı ve $\det A = \pm 1$ olacak şekilde seçilir).
> * **Geometrik matris uygulaması:** 3 köşesi verilen üçgenin alanını determinantla hesaplama, en küçük kareler doğrusu uydurma veya matrisle şifreleme/deşifreleme.

#### Soru 2.1: Kompleks Elemanlı 3×3 Matrisin Determinantı, Kutupsal Formu ve Tersi

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

$$A = \begin{bmatrix} j & 1+j & 2 \\ 1-j & 2 & j \\ 0 & j2 & 3 \end{bmatrix}$$

matrisi veriliyor.
* **a)** $\det(A)$ değerini hesaplayarak **kutupsal formda** ifade ediniz.
* **b)** Minör, kofaktör ve ek (adjugate) matris adımlarını açıkça göstererek $A^{-1}$ ters matrisini bulunuz.

##### Basit Çözüm

* **a)** 1. sütun açılımı: $\det(A) = j(8) - (1-j)(3-j) = \mathbf{-2 + j12 = 12{,}1655\angle 99{,}46^\circ}$ (2. bölge).
* **b)** $\operatorname{adj}(A) = C^T = \begin{bmatrix} 8 & -3+j & -5+j \\ -3+j3 & j3 & 3-j2 \\ 2+j2 & 2 & -2+j2 \end{bmatrix}$, $\;\dfrac{1}{\det A} = \dfrac{-2-j12}{148}$.
  $$A^{-1} = \frac{-2-j12}{148}\operatorname{adj}(A) \approx \begin{bmatrix} -0{,}1081 - j0{,}6486 & 0{,}1216 + j0{,}2297 & 0{,}1486 + j0{,}3919 \\ 0{,}2838 + j0{,}2027 & 0{,}2432 - j0{,}0405 & -0{,}2027 - j0{,}2162 \\ 0{,}1351 - j0{,}1892 & -0{,}0270 - j0{,}1622 & 0{,}1892 + j0{,}1351 \end{bmatrix}$$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** $(3,1)$ elemanı $0$ olduğu için determinantı **1. sütuna** (veya 3. satıra) göre açmak işlem hatası riskini azaltır. Her kofaktör hesabında satır-sütun kapama sonrası $2\times 2$ determinant alınır ve satranç tahtası işaretleri $\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$ uygulandıktan sonra **mutlaka transpozu** alınıp $\det(A)$'ya bölünür.

1. **a) Determinant ve Kutupsal Form (1. sütun açılımı):**
   $$\det(A) = j\begin{vmatrix} 2 & j \\ j2 & 3 \end{vmatrix} - (1-j)\begin{vmatrix} 1+j & 2 \\ j2 & 3 \end{vmatrix} + 0$$
   * $2\times 2$ minörler:
     $$\begin{vmatrix} 2 & j \\ j2 & 3 \end{vmatrix} = 6 - j^2 2 = 6 + 2 = 8, \qquad \begin{vmatrix} 1+j & 2 \\ j2 & 3 \end{vmatrix} = 3 + j3 - j4 = 3 - j$$
   * Yerine koyma:
     $$\det(A) = j8 - (1-j)(3-j) = j8 - (3 - j - j3 + j^2) = j8 - (2 - j4) = \mathbf{-2 + j12}$$
   * Sayı **2. bölgede** ($x=-2 < 0, y=12 > 0$) olduğundan kutupsal form:
     $$|\det A| = \sqrt{(-2)^2 + 12^2} = \sqrt{148} \approx 12{,}1655$$
     $$\theta = 180^\circ - \tan^{-1}\!\left(\frac{12}{2}\right) = 180^\circ - 80{,}54^\circ = 99{,}46^\circ \implies \det(A) = \mathbf{12{,}1655\angle 99{,}46^\circ}$$

2. **b) Minörler, İşaretli Kofaktörler, Transpoz (Adjugate) ve Ters Matris:**
   * Tüm $M_{ij}$ minörleri:
     * $M_{11} = 6 + 2 = 8$, $\quad M_{12} = 3(1-j) - 0 = 3 - j3$, $\quad M_{13} = (1-j)(j2) - 0 = 2 + j2$
     * $M_{21} = 3(1+j) - j4 = 3 - j$, $\quad M_{22} = j3 - 0 = j3$, $\quad M_{23} = j(j2) - 0 = -2$
     * $M_{31} = j(1+j) - 4 = -5 + j$, $\quad M_{32} = j^2 - 2(1-j) = -3 + j2$, $\quad M_{33} = j2 - (1+j)(1-j) = j2 - 2 = -2 + j2$
   * İşaret matrisi uygulanıp transpoz (ek matris $\operatorname{adj}(A) = C^T$) alınırsa:
     $$\operatorname{adj}(A) = \begin{bmatrix} 8 & -(3-j) & -5+j \\ -(3-j3) & j3 & -(-3+j2) \\ 2+j2 & -(-2) & -2+j2 \end{bmatrix} = \begin{bmatrix} 8 & -3+j & -5+j \\ -3+j3 & j3 & 3-j2 \\ 2+j2 & 2 & -2+j2 \end{bmatrix}$$
   * $\frac{1}{\det A} = \frac{1}{-2+j12} = \frac{-2-j12}{(-2)^2+12^2} = \frac{-2-j12}{148}$ ile çarpılarak tüm elemanlar gerçelleştirilir:
     $$A^{-1} = \frac{-2-j12}{148}\begin{bmatrix} 8 & -3+j & -5+j \\ -3+j3 & j3 & 3-j2 \\ 2+j2 & 2 & -2+j2 \end{bmatrix} \approx \begin{bmatrix} -0{,}1081 - j0{,}6486 & 0{,}1216 + j0{,}2297 & 0{,}1486 + j0{,}3919 \\ 0{,}2838 + j0{,}2027 & 0{,}2432 - j0{,}0405 & -0{,}2027 - j0{,}2162 \\ 0{,}1351 - j0{,}1892 & -0{,}0270 - j0{,}1622 & 0{,}1892 + j0{,}1351 \end{bmatrix}$$

> [!WARNING]
> **Kritik Tuzak:** Sınavlarda en sık yapılan iki hata, (1) işaret matrisi $(-1)^{i+j}$ uyguladıktan sonra **transpoz almayı unutmak** ve (2) $\det A = -2 + j12$ için bölge kontrolü yapmadan $\theta = -80{,}54^\circ$ yazmaktır.

#### Soru 2.2: Ters Matris ile Lineer Denklem Sistemi ve Determinantla Üçgen Alanı

> **Sınav Etiketi:** 🎯 Karma — (a) şıkkı **🎯 Temel Konu Kalıbı**; (b) şıkkı **📘 Pekiştirme**

* **a)** $\begin{cases} x + 2y - z = 3 \\ 2x + 3y + z = 10 \\ x + y + 3z = 8 \end{cases}$ lineer sisteminin katsayılar matrisini ($A$) oluşturup $A^{-1}$ matrisini hesaplayarak $V = A^{-1} b$ yöntemiyle $(x, y, z)$ çözümünü bulunuz.
* **b)** Köşeleri $P_1(1, 1)$, $P_2(5, 2)$ ve $P_3(3, 6)$ noktalarında bulunan üçgenin alanını determinant yöntemiyle hesaplayınız.

##### Basit Çözüm

* **a)** $\det A = -1 \implies A^{-1} = \begin{bmatrix} -8 & 7 & -5 \\ 5 & -4 & 3 \\ 1 & -1 & 1 \end{bmatrix}$.
  $V = A^{-1}\begin{bmatrix} 3 & 10 & 8 \end{bmatrix}^T = \mathbf{\begin{bmatrix} 6 & -1 & 1 \end{bmatrix}^T}$.
* **b)** $\det\begin{bmatrix} 1 & 1 & 1 \\ 5 & 2 & 1 \\ 3 & 6 & 1 \end{bmatrix} = 18 \implies \text{Alan} = \frac{1}{2}|18| = \mathbf{9\text{ br}^2}$.

##### Konu Anlatımlı Çözüm

1. **a) Ters Matris ve Sistem Çözümü:**
   * $A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 3 & 1 \\ 1 & 1 & 3 \end{bmatrix}$, $\;b = \begin{bmatrix} 3 \\ 10 \\ 8 \end{bmatrix}$.
   * Determinant: $\det A = 1(9-1) - 2(6-1) + (-1)(2-3) = 8 - 10 + 1 = -1$.
   * Minörler ve işaretli kofaktör matrisinin transpozu ($\operatorname{adj}(A)$):
     $$\operatorname{adj}(A) = \begin{bmatrix} +(9-1) & -(6+1) & +(2+3) \\ -(6-1) & +(3+1) & -(1+2) \\ +(2-3) & -(1-2) & +(3-4) \end{bmatrix} = \begin{bmatrix} 8 & -7 & 5 \\ -5 & 4 & -3 \\ -1 & 1 & -1 \end{bmatrix}$$
   * $\det A = -1$ ile bölünürse tüm işaretler tersine döner:
     $$A^{-1} = \begin{bmatrix} -8 & 7 & -5 \\ 5 & -4 & 3 \\ 1 & -1 & 1 \end{bmatrix}$$
   * Bilinmeyen vektör $V = A^{-1} b$:
     $$\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} -8 & 7 & -5 \\ 5 & -4 & 3 \\ 1 & -1 & 1 \end{bmatrix}\begin{bmatrix} 3 \\ 10 \\ 8 \end{bmatrix} = \begin{bmatrix} -24 + 70 - 40 \\ 15 - 40 + 24 \\ 3 - 10 + 8 \end{bmatrix} = \begin{bmatrix} \mathbf{6} \\ \mathbf{-1} \\ \mathbf{1} \end{bmatrix}$$
     *(Sağlama: $6 + 2(-1) - 1 = 3$, $\;12 - 3 + 1 = 10$, $\;6 - 1 + 3 = 8 \;\checkmark$)*

2. **b) Determinant Yöntemiyle Üçgen Alanı:**
   $$\text{Alan} = \frac{1}{2}\left|\det\begin{bmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{bmatrix}\right| = \frac{1}{2}\left|\det\begin{bmatrix} 1 & 1 & 1 \\ 5 & 2 & 1 \\ 3 & 6 & 1 \end{bmatrix}\right|$$
   $$\det = 1(2-6) - 1(5-3) + 1(30-6) = -4 - 2 + 24 = 18 \implies \text{Alan} = \frac{1}{2}|18| = \mathbf{9\text{ br}^2}$$

> [!WARNING]
> **Kritik Tuzak:** Sınav çözümlerinde $\det A = -1$ çıktığında $A^{-1} = \frac{1}{-1}\operatorname{adj}(A)$ adımında $(-1)^{i+j}$ ile $-1$ bölmesinin işaretlerini birbirine karıştırmak ve $V = A^{-1}b$ yerine $A^{-1}V = b$ çözmek çok yaygın puan kaybı nedenleridir. Ayrıca üçgen alanında $\frac{1}{2}$ çarpanını ve mutlak değeri asla unutmayın.

#### Soru 2.3: En Küçük Kareler Metoduyla Lineer Eğri Uydurma

> **Sınav Etiketi:** 📘 Pekiştirme — Ek Uygulama Kalıbı

Deneysel olarak ölçülen $(0, 1)$, $(1, 3)$, $(2, 4)$, $(3, 7)$ ve $(4, 10)$ veri noktaları veriliyor.
* **a)** En küçük kareler yöntemini matris formunda ($A = (X^T X)^{-1}(X^T Y)$) uygulayarak bu noktalara en uygun $y = ax + b$ doğrusunun denklemini bulunuz.
* **b)** Bulduğunuz doğru denklemini kullanarak $x = 5$ noktasındaki tahmini $\hat{y}(5)$ değerini hesaplayınız.

##### Basit Çözüm

* **a)** $X^T X = \begin{bmatrix} 5 & 10 \\ 10 & 30 \end{bmatrix}$, $\;X^T Y = \begin{bmatrix} 25 \\ 72 \end{bmatrix}$, $\;\det(X^T X) = 50$.
  $\begin{bmatrix} b \\ a \end{bmatrix} = \dfrac{1}{50}\begin{bmatrix} 30 & -10 \\ -10 & 5 \end{bmatrix}\begin{bmatrix} 25 \\ 72 \end{bmatrix} = \begin{bmatrix} 0{,}6 \\ 2{,}2 \end{bmatrix} \implies \mathbf{y = 2{,}2x + 0{,}6}$.
* **b)** $\hat{y}(5) = 2{,}2(5) + 0{,}6 = \mathbf{11{,}6}$.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** $n = 5$ veri çifti için ilk sütunu $1$'lerden, ikinci sütunu $x_i$ değerlerinden oluşan $X$ tasarım matrisini ve $y_i$ sütun vektörü $Y$'yi kurun; ardından $X^T X$ ($2\times 2$) ve $X^T Y$ ($2\times 1$) çarpımlarını hesaplayıp ters matrisle $A = [b,\; a]^T$ vektörünü çekin.

1. **a) Matrislerin Kurulumu ve Normal Denklem Çözümü:**
   $$X = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \end{bmatrix}, \qquad Y = \begin{bmatrix} 1 \\ 3 \\ 4 \\ 7 \\ 10 \end{bmatrix}$$
   * **Normal matris çarpımları:**
     $$X^T X = \begin{bmatrix} 5 & 0+1+2+3+4 \\ 10 & 0+1+4+9+16 \end{bmatrix} = \begin{bmatrix} 5 & 10 \\ 10 & 30 \end{bmatrix}$$
     $$X^T Y = \begin{bmatrix} 1+3+4+7+10 \\ 0\cdot 1 + 1\cdot 3 + 2\cdot 4 + 3\cdot 7 + 4\cdot 10 \end{bmatrix} = \begin{bmatrix} 25 \\ 72 \end{bmatrix}$$
   * **Determinant ve ters matris:** $\det(X^T X) = 5 \cdot 30 - 10^2 = 150 - 100 = 50$.
     $$(X^T X)^{-1} = \frac{1}{50}\begin{bmatrix} 30 & -10 \\ -10 & 5 \end{bmatrix}$$
   * **Doğru katsayıları:**
     $$A = \begin{bmatrix} b \\ a \end{bmatrix} = \frac{1}{50}\begin{bmatrix} 30 & -10 \\ -10 & 5 \end{bmatrix}\begin{bmatrix} 25 \\ 72 \end{bmatrix} = \frac{1}{50}\begin{bmatrix} 750 - 720 \\ -250 + 360 \end{bmatrix} = \frac{1}{50}\begin{bmatrix} 30 \\ 110 \end{bmatrix} = \begin{bmatrix} \mathbf{0{,}6} \\ \mathbf{2{,}2} \end{bmatrix}$$
   * **Doğru denklemi:** $\mathbf{y = 2{,}2x + 0{,}6}$.

2. **b) $x = 5$ İçin Tahmin:**
   $$\hat{y}(5) = 2{,}2(5) + 0{,}6 = 11 + 0{,}6 = \mathbf{11{,}6}$$

> [!WARNING]
> **Kritik Tuzak:** $X = [1,\; x]$ kurulduğunda $A$ vektörünün **ilk elemanı $b$ (sabit terim)**, **ikinci elemanı $a$ (eğim)** değeridir. Sonucu yanlışlıkla $y = 0{,}6x + 2{,}2$ yazmamak için elde ettiğiniz doğruyu birkaç noktada ($x=0 \to 0{,}6;\; x=4 \to 9{,}4$) hızlıca kontrol edin.

---

### 11.3. İki Boyutlu Matris Dönüşümleri

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * Köşeleri $A(0,0), B(1,0), C(1,1), D(0,1)$ olan **birim kareye** sırasıyla öteleme ve belirli bir açıda ($\theta = 30^\circ, 45^\circ, 50^\circ, 60^\circ$) orijin etrafında döndürme (veya yansıma) uygulanması ve oluşan yeni şeklin koordinat eksenleri üzerinde çizilmesi.
> * İşlem sırasının tersine çevrilmesinin sonucu nasıl değiştirdiğinin gösterilmesi.

#### Soru 3.1: Birim Kare Üzerinde Bileşik Öteleme–Döndürme, Sıra Farkı ve Yansıma

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı *(Hesap makinesiz çözüm için $\cos 45^\circ = \sin 45^\circ = 0{,}707$ verilmiştir)*

Köşeleri $A(0,0)$, $B(1,0)$, $C(1,1)$ ve $D(0,1)$ olan birim kare veriliyor.
* **a)** Birim kareyi önce $t = \begin{pmatrix} -2 \\ 3 \end{pmatrix}$ vektörü ile **öteledikten sonra**, orijin etrafında pozitif yönde (saat yönünün tersine) **$45^\circ$ döndürünüz**; elde edilen $A'B'C'D'$ karesinin koordinatlarını bulunuz.
* **b)** Aynı birim kareye önce orijin etrafında **$45^\circ$ döndürme**, sonra $t = \begin{pmatrix} -2 \\ 3 \end{pmatrix}$ ile **öteleme** uygulayarak $A''B''C''D''$ köşelerini hesaplayınız ve her iki sonucu aynı $x$–$y$ eksen takımında çizerek kıyaslayınız.
* **c)** (a) şıkkında elde edilen $A'B'C'D'$ karesinin $y$-eksenine göre yansımasını matris çarpımıyla bulunuz.

![Soru 3.1 — Öteleme ve 45 Derece Döndürme İşlemlerinde Sıra Farkı](images/b12_donusum_soru.svg)

##### Basit Çözüm

* **a) $P' = R(45^\circ)(p+t)$:** $A'(-3{,}535;\,0{,}707),\; B'(-2{,}828;\,1{,}414),\; C'(-3{,}535;\,2{,}121),\; D'(-4{,}242;\,1{,}414)$.
* **b) $P'' = R(45^\circ)p + t$:** $A''(-2{,}000;\,3{,}000),\; B''(-1{,}293;\,3{,}707),\; C''(-2{,}000;\,4{,}414),\; D''(-2{,}707;\,3{,}707)$.
* **c) $M_y P'$ ($x \to -x$):** $(3{,}535;\,0{,}707),\; (2{,}828;\,1{,}414),\; (3{,}535;\,2{,}121),\; (4{,}242;\,1{,}414)$.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Döndürme matrisi $R(45^\circ) = \begin{bmatrix} 0{,}707 & -0{,}707 \\ 0{,}707 & 0{,}707 \end{bmatrix}$'dir. İşlem sırasında içten dışa gidilir: (a) şıkkında $P' = R(p + t)$, (b) şıkkında ise $P'' = R\,p + t$ hesaplanır. Tüm köşeler tek bir $2\times 4$ koordinat matrisinin sütunları olarak yazılırsa matris çarpımı tek seferde yapılabilir.

1. **a) Önce $(-2, 3)$ Ötele, Sonra $45^\circ$ Döndür ($P' = R(p+t)$):**
   * Ötelenmiş köşeler: $A_t(-2,3)$, $B_t(-1,3)$, $C_t(-1,4)$, $D_t(-2,4)$.
   * Döndürme çarpımı:
     $$P' = \begin{bmatrix} 0{,}707 & -0{,}707 \\ 0{,}707 & 0{,}707 \end{bmatrix}\begin{bmatrix} -2 & -1 & -1 & -2 \\ 3 & 3 & 4 & 4 \end{bmatrix} = \begin{bmatrix} -3{,}535 & -2{,}828 & -3{,}535 & -4{,}242 \\ 0{,}707 & 1{,}414 & 2{,}121 & 1{,}414 \end{bmatrix}$$
     $$A'(-3{,}535;\; 0{,}707), \quad B'(-2{,}828;\; 1{,}414), \quad C'(-3{,}535;\; 2{,}121), \quad D'(-4{,}242;\; 1{,}414)$$

2. **b) Önce $45^\circ$ Döndür, Sonra $(-2, 3)$ Ötele ($P'' = R\,p + t$):**
   * Orijinde döndürülmüş köşeler: $(0,0)$, $(0{,}707;\; 0{,}707)$, $(0;\; 1{,}414)$, $(-0{,}707;\; 0{,}707)$.
   * Her köşeye $(-2, 3)$ eklenirse:
     $$A''(-2{,}000;\; 3{,}000), \quad B''(-1{,}293;\; 3{,}707), \quad C''(-2{,}000;\; 4{,}414), \quad D''(-2{,}707;\; 3{,}707)$$
   * İki karenin koordinat düzlemindeki farklı konumları yukarıdaki grafikte görülmektedir.

3. **c) $y$-Eksenine Göre Yansıma ($M_y = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$):**
   $$M_y P' = \begin{bmatrix} 3{,}535 & 2{,}828 & 3{,}535 & 4{,}242 \\ 0{,}707 & 1{,}414 & 2{,}121 & 1{,}414 \end{bmatrix}$$

> [!WARNING]
> **Kritik Tuzak:** Standart birim kare köşeleri daima $A(0,0), B(1,0), C(1,1), D(0,1)$ düzenindedir; ayrıca `"eksen çevresinde θ döndürünüz"` ifadesi 2B düzlemde standart orijin etrafında rotasyon olarak işlenir.

---

### 11.4. Özdeğerler, Özvektörler ve Elastik Zar Gerilmesi

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * $3\times 3$ bir matrisin $\det(A-\lambda I)=0$ karakteristik denklemini kurarak tüm özdeğerlerini ($\lambda_1, \lambda_2, \lambda_3$) bulma — köklerden biri $\lambda = \pm 1$ gibi kolay bir tam sayı olabilir, kalan kuadratik çarpan ise ya gerçel köklere ya da **kompleks eşlenik köklere** ayrılır!
> * Bazen *"özdeğerleri bulup seçeceğiniz herhangi bir özdeğer için özvektör belirleyiniz"* denir; bu durumda mutlaka **gerçel/basit tam sayı özdeğeri** seçmek zaman kazandırır.
> * $y = A x$ doğrusal dönüşümüyle gerilen elastik zarın (birim çemberin) **temel gerilme yönlerinin** bulunması.

#### Soru 4.1: Üç Ayrı Gerçel Özdeğerli 3×3 Matrisin Özdeğer ve Özvektörleri

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

$$A = \begin{bmatrix} 4 & 3 & -3 \\ 6 & 4 & -6 \\ 6 & 3 & -5 \end{bmatrix}$$

matrisinin tüm özdeğerlerini ($\lambda_1, \lambda_2, \lambda_3$) ve her birine karşılık gelen özvektörleri ($\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$) bulunuz.

##### Basit Çözüm

* $\det(A-\lambda I) = (4-\lambda)(\lambda-1)(\lambda+2) = 0 \implies \mathbf{\lambda_1=1,\; \lambda_2=-2,\; \lambda_3=4}$.
* $(A-\lambda_i I)\mathbf{v}_i=\mathbf{0} \implies \mathbf{v}_1 = [1,\;0,\;1]^T,\; \mathbf{v}_2 = [0,\;1,\;1]^T,\; \mathbf{v}_3 = [1,\;1,\;1]^T$.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Üçüncü dereceden karakteristik polinomu kurduktan sonra katsayılar toplamına bakarak $\lambda = 1$ kökünün varlığını test etmek hızlı çarpanlara ayırma sağlar. Her aşamada $\operatorname{iz}(A) = \lambda_1+\lambda_2+\lambda_3$ ve $\det(A) = \lambda_1\lambda_2\lambda_3$ özdeşlikleriyle cebir hatası olup olmadığı hemen kontrol edilir.

1. **Karakteristik Denklem ve Özdeğerler:**
   $$\det(A - \lambda I) = \begin{vmatrix} 4-\lambda & 3 & -3 \\ 6 & 4-\lambda & -6 \\ 6 & 3 & -5-\lambda \end{vmatrix} = 0$$
   1. satıra göre açılım:
   $$(4-\lambda)\big[(4-\lambda)(-5-\lambda) + 18\big] - 3\big[6(-5-\lambda) + 36\big] - 3\big[18 - 6(4-\lambda)\big] = 0$$
   $$(4-\lambda)(\lambda^2 + \lambda - 2) - 3(6 - 6\lambda) - 3(6\lambda - 6) = (4-\lambda)(\lambda^2 + \lambda - 2) = 0$$
   Dikkat edilirse $-3(6-6\lambda) - 3(6\lambda-6) = 0$ olarak birbirini tam götürür! Dolayısıyla:
   $$(4-\lambda)(\lambda - 1)(\lambda + 2) = 0 \implies \mathbf{\lambda_1 = 1,\quad \lambda_2 = -2,\quad \lambda_3 = 4}$$
   *(Hızlı Sağlama: $\operatorname{iz}(A) = 4+4-5 = 3$ ve $1 - 2 + 4 = 3 \;\checkmark$)*

2. **Özvektörler ($(A - \lambda_i I)\mathbf{v}_i = \mathbf{0}$):**
   * **$\lambda_1 = 1$ için:**
     $$\begin{bmatrix} 3 & 3 & -3 \\ 6 & 3 & -6 \\ 6 & 3 & -6 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \mathbf{0} \implies \begin{cases} x + y - z = 0 \\ 2x + y - 2z = 0 \end{cases} \implies y = 0,\; x = z \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$$
   * **$\lambda_2 = -2$ için:**
     $$\begin{bmatrix} 6 & 3 & -3 \\ 6 & 6 & -6 \\ 6 & 3 & -3 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \mathbf{0} \implies \begin{cases} 2x + y - z = 0 \\ x + y - z = 0 \end{cases} \implies x = 0,\; y = z \implies \mathbf{v}_2 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$$
   * **$\lambda_3 = 4$ için:**
     $$\begin{bmatrix} 0 & 3 & -3 \\ 6 & 0 & -6 \\ 6 & 3 & -9 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \mathbf{0} \implies y = z,\; x = z \implies \mathbf{v}_3 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$$

> [!WARNING]
> **Kritik Tuzak:** $\lambda_1 = 1$ çözümünde $y = 0$ çıkınca birçok öğrenci $x$ ve $z$'yi de $0$ sanıp $[0,0,0]^T$ yazar. $x = z$ denkleminde $z = 1$ serbest seçimi yapılarak mutlaka sıfır dışı $\mathbf{v}_1 = [1, 0, 1]^T$ yazılmalıdır!

#### Soru 4.2: Kompleks Eşlenik Özdeğerli 3×3 Matris ve Elastik Zar Temel Yönleri

> **Sınav Etiketi:** 🎯 Karma — (a) şıkkı **🎯 Temel Konu Kalıbı**; (b) şıkkı **📘 Pekiştirme**

* **a)** $B = \begin{bmatrix} 0 & 1 & 1 \\ -4 & 0 & 4 \\ -4 & -1 & 5 \end{bmatrix}$ matrisinin tüm özdeğerlerini bulunuz ve **seçeceğiniz bir özdeğere** karşılık gelen özvektörü hesaplayınız.
* **b)** $x_1$–$x_2$ düzleminde birim çember ($x_1^2 + x_2^2 = 1$) üzerindeki bir elastik zar, $y = \begin{bmatrix} 7 & 2 \\ 2 & 7 \end{bmatrix}x$ dönüşümüyle gerilmektedir. Gerilmenin **temel yönlerini** (asal yönlerini) bulunuz.

##### Basit Çözüm

* **a)** $(\lambda-1)(\lambda^2-4\lambda+8)=0 \implies \mathbf{\lambda_1=1,\; \lambda_{2,3}=2\pm j2}$. $\lambda_1=1$ için $\mathbf{v}_1 = [1,\;0,\;1]^T$.
* **b)** $(7-\lambda)^2-4=0 \implies \mathbf{\lambda_1=9,\; \lambda_2=5}$; $\mathbf{v}_1=[1,\;1]^T$ ($45^\circ$), $\mathbf{v}_2=[-1,\;1]^T$ ($135^\circ$).

##### Konu Anlatımlı Çözüm

1. **a) Kompleks Kök İçeren Karakteristik Denklem:**
   $$\det(B - \lambda I) = \begin{vmatrix} -\lambda & 1 & 1 \\ -4 & -\lambda & 4 \\ -4 & -1 & 5-\lambda \end{vmatrix} = -\lambda\big[-\lambda(5-\lambda)+4\big] - 1\big[-4(5-\lambda)+16\big] + 1\big[4 - 4\lambda\big] = 0$$
   $$= -\lambda(\lambda^2 - 5\lambda + 4) - (4\lambda - 4) + (4 - 4\lambda) = -\lambda^3 + 5\lambda^2 - 12\lambda + 8 = 0 \implies \lambda^3 - 5\lambda^2 + 12\lambda - 8 = 0$$
   Katsayılar toplamı $1 - 5 + 12 - 8 = 0 \implies \mathbf{\lambda_1 = 1}$ denklemin köküdür. Polinom bölmesiyle:
   $$(\lambda - 1)(\lambda^2 - 4\lambda + 8) = 0 \implies \lambda_{2,3} = \frac{4 \pm \sqrt{16 - 32}}{2} = \mathbf{2 \pm j2}$$
   *(Sağlama: $\operatorname{iz}(B) = 5 = 1 + (2+j2) + (2-j2) \;\checkmark$)*
   * Seçim hakkımız olduğundan kompleks $2\pm j2$ yerine en sade gerçel kök $\lambda_1 = 1$ seçilir:
     $$(B - I)\mathbf{v}_1 = \begin{bmatrix} -1 & 1 & 1 \\ -4 & -1 & 4 \\ -4 & -1 & 4 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \mathbf{0} \implies \begin{cases} -x + y + z = 0 \\ -4x - y + 4z = 0 \end{cases}$$
     İki denklem taraf tarafa toplanırsa $-5x + 5z = 0 \implies x = z$ ve $y = 0$:
     $$\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$$

2. **b) Elastik Zar Temel Yönleri ($C = \begin{bmatrix} 7 & 2 \\ 2 & 7 \end{bmatrix}$):**
   $$\det(C - \lambda I) = (7-\lambda)^2 - 4 = 0 \implies 7 - \lambda = \pm 2 \implies \mathbf{\lambda_1 = 9,\quad \lambda_2 = 5}$$
   * $\lambda_1 = 9$ için $-2x_1 + 2x_2 = 0 \implies x_2 = x_1 \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$ ($45^\circ$ yönünde $9$ kat uzama).
   * $\lambda_2 = 5$ için $2x_1 + 2x_2 = 0 \implies x_2 = -x_1 \implies \mathbf{v}_2 = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$ ($135^\circ$ yönünde $5$ kat uzama).

> [!WARNING]
> **Kritik Tuzak:** Sınavda *"herhangi bir özdeğer için özvektör bulunuz"* denildiğinde kompleks eşlenik kökü seçmek karmaşık sayı cebirinde vakit kaybettirir ve hata riskini büyütür; her zaman rasyonel/tam sayı olan $\lambda_1 = 1$ özdeğerini seçin.

---

### 11.5. İleri ve Ters Laplace Dönüşümleri, Kutup-Sıfır ve Son Değer Teoremi

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Vize garantisi (3'lü ileri + 3'lü ters):** Kayma teoremiyle ($e^{at}\cos$, $e^{at}\sinh$) ileri dönüşüm, hiperbolik çift açı özdeşliği ($2\sinh^2(at)$), payda çarpanını normalize etme ($\frac{A}{Bs-C}$) ve **tam kareye tamamlama + payı kaydırma** ($\frac{ps+q}{s^2+bs+c}$).
> * **Parçalı kesirler (Final & Vize seçmeli):** $(s+a)^3$ gibi katlı gerçel kutup, $s(s-a)^2$ karışık kutup veya $s^2(s^2+\omega^2)$ köklü/irrasyonel frekanslı kesrin ters Laplace dönüşümü.
> * **Son Değer / İlk Değer Teoremi (Seçmeli 25 puanlık kalıp):** Fiziksel bir yer değiştirme/gerilim fonksiyonunun kararlı durum son değerinin **"Laplace teoremi kullanılarak"** bulunması.

#### Soru 5.1: İleri Laplace (Kayma Teoremi) ve Temel / Tam Kareye Tamamlamalı Ters Laplace

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

Aşağıdaki ileri ve ters Laplace dönüşümlerini hesaplayınız:
* **İleri Dönüşüm:** **a)** $\mathcal{L}\{3e^{-4t}\cos 3t\}$, $\;$ **b)** $\mathcal{L}\{4e^{3t}\sinh 2t\}$, $\;$ **c)** $\mathcal{L}\{2e^{-2t}(\sinh 4t - 3\cosh 2t)\}$, $\;$ **d)** $\mathcal{L}\{2\sinh^2 3t\}$
* **Ters Dönüşüm:** **e)** $\mathcal{L}^{-1}\!\left\{\dfrac{1}{s^2 + 16}\right\}$, $\;$ **f)** $\mathcal{L}^{-1}\!\left\{\dfrac{10}{5s - 2}\right\}$, $\;$ **g)** $\mathcal{L}^{-1}\!\left\{\dfrac{4s + 5}{s^2 - 6s + 34}\right\}$

##### Basit Çözüm

* **a)** $\mathbf{\dfrac{3(s+4)}{(s+4)^2+9}}$ $\quad$ **b)** $\mathbf{\dfrac{8}{(s-3)^2-4}}$ $\quad$ **c)** $\mathbf{\dfrac{8}{(s+2)^2-16}-\dfrac{6(s+2)}{(s+2)^2-4}}$ $\quad$ **d)** $\mathbf{\dfrac{36}{s(s^2-36)}}$
* **e)** $\mathbf{\dfrac{1}{4}\sin 4t}$ $\quad$ **f)** $\mathbf{2e^{\frac{2}{5}t}}$ $\quad$ **g)** $\dfrac{4(s-3)+17}{(s-3)^2+5^2} \implies \mathbf{e^{3t}\!\left(4\cos 5t + \dfrac{17}{5}\sin 5t\right)}$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Trigonometrik ifadelerde payda $+$ ($s^2+\omega^2$), hiperbolik ifadelerde payda $-$ ($s^2-a^2$) işaretlidir; $e^{at}$ çarpanı ise her $s$'yi $s - a$ ile değiştirir. Ters Laplace'ta önce $s$'nin önündeki katsayı $1$'e çekilir, indirgenemez kuadratikler ise tam kareye tamamlanır.

1. **a)** $\mathcal{L}\{3e^{-4t}\cos 3t\} = \mathbf{\dfrac{3(s+4)}{(s+4)^2 + 9}}$
2. **b)** $\mathcal{L}\{4e^{3t}\sinh 2t\} = \mathbf{\dfrac{8}{(s-3)^2 - 4}}$
3. **c)** $\mathcal{L}\{2e^{-2t}(\sinh 4t - 3\cosh 2t)\} = 2\dfrac{4}{(s+2)^2-16} - 6\dfrac{s+2}{(s+2)^2-4} = \mathbf{\dfrac{8}{(s+2)^2-16} - \dfrac{6(s+2)}{(s+2)^2-4}}$
4. **d)** $\cosh(6t) = 1 + 2\sinh^2(3t) \implies 2\sinh^2(3t) = \cosh(6t) - 1$:
   $$\mathcal{L}\{\cosh 6t - 1\} = \frac{s}{s^2 - 36} - \frac{1}{s} = \mathbf{\frac{36}{s(s^2 - 36)}}$$
5. **e)** $\mathcal{L}^{-1}\!\left\{\dfrac{1}{s^2+4^2}\right\} = \dfrac{1}{4}\mathcal{L}^{-1}\!\left\{\dfrac{4}{s^2+4^2}\right\} = \mathbf{\dfrac{1}{4}\sin 4t}$
6. **f)** $\mathcal{L}^{-1}\!\left\{\dfrac{10}{5(s - 2/5)}\right\} = 2\mathcal{L}^{-1}\!\left\{\dfrac{1}{s - 2/5}\right\} = \mathbf{2e^{\frac{2}{5}t}}$
7. **g)** Payda $s^2 - 6s + 34 = (s-3)^2 + 5^2$. Pay da $(s-3)$'e uydurulur: $4s + 5 = 4(s-3) + 17$:
   $$\mathcal{L}^{-1}\!\left\{\frac{4(s-3)}{(s-3)^2 + 5^2} + \frac{17}{5}\cdot\frac{5}{(s-3)^2 + 5^2}\right\} = \mathbf{e^{3t}\left(4\cos 5t + \frac{17}{5}\sin 5t\right)}$$

> [!WARNING]
> **Kritik Tuzak:** $2\sinh^2(3t) = \cosh(6t) - 1$ özdeşliğinde $2$ çarpanı **zaten özdeşliğin içindedir**; bulunan $\frac{36}{s(s^2-36)}$ sonucunu bir daha $2$ ile çarpmak en sık yapılan işlem tuzağıdır! Ayrıca (f) şıkkında $5s-2$'yi $5(s-2/5)$ parantezine almadan $10e^{2t}$ yazmak hatalıdır.

#### Soru 5.2: Katlı Köklerde Parçalı Kesirler ve Son Değer Teoremi Uygulaması

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

Aşağıdaki kesirlerin ters Laplace dönüşümlerini **parçalı kesirlere ayırma yöntemiyle** bulunuz ve (d) şıkkını çözünüz:
* **a)** $F_1(s) = \dfrac{2s^2 + 11s + 17}{(s + 2)^3}$
* **b)** $F_2(s) = \dfrac{1}{s(s - 3)^2}$
* **c)** $F_3(s) = \dfrac{4 + 8s + 5s^2 - s^3}{s^2(s^2 + 4)}$
* **d)** Bir mekanik parçanın zamana bağlı yer değiştirmesi $x(t) = (6 + 4e^{-2t}\cos 5t)\text{ cm}$'dir. Parçanın ilk ($t\to 0^+$) ve kararlı durum son ($t\to\infty$) yer değiştirmelerini **Laplace teoremlerini kullanarak** hesaplayınız.

##### Basit Çözüm

* **a)** $A=2, B=3, C=3 \implies \mathbf{e^{-2t}\!\left(2+3t+\frac{3}{2}t^2\right)}$.
* **b)** $A=\frac{1}{9}, B=-\frac{1}{9}, C=\frac{1}{3} \implies \mathbf{\frac{1}{9}-\frac{1}{9}e^{3t}+\frac{1}{3}te^{3t}}$.
* **c)** $A=2, B=1, C=-3, D=4 \implies \mathbf{2+t-3\cos 2t+2\sin 2t}$.
* **d)** $X(s)=\frac{6}{s}+\frac{4(s+2)}{(s+2)^2+25}$; IVT: $\lim_{s\to\infty}sX(s)=\mathbf{10\text{ cm}}$; FVT: $\lim_{s\to 0}sX(s)=\mathbf{6\text{ cm}}$.

##### Konu Anlatımlı Çözüm

1. **a) Üç Katlı Kök ($s = -2$):**
   $$\frac{2s^2 + 11s + 17}{(s+2)^3} = \frac{A}{s+2} + \frac{B}{(s+2)^2} + \frac{C}{(s+2)^3} \implies A(s+2)^2 + B(s+2) + C = 2s^2 + 11s + 17$$
   * $s^2$ katsayısından $A = 2$; $\;s$ katsayısından $4A + B = 11 \implies B = 3$; $\;s = -2$ için $C = 2(4) - 22 + 17 = 3$.
   * Ters dönüşüm ($\mathcal{L}^{-1}\{1/(s+2)^3\} = \frac{t^2}{2!}e^{-2t}$):
     $$f_1(t) = \mathcal{L}^{-1}\!\left\{\frac{2}{s+2} + \frac{3}{(s+2)^2} + \frac{3}{(s+2)^3}\right\} = \mathbf{e^{-2t}\left(2 + 3t + \frac{3}{2}t^2\right)}$$

2. **b) Basit + İki Katlı Kök:**
   $$\frac{1}{s(s-3)^2} = \frac{A}{s} + \frac{B}{s-3} + \frac{C}{(s-3)^2} \implies A(s-3)^2 + Bs(s-3) + Cs = 1$$
   * $s = 0 \implies 9A = 1 \implies A = \frac{1}{9}$; $\;s = 3 \implies 3C = 1 \implies C = \frac{1}{3}$; $\;s^2$ katsayısı $A + B = 0 \implies B = -\frac{1}{9}$.
   $$f_2(t) = \mathbf{\frac{1}{9} - \frac{1}{9}e^{3t} + \frac{1}{3}t\,e^{3t}}$$

3. **c) Çift Sıfır Kutup + Kuadratik Çarpan (Artan Sıra Tuzağına Dikkat!):**
   $$\frac{4 + 8s + 5s^2 - s^3}{s^2(s^2+4)} = \frac{A}{s} + \frac{B}{s^2} + \frac{Cs + D}{s^2 + 4}$$
   $$As(s^2+4) + B(s^2+4) + (Cs+D)s^2 = -s^3 + 5s^2 + 8s + 4$$
   * Sabit terim: $4B = 4 \implies B = 1$; $\;s$ terimi: $4A = 8 \implies A = 2$; $\;s^2$ terimi: $B + D = 5 \implies D = 4$; $\;s^3$ terimi: $A + C = -1 \implies C = -3$.
   $$F_3(s) = \frac{2}{s} + \frac{1}{s^2} - \frac{3s}{s^2+4} + \frac{4}{s^2+4} \implies f_3(t) = \mathbf{2 + t - 3\cos 2t + 2\sin 2t}$$

4. **d) Laplace İlk ve Son Değer Teoremleri:**
   * Laplace dönüşümü: $X(s) = \dfrac{6}{s} + \dfrac{4(s+2)}{(s+2)^2 + 25}$.
   * Kutuplar kontrolü: $s\,X(s) = 6 + \dfrac{4s(s+2)}{(s+2)^2+25}$ fonksiyonunun kutupları $s = -2 \pm j5$ noktalarında, yani **tamamen sol yarı düzlemdedir** (FVT geçerlidir!).
   * **Başlangıç Değeri (IVT):**
     $$\lim_{t\to 0^+} x(t) = \lim_{s\to\infty}\left[6 + \frac{4(1 + 2/s)}{(1 + 2/s)^2 + 25/s^2}\right] = 6 + 4 = \mathbf{10\text{ cm}}$$
   * **Son Durum Değeri (FVT):**
     $$\lim_{t\to\infty} x(t) = \lim_{s\to 0}\left[6 + \frac{4s(s+2)}{(s+2)^2 + 25}\right] = 6 + 0 = \mathbf{6\text{ cm}}$$

> [!WARNING]
> **Kritik Tuzak:** Sınavda (d) gibi bir soruda doğrudan $t \to \infty$ yerine koyarak $6\text{ cm}$ yazmak "Laplace teoremi kullanma" şartını ihlal ettiğinden yöntem puanı kaybettirir; ayrıca $X(s)$ içine zaman domenindeki $\cos$'u yazma hatasına düşmeyin ($\mathcal{L}\{e^{-2t}\cos 5t\} = \frac{s+2}{(s+2)^2+25}$).

---

### 11.6. Laplace Dönüşümü ile Adi ve Eşzamanlı Diferansiyel Denklem Sistemleri

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Final/Bütünleme klasiği 1:** İkinci dereceden sabit katsayılı adi diferansiyel denklemin ($y'' + ay' + by = 0$) başlangıç koşullarıyla ($y(0), y'(0)$) Laplace dönüşümü üzerinden çözülmesi (hem gerçel kökler hem kompleks köklerle tam kare tamamlama).
> * **Finalin bir numaralı garantilerinden (Eşzamanlı Sistem):**
>   * **Tip A (1. derece zorlamalı):** $\dot{y} + x = e^{at}$, $\dot{x} - y = b t$ sisteminden yalnızca $x(t)$'nin bulunması (kısmi kesirlerde $s(s-a)(s^2+1)$ ayrışımı!).
>   * **Tip B (2. derece kuplajlı):** $\ddot{x} - k x = k y$, $\ddot{y} + k y = -k x$ sisteminde sadeleşen $\Delta = s^4$ determinantı ile $x(t)$'nin bulunup **yerine koyma** ($y = (\ddot{x}-kx)/k$) ile $y(t)$'nin hemen elde edilmesi.

#### Soru 6.1: İkinci Derece Adi Diferansiyel Denklemlerin Laplace ile Çözümü

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

Aşağıdaki başlangıç değer problemlerini **Laplace ve Ters Laplace dönüşümü** kullanarak çözünüz:
* **a)** $y'' - 5y' + 6y = 0, \qquad y(0) = 1,\; y'(0) = 4$
* **b)** $y'' + 4y' + 13y = 0, \qquad y(0) = 2,\; y'(0) = 5$ (ayrıca ara çözüm $Y(s)$'in kutup ve sıfırlarını belirleyiniz)

##### Basit Çözüm

* **a)** $Y(s) = \dfrac{s-1}{(s-2)(s-3)} = \dfrac{-1}{s-2}+\dfrac{2}{s-3} \implies \mathbf{y(t)=2e^{3t}-e^{2t}}$.
* **b)** $Y(s) = \dfrac{2(s+2)+9}{(s+2)^2+3^2} \implies \mathbf{y(t)=e^{-2t}(2\cos 3t+3\sin 3t)}$.
  Sıfır: $\mathbf{s=-6{,}5}$; Kutuplar: $\mathbf{s=-2\pm j3}$.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** $\mathcal{L}\{y''\} = s^2 Y(s) - s y(0) - y'(0)$ ve $\mathcal{L}\{y'\} = s Y(s) - y(0)$ bağıntıları dikkatlice yerine konur. Başlangıç koşulları yalnızca **sabit terim olarak kalır**; asla $Y(s)$ parantezine alınmaz!

1. **a) Gerçel Kökler ($s = 2, 3$):**
   $$\big[s^2 Y(s) - s(1) - 4\big] - 5\big[s Y(s) - 1\big] + 6 Y(s) = 0$$
   $$(s^2 - 5s + 6)Y(s) - s - 4 + 5 = 0 \implies Y(s) = \frac{s - 1}{(s - 2)(s - 3)}$$
   Parçalı kesirler ($\frac{A}{s-2} + \frac{B}{s-3}$): $s=2 \implies A = \frac{2-1}{2-3} = -1$; $\;s=3 \implies B = \frac{3-1}{3-2} = 2$:
   $$Y(s) = \frac{-1}{s-2} + \frac{2}{s-3} \implies y(t) = \mathbf{2e^{3t} - e^{2t}}$$
   *(Sağlama: $y(0) = 2 - 1 = 1$, $\;y'(0) = 6 - 2 = 4 \;\checkmark$)*

2. **b) Kompleks Eşlenik Kutuplar ve Kutup-Sıfır Analizi:**
   $$\big[s^2 Y(s) - 2s - 5\big] + 4\big[s Y(s) - 2\big] + 13 Y(s) = 0 \implies (s^2 + 4s + 13)Y(s) = 2s + 13$$
   $$Y(s) = \frac{2s + 13}{(s+2)^2 + 3^2} = \frac{2(s+2) + 9}{(s+2)^2 + 3^2} = 2\frac{s+2}{(s+2)^2+3^2} + 3\frac{3}{(s+2)^2+3^2}$$
   $$y(t) = \mathbf{e^{-2t}(2\cos 3t + 3\sin 3t)}$$
   * **Kutup ve Sıfırlar:** Sıfır: $2s + 13 = 0 \implies s = -6{,}5$. Kutuplar: $(s+2)^2 + 9 = 0 \implies s = -2 \pm j3$ (sol yarı düzlemde, sönümlü salınımlı yanıt).

> [!WARNING]
> **Kritik Tuzak:** Çözümlerde en çok görülen hata, $\mathcal{L}\{y''\} = s^2 Y - sy(0) - y'(0)$ yazarken başlangıç koşulu sabitlerini de yanlışlıkla $Y(s)$'in çarpanı gibi $(s^2 - 5s + 6 - s - 4 + 5)Y(s) = 0 \implies Y(s)=0$ sonucuna sürüklemektir!

#### Soru 6.2: Laplace ile Birinci ve İkinci Derece Eşzamanlı ODE Sistemleri

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

* **a) 1. Derece Zorlamalı Sistem:**
  $$\frac{dy}{dt} + x = e^{3t}, \qquad \frac{dx}{dt} - y = 2t, \qquad x(0) = 1,\; y(0) = 0$$
  denklem sisteminde **yalnızca $x(t)$ fonksiyonunu** Laplace dönüşümü ile bulunuz.
* **b) 2. Derece Kuplajlı Sistem:**
  $$\frac{d^2 x}{dt^2} - 4x = 4y, \qquad \frac{d^2 y}{dt^2} + 4y = -4x, \qquad x(0) = 3,\; y(0) = -2,\; x'(0) = y'(0) = 0$$
  sistemini çözerek $x(t)$ ve $y(t)$ çözümlerini bulunuz *(İpucu: $x(t)$ bulunduktan sonra $y(t)$ için yerine koyma yöntemini kullanabilirsiniz)*.

##### Basit Çözüm

* **a)** $X(s) = \dfrac{2}{s} + \dfrac{1/10}{s-3} + \dfrac{-\frac{11}{10}s-\frac{3}{10}}{s^2+1} \implies \mathbf{x(t) = 2 + \dfrac{1}{10}e^{3t} - \dfrac{11}{10}\cos t - \dfrac{3}{10}\sin t}$.
* **b)** $\Delta = s^4 \implies X(s) = \dfrac{3}{s}+\dfrac{4}{s^3} \implies \mathbf{x(t)=3+2t^2}$; $y = \dfrac{x''-4x}{4} \implies \mathbf{y(t)=-2-2t^2}$.

##### Konu Anlatımlı Çözüm

1. **a) 1. Derece Zorlamalı Sistem Çözümü:**
   * Her iki denklemin Laplace dönüşümü:
     $$s Y(s) + X(s) = \frac{1}{s-3}, \qquad s X(s) - 1 - Y(s) = \frac{2}{s^2} \implies Y(s) = s X(s) - 1 - \frac{2}{s^2}$$
   * $Y(s)$ birinci denklemde yerine konur:
     $$s\!\left(s X(s) - 1 - \frac{2}{s^2}\right) + X(s) = \frac{1}{s-3} \implies (s^2 + 1)X(s) = s + \frac{2}{s} + \frac{1}{s-3}$$
     $$X(s) = \frac{s}{s^2+1} + \frac{2}{s(s^2+1)} + \frac{1}{(s-3)(s^2+1)}$$
   * Ayrı ayrı parçalı kesirler:
     * $\dfrac{2}{s(s^2+1)} = \dfrac{2}{s} - \dfrac{2s}{s^2+1}$
     * $\dfrac{1}{(s-3)(s^2+1)} = \dfrac{A}{s-3} + \dfrac{Bs+C}{s^2+1}$ için $s=3 \implies A = \frac{1}{10}$; $s^2$ teriminden $A+B=0 \implies B=-\frac{1}{10}$; sabit terimden $-3C + A = 1 \implies C = -\frac{3}{10}$.
   * Tüm terimler toplanırsa:
     $$X(s) = \frac{2}{s} + \frac{1/10}{s-3} + \frac{-\frac{11}{10}s - \frac{3}{10}}{s^2 + 1} \implies x(t) = \mathbf{2 + \frac{1}{10}e^{3t} - \frac{11}{10}\cos t - \frac{3}{10}\sin t}$$
   *(Doğrulama: $x(0) = 2 + 0{,}1 - 1{,}1 = 1 \;\checkmark$; $y(t) = x' - 2t$ türetildiğinde $y(0) = 0{,}3 - 0{,}3 = 0$ ve $\dot{y}+x = e^{3t}$ özdeşliği tam sağlanır.)*

2. **b) 2. Derece Kuplajlı Sistem Çözümü:**
   * Laplace dönüşümü ($x'(0)=y'(0)=0$):
     $$(s^2 - 4)X(s) - 4Y(s) = 3s, \qquad 4X(s) + (s^2 + 4)Y(s) = -2s$$
   * Cramer kuralı ile sistem determinantı ve $X(s)$:
     $$\Delta(s) = (s^2 - 4)(s^2 + 4) - (-4)(4) = s^4 - 16 + 16 = \mathbf{s^4}$$
     $$X(s) = \frac{3s(s^2+4) + 4(-2s)}{s^4} = \frac{3s^3 + 4s}{s^4} = \frac{3}{s} + \frac{4}{s^3} = \frac{3}{s} + 2\cdot\frac{2!}{s^3}$$
     $$x(t) = \mathbf{3 + 2t^2}$$
   * **Yerine koyma ile $y(t)$:** İlk denklemden $4y = x'' - 4x$ yazılır; $x''(t) = 4$ olduğundan:
     $$y(t) = \frac{4 - 4(3 + 2t^2)}{4} = \mathbf{-2 - 2t^2}$$
   *(Sağlama: $y'' + 4y = -4 + 4(-2-2t^2) = -12 - 8t^2 = -4x \;\checkmark$)*

> [!WARNING]
> **Kritik Tuzak:** Tip A'da $(As+B)(s^2 - 3s)$ çarpımını açarken $-3As$ yazıp $s$ üssünü düşürmek ($-3As^2$ yerine) tüm katsayıları bozar! Tip B'de ise $\Delta = s^4$ sadeleşmesini görmeden gereksiz ikinci Cramer işlemiyle zaman kaybetmeyin; doğrudan $y = (x'' - 4x)/4$ kullanın.

---

### 11.7. Fourier Serileri, Harmonik Sentezi ve Parseval Güç Analizi

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Grafikli kare dalga / darbe treni (En sık Final kalıbı):** $T = 2L$ periyotlu tek kare dalga veya çift dikdörtgen darbe grafiği verilip simetri kısayollarıyla Fourier serisine açılması, **"ilk 3 terim"** veya **"3. harmonik"** ifadesinin yazılması.
> * **Parçalı rampa + 3 özel alt soru:** $(0, \pi)$ aralığında rampa, $(\pi, 2\pi)$'de sıfır olan fonksiyon için $a_0, a_n, b_n$ katsayıları; süreksizlik noktası $x=\pi$ toplamı; 3. harmonik genlik/fazı; $x=0$ yazarak $\pi^2/8$ seri ispatı.
> * **Harmonik sentezi ve Parseval gücü:** Belirli harmoniklerin toplamının birkaç $x$ noktasında hesaplanıp çizilmesi; Parseval teoremiyle toplam güce oranının bulunması.

#### Soru 7.1: Grafikle Verilen Keyfi Periyotlu Tek Kare Dalga ve Çift Darbe Treni

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

Aşağıdaki şekillerde verilen iki periyodik fonksiyonu inceleyiniz:
* **a)** Periyodu $T = 6$ olan tek simetrili $f(x)$ kare dalgasının ($-3 < x < 0$ için $-4$; $0 < x < 3$ için $+4$) Fourier serisini açarak **sıfırdan farklı ilk üç terimini** ve özellikle **3. harmoniğini ($f_{3h}$)** ayrı bir ifade olarak yazınız.
* **b)** Periyodu $T = 8$ olan çift simetrili $g(x)$ dikdörtgen darbe treninin ($|x| \le 2$ için $+6$; $2 < |x| \le 4$ için $0$) Fourier serisini **ilk dört sıfırdan farklı terime kadar** açınız.

![Soru 7.1 — Keyfi Periyotlu Tek Kare Dalga ve Çift Dikdörtgen Darbe Dalgaları](images/b12_fourier_dalgalar.svg)

##### Basit Çözüm

* **a)** Tek simetri ($a_0=a_n=0$), $b_{\text{tek}}=\frac{16}{n\pi}$:
  $$f(x)=\frac{16}{\pi}\!\left[\sin\!\left(\frac{\pi x}{3}\right)+\frac{1}{3}\sin(\pi x)+\frac{1}{5}\sin\!\left(\frac{5\pi x}{3}\right)+\cdots\right], \qquad f_{3h}(x)=\frac{16}{3\pi}\sin(\pi x)$$
* **b)** Çift simetri ($b_n=0$), $a_0=3$, $a_n=\frac{12}{n\pi}\sin(\frac{n\pi}{2})$:
  $$g(x)=3+\frac{12}{\pi}\!\left[\cos\!\left(\frac{\pi x}{4}\right)-\frac{1}{3}\cos\!\left(\frac{3\pi x}{4}\right)+\frac{1}{5}\cos\!\left(\frac{5\pi x}{4}\right)-\cdots\right]$$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Simetri tespiti süreyi yarıya indirir! (a) şıkkında $f(-x) = -f(x)$ (tek) olduğundan $a_0 = a_n = 0$; (b) şıkkında $g(-x) = g(x)$ (çift) olduğundan $b_n = 0$'dır. Açısal frekans $\omega_0 = \frac{2\pi}{T}$ alınır.

1. **a) Tek Kare Dalga ($T = 6 \implies L = 3$, $\omega_0 = \frac{\pi}{3}$):**
   * Tek simetriden $a_0 = 0$ ve $a_n = 0$.
   * $b_n = \dfrac{2}{3}\displaystyle\int_0^3 4\sin\!\left(\dfrac{n\pi x}{3}\right)dx = \dfrac{8}{3}\left[-\dfrac{3}{n\pi}\cos\!\left(\dfrac{n\pi x}{3}\right)\right]_0^3 = \dfrac{8}{n\pi}\big[1 - (-1)^n\big]$.
   * Çift $n$ için $b_n = 0$, tek $n$ için $b_n = \dfrac{16}{n\pi}$:
     $$f(x) = \mathbf{\frac{16}{\pi}\left[\sin\!\left(\frac{\pi x}{3}\right) + \frac{1}{3}\sin(\pi x) + \frac{1}{5}\sin\!\left(\frac{5\pi x}{3}\right) + \cdots\right]}$$
   * **3. Harmonik ($n = 3$ terimi):** Çift harmonikler sıfır olduğundan 3. harmonik serideki **ikinci sıfırdan farklı terimdir**:
     $$f_{3h}(x) = \mathbf{\frac{16}{3\pi}\sin(\pi x)}$$

2. **b) Çift Dikdörtgen Darbe ($T = 8 \implies L = 4$, $\omega_0 = \frac{\pi}{4}$):**
   * Çift simetriden $b_n = 0$. Ortalama değer (DC):
     $$a_0^{\text{ort}} = \frac{1}{8}\int_{-2}^{2} 6\,dx = \frac{24}{8} = \mathbf{3}$$
   * Kosinüs katsayıları ($[0, 4]$ yarım aralığında 2 ile çarpılarak, sadece $[0, 2]$ üzerinde $6$):
     $$a_n = \frac{2}{4}\int_0^2 6\cos\!\left(\frac{n\pi x}{4}\right)dx = 3\left[\frac{4}{n\pi}\sin\!\left(\frac{n\pi x}{4}\right)\right]_0^2 = \frac{12}{n\pi}\sin\!\left(\frac{n\pi}{2}\right)$$
   * $n = 1 \to \frac{12}{\pi}$, $\;n = 2 \to 0$, $\;n = 3 \to -\frac{4}{\pi}$, $\;n = 4 \to 0$, $\;n = 5 \to \frac{12}{5\pi}$:
     $$g(x) = \mathbf{3 + \frac{12}{\pi}\left[\cos\!\left(\frac{\pi x}{4}\right) - \frac{1}{3}\cos\!\left(\frac{3\pi x}{4}\right) + \frac{1}{5}\cos\!\left(\frac{5\pi x}{4}\right) - \cdots\right]}$$

> [!WARNING]
> **Kritik Tuzak:** Çift harmonikleri sıfır olan serilerde **3. harmonik** ($n=3$) ile **3. sıfır dışı terim** ($n=5$) sıkça karıştırılır. Ayrıca bazı kaynaklarda verilen $f(t) = \frac{a_0}{T_0} + \frac{2}{T_0}\sum(\dots)$ formülünde $T_0$ bölmesi zaten **dışarıda** olduğu için integral katsayılarını ikinci kez $T_0$'a bölmeyin!

#### Soru 7.2: Parçalı Rampa Fourier Serisi, Harmonik Fazı, Seri Toplamı ve Parseval Güç Oranı

> **Sınav Etiketi:** 🎯 Karma — (a) şıkkı **🎯 Temel Konu Kalıbı**; (b) şıkkı **📘 Pekiştirme**

* **a)** $2\pi$ periyotlu $f(x) = \begin{cases} 2x, & 0 < x < \pi \\ 0, & \pi < x < 2\pi \end{cases}$ fonksiyonu için:
  1. Fourier serisini bulunuz.
  2. $x = \pi$ süreksizlik noktasındaki seri toplamını ($S(\pi)$) bulunuz.
  3. 3. harmoniğin genliğini ve faz açısını ($C_3\sin(3x + \alpha_3)$ formunda) hesaplayınız.
  4. $x = 0$ değerini kullanarak $\displaystyle\sum_{k=0}^{\infty}\frac{1}{(2k+1)^2} = \frac{\pi^2}{8}$ eşitliğini gösteriniz.
* **b)** Genliği $V_0 = 12\text{ V}$ olan simetrik bir kare dalga gerilimi ($0 < t < T/2$ için $+12\text{ V}$, $T/2 < t < T$ için $-12\text{ V}$), $1\,\Omega$'luk bir yüke uygulanmaktadır. Parseval teoremini kullanarak ilk üç tek harmoniğin ($n = 1, 3, 5$) taşıdığı toplam gücün toplam ortalama güce oranını (%) hesaplayınız.

##### Basit Çözüm

* **a)** $a_0=\frac{\pi}{2},\; a_{\text{tek}}=-\frac{4}{\pi n^2},\; b_n=\frac{2(-1)^{n+1}}{n}$:
  $$f(x)=\frac{\pi}{2}-\frac{4}{\pi}\!\left(\cos x+\frac{\cos 3x}{9}+\cdots\right)+2\!\left(\sin x-\frac{\sin 2x}{2}+\frac{\sin 3x}{3}-\cdots\right)$$
  $S(\pi)=\mathbf{\pi}$; $\quad 3.$ harmonik: $\mathbf{0{,}6815\sin(3x-0{,}2091)}$; $\quad x=0 \implies \sum \frac{1}{(2k+1)^2}=\mathbf{\frac{\pi^2}{8}}$.
* **b)** $P_{\text{top}}=144\text{ W}$; $P_1+P_3+P_5=116{,}72+12{,}97+4{,}67=134{,}36\text{ W} \implies \mathbf{\%93{,}31}$.

##### Konu Anlatımlı Çözüm

1. **a) Parçalı Rampa Analizi ($[0, 2\pi]$ aralığında):**
   * **Katsayılar:**
     $$a_0 = \frac{1}{2\pi}\int_0^\pi 2x\,dx = \frac{1}{2\pi}\left[x^2\right]_0^\pi = \frac{\pi}{2}$$
     $$a_n = \frac{1}{\pi}\int_0^\pi 2x\cos(nx)\,dx = \frac{2}{\pi}\left[\frac{x\sin(nx)}{n} + \frac{\cos(nx)}{n^2}\right]_0^\pi = \frac{2(\cos n\pi - 1)}{\pi n^2}$$
     *(Çift $n$ için $a_n = 0$; tek $n$ için $a_n = -\frac{4}{\pi n^2}$.)*
     $$b_n = \frac{1}{\pi}\int_0^\pi 2x\sin(nx)\,dx = \frac{2}{\pi}\left[-\frac{x\cos(nx)}{n} + \frac{\sin(nx)}{n^2}\right]_0^\pi = -\frac{2\cos(n\pi)}{n} = \frac{2(-1)^{n+1}}{n}$$
     $$f(x) = \frac{\pi}{2} - \frac{4}{\pi}\left(\cos x + \frac{\cos 3x}{9} + \frac{\cos 5x}{25} + \cdots\right) + 2\left(\sin x - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \cdots\right)$$
   * **Süreksizlik ($x = \pi$):** Sol limit $2\pi$, sağ limit $0 \implies S(\pi) = \dfrac{2\pi + 0}{2} = \mathbf{\pi}$.
   * **3. Harmonik:** $a_3 = -\frac{4}{9\pi} \approx -0{,}14147$, $\;b_3 = \frac{2}{3} \approx 0{,}66667$:
     $$C_3 = \sqrt{\left(-\frac{4}{9\pi}\right)^2 + \left(\frac{2}{3}\right)^2} = \mathbf{0{,}6815}, \qquad \alpha_3 = \tan^{-1}\!\left(\frac{-4/(9\pi)}{2/3}\right) = \mathbf{-11{,}98^\circ = -0{,}2091\text{ rad}}$$
     $$\text{3. Harmonik} = \mathbf{0{,}6815\sin(3x - 0{,}2091)}$$
   * **$x = 0$'da Seri Toplamı:** Sürekli noktada $f(0) = 0$ ve tüm sinüs terimleri sıfırdır:
     $$0 = \frac{\pi}{2} - \frac{4}{\pi}\left(1 + \frac{1}{3^2} + \frac{1}{5^2} + \cdots\right) \implies \sum_{k=0}^{\infty}\frac{1}{(2k+1)^2} = \mathbf{\frac{\pi^2}{8}}$$

2. **b) Parseval Teoremi ile Güç Oranı ($V_0 = 12\text{ V}$):**
   * **Zaman Domeninde Toplam Güç ($1\,\Omega$ yükte):** $P_{\text{top}} = \frac{1}{T}\int_0^T |v(t)|^2\,dt = 12^2 = \mathbf{144\text{ W}}$.
   * **Harmonik Güçleri ($b_n = \frac{4V_0}{n\pi} = \frac{48}{n\pi}$, $\;P_n = \frac{1}{2}b_n^2$):**
     * $P_1 = \frac{1}{2}(48/\pi)^2 \approx \mathbf{116{,}72\text{ W}}$
     * $P_3 = \frac{1}{2}(48/(3\pi))^2 \approx \mathbf{12{,}97\text{ W}}$
     * $P_5 = \frac{1}{2}(48/(5\pi))^2 \approx \mathbf{4{,}67\text{ W}}$
   * **İlk Üç Tek Harmoniğin Gücü ve Oranı:**
     $$P_{\{1,3,5\}} = 116{,}72 + 12{,}97 + 4{,}67 = 134{,}36\text{ W} \implies \text{Oran} = \frac{134{,}36}{144}\times 100 = \mathbf{\%93{,}31}$$

> [!WARNING]
> **Kritik Tuzak:** Parçalı rampa integrallerinde $b_n = \left[-\frac{x\cos(nx)}{n}\right]_0^\pi$ hesabının başındaki **eksi işaretini** düşürerek $b_n = +\frac{\cos(n\pi)}{n}$ yazmak en sık yapılan sınav hatalarındandır.

---

### 11.8. Sürekli Zamanlı Fourier Dönüşümü (FD) ve Modülasyon Tayfı

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Modülatör (çarpıcı) blok diyagramı:** $y(t) = \cos(2\pi f_1 t) \cdot A\cos(2\pi f_2 t)$ sistemi verilip $|X_1(f)|$ ve $|Y(f)|$ genlik tayflarının dürtü (impuls) yükseklikleri ve $\pm(f_2 \pm f_1)$ frekans konumlarıyla çizilmesi.
> * **Ötelenmiş/genleşmiş dikdörtgen darbe:** $[t_1, t_2]$ aralığında $A$ değerini alan bir darbenin $A\,\Pi\left(\frac{t - t_0}{T}\right) \leftrightarrow A T\,e^{-j2\pi f t_0}\operatorname{sinc}(f T)$ şeklinde FD'sinin bulunması.

#### Soru 8.1: Modülatör Çarpıcı Bloğu Tayfı ve Ötelenmiş Dikdörtgen Darbe

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

* **a)** Bir çarpıcı (modülatör) bloğunun girişine $x_1(t) = \cos(2\pi \cdot 2000\,t)$ mesaj işareti ile $x_2(t) = 4\cos(2\pi \cdot 10000\,t)$ taşıyıcı işareti uygulanıyor ($y(t) = x_1(t)\cdot x_2(t)$). $X_1(f)$ ve $Y(f)$ Fourier dönüşümlerini bularak $|X_1(f)|$ ve $|Y(f)|$ genlik spektrumlarını frekans ekseninde çiziniz.
* **b)** $0 \le t \le 6$ aralığında $x(t) = 2$, diğer tüm $t$ değerleri için $x(t) = 0$ olan darbe işaretinin Fourier dönüşümünü ($X(f)$) özellikler yardımıyla belirleyiniz.

![Soru 8.1 — Modülatör Bloğu ve Genlik Tayfı](images/b12_modulasyon_soru.svg)

##### Basit Çözüm

* **a)** $X_1(f) = \mathbf{\frac{1}{2}\delta(f-2000)+\frac{1}{2}\delta(f+2000)}$.
  $y(t)=2\cos(2\pi\cdot 12000t)+2\cos(2\pi\cdot 8000t) \implies Y(f)=\mathbf{\delta(f-12000)+\delta(f+12000)+\delta(f-8000)+\delta(f+8000)}$.
* **b)** $x(t)=2\Pi\!\left(\frac{t-3}{6}\right) \implies X(f)=\mathbf{12\,e^{-j6\pi f}\operatorname{sinc}(6f)}$.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** $\mathcal{F}\{\cos(2\pi f_0 t)\} = \frac{1}{2}\delta(f - f_0) + \frac{1}{2}\delta(f + f_0)$ çifti ve $\cos A\cos B = \frac{1}{2}[\cos(A+B)+\cos(A-B)]$ veya modülasyon özelliği $\mathcal{F}\{x_1(t)\cos(2\pi f_2 t)\} = \frac{1}{2}X_1(f-f_2)+\frac{1}{2}X_1(f+f_2)$ kullanılır.

1. **a) Modülatör Çıkışı $Y(f)$ ve Genlik Spektrumları:**
   * Giriş mesaj tayfı ($f_1 = 2\text{ kHz}$):
     $$X_1(f) = \mathbf{\frac{1}{2}\delta(f - 2000) + \frac{1}{2}\delta(f + 2000)}$$
     *(Dürtü yüksekliği $\pm 2\text{ kHz}$'de $0{,}5$'tir.)*
   * Çıkış sinyali zaman alanında:
     $$y(t) = 4\cos(2\pi\cdot 2000\,t)\cos(2\pi\cdot 10000\,t) = 2\cos(2\pi\cdot 12000\,t) + 2\cos(2\pi\cdot 8000\,t)$$
   * Çıkış Fourier dönüşümü:
     $$Y(f) = \mathbf{\delta(f - 12000) + \delta(f + 12000) + \delta(f - 8000) + \delta(f + 8000)}$$
     *(Toplam 4 dürtü bileşeni $\pm 8\text{ kHz}$ ve $\pm 12\text{ kHz}$'de, her birinin genliği $1$'dir.)*

2. **b) Ötelenmiş ve Genleşmiş Dikdörtgen Darbe:**
   * Darbe merkezi $t_0 = 3$, genişliği $T = 6$ ve yüksekliği $2$ olduğundan $x(t) = 2\,\Pi\!\left(\frac{t - 3}{6}\right)$ şeklinde yazılır.
   * Ölçekleme ($a = 1/6$) ve öteleme ($t_0 = 3$) özellikleri $\Pi(t) \leftrightarrow \operatorname{sinc}(f)$ ile birleştirilirse:
     $$X(f) = 2 \cdot 6\,e^{-j2\pi f (3)}\operatorname{sinc}(6f) = \mathbf{12\,e^{-j6\pi f}\operatorname{sinc}(6f)}$$

> [!WARNING]
> **Kritik Tuzak:** Bazı eski kaynaklarda Sürekli Fourier Dönüşümü (FD) yerine de aynı kısaltma harflerinin kullanıldığı görülebilir; soru **"sürekli zamanlı $\cos(2\pi f t)$"** ve **"Hz frekans ekseni"** içeriyorsa sürekli FD (dürtüler ve $\operatorname{sinc}$), **sonlu dizi $x[n]$** içeriyorsa Ayrık Fourier Dönüşümü (AFD) uygulanır!

---

### 11.9. Ayrık Fourier Dönüşümü (AFD), Dairesel Konvolüsyon ve Hızlı Fourier Dönüşümü (HFD)

> [!TIP]
> **🎯 Sınavda Neler Sorulabilir?**
> * **Finalin %100 garantili bölümü (genellikle 2 soru birden!):**
>   1. **4-Noktalı AFD + Spektrum (Grafikli veya İletim Hatası Yorumlu):** Kök/çubuk grafikten $x[n]$ okunur, $X[k]$ bulunur, $|X[k]|$ genlik ve $\angle X[k]$ faz spektrumları çizilir (bazen iletim hattı sonunda ölçülen $\angle X[k]$ ile kıyaslanıp bozulan bileşen sorulur).
>   2. **Dairesel Konvolüsyon + AFD:** Eşit uzunluklu **ondalıklı** $N=3$ diziler veya farklı uzunluklu **sıfır eklemeli** $N=4$ diziler için eş merkezli çemberlerle $x_3[n]$ hesaplanır, ardından $X_3[k]$ bulunur ve $X_1[k]\cdot X_2[k]$ çarpımıyla doğrulanır.
>   3. **8-Noktalı Radix-2 DIT-HFD:** $x[n]$ dizisinin $x_t, x_{\text{ç}} \to x_{tt}, x_{t\text{ç}}, x_{\text{ç}t}, x_{\text{ç}\text{ç}}$ şeklinde ayrıştırılıp 2, 4 ve 8 noktalı kelebek aşamalarından $X[k]$'nın çıkarılması.

#### Soru 9.1: 4-Noktalı AFD, Genlik/Faz Spektrumları ve İletim Hattı Hata Tespiti

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

Ayrık zamanlı bir işaret $x[n] = [1,\; 4,\; 3,\; 2]$ ($N = 4$) olarak veriliyor.
* **a)** Doğrudan AFD tanımını kullanarak $X[k]$ ($k=0,1,2,3$) dizisini bulunuz.
* **b)** $|X[k]|$ genlik ve $\angle X[k]$ faz spektrumlarını ayrık çubuk grafiklerinde çiziniz.
* **c)** Bu 4 örnekli veri bir haberleşme kanalından gönderildiğinde, alıcı tarafta $k = 2$ bileşeninin fazı $\angle X_{\text{alıcı}}[2] = 0$ olarak ölçülürse bu bileşenin gönderilen değerine göre nasıl bir bozulmaya uğradığını yorumlayınız.

![Soru 9.1 — 4-Noktalı AFD, Genlik ve Faz Spektrumları](images/b12_afd_spektrum_soru.svg)

##### Basit Çözüm

* **a)** $X[k] = \mathbf{[10,\; -2-j2,\; -2,\; -2+j2]}$.
* **b)** $|X[k]| = \mathbf{[10,\; 2\sqrt{2},\; 2,\; 2\sqrt{2}]}$, $\quad \angle X[k] = \mathbf{[0,\; -3\pi/4,\; \pm\pi,\; +3\pi/4]}$.
* **c)** $\angle X[2]$'nin $\pi$ yerine $0$ okunması, $k=2$ bileşeninde **$180^\circ$ faz terslenmesi** ($-2 \to +2$) olduğunu gösterir.

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** $N = 4$ için dönme açısı adımı $\frac{2\pi}{4} = \frac{\pi}{2}$'dir ve birim çemberdeki güçler $(1,\; -j,\; -1,\; +j)$ değerlerini alır. Gerçel bir dizi için **eşlenik simetri** ($X[3] = X^*[1]$) daima sağlanmalıdır; bu mükemmel bir sınav sağlamasıdır!

1. **a) 4-Noktalı AFD Hesabı ($X[k] = \sum_{n=0}^{3} x[n]e^{-j\frac{\pi}{2}kn}$):**
   * **$k = 0$:** $X[0] = 1 + 4 + 3 + 2 = \mathbf{10}$
   * **$k = 1$:** $X[1] = 1(1) + 4(-j) + 3(-1) + 2(+j) = \mathbf{-2 - j2}$
   * **$k = 2$:** $X[2] = 1(1) + 4(-1) + 3(1) + 2(-1) = \mathbf{-2}$
   * **$k = 3$:** $X[3] = 1(1) + 4(+j) + 3(-1) + 2(-j) = \mathbf{-2 + j2}$ *(doğrulama: $X^*[1] = -2 + j2 \;\checkmark$)*

2. **b) Genlik ve Faz Değerleri:**
   * **$k = 0$:** $|X[0]| = 10$, $\;\angle X[0] = 0$ *(grafikte $k=0$ çubuğu asla unutulmaz!)*.
   * **$k = 1$:** $|X[1]| = \sqrt{(-2)^2 + (-2)^2} = \sqrt{8} = 2\sqrt{2} \approx 2{,}8284$. Sayı **3. bölgede** ($-2-j2$) olduğundan:
     $$\angle X[1] = -\pi + \tan^{-1}\!\left(\frac{2}{2}\right) = \mathbf{-\frac{3\pi}{4}\;(-135^\circ)}$$
   * **$k = 2$:** $X[2] = -2$ negatif gerçel sayıdır: $|X[2]| = 2$, $\;\angle X[2] = \mathbf{\pm\pi\;(\pm 180^\circ)}$.
   * **$k = 3$:** $|X[3]| = 2\sqrt{2} \approx 2{,}8284$. Sayı **2. bölgede** ($-2+j2$) olduğundan:
     $$\angle X[3] = \pi - \tan^{-1}\!\left(\frac{2}{2}\right) = \mathbf{+\frac{3\pi}{4}\;(+135^\circ)}$$

3. **c) Alıcı Faz Bozulması Yorumu:**
   Gönderilen $X[2] = -2$ bileşeninin fazı $\pi$ ($180^\circ$, negatif işaret) iken alıcıda $0^\circ$ okunması, $k=2$ frekans bileşeninin **fazının $180^\circ$ terslendiğini** (yani $X[2]$ değerinin $-2$ yerine $+2$ olarak algılandığını) gösterir.

> [!WARNING]
> **Kritik Tuzak (En Tehlikeli 3 AFD Hatası):** (1) $|X[1]|$ hesabında $\sqrt{(-2)^2 + (-j2)^2} = \sqrt{4 - 4} = 0$ yazmak (**$j$ asla kare içine alınmaz!**); (2) $e^{-j\theta} = \cos\theta + j\sin\theta$ yazarak fazların işaretini ters çevirmek; (3) $X[2] = -2$ sayısının fazını $0$ sanmak (negatif reel sayıların fazı $\pm\pi$'dir!).

#### Soru 9.2: Ondalıklı ve Sıfır Eklemeli Dairesel Konvolüsyon + AFD Doğrulaması

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

* **a) Eşit Uzunluklu Ondalıklı Diziler ($N = 3$):**
  $$x_1[n] = [0,\; 0{,}2,\; 0{,}8], \qquad x_2[n] = [1{,}5,\; -0{,}2,\; 0{,}7]$$
  dizilerinin dairesel konvolüsyonunu ($y[n] = x_1[n] \circledast_3 x_2[n]$) eş merkezli çemberler yöntemiyle hesaplayınız ve sonuç dizisinin AFD'sini ($Y[k]$) bulunuz.
* **b) Farklı Uzunluklu Diziler ($N_1 = 4, N_2 = 2$):**
  $$x_1[n] = [3,\; 1,\; 0,\; 2], \qquad x_2[n] = [2,\; 1]$$
  dizilerinin dairesel konvolüsyonunu ($x_3[n]$) ve AFD'si $X_3[k]$'yı bularak $X_1[k]\cdot X_2[k]$ çarpımıyla doğrulayınız.

##### Basit Çözüm

* **a)** Çemberlerle $y[n]=\mathbf{[-0{,}02,\; 0{,}86,\; 1{,}16]}$; $Y[k]=\mathbf{[2,\; -1{,}03+j0{,}2598,\; -1{,}03-j0{,}2598]}$.
* **b)** $x_2=[2,1,0,0] \implies x_3[n]=\mathbf{[8,\; 5,\; 1,\; 4]}$; $X_3[k]=X_1[k]\cdot X_2[k]=\mathbf{[18,\; 7-j,\; 0,\; 7+j]}$.

##### Konu Anlatımlı Çözüm

1. **a) 3-Noktalı Ondalıklı Dairesel Konvolüsyon ve $Y[k]$:**
   * İç çember ($x_1$, saat yönünde sabit): $(0,\; 0{,}2,\; 0{,}8)$.
   * Dış çember ($x_2$, $n=0$'da $x_2[0]=1{,}5$ başta, kalanlar ters sırada: $(1{,}5,\; 0{,}7,\; -0{,}2)$):
     * $n = 0$: $y[0] = (0)(1{,}5) + (0{,}2)(0{,}7) + (0{,}8)(-0{,}2) = 0 + 0{,}14 - 0{,}16 = \mathbf{-0{,}02}$
     * $n = 1$ (dış 1 adım sağa/CW döner $\to (-0{,}2,\; 1{,}5,\; 0{,}7)$): $y[1] = (0)(-0{,}2) + (0{,}2)(1{,}5) + (0{,}8)(0{,}7) = 0{,}30 + 0{,}56 = \mathbf{0{,}86}$
     * $n = 2$ (1 adım CW $\to (0{,}7,\; -0{,}2,\; 1{,}5)$): $y[2] = (0)(0{,}7) + (0{,}2)(-0{,}2) + (0{,}8)(1{,}5) = -0{,}04 + 1{,}20 = \mathbf{1{,}16}$
     $$\implies y[n] = \mathbf{[-0{,}02,\; 0{,}86,\; 1{,}16]}$$
   * $Y[k]$ (3-noktalı AFD, $\cos\frac{2\pi}{3}=-0{,}5$, $\;\sin\frac{2\pi}{3}=\frac{\sqrt{3}}{2}\approx 0{,}8660$):
     * $Y[0] = -0{,}02 + 0{,}86 + 1{,}16 = \mathbf{2}$
     * $Y[1] = -0{,}02 + 0{,}86(-0{,}5 - j0{,}8660) + 1{,}16(-0{,}5 + j0{,}8660) = -0{,}02 - 0{,}43 - 0{,}58 + j(0{,}30 \times 0{,}8660) = \mathbf{-1{,}03 + j0{,}2598}$
     * $Y[2] = Y^*[1] = \mathbf{-1{,}03 - j0{,}2598}$

2. **b) Sıfır Eklemeli 4-Noktalı Dairesel Konvolüsyon ($x_2[n] = [2,\; 1,\; 0,\; 0]$):**
   * Çember adımları:
     * $n = 0$: $(3\cdot 2) + (1\cdot 0) + (0\cdot 0) + (2\cdot 1) = \mathbf{8}$
     * $n = 1$: $(3\cdot 1) + (1\cdot 2) + (0\cdot 0) + (2\cdot 0) = \mathbf{5}$
     * $n = 2$: $(3\cdot 0) + (1\cdot 1) + (0\cdot 2) + (2\cdot 0) = \mathbf{1}$
     * $n = 3$: $(3\cdot 0) + (1\cdot 0) + (0\cdot 1) + (2\cdot 2) = \mathbf{4}$
     $$\implies x_3[n] = \mathbf{[8,\; 5,\; 1,\; 4]}$$
   * AFD ve frekans doğrulaması:
     * $X_3[k] = \text{AFD}\{[8,5,1,4]\} = \mathbf{[18,\; 7 - j,\; 0,\; 7 + j]}$.
     * $X_1[k] = \text{AFD}\{[3,1,0,2]\} = [6,\; 3+j,\; 0,\; 3-j]$ ve $X_2[k] = \text{AFD}\{[2,1,0,0]\} = [3,\; 2-j,\; 1,\; 2+j]$.
     * Çarpım kontrolü: $(3+j)(2-j) = 6 - j3 + j2 + 1 = 7 - j$ ve $(3-j)(2+j) = 7 + j \implies X_1[k]\cdot X_2[k] = [18,\; 7-j,\; 0,\; 7+j] \;\checkmark$.

> [!WARNING]
> **Kritik Tuzak:** Sınavlarda konvolüsyon sorusunda öğrencilerin en çok puan kaybettiği üç hata: (1) kısa diziye sıfır eklemeyi unutmak, (2) dış çembere $x_2$'yi tersten dizdikten sonra adım atarken **saat yönü tersine** döndürmek, (3) ondalıklı çarpma-toplama hataları yapmak (örneğin $0{,}8 \times (-0{,}2) = -0{,}16$).

#### Soru 9.3: 8-Noktalı Radix-2 Zamanda Örnek Seyreltme ile HFD (DIT-FFT)

> **Sınav Etiketi:** 🎯 Temel Konu Kalıbı

$$x[n] = [2,\; 1,\; 3,\; 0,\; 1,\; 2,\; 0,\; 3] \qquad (N = 8)$$

ayrık zamanlı dizisinin **Zamanda Örnek Seyreltme (DIT-HFD)** yöntemini kullanarak 8-noktalı Fourier dönüşümünü ($X[k]$) tüm ara kademeleriyle hesaplayınız.

##### Basit Çözüm

* $N=2$: $X_{tt}=[3,1],\; X_{t\text{ç}}=[3,3],\; X_{\text{ç}t}=[3,-1],\; X_{\text{ç}\text{ç}}=[3,-3]$.
* $N=4$: $X_t=[6,\;1-j3,\;0,\;1+j3],\; X_{\text{ç}}=[6,\;-1+j3,\;0,\;-1-j3]$.
* $N=8$ kelebekleri:
  $$X[k]=\mathbf{[12,\; 2{,}4142-j0{,}1716,\; 0,\; -0{,}4142+j5{,}8284,\; 0,\; -0{,}4142-j5{,}8284,\; 0,\; 2{,}4142+j0{,}1716]}$$

##### Konu Anlatımlı Çözüm

**Çözüm Stratejisi:** Bölüm 9.3'teki $x_t$ (0-tabanlı çift indisler: $0,2,4,6$) ve $x_{\text{ç}}$ (0-tabanlı tek indisler: $1,3,5,7$) ayrımıyla dizi bit-terslenmiş 2-noktalı çiftlere bölünür, ardından $N=2 \to N=4 \to N=8$ kelebekleriyle birleştirilir.

1. **Aşama 1 — Özyinelemeli Bölünme ve 2-Noktalı AFD'ler ($[a+b,\; a-b]$):**
   * $x_t[n] = [2, 3, 1, 0]$ ve $x_{\text{ç}}[n] = [1, 0, 2, 3]$.
   * İkiye bölme ve 2-noktalı AFD'ler:
     * $x_{tt} = [2, 1] \implies X_{tt} = [3,\; 1]$
     * $x_{t\text{ç}} = [3, 0] \implies X_{t\text{ç}} = [3,\; 3]$
     * $x_{\text{ç}t} = [1, 2] \implies X_{\text{ç}t} = [3,\; -1]$
     * $x_{\text{ç}\text{ç}} = [0, 3] \implies X_{\text{ç}\text{ç}} = [3,\; -3]$

2. **Aşama 2 — 4-Noktalı Kelebek Birleştirmesi ($W_4^0 = 1$, $W_4^1 = -j$):**
   * **$X_t[k]$ hesabı:**
     * $X_t[0] = 3 + 1(3) = 6$, $\quad X_t[2] = 3 - 1(3) = 0$
     * $X_t[1] = 1 + (-j)(3) = 1 - j3$, $\quad X_t[3] = 1 - (-j)(3) = 1 + j3$
     $$\implies X_t[k] = [6,\; 1 - j3,\; 0,\; 1 + j3]$$
   * **$X_{\text{ç}}[k]$ hesabı:**
     * $X_{\text{ç}}[0] = 3 + 1(3) = 6$, $\quad X_{\text{ç}}[2] = 3 - 1(3) = 0$
     * $X_{\text{ç}}[1] = -1 + (-j)(-3) = -1 + j3$, $\quad X_{\text{ç}}[3] = -1 - (-j)(-3) = -1 - j3$
     $$\implies X_{\text{ç}}[k] = [6,\; -1 + j3,\; 0,\; -1 - j3]$$

3. **Aşama 3 — 8-Noktalı Nihai Kelebekler ($W_8^0=1,\; W_8^1=0{,}7071-j0{,}7071,\; W_8^2=-j,\; W_8^3=-0{,}7071-j0{,}7071$):**
   * $k = 0$: $X[0] = 6 + 1(6) = \mathbf{12}$, $\qquad X[4] = 6 - 1(6) = \mathbf{0}$
   * $k = 1$: $W_8^1 X_{\text{ç}}[1] = (0{,}7071 - j0{,}7071)(-1 + j3) = (-0{,}7071 + 2{,}1213) + j(2{,}1213 + 0{,}7071) = 1{,}4142 + j2{,}8284$:
     $$X[1] = (1 - j3) + (1{,}4142 + j2{,}8284) = \mathbf{2{,}4142 - j0{,}1716}$$
     $$X[5] = (1 - j3) - (1{,}4142 + j2{,}8284) = \mathbf{-0{,}4142 - j5{,}8284}$$
   * $k = 2$: $W_8^2 X_{\text{ç}}[2] = (-j)(0) = 0$:
     $$X[2] = 0 + 0 = \mathbf{0}, \qquad X[6] = 0 - 0 = \mathbf{0}$$
   * $k = 3$: $W_8^3 X_{\text{ç}}[3] = (-0{,}7071 - j0{,}7071)(-1 - j3) = (0{,}7071 - 2{,}1213) + j(2{,}1213 + 0{,}7071) = -1{,}4142 + j2{,}8284$:
     $$X[3] = (1 + j3) + (-1{,}4142 + j2{,}8284) = \mathbf{-0{,}4142 + j5{,}8284}$$
     $$X[7] = (1 + j3) - (-1{,}4142 + j2{,}8284) = \mathbf{2{,}4142 + j0{,}1716}$$
   *(Eşlenik simetri kontrolü: $X[7] = X^*[1]$ ve $X[5] = X^*[3]$ tam sağlanmaktadır $\checkmark$)*

> [!WARNING]
> **Kritik Tuzak:** Sınav çözümlerinde öğrencilerin en sık yaptığı hata, 2. aşamadaki 4-noktalı kelebeklerde **$W_4^1 = -j$ çarpanını unutup $+1$ almak** ve böylece $X_t, X_{\text{ç}}$ vektörlerini yanlış hesaplayıp sonraki tüm 8-noktalı sonuçları bozmaktır.

---

### 11.10. Sözel, Kavramsal ve Yorum/Grafik Soruları Bankası (13 Tam Cevaplı Soru)

> [!TIP]
> **🎯 Bu Alt Bölümün Amacı:** Sayısal soruların alt şıklarında veya bağımsız kavramsal değerlendirmelerde gelebilecek teorik, yöntem-neden ve grafik yorumu sorularının tamamını eksiksiz gerekçeleriyle derler.

1. **`🎯 Temel Konu Kalıbı` Karmaşık $j$ operatörünün elektrik devrelerindeki ve sistem teorisindeki anlamı nedir; neden $j^2 = -1$ olur?**
   * **Cevap:** Tek frekanslı $\cos(\omega t)$ girişini aynı frekansta $+90^\circ$ ($\pi/2$) ileri faz kaydıran bir lineer sistem bloğu $[j]$ ile temsil edilir. Art arda iki $[j]$ bloğu uygulandığında toplam faz kayması $180^\circ$ ($\pi$) olur ve çıkış $-\cos(\omega t)$ hâline gelir; yani iki kez $j$ ile çarpmak işareti $-1$ ile çarpmaya eşdeğerdir ($j \times j = -1$).

2. **`🎯 Temel Konu Kalıbı` Matris çarpımında boyut koşulu nedir ve neden $AB \neq BA$ olur?**
   * **Cevap:** $m \times n$ boyutlu $A$ ile $r \times p$ boyutlu $B$'nin çarpılabilmesi için iç boyutların ($n = r$) eşit olması şarttır; sonuç $m \times p$ boyutundadır. Satırların sütunlarla iç çarpımı alındığı için çarpanların sırası değiştiğinde boyutlar uyumsuz olabilir veya aynı boyutta olsa bile tamamen farklı sayılar çıkar (örneğin 2B dönüşümlerde önce döndürüp sonra ötelemekle önce öteleyip sonra döndürmek farklı konumlar verir).

3. **`🎯 Temel Konu Kalıbı` Bir kare matrisin tersinin alınabilmesi için determinant ve özdeğer şartları nelerdir?**
   * **Cevap:** $\det A \neq 0$ olmalıdır ($\det A = 0$ ise tekildir, tersi yoktur). Eşdeğer olarak, $\mathbf{Ax} = 0\mathbf{x}$ sağlayan bir sıfır özdeğeri bulunmamalıdır; yani matrisin **tüm özdeğerleri sıfırdan farklı** olmalıdır. Tersi varsa $\det(A^{-1}) = 1/\det(A)$ bağıntısı geçerlidir.

4. **`🎯 Temel Konu Kalıbı` $\mathbf{Ax} = \lambda\mathbf{x}$ özdeğer probleminde neden $\lambda = 0$ olabilir ama $\mathbf{x} = \mathbf{0}$ olamaz; $\lambda$'yı neden yalnızca ana köşegenden çıkarırız?**
   * **Cevap:** Özvektör doğrultusu korunan bir yön vektörüdür; $\mathbf{x} = \mathbf{0}$ her matris ve her $\lambda$ için denklemi aşikar sağladığından bir yön tanımlamaz ve tanım gereği dışlanır. $(A - \lambda I)\mathbf{x} = \mathbf{0}$ yazılırken $\lambda\mathbf{x} = (\lambda I)\mathbf{x}$ olduğu için birim matris $I$ yalnızca ana köşegen üzerinde $1$'lere sahiptir; bu nedenle $\lambda$ yalnızca $a_{ii}$ köşegen elemanlarından çıkarılır.

5. **`🎯 Temel Konu Kalıbı` Fiziksel bir sistemde (örneğin elastik zar veya titreşim sistemi) özdeğerler ve özvektörler neyi ifade eder?**
   * **Cevap:** Özdeğerler sistemin doğal frekanslarını, enerji seviyelerini veya temel doğrultulardaki uzama/gerilme katsayılarını; özvektörler ise bu özel durumlara ait kararlı titreşim modlarını, dalga fonksiyonlarını veya asal yönleri ifade eder.

6. **`🎯 Temel Konu Kalıbı` Kutuplar ve sıfırlar $s$-düzleminde neyi gösterir ve nasıl işaretlenir?**
   * **Cevap:** Transfer fonksiyonu $H(s) = \phi(s)/\theta(s)$ için payda $\theta(s) = 0$ kökleri fonksiyonu sonsuz yapan **kutuplardır** (`×` ile gösterilir) ve sistemin sönüm/salınım ile kararlılık davranışını belirler. Pay $\phi(s) = 0$ kökleri fonksiyonu sıfırlayan **sıfırlardır** (`○` ile gösterilir). Yatay eksen $\sigma$ (reel), düşey eksen $j\omega$ (sanal) eksenidir.

7. **`📘 Pekiştirme` Son Değer Teoremi (FVT) her Laplace dönüşümüne doğrudan uygulanabilir mi?**
   * **Cevap:** Hayır. $\lim_{t\to\infty} f(t) = \lim_{s\to 0} sF(s)$ teoreminin geçerli olabilmesi için $sF(s)$'in tüm kutuplarının açık sol yarı düzlemde ($\operatorname{Re}(s) < 0$) yer alması gerekir (örneğin büyüyen $e^{2t}$ veya sönümsüz salınan $\cos(\omega t)$ fonksiyonlarının sonsuzda limiti olmadığından FVT yanlış sonuç verir).

8. **`🎯 Temel Konu Kalıbı` Fourier serilerinin Taylor/Maclaurin serilerine göre en temel mühendislik avantajı nedir?**
   * **Cevap:** Taylor/Maclaurin serileri yalnızca sürekli ve her mertebeden türevlenebilir fonksiyonlara uygulanabilirken; Fourier serileri elektrik mühendisliğinde sıkça karşılaşılan ani zıplamalı ve **süreksiz** (kare dalga, testere dişi, darbe treni gibi) parçalı düzgün sinyallere de uygulanabilir.

9. **`🎯 Temel Konu Kalıbı` Parçalı düzgün bir sinyalin Fourier serisi süreksizlik noktalarında nereye yakınsar ve Gibbs olayı nedir?**
   * **Cevap:** **Dirichlet koşulu** gereği seri, süreksizlik (sıçrama) noktasında sağ ve sol limitlerin aritmetik ortalamasına ($\frac{f(x_0^-)+f(x_0^+)}{2}$) yakınsar ve tek bir noktadaki değerin değişmesi katsayıları etkilemez. **Gibbs olayı** ise sıçrama noktalarının hemen yanında kısmi toplam eğrisinde oluşan taşmadır; terim sayısı sonsuza giderken bile taşma kaybolmaz ve tek tarafta sıçrama yüksekliğinin **yaklaşık %9'u** kadar kalır.

10. **`📘 Pekiştirme` $a_0$ katsayısının fiziksel anlamı nedir; $2\pi$ boyunca periyodik olmayan bir fonksiyon Fourier serisine nasıl açılır?**
    * **Cevap:** $a_0$, sinyalin bir tam periyot boyunca ortalama değerini (**DC bileşenini**) verir; pozitif ve negatif alanlar eşitse $a_0 = 0$ olur. Periyodik olmayan bir fonksiyon belirli bir $2\pi$ (veya $T_0$) aralığında tanımlanır ve bu aralığın dışında aynı şeklin periyodik olarak tekrarlandığı varsayılarak seri kurulur (ancak açılım yalnızca tanımlı aralık içinde $f(x)$'e eşittir).

11. **`🎯 Temel Konu Kalıbı` Parseval teoreminin elektrik mühendisliğindeki fiziksel anlamı nedir?**
    * **Cevap:** Periyodik bir gerilim/akım sinyalinin $1\,\Omega$ direnç üzerinde harcadığı ortalama güç zaman domeninde $\frac{1}{T}\int |x(t)|^2 dt$ ile frekans domenindeki tüm harmonik bileşenlerin güçleri toplamı $\sum |c_n|^2$'ye bire bir eşittir (enerjinin domenler arası korunumu).

12. **`🎯 Temel Konu Kalıbı` Dürtü fonksiyonunun ($\delta(t)$) Fourier dönüşümünün $1$ çıkmasının spektral yorumu nedir?**
    * **Cevap:** $\mathcal{F}\{\delta(t)\} = 1$ sonucu, zaman ekseninde sonsuz darlıktaki bir birim dürtünün frekans düzleminde **sıfırdan sonsuza tüm frekansları eşit birim genlikle ($1$) ve sıfır fazda** içerdiğini gösterir.

13. **`🎯 Temel Konu Kalıbı` Neden dairesel konvolüsyonda kısa diziye sıfır eklenir (zero-padding) ve HFD neden doğrudan AFD'den çok daha hızlıdır?**
    * **Cevap:** Dairesel konvolüsyon iki dizinin aynı $N$-elemanlı çembersel uzayda hizalanmasını gerektirir; uzunluklar eşit değilse kısa dizinin sonuna sıfırlar eklenerek $N = \max(N_1, N_2)$ yapılır. Doğrudan AFD $N^2$ karmaşık çarpma/toplama gerektirirken, HFD ("böl ve yönet" + $W_N^{k+N/2} = -W_N^k$ kelebek simetrisi) maliyeti $\frac{N}{2}\log_2 N$ kelebeğe düşürür.

---

### 11.11. Ek İspat ve Özel Uygulama Soruları (4 Tam Çözümlü Soru)

> [!TIP]
> **📘 Bölüm Notu:** Aşağıdaki 4 soru, Fourier serileri, parçalı kesirlerle ters Laplace dönüşümü, kutup-sıfır analizi ve türev teoremi ispatlarını pekiştirmek için hazırlanmış tam çözümlü özgün uygulama ve ispat sorularıdır.

#### Soru S1: f(x) = x² Fonksiyonunun (-π, π) Fourier Serisi ve π²/6 ile π²/12 İspatları

> **Sınav Etiketi:** 📘 Pekiştirme — Ek İspat ve Uygulama

$-\pi < x < \pi$ aralığında tanımlı ve $2\pi$ periyotlu $f(x) = x^2$ fonksiyonunu Fourier serisine açınız; ardından $x = \pi$ ve $x = 0$ değerlerini kullanarak sırasıyla $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6}$ ve $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n^2} = \frac{\pi^2}{12}$ özdeşliklerini elde ediniz.

##### Basit Çözüm

* Çift simetri ($b_n = 0$): $a_0 = \dfrac{\pi^2}{3}$, $\;a_n = \dfrac{4(-1)^n}{n^2} \implies x^2 = \dfrac{\pi^2}{3} + 4\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos(nx)$.
* $x = \pi \implies \pi^2 = \dfrac{\pi^2}{3} + 4\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2} \implies \mathbf{\sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6}}$.
* $x = 0 \implies 0 = \dfrac{\pi^2}{3} - 4\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n^2} \implies \mathbf{\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n^2} = \frac{\pi^2}{12}}$.

##### Konu Anlatımlı Çözüm

1. **Simetri ve $a_0$ (Ortalama Değer):**
   $f(-x) = (-x)^2 = x^2 = f(x)$ olduğundan fonksiyon **çift**tir; dolayısıyla tüm $n \ge 1$ için $b_n = 0$'dır.
   $$a_0 = \frac{1}{\pi}\int_{0}^{\pi} x^2\,dx = \frac{1}{\pi}\left[\frac{x^3}{3}\right]_{0}^{\pi} = \mathbf{\frac{\pi^2}{3}}$$
2. **$a_n$ (İki Kez Kısmi İntegrasyon):**
   $$a_n = \frac{2}{\pi}\int_{0}^{\pi} x^2\cos(nx)\,dx = \frac{2}{\pi}\left[\frac{x^2\sin(nx)}{n} + \frac{2x\cos(nx)}{n^2} - \frac{2\sin(nx)}{n^3}\right]_{0}^{\pi}$$
   $\sin(n\pi) = 0$ ve $\cos(n\pi) = (-1)^n$ kullanılırsa:
   $$a_n = \frac{2}{\pi}\left(\frac{2\pi(-1)^n}{n^2} - 0\right) = \mathbf{\frac{4(-1)^n}{n^2}}$$
3. **Fourier Serisi:**
   $$x^2 = \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos(nx) = \frac{\pi^2}{3} - 4\left(\cos x - \frac{\cos 2x}{2^2} + \frac{\cos 3x}{3^2} - \frac{\cos 4x}{4^2} + \cdots\right)$$
4. **$x = \pi$ ile $\pi^2/6$ İspatı:**
   $f(-\pi^+) = f(\pi^-) = \pi^2$ olduğundan seri $x = \pi$ noktasında $\pi^2$'ye yakınsar. $(-1)^n\cos(n\pi) = (-1)^{2n} = 1$:
   $$\pi^2 = \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty}\frac{1}{n^2} \implies \frac{2\pi^2}{3} = 4\sum_{n=1}^{\infty}\frac{1}{n^2} \implies \mathbf{\sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6}}$$
5. **$x = 0$ ile $\pi^2/12$ İspatı:**
   $x = 0$ sürekli noktasında $f(0) = 0$ ve $\cos 0 = 1$:
   $$0 = \frac{\pi^2}{3} - 4\left(1 - \frac{1}{2^2} + \frac{1}{3^2} - \frac{1}{4^2} + \cdots\right) \implies \mathbf{\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n^2} = \frac{\pi^2}{12}}$$

#### Soru S2: İrrasyonel Frekanslı Karma Kesrin Ters Laplace Dönüşümü

> **Sınav Etiketi:** 📘 Pekiştirme — Ek İspat ve Uygulama

$F(s) = \dfrac{10 + 15s + 7s^2 + s^3}{s^2(s^2 + 5)}$ fonksiyonunun ters Laplace dönüşümünü parçalı kesirler yöntemiyle bulunuz.

##### Basit Çözüm

* $A = 3,\; B = 2,\; C = -2,\; D = 5 \implies F(s) = \dfrac{3}{s} + \dfrac{2}{s^2} - \dfrac{2s}{s^2+5} + \dfrac{5}{s^2+5}$.
* Ters Laplace: $\mathbf{f(t) = 3 + 2t - 2\cos(\sqrt{5}\,t) + \sqrt{5}\sin(\sqrt{5}\,t)}$.

##### Konu Anlatımlı Çözüm

$$F(s) = \frac{A}{s} + \frac{B}{s^2} + \frac{Cs + D}{s^2 + 5} \implies As(s^2+5) + B(s^2+5) + (Cs+D)s^2 = s^3 + 7s^2 + 15s + 10$$
* Polinom katsayılarını eşitleyelim:
  * Sabit terim: $5B = 10 \implies B = 2$
  * $s$ terimi: $5A = 15 \implies A = 3$
  * $s^2$ terimi: $B + D = 7 \implies 2 + D = 7 \implies D = 5$
  * $s^3$ terimi: $A + C = 1 \implies 3 + C = 1 \implies C = -2$
* İrrasyonel açısal frekans $\omega = \sqrt{5}$ için $\dfrac{5}{s^2+5} = \sqrt{5}\cdot\dfrac{\sqrt{5}}{s^2+(\sqrt{5})^2}$ biçiminde düzenlenir:
  $$f(t) = \mathcal{L}^{-1}\!\left\{\frac{3}{s} + \frac{2}{s^2} - \frac{2s}{s^2+5} + \sqrt{5}\cdot\frac{\sqrt{5}}{s^2+(\sqrt{5})^2}\right\} = \mathbf{3 + 2t - 2\cos(\sqrt{5}\,t) + \sqrt{5}\sin(\sqrt{5}\,t)}$$

#### Soru S3: İki Transfer Fonksiyonunun Kutup ve Sıfırlarının Belirlenmesi

> **Sınav Etiketi:** 📘 Pekiştirme — Ek İspat ve Uygulama

$H(s) = \dfrac{s^2 + 2s - 15}{s(s^2 + 9)}$ ve $F(s) = \dfrac{(s + 4)(s - 3)}{(s + 2)(s^2 + 6s + 13)}$ fonksiyonlarının kutup ve sıfırlarını bulunuz.

##### Basit Çözüm

* **$H(s)$:** Sıfırlar: $\mathbf{-5,\; 3}$; Kutuplar: $\mathbf{0,\; \pm j3}$.
* **$F(s)$:** Sıfırlar: $\mathbf{-4,\; 3}$; Kutuplar: $\mathbf{-2,\; -3 \pm j2}$.

##### Konu Anlatımlı Çözüm

* **$H(s)$ için:**
  * Pay: $s^2 + 2s - 15 = (s + 5)(s - 3) = 0 \implies$ **Sıfırlar:** $s = -5,\; 3$.
  * Payda: $s(s^2 + 9) = 0 \implies s = 0$ veya $s^2 = -9 \implies$ **Kutuplar:** $s = 0,\; +j3,\; -j3$.
* **$F(s)$ için:**
  * Pay: $(s + 4)(s - 3) = 0 \implies$ **Sıfırlar:** $s = -4,\; 3$.
  * Payda: $s + 2 = 0 \implies s = -2$ ve $s^2 + 6s + 13 = (s + 3)^2 + 2^2 = 0 \implies s = -3 \pm j2 \implies$ **Kutuplar:** $s = -2,\; -3 + j2,\; -3 - j2$.

#### Soru S4: İkinci Türev Özelliği ile Hiperbolik Sinüs Fonksiyonunun Laplace Dönüşümünün İspatı

> **Sınav Etiketi:** 📘 Pekiştirme — Ek İspat ve Uygulama

$\mathcal{L}\{f''(t)\} = s^2\mathcal{L}\{f(t)\} - s f(0) - f'(0)$ bağıntısını kullanarak $\mathcal{L}\{\sinh(at)\} = \dfrac{a}{s^2 - a^2}$ ($s > |a|$) eşitliğini türetiniz.

##### Basit Çözüm

* $f(t) = \sinh(at),\; f(0) = 0,\; f'(0) = a,\; f''(t) = a^2\sinh(at)$.
* $a^2\mathcal{L}\{\sinh(at)\} = s^2\mathcal{L}\{\sinh(at)\} - a \implies \mathbf{\mathcal{L}\{\sinh(at)\} = \dfrac{a}{s^2 - a^2}}$ ($s > |a|$).

##### Konu Anlatımlı Çözüm

$f(t) = \sinh(at)$ seçilirse:
* Başlangıç değeri: $f(0) = \sinh(0) = 0$.
* Birinci türev ve başlangıç eğimi: $f'(t) = a\cosh(at) \implies f'(0) = a\cosh(0) = a$.
* İkinci türev: $f''(t) = a^2\sinh(at)$.

İkinci türev Laplace özelliğinde yerine konulduğunda ($s > |a|$ yakınsaklık bölgesinde):
$$\mathcal{L}\{a^2\sinh(at)\} = s^2\mathcal{L}\{\sinh(at)\} - s(0) - a$$
$$a^2\mathcal{L}\{\sinh(at)\} = s^2\mathcal{L}\{\sinh(at)\} - a \implies (s^2 - a^2)\mathcal{L}\{\sinh(at)\} = a \implies \mathbf{\mathcal{L}\{\sinh(at)\} = \frac{a}{s^2 - a^2}}$$
