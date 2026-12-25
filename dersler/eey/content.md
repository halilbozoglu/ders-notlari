# 🔋 ELEKTRİK ENERJİSİ YÖNETİMİ — ÇIKMIŞ ODAKLI DERS NOTU

> [!IMPORTANT]
> **📌 Çalışma Yaklaşımı ve Kapsam Notu:**
> * Bu ders notu uzun düz teori yığınları yerine doğrudan **sınavda çıkan ve derste çözülen sorular** üzerinden konuyu adım adım öğretecek şekilde hazırlanmıştır.
> * Her bölüm, tek bakışta okunan **"🎯 Sınavda Ne Çıkar? + Temel Formül / Kavram Kutusu"** ile başlar; ardından her soru **Basit Çözüm** *(yeşil — kısa, formül → yerine koyma → sonuç)* ve **Konu Anlatımlı Çözüm** *(mavi — mantık, ara adım ve kritik tuzak uyarısı)* kutucuklarıyla açılır.
> * **Etiket Anlamları:** **✅ Kesin Çıkmış** *(sınavlarda doğrudan sorulmuş)* · **🎯 Derste Çözülen** *(sınıf/çalışma seti çözümlü örneği)* · **📘 Ek Pekiştirme** *(konuyu bütünleyen tamamlayıcı soru)*.

## 🗺️ Çıkmış Odaklı Çalışma Haritası

| Bölüm | Konu Başlığı | Sınav Ağırlığı | Soru Tipi | Soru Sayısı |
| :---: | :--- | :---: | :--- | :---: |
| **1** | Enerji Yönetimi, Mevzuat, Görevler ve TEP Hesabı | ⭐⭐⭐ Yüksek | Sözel + Sayısal tablo | 5 soru |
| **2** | Elektrik Tarifeleri (Tek/Çift, Üç Zamanlı, Özel) | ⭐⭐⭐ Banko | Tablo / Fatura hesabı | 5 soru |
| **3** | Ekonomik Yük Dağılımı (ELD — Lagrange & Kısıtlar) | ⭐⭐⭐ Banko | İterasyonlu sayısal | 4 soru |
| **4** | Yatırım Ekonomisi (GÖS, NBD, İVO, Ekonomik Ömür) | ⭐⭐⭐ Yüksek | Sözel + İskonto hesabı | 6 soru |
| **5** | Elektrik Motorlarında Verimlilik (IE1–IE5, Değişim) | ⭐⭐⭐ Banko | Enerji tasarrufu + GÖS | 5 soru |
| **6** | Güç Kalitesi, Güç Faktörü, Harmonikler ve THD | ⭐⭐⭐ Banko | Sözel + THD/Kompanzasyon | 5 soru |
| **7** | Aydınlatma Verimliliği ve Lamba Ekonomik Karşılaştırma | ⭐⭐⭐ Banko | Etkinlik + Çok yıllı tablo | 4 soru |
| **8** | Değişken Hız Sürücüleri (VSD), Hız Kontrolü ve LCC | ⭐⭐⭐ Yüksek | Benzeşim + % Grafik + LCC | 4 soru |
| **9** | Kojenerasyon, Trijenerasyon, BEP/EKB ve Kayıp Grafiği | ⭐⭐⭐ Yüksek | Sözel + Grafik + Seçim | 4 soru |
| **10** | Sınav Stratejisi, Hızlı Formüller ve Sözel Soru Bankası | ⭐⭐⭐ Özet | 20 kavramsal soru + tablo | 20 sözel |

---

## 📑 İçindekiler

1. [Bölüm 1: Enerji Yönetimi Temelleri, Mevzuat, Enerji Yöneticisinin Görevleri ve TEP Dönüşüm Hesapları](#bölüm-1-enerji-yönetimi-temelleri-mevzuat-enerji-yöneticisinin-görevleri-ve-tep-dönüşüm-hesapları)
2. [Bölüm 2: Elektrik Tarifeleri (Tek/Çift Terimli, Üç Zamanlı Gündüz–Puant–Gece, Güç Aşımı ve Fatura Optimizasyonu)](#bölüm-2-elektrik-tarifeleri-tekçift-terimli-üç-zamanlı-gündüzpuantgece-güç-aşımı-ve-fatura-optimizasyonu)
3. [Bölüm 3: Ekonomik Yük Dağılımı (ELD — Artan Maliyet, Lagrange Çarpanı, Kayıpsız ve Kayıplı Dağıtım)](#bölüm-3-ekonomik-yük-dağılımı-eld-artan-maliyet-lagrange-çarpanı-kayıpsız-ve-kayıplı-dağıtım)
4. [Bölüm 4: Enerji Yatırımlarının Ekonomik Analizi (Geri Ödeme Süresi, İskonto Oranı, NBD, İVO ve Ekonomik Ömür)](#bölüm-4-enerji-yatırımlarının-ekonomik-analizi-geri-ödeme-süresi-iskonto-oranı-nbd-ivo-ve-ekonomik-ömür)
5. [Bölüm 5: Elektrik Motorlarında Verimlilik (IE1–IE5 Sınıfları, Yüklenme Oranı, Motor Değişim Tasarrufu ve Geri Ödeme Hesabı)](#bölüm-5-elektrik-motorlarında-verimlilik-ie1ie5-sınıfları-yüklenme-oranı-motor-değişim-tasarrufu-ve-geri-ödeme-hesabı)
6. [Bölüm 6: Güç Kalitesi ve Harmonik Analizi (THD Hesabı, Aktif ve Pasif Filtreler, Güç Faktörü ve Kompanzasyon)](#bölüm-6-güç-kalitesi-ve-harmonik-analizi-thd-hesabı-aktif-ve-pasif-filtreler-güç-faktörü-ve-kompanzasyon)
7. [Bölüm 7: Aydınlatmada Enerji Verimliliği ve Lamba Ekonomik Karşılaştırması](#bölüm-7-aydınlatmada-enerji-verimliliği-ve-lamba-ekonomik-karşılaştırması)
8. [Bölüm 8: Değişken Hız Sürücüleri (VSD), AC Motor Hız Kontrolü ve Ömür Boyu Maliyet (LCC)](#bölüm-8-değişken-hız-sürücüleri-vsd-ac-motor-hız-kontrolü-ve-ömür-boyu-maliyet-lcc)
9. [Bölüm 9: Kojenerasyon, Trijenerasyon, Binalarda Enerji Performansı (BEP / EKB) ve Kayıp Grafiği](#bölüm-9-kojenerasyon-trijenerasyon-binalarda-enerji-performansı-bep-ekb-ve-kayıp-grafiği)
10. [Bölüm 10: Sınav Stratejisi, Hızlı Formül Tablosu ve Sözel Soru Bankası](#bölüm-10-sınav-stratejisi-hızlı-formül-tablosu-ve-sözel-soru-bankası)

<!-- TOPIC_DIVIDER: 1 | 📋 | ENERJİ YÖNETİMİ, MEVZUAT VE TEP | Bölüm 1 • Enerji Yöneticisinin Görevleri, Eşikler, TEP ve Enerji Yoğunluğu -->

## Bölüm 1: Enerji Yönetimi Temelleri, Mevzuat, Enerji Yöneticisinin Görevleri ve TEP Dönüşüm Hesapları

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Sözel banko:** Enerji yöneticisi kimdir, **5 ana görevi** nedir? Endüstriyel işletme, ticari bina ve kamu binasında enerji yöneticisi atama **TEP eşikleri** nelerdir? Enerji yoğunluğu ve SET nedir?
> * **Sayısal banko:** Farklı enerji türlerinin (elektrik, doğalgaz, LPG, kömür, motorin, linyit) yıllık tüketimlerinden **toplam TEP** hesabı.
>
> **Temel Formül ve Kavram Kutusu:**
> * **1 TEP (Ton Eşdeğer Petrol):** $10^7\text{ kcal} = 1\text{ ton} \times 10.000\text{ kcal/kg} = 10.000.000\text{ kcal} \approx 11.628\text{ kWh}$ *(pratikte $11.600\text{ kWh}$ kabul edilir; $1\text{ kWh} = 860\text{ kcal}$)*.
> * **Katsayı ile TEP:** $\text{TEP}_{\text{toplam}} = \sum \dfrac{\text{Miktar} \times \text{TEP Katsayısı}}{1.000}$ *(tablodaki katsayı `1.000` birim karşılığı verilmişse)*
> * **Alt Isıl Değer ile TEP:** $\text{TEP} = \dfrac{\sum (\text{Tüketim Miktarı} \times \text{Alt Isıl Değer})}{10^7}$
> * **Enerji Yoğunluğu (EY) ve Spesifik Enerji Tüketimi (SET):**
> $$\text{EY} = \frac{E}{D} = \frac{\text{Birincil Enerji Tüketimi}}{\text{GSYH veya Reel Üretim Değeri}}, \qquad \text{SET} = \frac{E}{P} = \frac{a + bP}{P} = \frac{a}{P} + b$$

| Sık Kullanılan Enerji Kaynağı | Birim | Alt Isıl Değer (kcal) | TEP Katsayısı (1.000 birim için) |
| :--- | :---: | :---: | :---: |
| Elektrik | kWh | $860$ *(bin kWh: $860.000$)* | $0{,}086$ |
| Doğalgaz | $\text{m}^3$ | $8.250$ *(bin $\text{m}^3$: $8.250.000$)* | $0{,}825$ |
| LPG | $\text{m}^3$ / ton | $27.000$ / $10.900\text{ kcal/kg}$ | $2{,}700$ / $1.090$ |
| Taş Kömürü | ton | $6.100.000$ | $610$ *(1 ton: $0{,}610$)* |
| Linyit (teshin/sanayi) | ton | $3.000.000$ | $300$ *(1 ton: $0{,}300$)* |
| Motorin | ton | $10.200.000$ | $1.020$ *(1 ton: $1{,}020$)* |
| Fuel Oil No: 4 / 5 / 6 | ton | $9{,}6\text{ / }10{,}025\text{ / }9{,}86 \times 10^6$ | $960\text{ / }1.002{,}5\text{ / }986$ |

---

#### Soru 1.1: Enerji Yöneticisi Kimdir ve 5 Ana Görevi Nelerdir?

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Enerji yöneticisi kimdir? Görevlerini **5 ana başlık** altında maddeler halinde açıklayınız.

##### Basit Çözüm

* **Tanım:** Yetkilendirilmiş kurumdan eğitim alıp Bakanlık sınavında başarılı olarak *Enerji Yöneticisi Sertifikası* alan ve tesiste enerji yönetimi faaliyetlerini yürüten sorumludur.
* **5 Ana Görev:**
  1. Enerji verilerini toplama ve analiz
  2. Enerji satın alımının denetlenmesi
  3. Enerji tasarruf imkanlarının değerlendirilmesi
  4. Enerji tasarruf projelerinin denetlenmesi
  5. İletişim ve halkla ilişkiler

##### Konu Anlatımlı Çözüm

**1. Enerji Yöneticisi Tanımı ve Sertifika Basamakları**
5627 sayılı Enerji Verimliliği Kanunu kapsamında endüstriyel işletmelerde ve belirli büyüklükteki binalarda enerji yönetimi faaliyetlerini planlayan, uygulayan ve raporlayan sertifikalı uzmandır. Yetki kademeleri sınavda sıkça karıştırılır:

* **Enerji Yöneticisi:** Temel modül eğitimlerini (M1 + M2) tamamlayıp sınavda başarılı olan kişi.
* **Etüt-Proje Uzmanı:** M1 + M2 + M3 eğitimlerini alıp Verimlilik Artırıcı Proje (VAP) hazırlayarak sınavda başarılı olan kişi.
* **Ölçme-Doğrulama Uzmanı:** Etüt-Proje sertifikasına ek olarak M4 eğitimini ve sınavını tamamlayan kişi.

**2. Beş Ana Görev (Puan Getiren Alt Maddeler)**
1. **Enerji Verileri Toplama ve Analiz:** İşletmedeki tüm enerji ve su tüketim kayıtlarını tutar, sayaç okumalarını sistematik denetler, ek ölçüm cihazı ihtiyacını belirler ve üretimle bağlantılı **spesifik enerji tüketimi (SET)** endekslerini aylık izler.
2. **Enerji Satın Alımının Denetlenmesi:** Aylık elektrik ve yakıt faturalarını kontrol eder, en uygun **tarifeyi** seçer, ekonomik yakıt ikamesi fırsatlarını araştırır, kesinti/kriz planı oluşturur ve yıllık enerji bütçesini hazırlar.
3. **Enerji Tasarruf İmkanlarının Değerlendirilmesi:** Personel, tedarikçi ve danışmanlarla çalışarak tasarruf potansiyellerini saptar; mali analizlerini (GÖS, NBD vb.) yapıp üst yönetimden onay/bütçe alır; yeni tesis/ekipman alımlarında verimlilik şartını gözetir.
4. **Enerji Tasarruf Projelerinin Denetlenmesi:** Makineler için performans standartları oluşturur; bakım-onarım ve operatör eğitimi başlatır; yatırım gerektiren projelerde şartname, ihale, teklif değerlendirme, sipariş ve montajı takip eder.
5. **İletişim ve Halkla İlişkiler:** Aylık enerji maliyet ve tasarruf raporlarını yönetime sunar; çalışanları teşvik eden bilinçlendirme programları, duyuru/ödül ve basın bilgilendirmeleri yürütür.

> ⚠️ **Kritik Tuzak:** Sınavda *"5 ana görev"* sorulduğunda yalnızca başlıkları yazmak puan kaybettirebilir; her başlığın altına **en az 1 somut örnek eylem** (sayaç denetimi, optimum tarife, mali analiz, performans standardı, çalışan eğitimi) ekle.

---

#### Soru 1.2: Mevzuat Eşikleri, Etüt Amaçları ve Enerji Yöneticisinin 8 Sorumluluğu

> **Sınav Etiketi:** 📘 Ek Pekiştirme

**(a)** Yürürlükteki enerji verimliliği mevzuatına göre endüstriyel işletmelerde, ticari/hizmet binalarında, kamu binalarında ve elektrik üretim tesislerinde enerji yöneticisi veya enerji yönetim birimi zorunluluğu eşiklerini yazınız. **(b)** Enerji verimliliği etütlerinin temel amaçları ve enerji yöneticisinin 8 temel özelliği/sorumluluğu nelerdir?

##### Basit Çözüm

* **Zorunluluk Eşikleri:**
  * Endüstriyel işletme: $\ge 1.000\text{ TEP/yıl}$ *(Enerji Yönetim Birimi: $\ge 50.000\text{ TEP/yıl}$)*
  * Ticari ve hizmet binaları: $\ge 20.000\text{ m}^2$ veya $\ge 500\text{ TEP/yıl}$
  * Kamu binaları: $\ge 10.000\text{ m}^2$ veya $\ge 250\text{ TEP/yıl}$
  * Elektrik üretim tesisleri: $\ge 100\text{ MW}$ kurulu güç
  * Yıllık bilgi bildirimi: **Her yıl Mart ayı sonuna kadar**
* **Etüt Amaçları:** Bilinç oluşturmak, yönetim sistemi kurmak, tasarruf noktalarını ve yatırım potansiyellerini tespit etmek.

##### Konu Anlatımlı Çözüm

**(a) Mevzuat Eşikleri (Sayısal Şık Tuzağı İçin Tablo)**

| Tesis / Bina Türü | Enerji Yöneticisi Eşiği | Özel Not |
| :--- | :--- | :--- |
| Endüstriyel İşletme | $\ge 1.000\text{ TEP/yıl}$ | $\ge 50.000\text{ TEP/yıl}$ ise **Enerji Yönetim Birimi** kurulur |
| Organize Sanayi Bölgesi (OSB) | $< 1.000\text{ TEP/yıl}$ işletmeler için | Bölge genelinde ortak birim kurulur |
| Ticari / Hizmet Binası | $\ge 20.000\text{ m}^2$ veya $\ge 500\text{ TEP/yıl}$ | İkisinden biri sağlanırsa zorunlu |
| Kamu Kesimi Binası | $\ge 10.000\text{ m}^2$ veya $\ge 250\text{ TEP/yıl}$ | Güncel yönetmelikle düşürülmüş eşik |
| Elektrik Üretim Tesisi | $\ge 100\text{ MW}$ kurulu güç | $\ge 20\text{ MW}$ termik santralde atık ısı etüdü zorunlu |

* Enerji yöneticisi görevden ayrıldığında **15 gün içinde** Bakanlığa bildirim yapılır; endüstride kadrolu çalışan enerji yöneticisi başka yere hizmet veremez, bağımsız veya EVD bünyesindeki uzman en fazla **3 tesise** hizmet verebilir.
* **Kyoto Protokolü**'nün temel amacı sera gazı emisyonlarını azaltmaktır; **Enerji Kimlik Belgesi (EKB)** ise 10 yıl geçerlidir ve binayı A–G enerji/CO₂ ölçeğinde sınıflandırır.

**(b) Etüt Amaçları ve 8 Özellik/Sorumluluk**
* **Etütlerin 4 Amacı:** Enerji verimliliği bilinci oluşturmak; enerji yönetim sistemi kurmak; kayıp/tasarruf noktalarını belirlemek; teknik-ekonomik yatırım potansiyelini ortaya koymak.
* **8 Temel Özellik/Sorumluluk:**
  1. Enerji verimliliği için önlem ve prosedür belirlemek
  2. Eğitim ve bilinçlendirme yapmak
  3. Ölçüm, izleme, bakım ve kalibrasyonu sağlamak
  4. Enerji tüketimi ve yoğunluğunu izleyip öneri/rapor sunmak
  5. Enerji etütleri ve VAP hazırlamak/uygulamak
  6. Mali analizler ve planlama yapmak
  7. Alternatif yakıt kullanımı ve kriz dönemleri için alternatif plan hazırlamak
  8. Her yıl **Mart ayı** sonuna kadar verilecek resmi bilgileri hazırlamak

> ⚠️ **Kritik Tuzak:** Testlerde en sık karıştırılan ikili **"Endüstri: 1.000 TEP"** ile **"Ticari bina: 500 TEP"** ve **"Kamu binası: 250 TEP"** eşikleridir. *"1.000 → 500 → 250"* yarıya inen merdiveni aklında tut.

---

#### Soru 1.3: Beş Farklı Enerji Türünün Yıllık Toplam TEP Hesabı

> **Sınav Etiketi:** 🎯 Derste Çözülen

Bir firmanın bir yıl boyunca tükettiği farklı enerji türleri ve TEP dönüşüm katsayıları aşağıda verilmiştir. Firmanın bir yıllık toplam enerji tüketimi **kaç TEP**'tir?

| Enerji Türü | Miktar | Birim | TEP Katsayısı (1.000 birim için) |
| :--- | :---: | :---: | :---: |
| Elektrik | $1.000.000$ | kWh | $0{,}086$ |
| Doğalgaz | $100.000$ | $\text{m}^3$ | $0{,}825$ |
| LPG | $100$ | $\text{m}^3$ | $2{,}7$ |
| Taş Kömürü | $1.000$ | ton | $610$ |
| Motorin | $150$ | ton | $1.020$ |

##### Basit Çözüm

$$\text{TEP}_{\text{toplam}} = \sum \frac{\text{Miktar} \times \text{Katsayı}}{1.000}$$

* Elektrik: $\dfrac{1.000.000 \times 0{,}086}{1.000} = 86{,}00\text{ TEP}$
* Doğalgaz: $\dfrac{100.000 \times 0{,}825}{1.000} = 82{,}50\text{ TEP}$
* LPG: $\dfrac{100 \times 2{,}7}{1.000} = 0{,}27\text{ TEP}$
* Taş Kömürü: $\dfrac{1.000 \times 610}{1.000} = 610{,}00\text{ TEP}$
* Motorin: $\dfrac{150 \times 1.020}{1.000} = 153{,}00\text{ TEP}$

$$\text{TEP}_{\text{toplam}} = 86{,}00 + 82{,}50 + 0{,}27 + 610{,}00 + 153{,}00 = \mathbf{931{,}77\text{ TEP}}$$

##### Konu Anlatımlı Çözüm

**Adım 1 — Tablodaki Katsayıların Birimini Anlama**
Buradaki TEP katsayıları **"1.000 birim tüketim = K TEP"** ölçeğinde verilmiştir:
* $1.000\text{ kWh}$ elektrik $= 0{,}086\text{ TEP}$
* $1.000\text{ m}^3$ doğalgaz $= 0{,}825\text{ TEP}$
* $1.000\text{ ton}$ taş kömürü $= 610\text{ TEP}$ *(yani $1\text{ ton} = 0{,}610\text{ TEP}$)*
* $1.000\text{ ton}$ motorin $= 1.020\text{ TEP}$ *(yani $1\text{ ton} = 1{,}020\text{ TEP}$)*

Bu nedenle her satırda tüketim miktarı katsayıyla çarpıldıktan sonra mutlaka **$1.000$'e bölünür**.

**Adım 2 — Her Kaynağı Ayrı Ayrı Doğrulama**
* **Elektrik:** $1.000.000\text{ kWh} = 1.000\text{ bin kWh} \implies 1.000 \times 0{,}086 = 86{,}00\text{ TEP}$.
* **Doğalgaz:** $100.000\text{ m}^3 = 100\text{ bin m}^3 \implies 100 \times 0{,}825 = 82{,}50\text{ TEP}$.
* **LPG:** $100\text{ m}^3 = 0{,}1\text{ bin m}^3 \implies 0{,}1 \times 2{,}7 = 0{,}27\text{ TEP}$.
* **Taş Kömürü:** $1.000\text{ ton} = 1\text{ bin ton} \implies 1 \times 610 = 610{,}00\text{ TEP}$.
* **Motorin:** $150\text{ ton} = 0{,}15\text{ bin ton} \implies 0{,}15 \times 1.020 = 153{,}00\text{ TEP}$.

**Adım 3 — Toplam ve Mevzuat Yorumu**
$$\text{TEP}_{\text{toplam}} = 86{,}00 + 82{,}50 + 0{,}27 + 610{,}00 + 153{,}00 = \mathbf{931{,}77\text{ TEP}}$$
Bu tesis $931{,}77 < 1.000\text{ TEP}$ olduğu için endüstriyel işletme kapsamında **henüz tekil enerji yöneticisi atama sınırının altındadır** (OSB içindeyse ortak birimden hizmet alır).

> ⚠️ **Kritik Tuzak:** Bazı eski çözüm notlarında elektrik satırındaki altı sıfırdan biri yanlış sayıldığı için $86$ yerine $860\text{ TEP}$ yazılıp toplam $1.705{,}77\text{ TEP}$ bulunmuştur. **Her zaman $1.000.000 / 1.000 = 1.000$ sadeleştirmesini sıfırları çizerek kontrol et!** Ayrıca toplamda taş kömürü ve motorinin elektrikten çok daha büyük TEP ürettiğini görmek hızlı bir mantık kontrolüdür ($1\text{ ton motorin} \approx 1\text{ TEP}$).

---

#### Soru 1.4: Alt Isıl Değerlerle İki Fabrika İçin TEP Hesabı ve Enerji Yoğunluğu

> **Sınav Etiketi:** 🎯 Derste Çözülen

Alt ısıl değerleri kullanarak aşağıdaki iki fabrikanın yıllık toplam TEP tüketimlerini hesaplayınız ve **enerji yoğunluğunu** tanımlayınız:
* **1. Fabrika:** $5.000\text{ ton}$ linyit ($3.000\text{ kcal/kg}$) ve $12.000\text{ kWh}$ elektrik ($860\text{ kcal/kWh}$)
* **2. Fabrika:** $1.328.000\text{ m}^3$ doğalgaz ($8.250\text{ kcal/m}^3$) ve $48.000\text{ kWh}$ elektrik ($860\text{ kcal/kWh}$)

##### Basit Çözüm

$$\text{TEP} = \frac{\text{Toplam Isıl Enerji (kcal)}}{10^7}$$

* **1. Fabrika:**
$$\text{TEP}_1 = \frac{(5.000 \times 1.000 \times 3.000) + (12.000 \times 860)}{10^7} = \frac{1{,}501032 \times 10^{10}}{10^7} = \mathbf{1.501{,}03\text{ TEP}}$$
* **2. Fabrika:**
$$\text{TEP}_2 = \frac{(1.328.000 \times 8.250) + (48.000 \times 860)}{10^7} = \frac{1{,}099728 \times 10^{10}}{10^7} = \mathbf{1.099{,}73\text{ TEP}}$$
* **Enerji Yoğunluğu:** $\text{EY} = \dfrac{\text{Toplam Birincil Enerji Tüketimi}}{\text{GSYH}}$.

##### Konu Anlatımlı Çözüm

**Adım 1 — Birim Eşleştirme (kg ↔ ton)**
Soru tablosu veya katsayı verilmeden **alt ısıl değer** verildiyse önce her yakıtın toplam enerjisini **kcal** cinsinden bulup, $1\text{ TEP} = 10^7\text{ kcal}$ tanımına böleriz:
* **1. Fabrika Linyit:** $5.000\text{ ton} = 5.000 \times 1.000 = 5\times 10^6\text{ kg}$.
  $$Q_{\text{linyit}} = 5\times 10^6 \times 3.000 = 1{,}5 \times 10^{10}\text{ kcal}$$
* **1. Fabrika Elektrik:**
  $$Q_{\text{elk},1} = 12.000 \times 860 = 1{,}032 \times 10^7\text{ kcal}$$
* **Toplam 1. Fabrika:**
  $$\text{TEP}_1 = \frac{15.000.000.000 + 10.320.000}{10.000.000} = 1.500 + 1{,}032 = \mathbf{1.501{,}03\text{ TEP}}$$

**Adım 2 — İkinci Fabrika**
* **2. Fabrika Doğalgaz:** $1.328.000 \times 8.250 = 10.956.000.000\text{ kcal} = 1.095{,}60\text{ TEP}$.
* **2. Fabrika Elektrik:** $48.000 \times 860 = 41.280.000\text{ kcal} = 4{,}128\text{ TEP}$.
* **Toplam 2. Fabrika:** $1.095{,}60 + 4{,}128 = \mathbf{1.099{,}73\text{ TEP}}$.

**Adım 3 — Enerji Yoğunluğu ve Sınav Yorumu**
* Her iki fabrika da $1.000\text{ TEP/yıl}$ sınırını aştığı için endüstriyel işletme olarak **enerji yöneticisi görevlendirmek zorundadır**.
* **Enerji Yoğunluğu (EY):** Bir birim gayri safi yurtiçi hasıla (ör. $1.000\text{ USD}$) üretmek için tüketilen birincil enerji miktarıdır ($\text{TEP}/1.000\text{ USD}$). Enerji yoğunluğunun **düşük** olması, aynı enerjiyle daha yüksek katma değer üretildiğini (yüksek verimliliği) gösterir.

> ⚠️ **Kritik Tuzak:** Linyitin alt ısıl değeri $\text{kcal/kg}$ verildiğinde tonu **kg'a çevirmek için $1.000$ ile çarpmayı** unutma; payda ise $10^7$ *(yedi sıfır)* olmalıdır ($10^6$ veya $10^4$ değil!).

---

#### Soru 1.5: Enerji Yoğunluğu (Gönüllü Anlaşma), SET ve CUSUM Grafik Yorumu

> **Sınav Etiketi:** 📘 Ek Pekiştirme

**(a)** Endüstriyel işletmelerin gönüllü anlaşma başvurularında kullanılan **Enerji Yoğunluğu (EY)** formülünü ve **Spesifik Enerji Tüketimi (SET)** ifadesini yazınız. **(b)** Üretime bağlı enerji denklemi $E = 3.016{,}9 + 1{,}2819\,P$ (ton/ay, Gcal/ay) olan bir tesiste $P = 1.000\text{ ton}$ ve $P = 10.000\text{ ton}$ üretim için SET değerlerini karşılaştırınız. **(c)** CUSUM (Kümülatif Toplam) grafiğinde negatif ve pozitif eğim ne anlama gelir?

##### Basit Çözüm

* **Gönüllü Anlaşma EY:** $\text{EY} = \dfrac{E}{D}$, burada $E = E_t - E_d$ (anlaşma döneminde $- E_{yk}$) ve $D = \dfrac{1}{\text{ÜFE}}\sum (P_i F_i)$.
* **SET ($E/P = a/P + b$):**
  * $P = 1.000\text{ ton} \implies \text{SET} = 3{,}017 + 1{,}282 = \mathbf{4{,}299\text{ Gcal/ton}}$
  * $P = 10.000\text{ ton} \implies \text{SET} = 0{,}302 + 1{,}282 = \mathbf{1{,}584\text{ Gcal/ton}}$
* **CUSUM:** **Negatif eğim / negatif bölge** = tasarruf (iyi performans); **pozitif eğim** = aşırı tüketim (kötüleşme).

##### Konu Anlatımlı Çözüm

**1. Gönüllü Anlaşma Enerji Yoğunluğu ve Puanlama**
Yönetmelik kapsamında 3 yıl içinde enerji yoğunluğunu ortalama en az **%10** azaltmayı taahhüt eden tesislerin yoğunluğu reel üretim değerine göre hesaplanır:
$$\text{EY} = \frac{E}{D}, \qquad E = E_t - E_d\ (\text{anlaşma döneminde } - E_{yk}), \qquad D = \frac{1}{\text{ÜFE}}\sum (P_i \cdot F_i)$$
* $E_t$: Yıllık toplam enerji (TEP); $E_d$: Genel yönetim/destek hizmetleri enerjisi; $E_{yk}$: Yüksek verimli kojenerasyon veya yenilenebilir kaynaktan üretilen düşüm enerjisi.
* Değerlendirme puanı: $P_{\text{puan}} = 0{,}6\,\text{REY} + 0{,}4\,\text{EYA}$ (referans enerji yoğunluğu %60, taahhüt edilen azaltım %40 ağırlık).

**2. SET (Spesifik Enerji Tüketimi) Davranışı**
Tip 1 enerji standart doğrusunda $E = a + bP$ olmak üzere:
* $a = 3.016{,}9\text{ Gcal/ay}$: Üretim dursa bile tüketilen **taban (sabit) enerji** (aydınlatma, ısıtma, basınçlı hava kaçakları vb.).
* $b = 1{,}2819\text{ Gcal/ton}$: Her ek 1 ton üretimin gerektirdiği **marjinal enerji**.
* Üretim $10$ kat arttığında ($1.000 \to 10.000\text{ ton}$), sabit yük $a/P$ payı $3{,}017$'den $0{,}302$'ye düşerek SET'i $4{,}299$'dan **$1{,}584\text{ Gcal/ton}$**'a indirir (asymptot: $b = 1{,}2819$).

**3. Hedef Belirleme ve CUSUM Yorumu**
Hedefler 3 yöntemle konur: *(1) En iyi geçmiş performans regresyonu, (2) Basit yüzde indirimi (ör. %10), (3) Beklenen performans*. **CUSUM** grafiğinde gerçek tüketimden beklenen (standart) tüketimin farkları biriktirilir; eğri **aşağı iniyorsa** (negatif eğim) işletme hedefin altında tüketiyor (tasarruf var), **yukarı çıkıyorsa** (pozitif eğim) bir kaçak/verimsizlik başlamış demektir.

> ⚠️ **Kritik Tuzak:** SET'in düşük olması **her zaman** teknik verimlilik iyileşmesi anlamına gelmez; bazen sadece fabrikanın yüksek kapasiteyle ($P$ büyük olduğu için $a/P$ küçüldüğünden) çalışmasından kaynaklanır.

<!-- TOPIC_DIVIDER: 2 | 🧾 | ELEKTRİK TARİFELERİ | Bölüm 2 • Tek/Çift Terimli, Üç Zamanlı (Gündüz–Puant–Gece), Özel Tarife ve Güç Aşımı -->

## Bölüm 2: Elektrik Tarifeleri (Tek/Çift Terimli, Üç Zamanlı Gündüz–Puant–Gece, Güç Aşımı ve Fatura Optimizasyonu)

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Banko klasik soru:** Kurulu güç, güç kullanım oranı (veya sözleşme gücü), aylık toplam enerji ve gündüz/puant/gece oranları verilip **TTN, TTP, ÇTN, ÇTP** (bazen **Özel**) faturalarının hesaplanması.
> * **Ters tarife sorusu:** Aylık faturalar ve fiyat katları ($1 : 2 : 4$) verilip **birim fiyatların (kr/kWh)** geri hesaplanması.
>
> **Temel Formül Kutusu:**
> * **Sözleşme Gücü:** $P_s\text{ (kW)} = P_{\text{kurulu}}\text{ (kW)} \times \text{Güç Kullanım Oranı}$ *(soruda doğrudan verilirse verilen değeri kullan!)*
> * **Tek Terimli Normal (TTN):** $F_{\text{TTN}} = E_{\text{top}} \cdot f_{\text{TN}}$
> * **Tek Terimli Puant (TTP):** $F_{\text{TTP}} = E_{06/17} f_{06/17} + E_{17/22} f_{17/22} + E_{22/06} f_{22/06}$
> * **Çift Terimli Normal (ÇTN):** $F_{\text{ÇTN}} = E_{\text{top}} \cdot f_{\text{ÇN}} + P_s \cdot f_{\text{güç}}$
> * **Çift Terimli Puant (ÇTP):** $F_{\text{ÇTP}} = E_{06/17} f_{06/17} + E_{17/22} f_{17/22} + E_{22/06} f_{22/06} + P_s \cdot f_{\text{güç}}$
> * **Özel Tarife:** $F_{\text{Özel}} = (f_{\text{dağıtım}} + f_{\text{iletim}} + f_{\text{özel}}) \cdot E_{\text{top}}$
> * **Birim Çevrimi:** Birimler `kr/kWh` ve `kr/kW` ise sonuç **`100`'e bölünerek TL'ye** çevrilir!

![Üç Zamanlı Elektrik Tarifesi Dilimleri ve Fiyat Katları](images/eey_tarife_puant.svg)

---

#### Soru 2.1: Tek ve Çift Terimli Normal/Puant Aylık Fatura Hesabı (20 Puan)

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Gıda sektöründe faaliyet gösteren bir işletmenin kurulu gücü **$2.000\text{ kW}$**, sözleşme gücü **$1.200\text{ kW}$** ve aylık enerji tüketimi **$320.000\text{ kWh}$**'tir. Tüketimin **%55'i** $06.00\text{–}17.00$, **%20'si** $17.00\text{–}22.00$ ve **%25'i** $22.00\text{–}06.00$ saatleri arasında gerçekleşmektedir.

| Tarife | Normal (kr/kWh) | 06–17 (kr/kWh) | 17–22 (kr/kWh) | 22–06 (kr/kWh) | Güç Bedeli (kr/kW) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Çift Terimli** | $330{,}01$ | $333{,}79$ | $514{,}86$ | $187{,}64$ | $1.368{,}62$ |
| **Tek Terimli** | $344{,}11$ | $348{,}04$ | $535{,}45$ | $196{,}77$ | — |

**(a)** Tek terimli normal, **(b)** Tek terimli puant, **(c)** Çift terimli normal, **(d)** Çift terimli puant tarifelerine göre aylık ödenecek enerji bedelini (vergiler hariç, TL) hesaplayınız.

##### Basit Çözüm

* Dilimler: $E_1 = 176.000\text{ kWh}$, $E_2 = 64.000\text{ kWh}$, $E_3 = 80.000\text{ kWh}$.
* Sabit güç bedeli: $1.200 \times 13{,}6862 = 16.423{,}44\text{ TL}$.
* **(a) TTN:** $320.000 \times 3{,}4411 = \mathbf{1.101.152{,}00\text{ TL}}$
* **(b) TTP:** $176.000(3{,}4804) + 64.000(5{,}3545) + 80.000(1{,}9677) = \mathbf{1.112.654{,}40\text{ TL}}$
* **(c) ÇTN:** $320.000(3{,}3001) + 16.423{,}44 = \mathbf{1.072.455{,}44\text{ TL}}$
* **(d) ÇTP:** $176.000(3{,}3379) + 64.000(5{,}1486) + 80.000(1{,}8764) + 16.423{,}44 = \mathbf{1.083.516{,}24\text{ TL}}$

##### Konu Anlatımlı Çözüm

**Adım 1 — Saat Dilimlerine Göre Enerji Dağılımı**
* Gündüz ($06.00\text{–}17.00$): $E_1 = 320.000 \times 0{,}55 = 176.000\text{ kWh}$
* Puant ($17.00\text{–}22.00$): $E_2 = 320.000 \times 0{,}20 = 64.000\text{ kWh}$
* Gece ($22.00\text{–}06.00$): $E_3 = 320.000 \times 0{,}25 = 80.000\text{ kWh}$
* Sağlama: $176.000 + 64.000 + 80.000 = 320.000\text{ kWh}$ ✓

**Adım 2 — Kuruş → TL Çevrimi ve Sabit Güç Bedeli**
Tüm birim fiyatları $100$'e bölüp doğrudan **TL/kWh** ve **TL/kW** ile çalışmak hata riskini sıfırlar. Çift terimli tarifedeki sabit güç bedeli harcanan enerjiden bağımsız olarak **sözleşme gücü** üzerinden alınır (kurulu güç değil!):
$$F_{\text{güç}} = 1.200\text{ kW} \times 13{,}6862\text{ TL/kW} = \mathbf{16.423{,}44\text{ TL/ay}}$$

**Adım 3 — Dört Tarifenin Hesabı**
* **(a) TTN:** $320.000 \times 3{,}4411 = \mathbf{1.101.152{,}00\text{ TL}}$
* **(b) TTP:** $612.550{,}40 + 342.688{,}00 + 157.416{,}00 = \mathbf{1.112.654{,}40\text{ TL}}$
* **(c) ÇTN:** $1.056.032{,}00 + 16.423{,}44 = \mathbf{1.072.455{,}44\text{ TL}}$ *(en ekonomik!)*
* **(d) ÇTP:** $587.470{,}40 + 329.510{,}40 + 150.112{,}00 + 16.423{,}44 = \mathbf{1.083.516{,}24\text{ TL}}$

**Yorum:** İşletmenin gece payı düşük (%25) ve puant payı görece yüksek (%20) olduğundan **çok zamanlı (puant) tarife tek zamanlıya göre daha pahalı** çıkmıştır. Enerji tüketimi puanttan geceye kaydırılırsa puant tarife avantajlı hale gelir.

> ⚠️ **Kritik Tuzak:** Güç bedelini **kurulu güç ($2.000\text{ kW}$)** ile çarpmak en yaygın sınav hatasıdır. Daima **sözleşme gücü ($1.200\text{ kW}$)** kullanılır!

---

#### Soru 2.2: Sanayi İşletmesinde Tek ve Çift Terimli Tarife Kıyaslaması

> **Sınav Etiketi:** 🎯 Derste Çözülen

Kurulu gücü **$5\text{ MW}$**, güç kullanım oranı **$0{,}45$** ve aylık elektrik tüketimi **$1.200.000\text{ kWh}$** olan bir sanayi işletmesinde tüketim oranları gündüz **$0{,}7$**, puant **$0{,}2$** ve gece **$0{,}1$** şeklindedir. Güç bedeli **$800\text{ kr/kW}$** olduğuna göre aşağıdaki tabloya göre vergisiz aylık faturaları hesaplayınız *(1. satır çift terimli, 2. satır tek terimli)*.

| Satır / Tarife | Normal (kr/kWh) | 06/17 | 17/22 | 22/06 |
| :--- | :---: | :---: | :---: | :---: |
| **1 — Çift Terimli** | $19{,}520$ | $19{,}650$ | $36{,}910$ | $10{,}080$ |
| **2 — Tek Terimli** | $21{,}280$ | $21{,}190$ | $38{,}150$ | $12{,}130$ |

##### Basit Çözüm

* $P_s = 5.000 \times 0{,}45 = 2.250\text{ kW} \implies F_{\text{güç}} = 2.250 \times 8 = 18.000\text{ TL}$.
* Dilimler: $E_1 = 840.000$, $E_2 = 240.000$, $E_3 = 120.000\text{ kWh}$.
* **TTN:** $1.200.000 \times 0{,}21280 = \mathbf{255.360{,}00\text{ TL}}$
* **TTP:** $840.000(0{,}21190) + 240.000(0{,}38150) + 120.000(0{,}12130) = \mathbf{284.112{,}00\text{ TL}}$
* **ÇTN:** $1.200.000(0{,}19520) + 18.000 = \mathbf{252.240{,}00\text{ TL}}$
* **ÇTP:** $840.000(0{,}19650) + 240.000(0{,}36910) + 120.000(0{,}10080) + 18.000 = \mathbf{283.740{,}00\text{ TL}}$

##### Konu Anlatımlı Çözüm

**Adım 1 — MW → kW Dönüşümü ve Sözleşme Gücü**
$$P_s = (5\text{ MW} \times 1.000\text{ kW/MW}) \times 0{,}45 = \mathbf{2.250\text{ kW}}$$
$$F_{\text{güç}} = \frac{2.250 \times 800}{100} = \mathbf{18.000{,}00\text{ TL/ay}}$$

**Adım 2 — Enerji Dilimleri ve Ayrı Ayrı Faturalar**
* Gündüz: $1.200.000 \times 0{,}7 = 840.000\text{ kWh}$
* Puant: $1.200.000 \times 0{,}2 = 240.000\text{ kWh}$
* Gece: $1.200.000 \times 0{,}1 = 120.000\text{ kWh}$

| Tarife | Enerji Bedeli (TL) | Güç Bedeli (TL) | Toplam Fatura (TL) |
| :--- | :---: | :---: | :---: |
| Tek Terimli Normal | $255.360{,}00$ | — | $255.360{,}00$ |
| Tek Terimli Puant | $177.996 + 91.560 + 14.556 = 284.112{,}00$ | — | $284.112{,}00$ |
| **Çift Terimli Normal** | $234.240{,}00$ | $18.000{,}00$ | **$252.240{,}00$** *(en ucuz)* |
| Çift Terimli Puant | $165.060 + 88.584 + 12.096 = 265.740{,}00$ | $18.000{,}00$ | $283.740{,}00$ |

**Karar:** Gece tüketimi yalnızca **%10** olduğundan üç zamanlı (puant) tarifeler yaklaşık **$30.000\text{ TL/ay}$** daha pahalıdır; bu işletme **Çift Terimli Normal** tarifeyi seçmelidir.

> ⚠️ **Kritik Tuzak:** Güç bedelini kuruş olarak bırakıp ($2.250 \times 800 = 1.800.000$) TL olarak toplanan enerji tutarına eklemek sonucu $100$ kat şişirir. Bütün kalemleri aynı anda TL'ye çevir!

---

#### Soru 2.3: Ters Tarife — Fatura Tutarlarından Birim Fiyat Bulma

> **Sınav Etiketi:** 🎯 Derste Çözülen

Kurulu gücü **$18\text{ MW}$**, güç kullanım oranı **$0{,}6$** *(sözleşme gücü $10.800\text{ kW}$)*, aylık enerji tüketimi **$2.350.000\text{ kWh}$** (gündüz **$0{,}5$**, puant **$0{,}1$**, gece **$0{,}4$**) ve güç bedeli **$500\text{ kr/kW}$** olan işletmeye gelen vergisiz aylık faturalar:
* Tek terimli normal: **$601.600\text{ TL}$** · Tek terimli puant: **$524.943\text{ TL}$**
* Çift terimli normal: **$596.615\text{ TL}$** · Çift terimli puant: **$491.382\text{ TL}$**

**Puant fiyatı gündüzün 2 katı, gecenin 4 katı** olduğuna göre tüm birim fiyatları ($\text{kr/kWh}$) bulunuz.

##### Basit Çözüm

* Eşdeğer birim: $B = 1.175.000(2) + 235.000(4) + 940.000(1) = \mathbf{4.230.000\text{ birim}}$.
* Sabit güç bedeli: $F_{\text{güç}} = 10.800 \times 5 = \mathbf{54.000\text{ TL}}$.
* **Tek Terimli:** Normal $= \mathbf{25{,}60}$ | Gece $= 524.943/4.230.000 = \mathbf{12{,}41}$ | Gündüz $= \mathbf{24{,}82}$ | Puant $= \mathbf{49{,}64\text{ kr/kWh}}$.
* **Çift Terimli:** Normal $= (596.615 - 54.000)/2.350.000 = \mathbf{23{,}09}$ | Gece $= (491.382 - 54.000)/4.230.000 = \mathbf{10{,}34}$ | Gündüz $= \mathbf{20{,}68}$ | Puant $= \mathbf{41{,}36\text{ kr/kWh}}$.

##### Konu Anlatımlı Çözüm

**Adım 1 — Enerji Dilimleri ve Kat Oranlarını Kurma**
* Gündüz ($06/17$): $2.350.000 \times 0{,}5 = 1.175.000\text{ kWh}$
* Puant ($17/22$): $2.350.000 \times 0{,}1 = 235.000\text{ kWh}$
* Gece ($22/06$): $2.350.000 \times 0{,}4 = 940.000\text{ kWh}$
* Gece birim fiyatına $x$ ($\text{TL/kWh}$) dersek: **Gece $= x$, Gündüz $= 2x$, Puant $= 4x$**.

**Adım 2 — Eşdeğer Tüketim Katsayısı**
$$F_{\text{puant enerji}} = (1.175.000 \times 2 + 235.000 \times 4 + 940.000 \times 1)\,x = (2.350.000 + 940.000 + 940.000)\,x = \mathbf{4.230.000\,x}$$

**Adım 3 — Tek Terimli Birim Fiyatlar**
* **Normal:** $601.600 / 2.350.000 = 0{,}256\text{ TL/kWh} = \mathbf{25{,}60\text{ kr/kWh}}$.
* **Gece ($x$):** $x = 524.943 / 4.230.000 = 0{,}1241\text{ TL/kWh} = \mathbf{12{,}41\text{ kr/kWh}}$.
* **Gündüz ($2x$):** $\mathbf{24{,}82\text{ kr/kWh}}$ · **Puant ($4x$):** $\mathbf{49{,}64\text{ kr/kWh}}$.
* *Sağlama:* $1.175.000(0{,}2482) + 235.000(0{,}4964) + 940.000(0{,}1241) = 291.635 + 116.654 + 116.654 = 524.943\text{ TL}$ ✓

**Adım 4 — Çift Terimli Birim Fiyatlar (Önce Sabit Güç Bedelini Çıkar!)**
$$F_{\text{güç}} = 10.800 \times \frac{500}{100} = 54.000\text{ TL}$$
* **Normal:** $(596.615 - 54.000) / 2.350.000 = 542.615 / 2.350.000 = 0{,}2309\text{ TL/kWh} = \mathbf{23{,}09\text{ kr/kWh}}$.
* **Gece ($y$):** $(491.382 - 54.000) / 4.230.000 = 437.382 / 4.230.000 = 0{,}1034\text{ TL/kWh} = \mathbf{10{,}34\text{ kr/kWh}}$.
* **Gündüz ($2y$):** $\mathbf{20{,}68\text{ kr/kWh}}$ · **Puant ($4y$):** $\mathbf{41{,}36\text{ kr/kWh}}$.

> ⚠️ **Kritik Tuzak:** İnternette dolaşan eski öğrenci notlarında `524.943 / 4.230.000` bölmesi hatalı yapılarak tüm puant birim fiyatlarının **tam yarısı** ($6{,}205$ / $12{,}41$ / $24{,}82$) yazılmıştır. Ters tarife sorularında bulduğun fiyatları **yerine koyup fatura toplamıyla sağlama yap**!

---

#### Soru 2.4: Özel Tarife Dahil 5 Tarifeli Fatura Optimizasyonu

> **Sınav Etiketi:** 🎯 Derste Çözülen

Kurulu gücü **$1\text{ MVA}$** ($\cos\varphi = 1$ kabul), güç kullanım oranı **$0{,}6$** ve aylık enerji tüketimi **$120.000\text{ kWh}$** (gündüz **$0{,}8$**, puant **$0{,}1$**, gece **$0{,}1$**) olan işletmeye ait güncel fiyatlar (TL cinsinden) aşağıdadır:

| Tarife | Normal (TL/kWh) | 06/17 | 17/22 | 22/06 | Güç Bedeli (TL/kW) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Çift Terimli** | $3{,}00$ | $3{,}000$ | $6{,}000$ | $1{,}500$ | $30$ |
| **Tek Terimli** | $3{,}20$ | $3{,}200$ | $6{,}500$ | $1{,}600$ | — |

**Özel fiyat bileşenleri:** Dağıtım bedeli $= 0{,}737\text{ TL/kWh}$, İletim bedeli $= 0{,}016\text{ TL/kWh}$, Özel birim fiyat $= 2{,}25\text{ TL/kWh}$. Tüm 5 seçenek için aylık faturayı bulup en uygun tarifeyi seçiniz.

##### Basit Çözüm

* $P_s = 1.000 \times 0{,}6 = 600\text{ kW}$, $F_{\text{güç}} = 600 \times 30 = 18.000\text{ TL}$.
* Dilimler: $E_1 = 96.000$, $E_2 = 12.000$, $E_3 = 12.000\text{ kWh}$.
1. **TTN:** $120.000 \times 3{,}20 = \mathbf{384.000{,}00\text{ TL}}$
2. **TTP:** $96.000(3{,}20) + 12.000(6{,}50) + 12.000(1{,}60) = \mathbf{404.400{,}00\text{ TL}}$
3. **ÇTN:** $120.000(3{,}00) + 18.000 = \mathbf{378.000{,}00\text{ TL}}$
4. **ÇTP:** $96.000(3{,}00) + 12.000(6{,}00) + 12.000(1{,}50) + 18.000 = \mathbf{396.000{,}00\text{ TL}}$
5. **Özel:** $(0{,}737 + 0{,}016 + 2{,}25) \times 120.000 = \mathbf{360.360{,}00\text{ TL}}$ *(en ekonomik!)*

##### Konu Anlatımlı Çözüm

**Adım 1 — Özel Tarife Formülündeki Yaygın Kavram Yanılgısı**
Özel tarife (serbest tüketici ikili anlaşma) toplamı güçle değil, **toplam tüketilen enerji ($E_{\text{top}}$)** ile çarpılır:
$$F_{\text{özel}} = (f_{\text{dağıtım}} + f_{\text{iletim}} + f_{\text{özel}}) \times E_{\text{top}} = 3{,}003 \times 120.000 = \mathbf{360.360{,}00\text{ TL/ay}}$$

**Adım 2 — 5 Tarifeli Karşılaştırma ve Tasarruf Oranı**
* En pahalı seçenek: Tek Terimli Puant ($404.400\text{ TL/ay}$).
* En ucuz seçenek: **Özel Tarife ($360.360\text{ TL/ay}$)**.
* Aylık kazanç: $404.400 - 360.360 = \mathbf{44.040\text{ TL/ay}}$ (**yıllık $528.480\text{ TL}$**, yaklaşık **%10,9** tasarruf).

> ⚠️ **Kritik Tuzak:** Bazı sohbet/ders notlarında özel tarife için *"× toplam güç"* yazıldığı görülür; bu **yanlıştır**. Dağıtım, iletim ve özel birim fiyatlar `TL/kWh` (veya `kr/kWh`) cinsinden olduğundan mutlaka **toplam enerji ($120.000\text{ kWh}$)** ile çarpılmalıdır!

---

#### Soru 2.5: Beş Tarifeli Sanayi Kıyaslaması ve Sözleşme Gücü Aşımı

> **Sınav Etiketi:** 🎯 Derste Çözülen

Kurulu gücü **$15\text{ MW}$**, güç kullanım oranı **$0{,}45$**, aylık tüketimi **$2.150.000\text{ kWh}$** (gündüz **$0{,}5$**, puant **$0{,}1$**, gece **$0{,}4$**) olan bir tesisin tarife bilgileri aşağıdadır *(tüm değerler `kr/kWh` ve `kr/kW`)*:

| Tarife | Normal | 06/17 | 17/22 | 22/06 | Güç Bedeli |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Çift Terimli** | $22{,}400$ | $21{,}210$ | $42{,}420$ | $10{,}605$ | $950\text{ kr/kW}$ |
| **Tek Terimli** | $25{,}600$ | $24{,}820$ | $49{,}640$ | $12{,}410$ | — |

**Özel tarife bileşenleri:** Dağıtım $0{,}0054$, İletim $0{,}0015$, Özel birim $22\text{ kr/kWh}$. **(a)** 5 tarifede aylık faturaları bulunuz. **(b)** Çift terimli tarifede sözleşme gücü aşımının fatura optimizasyonu açısından neden kritik olduğunu açıklayınız.

##### Basit Çözüm

* $P_s = 15.000 \times 0{,}45 = 6.750\text{ kW}$, $F_{\text{güç}} = 6.750 \times 9{,}50 = \mathbf{64.125{,}00\text{ TL}}$.
* Dilimler: $E_1 = 1.075.000$, $E_2 = 215.000$, $E_3 = 860.000\text{ kWh}$.
* **TTN:** $\mathbf{550.400{,}00\text{ TL}}$ · **TTP:** $\mathbf{480.267{,}00\text{ TL}}$
* **ÇTN:** $\mathbf{545.725{,}00\text{ TL}}$ · **ÇTP:** $\mathbf{474.538{,}50\text{ TL}}$
* **Özel:** $(22 + 0{,}0054 + 0{,}0015) \times 2.150.000 / 100 = \mathbf{473.148{,}35\text{ TL}}$ *(en ekonomik!)*

##### Konu Anlatımlı Çözüm

**(a) Adım Adım Hesap**
* **TTN:** $2.150.000 \times 0{,}256 = 550.400{,}00\text{ TL}$.
* **TTP:** $(1.075.000\times 24{,}82 + 215.000\times 49{,}64 + 860.000\times 12{,}41)/100 = 266.815 + 106.726 + 106.726 = 480.267{,}00\text{ TL}$.
* **ÇTN:** $2.150.000 \times 0{,}224 + 64.125 = 481.600 + 64.125 = 545.725{,}00\text{ TL}$.
* **ÇTP:** $(1.075.000\times 21{,}21 + 215.000\times 42{,}42 + 860.000\times 10{,}605)/100 + 64.125 = 228.007{,}5 + 91.203 + 91.203 + 64.125 = 474.538{,}50\text{ TL}$.
* **Özel:** $22{,}0069 \times 2.150.000 / 100 = \mathbf{473.148{,}35\text{ TL}}$.

Bu tesiste **gece payı %40** olduğu için (Soru 2.1 ve 2.2'nin aksine!) üç zamanlı puant tarifeler normal tarifelere göre yaklaşık **$70.000\text{ TL/ay}$** daha ucuzdur; serbest piyasa özel tarifesi ise en düşük tutarı verir.

**(b) Sözleşme Gücü Aşımı ve Fatura Optimizasyonu**
Çift terimli tarifede sözleşme gücü ($P_s$) **tavan talep taahhüdüdür**:
* Anlık çekilen talep ($P_{\text{demant}}$) $P_s$'yi aşarsa, aşan kısım için **cezai güç aşım bedeli** (normal güç bedelinin katları şeklinde) faturalandırılır.
* Gereğinden çok yüksek $P_s$ seçilirse de her ay kullanılmayan kapasiteye sabit güç bedeli ödenir.
* Bu nedenle enerji yöneticisi **puant saatlerde devre dışı bırakılabilecek yükleri** yönetmeli, yüksek güçlü ekipmanları kademeli devreye almalı ve sözleşme gücünü gerçek maksimum talebe göre yılda düzenli gözden geçirmelidir.

> ⚠️ **Kritik Tuzak:** Tarife sorularında *"her zaman çift terimli puant en ucuzdur"* diye ezber yapma! **Gece oranı yüksekse (%35–40+)** puant avantajlıdır; **puant yüksek / gece düşükse** normal tarife daha ucuz çıkar.

<!-- TOPIC_DIVIDER: 3 | ⚖️ | EKONOMİK YÜK DAĞILIMI (ELD) | Bölüm 3 • Lagrange Çarpanı, Artan Maliyet, Sınır Kısıtları ve Kayıplı Dağıtım -->

## Bölüm 3: Ekonomik Yük Dağılımı (ELD — Artan Maliyet, Lagrange Çarpanı, Kayıpsız ve Kayıplı Dağıtım)

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Banko klasik soru:** 2 veya 3 üretim ünitesinin maliyet eğrileri ($F_i = a_i P_i^2 + b_i P_i + c_i$) ve $[P_{i,\min},\ P_{i,\max}]$ sınırları verilip toplam $P_T$ için **optimal güç dağılımı $(P_1, P_2, P_3)$** ve **toplam maliyet $F_T$** istenir.
> * **En sık düşülen tuzak:** İlk iterasyonda $P_i < P_{\min}$ veya $P_i > P_{\max}$ çıkarsa o üniteyi sınırda sabitleyip **kalan yük için $\lambda$'yı yeniden hesaplamamak**!
>
> **Temel Formül Kutusu:**
> * **Kayıpsız Maliyet Eğrisi ve Artan (Marjinal) Maliyet:**
> $$F_i(P_i) = a_i P_i^2 + b_i P_i + c_i, \qquad \frac{dF_i}{dP_i} = 2a_i P_i + b_i = \lambda$$
> * **Lagrange Çarpanı ($\lambda$) ve Ünite Gücü:**
> $$\lambda_n = \frac{2P_T + \sum_{i=1}^{n} \frac{b_i}{a_i}}{\sum_{i=1}^{n} \frac{1}{a_i}}, \qquad P_i = \frac{\lambda - b_i}{2a_i}$$
> * **İletim Kayıplı Koordinasyon Denklemi ve Ceza Faktörü:**
> $$\frac{dF_i}{dP_i} \cdot PF_i = \lambda, \qquad PF_i = \frac{1}{1 - \dfrac{\partial P_L}{\partial P_i}}$$

![Ekonomik Yük Dağılımı Artan Maliyet Eğrileri ve Lambda Kesişimi](images/eey_eld_maliyet.svg)

---

#### Soru 3.1: Üç Üniteli Kayıpsız Ekonomik Yük Dağılımı (Tek Alt Sınır Kısıtı)

> **Sınav Etiketi:** 🎯 Derste Çözülen

Aşağıda üç elektrik üretim grubunun maliyet katsayıları ($F_i = a_i P_i^2 + b_i P_i + c_i$, birim $\text{TL/h}$) ve güç sınırları verilmiştir. Toplam **$P_T = 525\text{ MW}$** yükün ekonomik olarak karşılanması için **$P_1, P_2, P_3$** değerlerini ve **toplam üretim maliyetini ($F_T$)** hesaplayınız.

| Grup | $a_i$ | $b_i$ | $c_i$ | $P_{\min}$ (MW) | $P_{\max}$ (MW) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | $0{,}005$ | $8$ | $75$ | $50$ | $200$ |
| 2 | $0{,}004$ | $5$ | $100$ | $100$ | $500$ |
| 3 | $0{,}006$ | $6$ | $60$ | $25$ | $250$ |

##### Basit Çözüm

* **1. İterasyon:** $\lambda = \dfrac{525 + 800 + 625 + 500}{100 + 125 + 83{,}333} = 7{,}946 \implies P_1 = -5{,}41 < 50$ *(sınır dışı!)*.
* **2. İterasyon ($P_1 = 50\text{ MW}$ sabit, $P_{2+3} = 475\text{ MW}$):**
  $$\lambda = \frac{475 + 625 + 500}{125 + 83{,}333} = \mathbf{7{,}68\text{ TL/MWh}}$$
  $$P_1 = \mathbf{50\text{ MW}}, \quad P_2 = \mathbf{335\text{ MW}}, \quad P_3 = \mathbf{140\text{ MW}}$$
* **Toplam Maliyet:** $F_T = 487{,}50 + 2.223{,}90 + 1.017{,}60 = \mathbf{3.729{,}00\text{ TL/h}}$.

##### Konu Anlatımlı Çözüm

**Adım 1 — Katsayı Hazırlığı ($1/(2a_i)$ ve $b_i/(2a_i)$)**
Formülde işlem hatası yapmamak için önce bir küçük yardımcı tablo oluştur:
* **Grup 1:** $\frac{1}{2a_1} = \frac{1}{0{,}010} = 100$, $\frac{b_1}{2a_1} = 800$
* **Grup 2:** $\frac{1}{2a_2} = \frac{1}{0{,}008} = 125$, $\frac{b_2}{2a_2} = 625$
* **Grup 3:** $\frac{1}{2a_3} = \frac{1}{0{,}012} = 83{,}333$, $\frac{b_3}{2a_3} = 500$

**Adım 2 — 1. İterasyon (Sınır Yokmuş Gibi Çözüm)**
$$\sum_{i=1}^{3} P_i = \sum \frac{\lambda - b_i}{2a_i} = 308{,}333\,\lambda - 1.925 = 525 \implies \lambda_1 = \frac{2.450}{308{,}333} = 7{,}946\text{ TL/MWh}$$
Güçler:
* $P_1 = 100(7{,}946 - 8) = -5{,}41\text{ MW} < P_{1,\min}(50)$ → **Alt sınır ihlali!**
* $P_2 = 125(7{,}946 - 5) = 368{,}24\text{ MW}$ (uygun)
* $P_3 = 83{,}333(7{,}946 - 6) = 162{,}16\text{ MW}$ (uygun)

**Adım 3 — 2. İterasyon ($P_1$ Alt Sınırda Sabitlenir)**
En pahalı olan Grup 1 minimum yüküne sabitlenir: **$P_1 = 50\text{ MW}$**. Kalan yük $P_{2+3} = 525 - 50 = 475\text{ MW}$ yalnızca Grup 2 ve Grup 3 arasında paylaşılır:
$$125(\lambda_2 - 5) + 83{,}333(\lambda_2 - 6) = 475 \implies 208{,}333\,\lambda_2 = 1.600 \implies \lambda_2 = \mathbf{7{,}68\text{ TL/MWh}}$$
* $P_2 = 125(7{,}68 - 5) = \mathbf{335\text{ MW}} \in [100,\ 500]$ ✓
* $P_3 = 83{,}333(7{,}68 - 6) = \mathbf{140\text{ MW}} \in [25,\ 250]$ ✓
* Sağlama: $50 + 335 + 140 = 525\text{ MW}$ ✓

**Adım 4 — Toplam Üretim Maliyeti ($F_T$)**
* $F_1 = 0{,}005(50)^2 + 8(50) + 75 = 12{,}5 + 400 + 75 = 487{,}50\text{ TL/h}$
* $F_2 = 0{,}004(335)^2 + 5(335) + 100 = 448{,}9 + 1.675 + 100 = 2.223{,}90\text{ TL/h}$
* $F_3 = 0{,}006(140)^2 + 6(140) + 60 = 117{,}6 + 840 + 60 = 1.017{,}60\text{ TL/h}$
* **$F_T = 487{,}50 + 2.223{,}90 + 1.017{,}60 = \mathbf{3.729{,}00\text{ TL/h}}$** *(ortalama: $7{,}10\text{ TL/MWh}$)*

> ⚠️ **Kritik Tuzak:** $P_1$'i $50\text{ MW}$ yaptıktan sonra **$P_2$ ve $P_3$'ü ilk $\lambda_1$'e göre bırakırsan** toplam $525\text{ MW}$'ı aşar! Daima $\lambda$'yı kalan gruplar için yeniden çöz.

---

#### Soru 3.2: İki Üniteli Kayıpsız ELD — Çift Sınır Aşımı Tuzağı

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Aşağıda verilen iki üretim grubu toplam **$P_T = 575\text{ MW}$** yükü ekonomik olarak karşılayacaktır. $P_1$, $P_2$ ve toplam üretim maliyeti $F_T$'yi ($\text{TL/h}$) hesaplayınız.

| Grup | $a_i$ | $b_i$ | $c_i$ | $P_{\min}$ (MW) | $P_{\max}$ (MW) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | $0{,}00482$ | $7{,}97$ | $78$ | $50$ | $200$ |
| 2 | $0{,}00269$ | $5{,}27$ | $102$ | $100$ | $500$ |

##### Basit Çözüm

* **1. İterasyon:** $\lambda_1 = 8{,}2226 \implies P_1 = 26{,}20 < 50$ ve $P_2 = 548{,}80 > 500$ *(iki sınır birden aşıldı!)*.
* **2. İterasyon:** $P_1 = 50$ denenirse $P_2 = 525 > 500$ *(geçersiz)*.
* **3. İterasyon:** $P_2 = P_{2,\max} = \mathbf{500\text{ MW}} \implies P_1 = 575 - 500 = \mathbf{75\text{ MW}}$.
* **Toplam Maliyet:** $F_1 = 702{,}86$, $F_2 = 3.409{,}50 \implies \mathbf{F_T = 4.112{,}36\text{ TL/h}}$.

##### Konu Anlatımlı Çözüm

**Adım 1 — İlk Hesap (Sınırsız Optimum)**
$$\lambda_1 = \frac{2(575) + \dfrac{7{,}97}{0{,}00482} + \dfrac{5{,}27}{0{,}00269}}{\dfrac{1}{0{,}00482} + \dfrac{1}{0{,}00269}} = \frac{1.150 + 1.653{,}53 + 1.959{,}11}{207{,}47 + 371{,}75} = \frac{4.762{,}63}{579{,}21} = 8{,}223\text{ TL/MWh}$$
$$P_1 = \frac{8{,}2226 - 7{,}97}{2(0{,}00482)} = 26{,}20\text{ MW} < 50\text{ MW}, \qquad P_2 = \frac{8{,}2226 - 5{,}27}{2(0{,}00269)} = 548{,}80\text{ MW} > 500\text{ MW}$$

**Adım 2 — İki Sınır Birden Aşıldığında Karar Kuralı**
* Önce $P_1$'i minimuma ($50\text{ MW}$) çektiğimizi düşünelim: kalan $P_2 = 575 - 50 = 525\text{ MW}$ hâlâ $P_{2,\max} = 500\text{ MW}$ üstündedir → **geçersiz**!
* O halde ucuz olan **Grup 2 maksimumuna ($P_2 = 500\text{ MW}$)** sabitlenir; kalan yük Grup 1'e verilir: **$P_1 = 575 - 500 = 75\text{ MW}$** ($50 \le 75 \le 200$ ✓).

**Adım 3 — KKT / Marjinal Maliyet Doğrulaması**
$$MC_2(500) = 2(0{,}00269)(500) + 5{,}27 = 7{,}96\text{ TL/MWh}$$
$$MC_1(75) = 2(0{,}00482)(75) + 7{,}97 = 8{,}693\text{ TL/MWh}$$
$MC_2(500) < MC_1(75)$ olduğu için ucuz ünite zaten tavanında çalışmaktadır; bundan daha ucuz bir dağılım matematiksel olarak imkansızdır!

**Adım 4 — Toplam Maliyet**
* $F_1 = 0{,}00482(75)^2 + 7{,}97(75) + 78 = 27{,}11 + 597{,}75 + 78 = 702{,}86\text{ TL/h}$
* $F_2 = 0{,}00269(500)^2 + 5{,}27(500) + 102 = 672{,}50 + 2.635{,}00 + 102 = 3.409{,}50\text{ TL/h}$
* **$F_T = 4.112{,}36\text{ TL/h}$**

> ⚠️ **Kritik Tuzak:** Sınavda iki ünite birden sınır dışına taştığında ilk iterasyonda durup bırakma veya $P_1=50, P_2=500$ (toplam $550 \ne 575$ MW!) yazma! Her zaman **toplam güç eşitliği ($P_1 + P_2 = P_T$)** ve **sınır şartları** aynı anda sağlanmalıdır.

---

#### Soru 3.3: Üç Üniteli ELD — Eşzamanlı Alt ve Üst Sınır Kısıtı

> **Sınav Etiketi:** 🎯 Derste Çözülen

Toplam **$P_T = 450\text{ MW}$** yükü karşılayan üç ünitenin maliyet katsayıları ($\text{USD/h}$) ve sınırları aşağıdadır. Optimal dağılımı ve toplam maliyeti bulunuz.

| Grup | $a_i$ | $b_i$ | $c_i$ | $P_{\min}$ (MW) | $P_{\max}$ (MW) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | $0{,}005$ | $7{,}9$ | $75$ | $10$ | $150$ |
| 2 | $0{,}003$ | $5{,}3$ | $90$ | $50$ | $300$ |
| 3 | $0{,}004$ | $4{,}9$ | $60$ | $25$ | $150$ |

##### Basit Çözüm

* **1. İterasyon:** $\lambda_1 = 6{,}985 \implies P_1 = -91{,}5 < 10$ *(alt)*, $P_3 = 260{,}6 > 150$ *(üst)*.
* **2. İterasyon:** $P_1 = \mathbf{10\text{ MW}}$, $P_3 = \mathbf{150\text{ MW}} \implies P_2 = 450 - 10 - 150 = \mathbf{290\text{ MW}}$, $\lambda_2 = \mathbf{7{,}04\text{ USD/MWh}}$.
* **Toplam Maliyet:** $F_T = 154{,}50 + 1.879{,}30 + 885{,}00 = \mathbf{2.918{,}80\text{ USD/h}}$ *(ort. $6{,}486\text{ USD/MWh}$)*.

##### Konu Anlatımlı Çözüm

**Adım 1 — 1. İterasyon**
* $1/(2a_i)$ değerleri: $100$, $166{,}667$, $125$ → toplam $= 391{,}667$.
* $b_i/(2a_i)$ değerleri: $790$, $883{,}333$, $612{,}5$ → toplam $= 2.285{,}833$.
$$\lambda_1 = \frac{450 + 2.285{,}833}{391{,}667} = 6{,}985\text{ USD/MWh}$$
* $P_1 = 100(6{,}985 - 7{,}9) = -91{,}49 < 10$ → **alt sınırda sabitlenir: $P_1 = 10\text{ MW}$**.
* $P_3 = 125(6{,}985 - 4{,}9) = 260{,}64 > 150$ → **üst sınırda sabitlenir: $P_3 = 150\text{ MW}$**.

**Adım 2 — Kalan Güç ve Kontrol**
$$P_2 = 450 - 10 - 150 = \mathbf{290\text{ MW}} \in [50,\ 300]\ \checkmark$$
$$\lambda_2 = MC_2(290) = 2(0{,}003)(290) + 5{,}3 = \mathbf{7{,}04\text{ USD/MWh}}$$
KKT kontrolü:
* Alt sınırdaki $G_1$: $MC_1(10) = 8{,}00 \ge 7{,}04$ ✓ *(daha fazla yüklemek pahalı olur)*
* Üst sınırdaki $G_3$: $MC_3(150) = 6{,}10 \le 7{,}04$ ✓ *(daha fazla yükleyebilseydik ucuz olurdu)*

**Adım 3 — Toplam Maliyet**
* $F_1 = 0{,}005(10)^2 + 7{,}9(10) + 75 = 154{,}50\text{ USD/h}$
* $F_2 = 0{,}003(290)^2 + 5{,}3(290) + 90 = 1.879{,}30\text{ USD/h}$
* $F_3 = 0{,}004(150)^2 + 4{,}9(150) + 60 = 885{,}00\text{ USD/h}$
* **$F_T = 2.918{,}80\text{ USD/h}$**

> ⚠️ **Kritik Tuzak:** Ünite sayısı arttıkça hem alt hem üst sınır aynı anda ihlal edilebilir. Kısıtlanan üniteleri sabitledikten sonra **her zaman marjinal maliyet eşitsizliklerini** ($MC_{\min} \ge \lambda$, $MC_{\max} \le \lambda$) kontrol ederek optimumluğu doğrula.

---

#### Soru 3.4: İletim Kayıplı Ekonomik Yük Dağılımı ve Ceza Faktörü

> **Sınav Etiketi:** 📘 Ek Pekiştirme

İletim kayıplarının $P_L = 0{,}0002 P_1^2 + 0{,}0004 P_2^2\text{ (MW)}$ olduğu iki üniteli bir sistemde maliyet fonksiyonları $F_1 = 0{,}005 P_1^2 + 7 P_1$ ve $F_2 = 0{,}004 P_2^2 + 6 P_2\text{ (TL/h)}$ olarak verilmiştir. Sistem marjinal maliyeti **$\lambda = 9{,}5\text{ TL/MWh}$** iken her ünitenin üretimini ($P_1, P_2$), iletim kaybını ($P_L$), net yük talebini ($P_D$) ve ceza faktörlerini ($PF_1, PF_2$) hesaplayınız.

##### Basit Çözüm

* $P_i = \dfrac{\lambda - b_i}{2(a_i + B_{ii}\lambda)}$:
  * $P_1 = \dfrac{9{,}5 - 7}{2(0{,}005 + 0{,}0002\times 9{,}5)} = \mathbf{181{,}16\text{ MW}}$
  * $P_2 = \dfrac{9{,}5 - 6}{2(0{,}004 + 0{,}0004\times 9{,}5)} = \mathbf{224{,}36\text{ MW}}$
* **Kayıp ve Yük:** $P_L = \mathbf{26{,}70\text{ MW}}$, $P_D = P_1 + P_2 - P_L = \mathbf{378{,}82\text{ MW}}$.
* **Ceza Faktörleri:** $PF_1 = \mathbf{1{,}0781}$, $PF_2 = \mathbf{1{,}2188}$.

##### Konu Anlatımlı Çözüm

**Adım 1 — Kayıplı Koordinasyon Denklemi**
İletim kayıpları ($P_L$) dahil edildiğinde güç dengesi $P_1 + P_2 - P_L = P_D$ olur. Lagrange fonksiyonu $\mathcal{L} = \sum F_i + \lambda(P_D + P_L - \sum P_i)$ türetildiğinde:
$$\frac{dF_i}{dP_i} + \lambda \frac{\partial P_L}{\partial P_i} = \lambda \implies \underbrace{(2a_i P_i + b_i)}_{IC_i} \cdot \underbrace{\frac{1}{1 - \partial P_L / \partial P_i}}_{PF_i} = \lambda$$
Burada **$PF_i$ (Ceza Faktörü)**, ilgili santralin ürettiği ekstra 1 MW'ın iletim kaybından dolayı ne kadar "pahalılaştığını" gösterir.

**Adım 2 — Ünite Güçlerinin Bulunması**
$P_L = B_{11}P_1^2 + B_{22}P_2^2$ olduğundan $\partial P_L / \partial P_i = 2 B_{ii} P_i$ olur. Koordinasyon denkleminde yerine konursa:
$$2a_i P_i + b_i + 2 B_{ii} \lambda P_i = \lambda \implies P_i = \frac{\lambda - b_i}{2(a_i + B_{ii}\lambda)}$$
* **Ünite 1:** $P_1 = \frac{2{,}5}{2(0{,}005 + 0{,}0019)} = \frac{2{,}5}{0{,}0138} = \mathbf{181{,}16\text{ MW}}$.
* **Ünite 2:** $P_2 = \frac{3{,}5}{2(0{,}004 + 0{,}0038)} = \frac{3{,}5}{0{,}0156} = \mathbf{224{,}36\text{ MW}}$.

**Adım 3 — Kayıp, Net Talep ve Ceza Faktörü Doğrulaması**
* $P_L = 0{,}0002(181{,}16)^2 + 0{,}0004(224{,}36)^2 = 6{,}56 + 20{,}13 = \mathbf{26{,}70\text{ MW}}$.
* $P_D = 181{,}16 + 224{,}36 - 26{,}70 = \mathbf{378{,}82\text{ MW}}$.
* $\partial P_L/\partial P_1 = 0{,}0725 \implies PF_1 = \frac{1}{1 - 0{,}0725} = \mathbf{1{,}0781}$ → $IC_1 \cdot PF_1 = 8{,}8116 \times 1{,}0781 = \mathbf{9{,}50\text{ TL/MWh}}$ ✓
* $\partial P_L/\partial P_2 = 0{,}1795 \implies PF_2 = \frac{1}{1 - 0{,}1795} = \mathbf{1{,}2188}$ → $IC_2 \cdot PF_2 = 7{,}7949 \times 1{,}2188 = \mathbf{9{,}50\text{ TL/MWh}}$ ✓

> ⚠️ **Kritik Tuzak:** Kayıpsız sistemde eşitlenen şey **$IC_i$** iken, kayıplı sistemde eşitlenen şey **$IC_i \cdot PF_i$** çarpımıdır! Ünite 2 daha düşük yakıt maliyetine sahip olmasına rağmen kayıp katsayısı $B_{22}$ büyük olduğu için daha fazla "cezalandırılır" ($PF_2 > PF_1$).

<!-- TOPIC_DIVIDER: 4 | 💰 | YATIRIM EKONOMİSİ | Bölüm 4 • GÖS, İskonto Oranı, NBD (NPV), İVO (IRR) ve Ekonomik Ömür -->

## Bölüm 4: Enerji Yatırımlarının Ekonomik Analizi (Geri Ödeme Süresi, İskonto Oranı, NBD, İVO ve Ekonomik Ömür)

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Sözel banko:** Yatırım projelerini değerlendirirken hangi temel kriterler/parametreler dikkate alınır? Aynı GÖS'e (veya farklı GÖS'e) sahip iki projede **neden erken nakit girişi olan** seçilir?
> * **Sayısal banko:** Yıllık tasarruf, hurda değeri, ekonomik ömür $n$ ve iskonto oranı $i$ verilip **"Bugünkü değer (BD/NBD) yöntemine göre yatırım yapılır mı?"** sorusu ve **basit geri ödeme süresi (GÖS)** hesabı.
>
> **Temel Formül Kutusu:**
> * **Basit Geri Ödeme Süresi (GÖS):** $\text{GÖS} = \dfrac{I_0}{\text{Yıllık Net Kazanç}}$ *(net kazanç = tasarruf − yıllık işletme/bakım)*
> * **Bugünkü Değer (BD) ve Net Bugünkü Değer (NBD):**
> $$\text{BD} = A \cdot \frac{(1+i)^n - 1}{(1+i)^n \cdot i} + H \cdot \frac{1}{(1+i)^n}, \qquad \text{NBD} = \text{BD} - I_0$$
> * **Karar Kuralı:** $\text{NBD} > 0$ ($\text{BD} > I_0$) ise **KABUL** · $\text{NBD} < 0$ ise **RET**.
> * **İç Verim Oranı (İVO — Doğrusal Enterpolasyon):**
> $$\text{İVO} = r_1 + \frac{\text{NBD}_1}{\text{NBD}_1 - \text{NBD}_2}\,(r_2 - r_1)$$
> * **Yıllık Eşdeğer Maliyet (Ekonomik Ömür):** $\text{YEM}_1 = I_0 \cdot \dfrac{r(1+r)^n}{(1+r)^n - 1}$, $\text{YENM}_n = \text{YEM}_1 + B_n$

---

#### Soru 4.1: Yatırım Projelerini Değerlendirirken Dikkate Alınan Temel Kriterler

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Bir enerji verimliliği yatırım projesinin ekonomik açıdan değerlendirilmesi için gerekli olan **temel parametreleri ve kriterleri** yazınız.

##### Basit Çözüm

1. **Yatırım tutarı** ($I_0$)
2. **Ekonomik ömür** ($n$)
3. **Hurda değeri** ($H$ — ömür sonu değeri)
4. **İskonto oranı / faiz oranı** ($i$ veya $r$)
5. **Paranın zaman değeri** *(ve yıllık net nakit kazancı / işletme-bakım giderleri)*

##### Konu Anlatımlı Çözüm

**Neden Bu Beş Parametre Birlikte Değerlendirilir?**
Enerji tasarrufu yatırımları tek bir bugünkü gider ($I_0$) karşılığında yıllar boyunca gelir/tasarruf üretir. Doğru karar vermek için:
1. **Yatırım Tutarı ($I_0$):** Satın alma, nakliye, montaj ve devreye alma dahil $t = 0$ anındaki toplam nakit çıkışı.
2. **Ekonomik Ömür ($n$):** Ekipmanın teknik/ekonomik olarak verimli hizmet verdiği yıl sayısı.
3. **Hurda Değeri ($H$):** $n$. yıl sonunda ekipmanın satışı/elden çıkarılmasıyla dönen net değer ($t = n$ nakit girişi).
4. **İskonto Oranı ($i$):** Sermaye maliyeti, kredi faizi veya alternatif yatırım getiri oranı; gelecekteki nakitleri bugüne indirgemekte kullanılır.
5. **Paranın Zaman Değeri:** Bugünkü $1\text{ TL}$, faiz/enflasyon/fırsat maliyeti nedeniyle $5$ yıl sonraki $1\text{ TL}$'den daha değerlidir.

* **Üç Proje Sınıfı (Ek Sözel Not):**
  * *Basit işletme önlemleri:* Sıfır/çok düşük maliyet, çok kısa GÖS (kaçak onarımı, yalıtım, bakım).
  * *Proses iyileştirme projeleri:* GÖS genelde **1–3 yıl** (ısı eşanjörü, kompanzasyon, yüksek verimli motor, VSD, LED).
  * *Büyük ikame projeleri:* GÖS **> 3 yıl** (yeni kazan, kojenerasyon tesisi).

> ⚠️ **Kritik Tuzak:** Sınavda *"hangi kriterler önemli?"* sorusuna yalnızca *"kârlı olması, ucuz olması"* gibi genel ifadeler yazma; mutlaka **yatırım tutarı, ekonomik ömür, hurda değeri, iskonto oranı ve paranın zaman değeri** terimlerini açıkça sırala.

---

#### Soru 4.2: Basit Geri Ödeme Süresi (GÖS) Hesabı

> **Sınav Etiketi:** 🎯 Derste Çözülen

Bir enerji verimliliği projesi için satın alma ve montaj maliyeti **$600.000\text{ TL}$**, yıllık işletme ve bakım maliyeti **$50.000\text{ TL}$**'dir. Proje sayesinde yıllık **$200.000\text{ TL}$** enerji giderinden tasarruf edilmektedir. Yatırımın **basit geri ödeme süresi** kaç yıldır?

##### Basit Çözüm

$$\text{Yıllık Net Kazanç} = 200.000 - 50.000 = 150.000\text{ TL/yıl}$$
$$\text{GÖS} = \frac{600.000}{150.000} = \mathbf{4\text{ yıl}}$$

##### Konu Anlatımlı Çözüm

**Adım 1 — Başa Baş (Geri Ödeme) Denklemi**
$x$. yılın sonunda kümülatif toplam maliyet ile kümülatif toplam tasarrufun eşitlendiği an geri ödeme süresidir:
$$600.000 + 50.000\,x = 200.000\,x$$
$$600.000 = (200.000 - 50.000)\,x = 150.000\,x \implies x = \mathbf{4\text{ yıl}}$$

**Adım 2 — Yöntemin Sınırı**
Basit GÖS hızlı bir ön eleme aracıdır ancak **paranın zaman değerini** ve **geri ödemeden sonraki yıllarda elde edilen nakit akışlarını** (ve hurda değerini) hesaba katmaz. Büyük yatırımlar mutlaka NBD/İVO ile doğrulanmalıdır.

> ⚠️ **Kritik Tuzak:** Yıllık işletme ve bakım maliyetini ($50.000\text{ TL}$) tasarruftan **düşmeden** doğrudan $600.000 / 200.000 = 3\text{ yıl}$ bulmak klasik sınav tuzağıdır! Her zaman **net yıllık nakit kazancı** ile böl.

---

#### Soru 4.3: Eşit Ömürlü A ve B Projelerinde GÖS ve Faiz Oranı Çelişkisi

> **Sınav Etiketi:** 🎯 Derste Çözülen

Ekonomik ömürleri aynı (**6 yıl**) olan A ve B projelerinin yıllık nakit akımları aşağıdadır. Geri ödeme sürelerini karşılaştırarak **hangi projenin tercih edilmesi gerektiğini** açıklayınız.

| Yıl | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **A Projesi** | $-300$ | $15$ | $30$ | $105$ | $150$ | $30$ | $225$ |
| **B Projesi** | $-300$ | $150$ | $75$ | $40$ | $25$ | $10$ | $255$ |

##### Basit Çözüm

* **A Projesi GÖS:** $15 + 30 + 105 + 150 = 300 \implies \mathbf{4\text{ yıl}}$.
* **B Projesi GÖS:** $150 + 75 + 40 + 25 + 10 = 300 \implies \mathbf{5\text{ yıl}}$.
* **Karar:** **B Projesi** tercih edilmelidir; çünkü **faiz oranı / paranın zaman değeri** nedeniyle erken yıllarda daha yüksek nakit girişi ($150 > 15$) sağlayan projenin bugünkü değeri (NBD) daha büyüktür.

##### Konu Anlatımlı Çözüm

**Adım 1 — Neden GÖS Tek Başına Yanıltır?**
Her iki projede de:
* İlk yatırım aynıdır: $-300$.
* 6 yıl sonundaki nominal toplam nakit girişi aynıdır:
  * A: $15 + 30 + 105 + 150 + 30 + 225 = 555$
  * B: $150 + 75 + 40 + 25 + 10 + 255 = 555$
* Basit GÖS bakımından A projesi $4$. yılda, B projesi ise $5$. yılda sıfır noktasına ulaşır; sadece GÖS'e bakan biri yanlışlıkla **A**'yı seçebilir.

**Adım 2 — Paranın Zaman Değeri Testi (Örnek: %10 İskonto Oranı)**
İskonto faktörü $1/(1+i)^t$ erken yıllarda büyük, geç yıllarda küçüktür:
* **B Projesi**, $1$. yılda **$150$** (toplam yatırımın yarısını!) geri kazandığı için bu para hemen yeniden yatırım/faiz getirisine dönüşür.
* **A Projesi** ise ilk yıl yalnızca **$15$** döndürür; büyük getiriyi $3$–$4$. yıllara bırakır.
* Ayrıca $6$. yılda B'nin nakit girişi ($255$), A'nın ($225$) üstündedir.

Dolayısıyla pozitif her faiz oranında **B Projesi'nin bugünkü değeri A'dan büyüktür** ve **B tercih edilir**.

> ⚠️ **Kritik Tuzak:** *"GÖS'ü kısa olan proje her zaman daha iyidir"* ifadesi **yanlıştır!** Sınavda *"Bunda neden B'yi tercih ediyoruz?"* sorusunun anahtar cevabı iki kelimedir: **faiz oranı (paranın zaman değeri)**.

---

#### Soru 4.4: Bugünkü Değer (NBD) Yöntemiyle Proje Kabul Kararı

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Bir ofis/işletme ekipmanı için yatırım tutarı **$1.500\text{ TL}$**, yıllık sağlanan tasarruf (nakit akımı) **$400\text{ TL/yıl}$**, ekonomik ömür sonundaki hurda değeri **$500\text{ TL}$**, ekonomik ömür **$8\text{ yıl}$** ve iskonto oranı **%15** ($i = 0{,}15$) olarak verilmiştir. **Net Bugünkü Değer (NBD) yöntemine göre** bu proje kabul edilir mi?

##### Basit Çözüm

$$\text{BD} = 400 \cdot \frac{(1{,}15)^8 - 1}{(1{,}15)^8 \cdot 0{,}15} + 500 \cdot \frac{1}{(1{,}15)^8} = 400(4{,}4873) + 500(0{,}3269) = \mathbf{1.958\text{ TL}}$$
$$\text{NBD} = 1.958 - 1.500 = \mathbf{+458\text{ TL}} > 0 \implies \textbf{PROJE KABUL EDİLİR.}$$

##### Konu Anlatımlı Çözüm

**Adım 1 — Nakit Akışı Çizelgesi**
* $t = 0$: $-1.500\text{ TL}$ (ilk yatırım)
* $t = 1, 2, \dots, 8$: her yıl $+400\text{ TL}$ (düzenli yıllık tasarruf — *anüite*)
* $t = 8$: ek $+500\text{ TL}$ (tek seferlik hurda değeri)

**Adım 2 — İki Ayrı İndirgeme Faktörünün Hesabı**
1. **Düzenli yıllık tasarrufların bugünkü değeri (Anüite faktörü):**
   $$(1 + 0{,}15)^8 = 3{,}0590$$
   $$\text{BD}_{\text{tasarruf}} = 400 \cdot \frac{3{,}0590 - 1}{3{,}0590 \times 0{,}15} = 400 \times 4{,}4873 = 1.794{,}9\text{ TL}$$
2. **Hurda değerinin bugünkü değeri (Tek ödeme faktörü):**
   $$\text{BD}_{\text{hurda}} = 500 \cdot \frac{1}{3{,}0590} = 500 \times 0{,}3269 = 163{,}5\text{ TL}$$

**Adım 3 — Karar**
$$\text{BD}_{\text{toplam}} = 1.794{,}9 + 163{,}5 = \mathbf{1.958{,}4\text{ TL}} \approx 1.958\text{ TL}$$
$$\text{NBD} = \text{BD}_{\text{toplam}} - I_0 = 1.958{,}4 - 1.500 = \mathbf{+458{,}4\text{ TL}} > 0$$
Nakit girişlerinin bugünkü değeri ilk yatırım maliyetinden büyük olduğu için **proje kabul edilir**.

> ⚠️ **Kritik Tuzak:** Hurda değerini ($500\text{ TL}$) de anüite formülüne sokma veya iskonto etmeden doğrudan ekleme! Hurda sadece **$t = n$ (8. yıl sonunda) tek bir kez** alınır, bu yüzden $\frac{1}{(1+i)^n}$ ile çarpılır.

---

#### Soru 4.5: Bugünkü Değer (NBD) Yöntemiyle Proje Ret Kararı

> **Sınav Etiketi:** 🎯 Derste Çözülen

Bir yatırım projesinin ilk yatırım tutarı **$5.000.000\text{ TL}$**, yıllık nakit kazancı **$500.000\text{ TL}$**, ekonomik ömür sonu hurda değeri **$1.000.000\text{ TL}$**, ekonomik ömrü **$10\text{ yıl}$** ve iskonto oranı **%12** ($i = 0{,}12$) olarak verilmiştir. **Bugünkü değer yöntemine göre** bu projeye yatırım yapılır mı? Açıklayınız.

##### Basit Çözüm

$$\text{BD} = 500.000 \cdot \frac{(1{,}12)^{10} - 1}{(1{,}12)^{10} \cdot 0{,}12} + 1.000.000 \cdot \frac{1}{(1{,}12)^{10}} = \mathbf{3.147.084{,}75\text{ TL}}$$
$$\text{BD}\ (3.147.085) < I_0\ (5.000.000) \implies \textbf{YATIRIM YAPILMAZ (RET).}$$

##### Konu Anlatımlı Çözüm

**Adım 1 — Nominal Toplam Tuzağı**
İskonto oranını görmezden gelen biri $10 \times 500.000 + 1.000.000 = 6.000.000\text{ TL} > 5.000.000\text{ TL}$ diyerek projeyi **"kârlı"** sanabilir! İşte paranın zaman değeri bu yüzden belirleyicidir.

**Adım 2 — İndirgenmiş Hesap**
* $(1{,}12)^{10} = 3{,}10585$
* **Anüite faktörü:** $\dfrac{3{,}10585 - 1}{3{,}10585 \times 0{,}12} = 5{,}65022$
  $$\text{BD}_{\text{kazanç}} = 500.000 \times 5{,}65022 = 2.825.111{,}50\text{ TL}$$
* **Hurda faktörü:** $\dfrac{1}{3{,}10585} = 0{,}32197$
  $$\text{BD}_{\text{hurda}} = 1.000.000 \times 0{,}32197 = 321.973{,}25\text{ TL}$$
* **Toplam BD ve NBD:**
  $$\text{BD} = 2.825.111{,}50 + 321.973{,}25 = \mathbf{3.147.084{,}75\text{ TL}}$$
  $$\text{NBD} = 3.147.084{,}75 - 5.000.000 = \mathbf{-1.852.915{,}25\text{ TL}} < 0$$

**Karar:** %12 iskonto oranıyla projenin ürettiği bugünkü değer yatırım tutarının yaklaşık **$1{,}85$ milyon TL altındadır**; bu nedenle **yatırım yapılmaz**.

> ⚠️ **Kritik Tuzak:** Sınavda *"10×500.000 + 1.000.000 = 6.000.000 > 5.000.000"* şeklinde nominal kıyas yaparsan soru tamamen sıfır puan alır. Karar her zaman **bugüne indirgenmiş değerlerle** verilir.

---

#### Soru 4.6: İç Verim Oranı (İVO) Enterpolasyonu ve Ekonomik Ömür Hesabı

> **Sınav Etiketi:** 🎯 Derste Çözülen

**(a) İç Verim Oranı (İVO/IRR):** $t = 0$'da $-1.500.000\text{ TL}$ yatırım yapılan bir projede $t = 1\text{–}8$. yıllarda net $+450.000\text{ TL/yıl}$ ve $t = 9$. yılda hurda dahil $+850.000\text{ TL}$ nakit girişi vardır. $r_1 = \%25$ için $\text{NBD}_1 = +112.095{,}2\text{ TL}$ ve $r_2 = \%35$ için $\text{NBD}_2 = -273.754{,}6\text{ TL}$ bulunduğuna göre **İVO** değerini hesaplayınız.
**(b) Ekonomik Ömür:** Yatırım tutarı $5.000\text{ Milyon TL}$, faiz oranı $r = \%10$ olan bir ekipmanın bakım masrafı $1$. yılda $0$, her takip eden yılda $+200\text{ Milyon TL}$ artmaktadır ($B_n = (n-1)\cdot 200\text{ Milyon TL}$). Yıllık eşdeğer toplam maliyete göre **ekonomik ömür kaç yıldır?**

##### Basit Çözüm

* **(a) İVO (Doğrusal Enterpolasyon):**
  $$\text{İVO} = 25 + \frac{112.095{,}2}{112.095{,}2 - (-273.754{,}6)} \times (35 - 25) = \mathbf{\%27{,}91} \approx \%28$$
* **(b) Ekonomik Ömür ($r = \%10$):**
  $$\text{YENM}_n = 5.000 \cdot \frac{0{,}1(1{,}1)^n}{(1{,}1)^n - 1} + (n - 1)\cdot 200$$
  Minimum değer **$n = 5$. yılda** oluşur: $\text{YENM}_5 = 1.318{,}99 + 800 = \mathbf{2.118{,}99\text{ Milyon TL}} \implies \mathbf{n_{\text{eko}} = 5\text{ yıl}}$.

##### Konu Anlatımlı Çözüm

**(a) İVO'nun Anlamı ve Enterpolasyon**
**İç Verim Oranı (İVO)**, projenin $\text{NBD}$ değerini **tam sıfır yapan** iskonto oranıdır:
* İskonto oranı arttıkça gelecekteki nakitler küçüldüğü için $\text{NBD}$ düşer.
* $r_1 = \%25$'te pozitif ($+112.095{,}2$), $r_2 = \%35$'te negatif ($-273.754{,}6$) çıktığından kök bu iki oran arasındadır.
* **Doğrusal enterpolasyon:**
  $$\text{İVO} = 25 + \frac{112.095{,}2}{385.849{,}8} \times 10 = 25 + 2{,}905 = \mathbf{\%27{,}91}$$
  *(Sermaye maliyeti %27,9'dan küçükse proje kabul edilir; büyükse reddedilir.)*

**(b) Ekonomik Ömür Tablosu (Milyon TL)**

| Yıl ($n$) | Yıllık Eşdeğer Yatırım ($\text{YEM}_1$) | Yıllık Bakım ($B_n$) | Toplam ($\text{YENM}_n$) |
| :---: | :---: | :---: | :---: |
| $1$ | $5.500{,}00$ | $0$ | $5.500{,}00$ |
| $2$ | $2.880{,}95$ | $200$ | $3.080{,}95$ |
| $3$ | $2.010{,}57$ | $400$ | $2.410{,}57$ |
| $4$ | $1.577{,}35$ | $600$ | $2.177{,}35$ |
| **$5$** | **$1.318{,}99$** | **$800$** | **$2.118{,}99$ ← Minimum!** |
| $6$ | $1.148{,}04$ | $1.000$ | $2.148{,}04$ |
| $7$ | $1.027{,}03$ | $1.200$ | $2.227{,}03$ |
| $8$ | $937{,}22$ | $1.400$ | $2.337{,}22$ |

Ekipmanı erken yenilemek ilk yatırım payını ($\text{YEM}_1$) yüksek tutar; çok uzun tutmak ise bakım giderini ($B_n$) şişirir. Toplam eğrinin **en düşük noktasını** veren **$5$. yıl** ekonomik ömürdür.

> ⚠️ **Kritik Tuzak:** Hesap tablosu programlarındaki hazır `NPV(r, aralık)` işlevi **$t = 0$'daki ilk yatırımı da $(1+r)$'ye böldüğü için** manuel $\text{NBD}$ sonucundan farklı çıkar! Elle veya sınavda çözüm yaparken $t = 0$ yatırımı **hiçbir zaman iskonto edilmez**.

<!-- TOPIC_DIVIDER: 5 | ⚙️ | ELEKTRİK MOTORLARINDA VERİMLİLİK | Bölüm 5 • IE1–IE5 Sınıfları, Yüklenme Oranı, Motor Değişim Tasarrufu ve GÖS -->

## Bölüm 5: Elektrik Motorlarında Verimlilik (IE1–IE5 Sınıfları, Yüklenme Oranı, Motor Değişim Tasarrufu ve Geri Ödeme Hesabı)

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Banko sayısal soru:** Bir veya birden fazla asenkron motorun (IE2→IE3/IE4 veya EFF3→EFF2/EFF1) verim, güç, yük faktörü ($LF$), yıllık çalışma saati ($h$), birim elektrik fiyatı ($f_e$) ve motor fiyatı verilip **yıllık enerji tasarrufu ($\Delta E$), maliyet tasarrufu ($\Delta M$) ve geri ödeme süresi (GÖS)** istenir.
> * **Sözel:** Motorlar niçin büyük seçilir? Motor kayıp dağılımı (%) nasıldır? IE/EFF sınıf eşdeğerlikleri nelerdir?
>
> **Temel Formül Kutusu:**
> * **Yıllık Enerji Tasarrufu:**
> $$\Delta E = P_{\text{mil}} \cdot LF \cdot h \cdot \left(\frac{1}{\eta_{\text{eski}}} - \frac{1}{\eta_{\text{yeni}}}\right) \quad [\text{kWh/yıl}]$$
> * **Yıllık Maliyet Tasarrufu:** $\Delta M = \Delta E \cdot f_e \quad [\text{TL/yıl}]$
> * **Geri Ödeme Süresi (GÖS):**
>   * *Mevcut motor hurdaya ayrılıyorsa (tam yenileme):* $\text{GÖS} = \dfrac{M_{\text{yeni}}}{\Delta M}$
>   * *İki yeni motor alternatifi kıyaslanıyorsa (artımsal fark):* $\text{GÖS}_{\text{fark}} = \dfrac{M_1 - M_2}{\Delta M}$
> * *(Birden fazla özdeş motor varsa $\Delta E$, $\Delta M$ ve $M$ değerleri **adet** sayısıyla çarpılır!)*

| Yeni Sınıf (IEC 60034-30-1) | Eski CEMEP Karşılığı | Tanım | Örnek 50 Hz 4 Kutup Verim (11 / 55 / 75 kW) |
| :---: | :---: | :--- | :---: |
| **IE1** | EFF2 | Standart verimli | `%87,6` / `%92,1` / `%92,7` |
| **IE2** | EFF1 | Yüksek verimli | `%89,8` / `%93,5` / `%94,0` |
| **IE3** | — | Premium verimli | `%91,4` / `%94,6` / `%95,0` |
| **IE4** | — | Super-Premium verimli | `%93,3` / `%95,7` / `%96,0` |
| **IE5** | — | Ultra-Premium verimli *(genelde senkron/PM)* | IE4'e göre ~%20 daha az kayıp |

---

#### Soru 5.1: Çoklu Asenkron Motor Değişimi — Enerji, Maliyet ve GÖS (30 Puan)

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Demir-çelik sektöründeki bir işletmede mevcut olarak **200 adet $50\text{ kW}$** ($\eta_1 = 0{,}84$) ve **300 adet $100\text{ kW}$** ($\eta_2 = 0{,}88$) asenkron motor bulunmaktadır. Yeni yüksek verimli motorların verimleri $\eta_1' = 0{,}93$ (**$96.000\text{ TL/ad}$**) ve $\eta_2' = 0{,}96$ (**$150.000\text{ TL/ad}$**) şeklindedir. İşletmenin yük faktörü **$LF = 0{,}8$**, yıllık çalışma süresi **$5.200\text{ saat/yıl}$** ve birim elektrik fiyatı **$3{,}6\text{ TL/kWh}$** olduğuna göre: **(a)** Yıllık enerji tasarrufunu, **(b)** Yıllık enerji maliyeti tasarrufunu, **(c)** Yatırımın geri ödeme süresini hesaplayınız.

##### Basit Çözüm

* **(a) Yıllık Enerji Tasarrufu:**
  * 50 kW (200 ad): $200 \times 50 \times 0{,}8 \times 5.200 \left(\frac{1}{0{,}84} - \frac{1}{0{,}93}\right) = \mathbf{4.792{,}63\text{ MWh/yıl}}$
  * 100 kW (300 ad): $300 \times 100 \times 0{,}8 \times 5.200 \left(\frac{1}{0{,}88} - \frac{1}{0{,}96}\right) = \mathbf{11.818{,}18\text{ MWh/yıl}}$
  * **Toplam:** $\mathbf{16.610{,}81\text{ MWh/yıl}}$
* **(b) Yıllık Maliyet Tasarrufu:** $16.610.808{,}5 \times 3{,}6 = \mathbf{59.798.910{,}8\text{ TL/yıl}}$.
* **(c) GÖS:** $\dfrac{200(96.000) + 300(150.000)}{59.798.910{,}8} = \dfrac{64.200.000}{59.798.910{,}8} = \mathbf{1{,}0736\text{ yıl } (\approx 12{,}9\text{ ay})}$.

##### Konu Anlatımlı Çözüm

**Adım 1 — Neden $\left(\frac{1}{\eta_{\text{eski}}} - \frac{1}{\eta_{\text{yeni}}}\right)$ Kullanılır?**
Motorun etiket gücü ($P_{\text{mil}}$) **çıkış mekanik gücüdür**. Şebekeden çekilen elektriksel giriş gücü $P_{\text{giriş}} = \dfrac{P_{\text{mil}} \cdot LF}{\eta}$ olur. Bu yüzden iki motor arasındaki giriş gücü farkı $(\eta_{\text{yeni}} - \eta_{\text{eski}})$ değil, **ters verim farkı** $\left(\frac{1}{\eta_{\text{eski}}} - \frac{1}{\eta_{\text{yeni}}}\right)$ ile bulunur.

**Adım 2 — Her Grup İçin Ayrı Tasarruf**
* **50 kW Grubu (200 adet):**
  * 1 motor: $50 \times 0{,}8 \times 5.200 \times (1{,}19048 - 1{,}07527) = 208.000 \times 0{,}11521 = 23.963{,}13\text{ kWh/yıl}$.
  * 200 motor: $200 \times 23.963{,}13 = 4.792.626{,}7\text{ kWh} = \mathbf{4.792{,}63\text{ MWh/yıl}}$ *(maliyet: $17.253.456\text{ TL/yıl}$)*.
* **100 kW Grubu (300 adet):**
  * 1 motor: $100 \times 0{,}8 \times 5.200 \times (1{,}13636 - 1{,}04167) = 416.000 \times 0{,}09470 = 39.393{,}94\text{ kWh/yıl}$.
  * 300 motor: $300 \times 39.393{,}94 = 11.818.181{,}8\text{ kWh} = \mathbf{11.818{,}18\text{ MWh/yıl}}$ *(maliyet: $42.545.455\text{ TL/yıl}$)*.

**Adım 3 — Yatırım Maliyeti ve Ayrı/Toplam GÖS**
* Toplam yatırım: $19.200.000 + 45.000.000 = \mathbf{64.200.000\text{ TL}}$.
* **Toplam GÖS:** $64.200.000 / 59.798.910{,}8 = \mathbf{1{,}0736\text{ yıl } (\approx 12{,}9\text{ ay})}$.
* *Bilgi için ayrı ayrı GÖS:* 50 kW grubu **$1{,}113\text{ yıl}$**, 100 kW grubu **$1{,}058\text{ yıl}$**.

> ⚠️ **Kritik Tuzak:** Enerji tasarrufu formülünde $\left(\frac{1}{\eta_{\text{eski}}} - \frac{1}{\eta_{\text{yeni}}}\right)$ yerine doğrudan $(\eta_{\text{yeni}} - \eta_{\text{eski}})$ yazmak ve MWh→kWh çevriminde $10^3$ çarpanını unutmak en yaygın iki hatadır!

---

#### Soru 5.2: IE2 Motorun IE3 veya IE4 İle Değiştirilmesi (Karar Analizi)

> **Sınav Etiketi:** 🎯 Derste Çözülen

Tabloda özellikleri verilen mevcut **IE2** motoru hurdaya ayrılarak yerine yeni bir **IE3** veya **IE4** motor alınacaktır. Elektrik birim maliyeti **$4{,}5\text{ TL/kWh}$** olduğuna göre yıllık enerji/maliyet tasarruflarını, geri ödeme sürelerini hesaplayıp **hangisini almanın daha mantıklı** olduğunu belirleyiniz.

| Motor | Güç (kW) | Verim (%) | Fiyat (TL) | LF (%) | Çalışma (sa/yıl) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| IE2 (mevcut) | $15$ | $88$ | $7.500$ | $75$ | $5.000$ |
| IE3 | $15$ | $89{,}5$ | $10.000$ | $75$ | $5.000$ |
| IE4 | $15$ | $91$ | $15.000$ | $75$ | $5.000$ |

##### Basit Çözüm

* **IE2 → IE3:** $\Delta E = \mathbf{1.071{,}29\text{ kWh/yıl}}$ | $\Delta M = \mathbf{4.820{,}82\text{ TL/yıl}}$ | Tam maliyet GÖS $= 10.000 / 4.820{,}82 = \mathbf{2{,}07\text{ yıl}}$ *(fark $2.500$: $0{,}52$ yıl)*.
* **IE2 → IE4:** $\Delta E = \mathbf{2.107{,}27\text{ kWh/yıl}}$ | $\Delta M = \mathbf{9.482{,}70\text{ TL/yıl}}$ | Tam maliyet GÖS $= 15.000 / 9.482{,}70 = \mathbf{1{,}58\text{ yıl}}$ *(fark $7.500$: $0{,}79$ yıl)*.
* **Karar:** **IE4 motor** daha mantıklıdır ($1{,}58 < 2{,}07$ yıl; IE3'e göre ekstra $5.000\text{ TL}$ yatırım farkı **$1{,}07$ yılda** geri döner).

##### Konu Anlatımlı Çözüm

**Adım 1 — Ortak Mekanik Enerji Çarpımı**
$$P \cdot LF \cdot h = 15 \times 0{,}75 \times 5.000 = 56.250\text{ kWh/yıl}$$

**Adım 2 — İki Seçeneğin Hesabı**
* **IE3:** $\Delta E_3 = 56.250 \times \left(\frac{1}{0{,}88} - \frac{1}{0{,}895}\right) = 56.250 \times 0{,}019045 = \mathbf{1.071{,}29\text{ kWh/yıl}}$ → $\Delta M_3 = 1.071{,}29 \times 4{,}5 = \mathbf{4.820{,}82\text{ TL/yıl}}$.
* **IE4:** $\Delta E_4 = 56.250 \times \left(\frac{1}{0{,}88} - \frac{1}{0{,}91}\right) = 56.250 \times 0{,}037463 = \mathbf{2.107{,}27\text{ kWh/yıl}}$ → $\Delta M_4 = 2.107{,}27 \times 4{,}5 = \mathbf{9.482{,}70\text{ TL/yıl}}$.

**Adım 3 — Doğru Karar Testi (Tam Maliyet vs Artımsal Fark)**
Mevcut motor hurdaya ayrılacağı için şirket mutlaka yeni bir motor parası ödeyecektir:
* **Tam maliyet GÖS:** IE3 için **$2{,}07\text{ yıl}$**, IE4 için **$1{,}58\text{ yıl}$** → IE4 açık ara öndedir!
* **IE3 → IE4 artımsal kıyas:** Ekstra $15.000 - 10.000 = 5.000\text{ TL}$ ödeyerek yılda ekstra $9.482{,}70 - 4.820{,}82 = 4.661{,}89\text{ TL}$ kazanılır:
  $$\text{GÖS}_{\text{IE3}\to\text{IE4}} = \frac{5.000}{4.661{,}89} = \mathbf{1{,}07\text{ yıl}}$$
  Bir elektrik motoru $15\text{–}20\text{ yıl}$ çalıştığı için **$1{,}07\text{ yıl}$** mükemmel bir geri dönüştür; **IE4 seçilir**.

> ⚠️ **Kritik Tuzak:** Eski el yazısı defter kopyalarında IE4 fiyatı yanlışlıkla `5.000 TL` yazılmıştır; gerçek değer **`15.000 TL`**'dir. Ayrıca elektrik fiyatı yüksek ($4{,}5\text{ TL/kWh}$) ve çalışma saati uzun ($5.000\text{ sa/yıl}$) olduğunda yüksek verimli motor her zaman çok hızlı amorti eder.

---

#### Soru 5.3: EFF3 Motorun EFF2 veya EFF1 İle Değiştirilmesi (75 kW)

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Mevcut **EFF3** ($75\text{ kW}$, **%92**, $3.500\text{ TL}$) motoru yerine **EFF2** (**%93,6**, $4.500\text{ TL}$) veya **EFF1** (**%94,8**, $5.500\text{ TL}$) motor alınacaktır. $LF = \%75$, çalışma süresi **$6.000\text{ sa/yıl}$** ve elektrik fiyatı **$0{,}3\text{ TL/kWh}$** olduğuna göre yıllık enerji/maliyet tasarruflarını ve geri ödeme sürelerini (hem tam hem ilave maliyet bazlı) hesaplayınız.

##### Basit Çözüm

* **EFF3 → EFF2:** $\Delta E = \mathbf{6.270{,}9\text{ kWh/yıl}}$ | $\Delta M = \mathbf{1.881{,}27\text{ TL/yıl}}$ | Tam GÖS $= \mathbf{2{,}39\text{ yıl}}$ *(fark $1.000$: $\mathbf{0{,}53\text{ yıl}}$)*.
* **EFF3 → EFF1:** $\Delta E = \mathbf{10.835{,}17\text{ kWh/yıl}}$ | $\Delta M = \mathbf{3.250{,}55\text{ TL/yıl}}$ | Tam GÖS $= \mathbf{1{,}69\text{ yıl}}$ *(fark $2.000$: $\mathbf{0{,}62\text{ yıl}}$)*.
* **EFF2 → EFF1 (artımsal):** $\Delta E = \mathbf{4.564{,}26\text{ kWh/yıl}}$ | $\Delta M = \mathbf{1.369{,}28\text{ TL/yıl}}$ | Fark GÖS $= \dfrac{5.500 - 4.500}{1.369{,}28} = \mathbf{0{,}73\text{ yıl}}$.

##### Konu Anlatımlı Çözüm

**Adım 1 — Ortak Mekanik Enerji**
$$P \cdot LF \cdot h = 75 \times 0{,}75 \times 6.000 = 337.500\text{ kWh/yıl}$$

**Adım 2 — Üç İkili Kıyaslama**
1. **EFF3 → EFF2:** $\Delta E = 337.500\left(\frac{1}{0{,}92} - \frac{1}{0{,}936}\right) = \mathbf{6.270{,}9\text{ kWh/yıl}}$ → $\Delta M = 6.270{,}9 \times 0{,}3 = \mathbf{1.881{,}27\text{ TL/yıl}}$.
   * Tam maliyet: $4.500 / 1.881{,}27 = 2{,}39\text{ yıl } (28{,}7\text{ ay})$.
   * İlave (fark) maliyet: $(4.500 - 3.500) / 1.881{,}27 = 0{,}53\text{ yıl}$.
2. **EFF3 → EFF1:** $\Delta E = 337.500\left(\frac{1}{0{,}92} - \frac{1}{0{,}948}\right) = \mathbf{10.835{,}17\text{ kWh/yıl}}$ → $\Delta M = \mathbf{3.250{,}55\text{ TL/yıl}}$.
   * Tam maliyet: $5.500 / 3.250{,}55 = 1{,}69\text{ yıl } (20{,}3\text{ ay})$.
   * İlave (fark) maliyet: $(5.500 - 3.500) / 3.250{,}55 = 0{,}62\text{ yıl}$.
3. **EFF2 → EFF1 (iki yeni motor arası seçim):** $\Delta E = 337.500\left(\frac{1}{0{,}936} - \frac{1}{0{,}948}\right) = \mathbf{4.564{,}26\text{ kWh/yıl}}$ → Fark GÖS $= \frac{1.000}{1.369{,}28} = \mathbf{0{,}73\text{ yıl}}$.

**Sonuç:** Yeni bir motor alınırken EFF2 yerine **EFF1** tercih edilirse yalnızca **$1.000\text{ TL}$** ekstra fark **$8{,}8$ ayda** ($0{,}73\text{ yıl}$) amorti edilir!

> ⚠️ **Kritik Tuzak:** Sınavda *"ilave maliyetlerin geri ödeme süresi"* ifadesi geçerse **pay kısmına $(M_{\text{yeni}} - M_{\text{eski}})$** yazılır; *"mevcut motor hurdaya ayrılacaktır"* denirse **tam $M_{\text{yeni}}$** yazılır. Sorudaki bu cümleyi mutlaka çiz!

---

#### Soru 5.4: IE Sınıfları Uygulamalı Karşılaştırma (11 kW ve 55 kW)

> **Sınav Etiketi:** 🎯 Derste Çözülen

Birim elektrik fiyatı **$3{,}25\text{ TL/kWh}$** olarak alınan aşağıdaki iki uygulamada yıllık enerji/maliyet tasarruflarını ve geri ödeme sürelerini hesaplayınız:
1. **$11\text{ kW}$ (4 kutup):** $LF = 0{,}75$, $h = 3.000\text{ sa/yıl}$; IE2 ($\eta = 0{,}898$, mevcut) yerine IE4 ($\eta = 0{,}933$, $12.000\text{ TL}$) alınması.
2. **$55\text{ kW}$ (4 kutup):** $LF = 0{,}80$, $h = 2.500\text{ sa/yıl}$; IE1 ($\eta = 0{,}921$, mevcut) yerine IE3 ($\eta = 0{,}946$, $60.000\text{ TL}$) alınması.

##### Basit Çözüm

1. **11 kW (IE2 → IE4):** $\Delta E = \mathbf{1.033{,}92\text{ kWh/yıl}}$ | $\Delta M = \mathbf{3.360{,}23\text{ TL/yıl}}$ | $\text{GÖS} = \mathbf{3{,}57\text{ yıl } (42{,}85\text{ ay})}$.
2. **55 kW (IE1 → IE3):** $\Delta E = \mathbf{3.156{,}33\text{ kWh/yıl}}$ | $\Delta M = \mathbf{10.258{,}06\text{ TL/yıl}}$ | $\text{GÖS} = \mathbf{5{,}85\text{ yıl } (70{,}19\text{ ay})}$.

##### Konu Anlatımlı Çözüm

**1. Uygulama — 11 kW (4 kutup, IE2 → IE4)**
$$\Delta E = 11 \times 0{,}75 \times 3.000 \times \left(\frac{1}{0{,}898} - \frac{1}{0{,}933}\right) = 24.750 \times 0{,}041775 = \mathbf{1.033{,}92\text{ kWh/yıl}}$$
$$\Delta M = 1.033{,}92 \times 3{,}25 = \mathbf{3.360{,}23\text{ TL/yıl}}, \qquad \text{GÖS} = \frac{12.000}{3.360{,}23} = \mathbf{3{,}57\text{ yıl } (42{,}85\text{ ay})}$$

**2. Uygulama — 55 kW (4 kutup, IE1 → IE3)**
$$\Delta E = 55 \times 0{,}80 \times 2.500 \times \left(\frac{1}{0{,}921} - \frac{1}{0{,}946}\right) = 110.000 \times 0{,}028694 = \mathbf{3.156{,}33\text{ kWh/yıl}}$$
$$\Delta M = 3.156{,}33 \times 3{,}25 = \mathbf{10.258{,}06\text{ TL/yıl}}, \qquad \text{GÖS} = \frac{60.000}{10.258{,}06} = \mathbf{5{,}85\text{ yıl } (70{,}19\text{ ay})}$$

**Yorum:** Güç büyüdükçe verim farkı yüzdesi küçülür ($\Delta\eta$: $11\text{ kW}$'ta $3{,}5$ puan iken $55\text{ kW}$'ta $2{,}5$ puan) ancak çekilen toplam enerji çok büyük olduğu için yıllık TL tasarrufu üç kattan fazla olur. Çalışma saati $2.500$ yerine $6.000\text{ sa/yıl}$ (üç vardiya) olsaydı 55 kW'ın GÖS'ü **$2{,}4$ yıla** inerdi!

> ⚠️ **Kritik Tuzak:** Sınavda **ay** cinsinden istenirse yıl sonucunu $12$ ile çarpmayı unutma ($3{,}57 \times 12 = 42{,}85\text{ ay}$). Ondalık kısmı (`.57`) doğrudan `5 ay 7 gün` gibi okuma!

---

#### Soru 5.5: Motor Kayıp Dağılımı, Büyük Seçilme Nedenleri ve Yüklenme Oranı

> **Sınav Etiketi:** 📘 Ek Pekiştirme

**(a)** Bir asenkron motorun toplam ömür boyu maliyet dağılımı ve enerji kayıplarının bileşen dağılımı (%) nasıldır? **(b)** Sanayide motorlar niçin ihtiyacın üzerinde (büyük) seçilir; bu durumun olumsuz sonuçları nelerdir? **(c)** Yüklenme oranının ($LF$) motor verimine ve güç faktörüne etkisini açıklayınız.

##### Basit Çözüm

* **Motor Ömür Boyu Maliyet:** Enerji **%97**, Satın alma **%2**, Sarım/tamir **%1**.
* **Motor Kayıp Dağılımı:** Stator bakır **%34**, Rotor **%24**, Sac paketi demir **%18**, Genel **%14**, Rulman/fan/sürtünme **%10**.
* **Büyük Seçim:** *(+) Kapasite artışı, yedek azaltma, güvenlik payı, kritik proses sürekliliği.* *(−) Düşük yükte (~%50) düşük verim ve düşük $\cos\varphi$, yüksek satın alma/şalt maliyeti.*

##### Konu Anlatımlı Çözüm

**(a) Neden Küçük Verim Farkı Büyük Para Demektir?**
Bir endüstriyel motorun ömrü boyunca harcadığı paranın **%97'si elektrik faturasıdır** (satın alma sadece **%2**, bakım/sarım **%1**). Bu yüzden motoru %10–20 pahalı ama %2–3 verimli almak neredeyse her sürekli çalışan uygulamada kârlıdır. Kayıpların **%58'i bakır/sargı kaynaklıdır** (%34 stator bakır + %24 rotor); yüksek verimli motorlarda daha fazla bakır, daha kaliteli düşük kayıplı sac (%18) ve optimize fan/rulman (%10) kullanılır.

**(b) Motorlar Niçin Büyük Seçilir?**
* **Olumlu (Tercih) Nedenleri:** İleride yapılacak kapasite artırımları, yedek motor çeşidini azaltma, geçici yük piklerine karşı güvenlik payı ve kritik proseslerin devre dışı kalmamasını sağlama.
* **Olumsuz Sonuçları:** Çoğu sanayi motoru nominal gücünün **~%50'si** civarında çalışır; ilk yatırım, enerji değişim/demant maliyeti ve kullanılacak şalt malzemeleri (kontaktör, kablo, şalter) gereksiz büyür.

**(c) Yüklenme Oranının ($LF$) Etkisi**
* Asenkron motorlar en yüksek verim ve güç faktörüne genelde **%75–%100** yüklenme bandında ulaşır.
* Yüklenme **%40'ın altına** düştüğünde sabit demir ve sürtünme kayıpları görece büyüdüğünden hem **verim hem $\cos\varphi$ hızla düşer** (reaktif güç cezası riski artar). Bu nedenle ömrü dolan aşırı büyük motorların **yük eşleştirmesi** yapılarak bir alt uygun güce düşürülmesi önemli bir tasarruf önlemidir.

> ⚠️ **Kritik Tuzak:** Testlerde motor kayıplarındaki **en büyük pay** sorulduğunda cevap demir veya sürtünme değil, **Stator bakır kayıpları (%34)**'dır! Ömür boyu maliyette ise açık ara **enerji (%97)**'dir.

<!-- TOPIC_DIVIDER: 6 | 〰️ | GÜÇ KALİTESİ VE HARMONİKLER | Bölüm 6 • Güç Faktörü, Kompanzasyon, THD Hesabı, Aktif ve Pasif Filtreler -->

## Bölüm 6: Güç Kalitesi ve Harmonik Analizi (THD Hesabı, Aktif ve Pasif Filtreler, Güç Faktörü ve Kompanzasyon)

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Garanti klasik soru:** 3., 5., 7. harmonik akım bileşenleri verilip **Toplam Harmonik Bozulma (THD)** hesabı ve harmoniklerin şebekeye etkileri.
> * **Sözel banko:** **Güç faktörü ($PF$) nedir, $\cos\varphi$'den farkı nedir**, iyileştirme önlemleri nelerdir? **Güç kalitesi nedir**, hangi parametreler belirler, en çok hangi etken bozar?
> * **Kompanzasyon & rezonans:** $Q_c = P(\tan\varphi_1 - \tan\varphi_2)$ ve harmonik filtre reaktörlü rezonans sırası $n_0 = 1/\sqrt{p}$.
>
> **Temel Formül Kutusu:**
> * **Toplam Harmonik Bozulma (THD):** $\text{THD} = \dfrac{\sqrt{\sum_{k=2}^{\infty} C_k^2}}{C_1} = \dfrac{\sqrt{I_3^2 + I_5^2 + I_7^2 + \dots}}{I_1}$
> * **Bozulma Faktörü ($\mu$) ve Gerçek Güç Faktörü ($PF$):**
> $$\mu = \frac{1}{\sqrt{1 + \left(\dfrac{\text{THD}_{\%}}{100}\right)^2}}, \qquad PF = \frac{P}{S} = \mu \cdot \cos\varphi_1$$
> * **Harmonikli Görünür Güç:** $S^2 = P^2 + Q^2 + D^2$ *($D$: bozulma gücü, VA)*
> * **Kompanzasyon ve Rezonans:** $Q_c = P(\tan\varphi_1 - \tan\varphi_2)$, $n_0 = \sqrt{\dfrac{S_{scT}}{Q_c}}$, $n_0 = \dfrac{1}{\sqrt{p}}$ *($p = Z_L/Z_C$)*

![Harmonik Dalga Şekli ve Frekans Spektrumu — THD Analizi](images/eey_harmonik_thd.svg)

---

#### Soru 6.1: Güç Faktörü Nedir ve İyileştirme Önlemleri (15 Puan)

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Güç faktörü nedir? $\cos\varphi$ ile arasındaki farkı belirtiniz ve güç faktörünü istenilen seviyeye getirmek için alınabilecek **önlemleri** açıklayınız.

##### Basit Çözüm

* **Tanım:** Harmonikler dahil aktif gücün görünür güce oranıdır ($PF = P/S = \mu \cdot \cos\varphi_1$). Harmonik yoksa $\mu = 1$ olduğundan $PF = \cos\varphi_1$ olur.
* **Temel Önlemler:**
  1. Doğrusal olmayan yüklerde harmonik ölçümü yapıp **filtreli kompanzasyon** kurmak ve yük önüne giriş koruma reaktörü eklemek.
  2. Harmonikli sistemlerde **standart $400\text{ V}$ kondansatör kullanmamak** (yüksek gerilim dayanımlı / reaktörlü kondansatör seçmek).
  3. Yeni tesislerde baştan harmonik filtreli kompanzasyon ve kaliteli ekipman kullanmak.

##### Konu Anlatımlı Çözüm

**1. Güç Faktörü ($PF$) ile $\cos\varphi$ Arasındaki Kritik Fark**
* **$\cos\varphi_1$ (Yer Değiştirme Faktörü):** Yalnızca temel ($50\text{ Hz}$) gerilim ile temel akım arasındaki faz açısının kosinüsüdür.
* **$PF$ (Gerçek Güç Faktörü):** Tüm harmonikler dahil gerçek aktif gücün ($P$) toplam görünür güce ($S$) oranıdır: $PF = \mu \cdot \cos\varphi_1$.
* Sistemde doğrultucu, hız sürücüsü, UPS, elektronik balast gibi **doğrusal olmayan yükler** varsa $\text{THD}_I > 0$ olur; bu durumda $\mu < 1$ olacağı için $\cos\varphi_1 = 0{,}98$ olsa bile gerçek $PF$ çok daha düşük ($0{,}6\text{–}0{,}8$) çıkabilir!

**2. Güç Faktörünü İstenilen Seviyeye Getirme Önlemleri**
* Endüktif/kapasitif reaktif güç oranlarını yönetmelik sınırları (**endüktif %20, kapasitif %15**) içinde tutmak için otomatik kompanzasyon panosu kullanılır.
* Harmonik varsa klasik $400\text{ V}$ kondansatörler aşırı akım ve rezonans yüzünden şişer/patlar; bu yüzden **harmonik filtre reaktörlü (detuned)** kompanzasyon sistemi ve daha yüksek gerilim sınıfında kondansatör tercih edilir.
* Doğrusal olmayan yüklerin (ör. AC sürücü) girişine **hat/şok reaktörü** eklemek akım harmoniklerini kaynağında bastırır.

> ⚠️ **Kritik Tuzak:** Eski öğrenci notlarının bazılarında yanlışlıkla *"$400\text{ V}$ kondansatörler kullanılmalıdır"* yazmaktadır. Doğru ifade: **harmonikli şebekede standart $400\text{ V}$ kondansatör kullanılmamalıdır!**

---

#### Soru 6.2: Güç Kalitesi Nedir, Parametreleri ve Bozucu 6 Etken (15 Puan)

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Güç kalitesi nedir? Enerjinin kaliteli olduğunu söyleyebilmek için hangi **parametrelere** bakılmalıdır? Güç kalitesini etkileyen **6 temel sebebi** yüzdeleriyle sıralayınız.

##### Basit Çözüm

* **Tanım:** Gerilim, akım ve frekanstaki değişimlerin kullanıcının sisteminde arıza veya istenmeyen çalışmaya yol açmamasıdır.
* **4 Temel Parametre:** (1) Gerilim/akım darbeleri, (2) Değer değişiklikleri ve dalgalanmalar, (3) Fliker (kırpışma), (4) Harmonikler.
* **6 Bozucu Etken:** **Gerilim düşmesi (%30 — en çok etkileyen)**, Harmonik (%18), Gerilim dengesizliği (%18), Gerilim yükselmesi (%13), Gerilim kesintileri (%13), Geçici olaylar (%9).

##### Konu Anlatımlı Çözüm

**1. Kaliteli Enerjinin Anlamı**
Şebekenin ideal sinüsoidal formda ($50\text{ Hz}$ sabit frekans, sabit etkin gerilim, dengeli üç faz ve harmoniksiz dalga şekli) kesintisiz sunulmasıdır. Gerçek şebekede sapmalar oluştuğunda hassas otomasyon cihazları, PLC'ler, motor sürücüleri ve bilgi işlem sistemleri arızalanır.

**2. Altı Bozucu Etkenin Dağılımı ve Sınav Özeti**

| Bozucu Etken | Yaklaşık Pay (%) | Başlıca Etki / Hasar |
| :--- | :---: | :--- |
| **Gerilim Düşmesi (Sag)** | **%30** *(en yüksek!)* | Kontaktör bırakması, sürücü duruşu, üretim kesintisi |
| **Harmonikler** | %18 | Isınma, ek kayıp, nötr aşırı akımı, kondansatör arızası |
| **Gerilim Dengesizliği** | %18 | Asenkron motorda ters alan, aşırı ısınma |
| **Gerilim Yükselmesi (Swell)** | %13 | **Yalıtım (izolasyon) hasarı**, kart yanması |
| **Gerilim Kesintileri** | %13 | Sistem duruşu, veri kaybı |
| **Geçici Olaylar (Transient)** | %9 | Ani darbe gerilimi, yarı iletken delinmesi |

* *Fliker sınır değerleri:* Kısa süreli $P_{st} \le 1{,}0$, uzun süreli $P_{lt} \le 0{,}8$.
* *Not:* Yuvarlamadan dolayı yüzdeler toplamı yaklaşık %101 görünür.

> ⚠️ **Kritik Tuzak:** *"Güç kalitesini en çok hangi olay etkiler?"* sorusunun cevabı harmonik veya kesinti değil, **Gerilim düşmesi (%30)**'dur. Ayrıca *"gerilim harmoniği şebeke kaynaklı, akım harmoniği yük kaynaklı"* ayrımını unutma!

---

#### Soru 6.3: Toplam Harmonik Bozulma (THD) Hesabı ve Etkileri (15 Puan)

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Aşağıda temel bileşeni ile 3., 5. ve 7. harmonik bileşenleri verilen akımın **Toplam Harmonik Bozulmasını ($\text{THD}$)** ve bozulma faktörünü ($\mu$) hesaplayınız. Ortak/ana **harmonik etkilerini** maddeler halinde yazınız.

$$i_1(t) = 90\sin(\omega t), \quad i_3(t) = 30\sin(3\omega t), \quad i_5(t) = 20\sin(5\omega t), \quad i_7(t) = 15\sin(7\omega t)$$

##### Basit Çözüm

$$\text{THD} = \frac{\sqrt{30^2 + 20^2 + 15^2}}{90} = \frac{\sqrt{1.525}}{90} = \frac{39{,}05}{90} = 0{,}4339 = \mathbf{\%43{,}4}$$
$$\mu = \frac{1}{\sqrt{1 + (43{,}39 / 100)^2}} = \frac{1}{\sqrt{1{,}1883}} = \mathbf{0{,}9174}$$

##### Konu Anlatımlı Çözüm

**Adım 1 — Kareler Toplamının Kökü**
Harmonik bileşenler farklı frekanslarda ($150\text{ Hz}$, $250\text{ Hz}$, $350\text{ Hz}$) olduğu için genlikleri düz toplanmaz; **ortogonal (RMS/Pisagor)** olarak toplanır:
$$I_{\text{harmonik}} = \sqrt{I_3^2 + I_5^2 + I_7^2} = \sqrt{900 + 400 + 225} = \sqrt{1.525} = 39{,}051\text{ A}$$
$$\text{THD} = \frac{I_{\text{harmonik}}}{I_1} = \frac{39{,}051}{90} = 0{,}4339 \implies \mathbf{\%43{,}4}$$

**Adım 2 — Bozulma Faktörü ($\mu$) İçin Yüzde/Ondalık Kuralı**
Formülün paydasında `1 + THD²` yazıldığında **ondalık** değer ($0{,}4339$), `1 + (THD/100)²` yazıldığında **yüzde** değer ($43{,}39$) girilir. İkisi de aynı sonucu verir:
$$\mu = \frac{1}{\sqrt{1 + 0{,}4339^2}} = \mathbf{0{,}9174}$$
*(Yani bu yükte $\cos\varphi_1 = 1{,}00$ bile yapılsa gerçek güç faktörü en fazla $0{,}9174$ olabilir!)*

**Adım 3 — Harmoniklerin Şebekeye ve Ekipmanlara 9 Temel Etkisi**
1. Dalga şeklinin tepe değerinin artması → **manyetik etki** (doyma)
2. Etkin (RMS) değerin artması → **termik etki** ($R I_{\text{rms}}^2 = R I_1^2 + R\sum I_h^2$)
3. Sigorta ve şalterlerin gereksiz açması
4. Şebeke elemanlarının (kablo, trafo, kondansatör) aşırı ısınması veya yanması
5. Motor ve transformatörlerde demir ve bakır kayıplarının artması
6. Asenkron motor rotorunda **ters manyetik alan** ve moment dalgalanması
7. Elektronik kartların bozulması/yanması
8. Haberleşme hatlarında parazit ve veri kaybı
9. 3. harmonik ve katları (*triplen*: $3, 9, 15\dots$) nedeniyle **yüksek nötr akımları**

> ⚠️ **Kritik Tuzak:** $\mu = 1/\sqrt{1 + \text{THD}^2}$ formülüne doğrudan **`43,4`** (100'e bölmeden!) yazarsan $\mu = 0{,}023$ gibi tamamen saçma bir sayı bulursun. $\mu$ daima **$0$ ile $1$ arasında** olmalıdır!

---

#### Soru 6.4: İkinci THD Örneği ve Harmonikli Sistemde Bozulma Gücü Hesabı

> **Sınav Etiketi:** 📘 Ek Pekiştirme

**(a)** $i_1(t) = 50\sin(\omega t)$, $i_3(t) = 30\sin(3\omega t)$, $i_5(t) = 15\sin(5\omega t)$, $i_7(t) = 10\sin(7\omega t)$ akımı için $\text{THD}$ ve $\mu$ değerlerini bulunuz. **(b)** Doğrusal olmayan bir yükte aktif güç $P = 17\text{ W}$, reaktif güç $Q = 3\text{ var}$ ve görünür güç $S = 30\text{ VA}$ ölçülmüştür. Bozulma gücünü ($D$) ve gerçek güç faktörünü ($PF$) hesaplayınız.

##### Basit Çözüm

* **(a)** $\text{THD} = \dfrac{\sqrt{30^2 + 15^2 + 10^2}}{50} = \dfrac{\sqrt{1.225}}{50} = \dfrac{35}{50} = \mathbf{\%70}$, $\mu = \dfrac{1}{\sqrt{1 + 0{,}7^2}} = \mathbf{0{,}8192}$.
* **(b)** $D = \sqrt{S^2 - P^2 - Q^2} = \sqrt{30^2 - 17^2 - 3^2} = \sqrt{602} = \mathbf{24{,}54\text{ VA}}$, $PF = \dfrac{P}{S} = \dfrac{17}{30} = \mathbf{0{,}567}$.

##### Konu Anlatımlı Çözüm

**(a) Temiz Kareköklü THD Pratiği**
$$30^2 + 15^2 + 10^2 = 900 + 225 + 100 = 1.225 \implies \sqrt{1.225} = 35\text{ A}$$
$$\text{THD} = \frac{35}{50} = 0{,}70 = \mathbf{\%70}, \qquad \mu = \frac{1}{\sqrt{1 + 0{,}70^2}} = \frac{1}{\sqrt{1{,}49}} = \mathbf{0{,}8192}$$
THD değerinin %43,4'ten %70'e çıkması, bozulma faktörünü $0{,}917$'den **$0{,}819$'a** düşürür. Ayrıca harmonik arttıkça tepe değer çok hızlı büyür (ör. $\text{THD}$ %0 → %44 iken tepe %100 → %204, RMS %100 → %110 olur).

**(b) Üç Boyutlu Güç Üçgeni (Harmonikli Güç)**
Harmonik içermeyen sistemde $S^2 = P^2 + Q^2$ yeterlidir. Harmonikli sistemde üçüncü eksen **bozulma gücü ($D$)** devreye girer:
$$D = \sqrt{30^2 - 17^2 - 3^2} = \sqrt{900 - 289 - 9} = \sqrt{602} = \mathbf{24{,}54\text{ VA}}$$
* Temel görünür güç (yalnızca $P$ ve $Q$): $S_1 = \sqrt{17^2 + 3^2} = 17{,}26\text{ VA} \implies \cos\varphi_1 = 17 / 17{,}26 = 0{,}985$.
* Gerçek güç faktörü: $PF = \dfrac{P}{S} = \dfrac{17}{30} = \mathbf{0{,}567}$!
* Yani klasik bir $\cos\varphi$ ölçer yükü neredeyse "mükemmel" ($0{,}985$) gösterirken gerçekte şebekeden çekilen gücün yarısına yakını harmonik/bozulma kaynaklıdır.

> ⚠️ **Kritik Tuzak:** Sınavda *"$\text{THD}$ artarsa RMS mi yoksa tepe değer mi daha fazla artar?"* denirse cevap **tepe değer**'dir!

---

#### Soru 6.5: Kompanzasyon Hesabı, Rezonans Sırası ve Aktif/Pasif Filtreler

> **Sınav Etiketi:** 🎯 Derste Çözülen

**(a)** Aktif gücü $P = 410\text{ kW}$, mevcut güç faktörü $\cos\varphi_1 = 0{,}70$ olan bir tesisin güç faktörünü **$\cos\varphi_2 = 0{,}95$** seviyesine çıkarmak için gereken kondansatör gücünü ($Q_c$) ve görünür güç kazancını ($\Delta S$) hesaplayınız. **(b)** Reaktörlü kompanzasyonda $p = \%7$ ve $p = \%14$ için rezonans sırası ($n_0$) ve frekansını ($f_0$) bulunuz. **(c)** Pasif ve aktif harmonik filtre arasındaki temel fark nedir?

##### Basit Çözüm

* **(a)** $Q_c = 410(\tan\varphi_1 - \tan\varphi_2) = 410(1{,}0202 - 0{,}3287) = \mathbf{283{,}5\text{ kvar } (\approx 284\text{ kvar})}$.
  * $S_1 = 410/0{,}70 = 585{,}7\text{ kVA}$, $S_2 = 410/0{,}95 = 431{,}6\text{ kVA} \implies \Delta S = \mathbf{154{,}1\text{ kVA}}$.
* **(b)** $p = \%7 \implies n_0 = 1/\sqrt{0{,}07} = \mathbf{3{,}78}$ ($189\text{ Hz}$) · $p = \%14 \implies n_0 = 1/\sqrt{0{,}14} = \mathbf{2{,}67}$ ($133{,}6\text{ Hz}$).
* **(c)** **Pasif filtre** sabit $LC$ ile tek bir harmonik sırasını süzüp şebeke empedansına bağlıdır; **aktif filtre** IGBT/PWM ile ters fazlı akım enjekte ederek tüm harmonikleri dinamik bastırır.

##### Konu Anlatımlı Çözüm

**(a) Güç Üçgeni ile Kompanzasyon**
* Başlangıçta $\cos\varphi_1 = 0{,}70 \implies \varphi_1 = 45{,}57^\circ \implies \tan\varphi_1 = 1{,}0202$.
* Hedefte $\cos\varphi_2 = 0{,}95 \implies \varphi_2 = 18{,}19^\circ \implies \tan\varphi_2 = 0{,}3287$.
* Gerekli kapasitif güç: $Q_c = 410 \times (1{,}0202 - 0{,}3287) = \mathbf{283{,}52\text{ kvar}}$ *(pratikte $285\text{–}300\text{ kvar}$ kademeli pano)*.
* Transformatör rahatlaması: $S_1 = 585{,}7\text{ kVA} \to S_2 = 431{,}6\text{ kVA}$ (**$154{,}1\text{ kVA}$** ek kapasite açılır!).

**(b) Rezonans ve Filtre Reaktörü Seçimi**
Kondansatörün trafo endüktansıyla paralel rezonansa girip patlamaması için seri reaktör bağlanır ($p = Z_L / Z_C$):
* **$p = \%7$:** $n_0 = 1/\sqrt{0{,}07} = 3{,}78$ ($50 \times 3{,}78 = 189\text{ Hz}$) → 5. ($250\text{ Hz}$) ve üzeri harmonikleri engeller.
* **$p = \%14$:** $n_0 = 1/\sqrt{0{,}14} = 2{,}67$ ($50 \times 2{,}67 = 133{,}6\text{ Hz}$) → 3. harmoniğin ($150\text{ Hz}$) bile baskın olduğu tesislerde kullanılır.
* Reaktörsüz sistemde paralel rezonans sırası: $n_0 = \sqrt{S_{scT} / Q_c}$ ($S_{scT} = S_T / u_{sc}$).

**(c) Yönetmelik Sınırları ve Filtre Kıyaslaması**
* Gerilim harmonik sınır örnekleri (tek): $h=5 \to \%6$, $h=7 \to \%5$, $h=11 \to \%3{,}5$, $h=13 \to \%3$.
* **Pasif filtre:** Ucuz ve basit; belirli frekansa ($5., 7.$) ayarlıdır, yük/şebeke değiştikçe rezonans riski taşır.
* **Aktif harmonik filtre:** IGBT tabanlı PWM evirici ile harmonik akımları anlık ölçüp **$180^\circ$ ters fazlı akım** enjekte eder; çok geniş bantta çalışır, rezonans yaratmaz fakat ilk maliyeti yüksektir.

> ⚠️ **Kritik Tuzak:** $n_0 = 1/\sqrt{p}$ formülünde $p = \%7$ değerini **`7`** değil **`0,07`** olarak yaz! Ve 3. harmonik baskın tesiste %7 yerine **%14 reaktör** seçildiğini unutma ($3{,}78 > 3$ olduğu için %7 reaktör 3. harmoniğe karşı yetersizdir).

<!-- TOPIC_DIVIDER: 7 | 💡 | AYDINLATMA VE LAMBA EKONOMİSİ | Bölüm 7 • Etkinlik Faktörü (lm/W) ve Çok Yıllı Lamba Ekonomik Karşılaştırma -->

## Bölüm 7: Aydınlatmada Enerji Verimliliği ve Lamba Ekonomik Karşılaştırması

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Garanti final tablosu:** Akkor flamanlı, kompakt floresan (CFL) ve LED lambaların güç (W), ışık akısı (lm), fiyat, adet, ömür (saat), günlük/yıllık çalışma saati, karşılaştırma süresi (yıl) ve birim elektrik fiyatı verilip **5 yıllık toplam maliyet** tablosu doldurtulur!
> * **Hızlı soru:** Etkinlik faktörüne ($\text{lm/W}$) göre en verimli lambayı seçme.
>
> **Temel Formül Kutusu (Her Lamba Sütunu İçin 5 Adım):**
> 1. **Etkinlik Faktörü:** $\eta_{\text{ışık}} = \dfrac{\Phi\text{ (lm)}}{P\text{ (W)}}$
> 2. **Toplam Çalışma Saati:** $H_{\text{top}} = \text{Yıl} \times (\text{Günlük Saat} \times 365)$
> 3. **Gerekli Lamba Sayısı:** $N = \dfrac{H_{\text{top}} \times \text{Adet}}{\text{Lamba Ömrü}}$ → **Lamba Maliyeti:** $M_{\text{lamba}} = N \times \text{Birim Fiyat}$
> 4. **Toplam Enerji (kWh):** $E_{\text{top}} = \dfrac{H_{\text{top}} \times P\text{ (W)} \times \text{Adet}}{1.000}$ → **Elektrik Maliyeti:** $M_{\text{elk}} = E_{\text{top}} \times f_e$
> 5. **Toplam Maliyet:** $M_{\text{toplam}} = M_{\text{lamba}} + M_{\text{elk}} + M_{\text{bakım}}$

---

#### Soru 7.1: Etkinlik Faktörüne (lm/W) Göre Lamba Seçimi

> **Sınav Etiketi:** 🎯 Derste Çözülen

Aşağıda verilen lamba seçeneklerinden **etkinlik faktörüne ($\text{lümen/W}$)** göre hangisi tercih edilmelidir?

| Lamba Türü | Lamba Gücü (W) | Işık Akısı (lümen) |
| :--- | :---: | :---: |
| Floresan | $15$ | $900$ |
| Akkor telli | $60$ | $800$ |
| LED lamba | $20$ | $800$ |

##### Basit Çözüm

* **Floresan:** $900 / 15 = \mathbf{60{,}00\text{ lm/W}}$ *(en yüksek!)*
* **Akkor telli:** $800 / 60 = \mathbf{13{,}33\text{ lm/W}}$
* **LED lamba:** $800 / 20 = \mathbf{40{,}00\text{ lm/W}}$
* **Karar:** **Floresan lamba** tercih edilir.

##### Konu Anlatımlı Çözüm

**Adım 1 — Etkinlik Faktörünün Anlamı**
Etkinlik faktörü, harcanan her **$1\text{ Watt}$** elektriksel güç karşılığında üretilen **ışık akısı (lümen)** miktarıdır. Değer ne kadar büyükse aynı aydınlık düzeyi (lüks) o kadar az elektrikle elde edilir.

**Adım 2 — Tablodaki Küçük Farkı Kaçırma**
Bu soruda LED lamba $20\text{ W}$ ile $800\text{ lm}$ ($40\text{ lm/W}$) verirken floresan $15\text{ W}$ ile **$900\text{ lm}$** ($60\text{ lm/W}$) verdiği için **ezberden "LED en iyisidir" demek hata olur!** Sınavda mutlaka her sütunu tek tek bölerek karar ver.

> ⚠️ **Kritik Tuzak:** Bazı eski defter kopyalarında floresanın ışık akısı sehven `800 lm` yazılmıştır ($800/15 = 53{,}33\text{ lm/W}$); orijinal soruda **`900 lm`**'dir ve sonuç tam **`60 lm/W`** çıkar. Ayrıca aydınlık düzeyi biriminin **lüks (lx)**, ışık akısı biriminin **lümen (lm)** olduğunu karıştırma!

---

#### Soru 7.2: 5 Yıllık Lamba Ekonomik Karşılaştırması (Garanti Final Kalıbı)

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Günlük **$6\text{ saat}$** ($2.190\text{ sa/yıl}$), **$5\text{ yıl}$** süreyle çalışacak bir aydınlatma noktasında bakım maliyeti sıfır ve elektrik birim fiyatı **$0{,}40\text{ TL/kWh}$** olarak alınmaktadır. Aşağıdaki üç lamba seçeneğini tüm ara satırlarıyla karşılaştırıp en ekonomik olanı seçiniz.

| Özellik | Akkor Flamanlı | Kompakt Floresan (CFL) | LED'li Lamba |
| :--- | :---: | :---: | :---: |
| Lamba gücü (W) | $100$ | $23$ | **$10$** |
| Işık akısı (lümen) | $1.500$ | $1.500$ | $300$ |
| Birim satın alma fiyatı (TL) | $0{,}75$ | $6{,}00$ | $15{,}00$ |
| Aynı ışık için gerekli adet | $1$ | $1$ | $5$ |
| Lamba ömrü (saat) | $2.000$ | $8.000$ | $50.000$ |

##### Basit Çözüm

$H_{\text{top}} = 5 \times 2.190 = 10.950\text{ saat}$:

* **Akkor (1 ad × 100 W):** $N = 5{,}475 \implies M_{\text{lamba}} = 4{,}11\text{ TL}$, $E = 1.095\text{ kWh} \implies M_{\text{elk}} = 438{,}00\text{ TL}$ → **Toplam $= 442{,}11\text{ TL}$**.
* **CFL (1 ad × 23 W):** $N = 1{,}369 \implies M_{\text{lamba}} = 8{,}21\text{ TL}$, $E = 251{,}85\text{ kWh} \implies M_{\text{elk}} = 100{,}74\text{ TL}$ → **Toplam $= 108{,}95\text{ TL}$** *(en ekonomik!)*.
* **LED (5 ad × 10 W):** $N = 1{,}095\text{ set} \implies M_{\text{lamba}} = 16{,}43\text{ TL}$, $E = 547{,}50\text{ kWh} \implies M_{\text{elk}} = 219{,}00\text{ TL}$ → **Toplam $= 235{,}43\text{ TL}$**.

##### Konu Anlatımlı Çözüm

**Adım 1 — Ortak Çalışma Süresi**
$$H_{\text{top}} = 6\text{ sa/gün} \times 365\text{ gün/yıl} \times 5\text{ yıl} = 2.190 \times 5 = \mathbf{10.950\text{ saat}}$$

**Adım 2 — Adım Adım Tablo Hesabı**

| Hesap Satırı | Akkor Flamanlı | Kompakt Floresan | LED (5 ad × 10 W) |
| :--- | :---: | :---: | :---: |
| Toplam kurulu güç (W) | $100 \times 1 = 100\text{ W}$ | $23 \times 1 = 23\text{ W}$ | $10 \times 5 = \mathbf{50\text{ W}}$ |
| Gerekli lamba değişim oranı ($H_{\text{top}}/\text{Ömür}$) | $10.950/2.000 = 5{,}475$ | $10.950/8.000 = 1{,}369$ | $10.950/50.000 = 0{,}219$ |
| Toplam lamba sayısı *(adet dahil)* | $5{,}475$ | $1{,}369$ | $0{,}219 \times 5 = 1{,}095$ |
| Toplam lamba maliyeti (TL) | $4{,}11$ | $8{,}21$ | $16{,}43$ |
| Toplam harcanan enerji (kWh) | $1.095{,}00$ | $251{,}85$ | $547{,}50$ |
| Toplam elektrik maliyeti (TL) | $438{,}00$ | $100{,}74$ | $219{,}00$ |
| **5 Yıllık Toplam Maliyet (TL)** | **$442{,}11$** | **$108{,}95$** | **$235{,}43$** |

**Neden Bu Soruda LED Yerine CFL Kazandı?**
Buradaki LED lambalar **`10 W`** olarak verilmiş ve $1.500\text{ lm}$ için **$5$ adet** ($5 \times 10 = 50\text{ W}$) kullanılmıştır! $23\text{ W}$ CFL'den iki kattan fazla güç çektiği için **CFL en ucuz** ($108{,}95\text{ TL}$, Akkor'a göre **%75,4 tasarruf**) çıkmıştır. *(Aynı tabloda LED `5 W` verilirse $5\times 5 = 25\text{ W}$ çekip toplam maliyeti $125{,}9\text{ TL}$'ye iner — yine de yüksek ilk maliyet yüzünden 5 yılda CFL biraz önde kalabilir!)*

> ⚠️ **Kritik Tuzak:** **Lamba adedi (`5 ad`)** çarpanını hem enerji hesabında hem de toplam lamba maliyeti hesabında kullanmayı unutma! Ayrıca güçleri `W` olarak çarpınca **`1.000`'e bölüp `kWh`** yapmadan elektrik fiyatıyla çarpma.

---

#### Soru 7.3: Farklı Kullanım Süreli Lamba Ekonomik Karşılaştırması

> **Sınav Etiketi:** 🎯 Derste Çözülen

Elektrik birim fiyatının **$0{,}40\text{ TL/kWh}$** ve bakım maliyetinin sıfır olduğu aşağıdaki tabloda her lamba için **farklı günlük saat ve karşılaştırma süreleri** verilmiştir. Toplam maliyetleri hesaplayınız.

| Özellik | Akkor Flamanlı | Kompakt Floresan | LED'li Lamba |
| :--- | :---: | :---: | :---: |
| Güç (W) / Işık akısı (lm) | $100\text{ W} / 3.000\text{ lm}$ | $23\text{ W} / 1.500\text{ lm}$ | $5\text{ W} / 300\text{ lm}$ |
| Fiyat (TL) / Adet | $0{,}75\text{ TL} / 1\text{ ad}$ | $6{,}00\text{ TL} / 2\text{ ad}$ | $15{,}00\text{ TL} / 10\text{ ad}$ |
| Ömür (saat) | $2.000$ | $8.000$ | $50.000$ |
| Günlük / Yıllık kullanım | $6\text{ sa} / 2.190\text{ sa}$ | $5\text{ sa} / 1.825\text{ sa}$ | $5\text{ sa} / 1.825\text{ sa}$ |
| Karşılaştırma süresi (yıl) | $5\text{ yıl}$ | $5\text{ yıl}$ | $4\text{ yıl}$ |

##### Basit Çözüm

* **Akkor:** $H = 10.950\text{ sa}$, $N = 5{,}475 \to 4{,}11\text{ TL}$, $E = 1.095\text{ kWh} \to 438\text{ TL}$ → **Toplam $= 442{,}11\text{ TL}$**.
* **CFL:** $H = 9.125\text{ sa}$, $N = 2{,}281 \to 13{,}69\text{ TL}$, $E = 419{,}75\text{ kWh} \to 167{,}90\text{ TL}$ → **Toplam $= 181{,}59\text{ TL}$**.
* **LED:** $H = 7.300\text{ sa}$, $N = 1{,}460 \to 21{,}90\text{ TL}$, $E = 365{,}00\text{ kWh} \to 146{,}00\text{ TL}$ → **Toplam $= 167{,}90\text{ TL}$**.

##### Konu Anlatımlı Çözüm

**Adım 1 — Her Sütunun Kendi Toplam Çalışma Süresi**
* Akkor: $5 \times 2.190 = 10.950\text{ saat}$
* CFL: $5 \times 1.825 = 9.125\text{ saat}$
* LED: $4 \times 1.825 = 7.300\text{ saat}$

**Adım 2 — Enerji ve Satın Alma Maliyetleri**
* **CFL (2 ad):** $N = \frac{9.125 \times 2}{8.000} = 2{,}28125 \implies 2{,}28125 \times 6 = 13{,}69\text{ TL}$. Enerji: $\frac{9.125 \times 23 \times 2}{1.000} = 419{,}75\text{ kWh} \implies 419{,}75 \times 0{,}40 = 167{,}90\text{ TL}$. Toplam: **$181{,}59\text{ TL}$** *(bazı çözüm kağıtlarında $420\text{ kWh}$ yuvarlanarak $181{,}69\text{ TL}$ alınmıştır)*.
* **LED (10 ad):** $N = \frac{7.300 \times 10}{50.000} = 1{,}46 \implies 1{,}46 \times 15 = 21{,}90\text{ TL}$. Enerji: $\frac{7.300 \times 5 \times 10}{1.000} = 365{,}00\text{ kWh} \implies 365 \times 0{,}40 = 146{,}00\text{ TL}$. Toplam: **$167{,}90\text{ TL}$**.

> ⚠️ **Kritik Tuzak:** Sınavda üç sütunun günlük saat veya yıl sayısı farklı verilirse **hepsine aynı $H_{\text{top}}$ değerini yazma!** Ancak mühendislik açısından adil bir karşılaştırma yorumu istenirse aynı çalışma süresi/yıl (ör. $5\text{ yıl}$) üzerinden kıyaslanması gerektiğini belirt.

---

#### Soru 7.4: 3, 5 ve 10 Yıllık Perspektifte Akkor, CFL ve LED Karşılaştırması

> **Sınav Etiketi:** 🎯 Derste Çözülen

Günlük **$6\text{ saat}$** ($2.190\text{ sa/yıl}$) çalışan ve elektrik birim fiyatı **$0{,}75\text{ TL/kWh}$** olan bir tesiste Akkor ($50\text{ W}$, $1\text{ TL}$, $1.000\text{ sa}$), CFL ($23\text{ W}$, $10\text{ TL}$, $8.000\text{ sa}$) ve LED ($15\text{ W}$, $50\text{ TL}$, $30.000\text{ sa}$) lambalarını **3, 5 ve 10 yıl** için karşılaştırınız *(her birinden 1 adet)*.

##### Basit Çözüm

| Süre | Akkor (50 W) | CFL (23 W) | LED (15 W) |
| :---: | :---: | :---: | :---: |
| **3 yıl** | $252{,}94\text{ TL}$ | $121{,}55\text{ TL}$ | **$84{,}86\text{ TL}$** |
| **5 yıl** | $421{,}58\text{ TL}$ | $202{,}58\text{ TL}$ | **$141{,}44\text{ TL}$** |
| **10 yıl** | $843{,}15\text{ TL}$ | $405{,}15\text{ TL}$ | **$282{,}88\text{ TL}$** |

##### Konu Anlatımlı Çözüm

**5 Yıllık Örnek Hesap ($H = 5 \times 2.190 = 10.950\text{ saat}$):**
* **Akkor:** $N = 10{,}95 \to 10{,}95\text{ TL}$ + $E = 547{,}5\text{ kWh} \to 410{,}63\text{ TL}$ = **$421{,}58\text{ TL}$** *(enerji payı **%97,4**!)*.
* **CFL:** $N = 1{,}369 \to 13{,}69\text{ TL}$ + $E = 251{,}85\text{ kWh} \to 188{,}89\text{ TL}$ = **$202{,}58\text{ TL}$** *(Akkor'a göre **%52,0 tasarruf**)*.
* **LED:** $N = 0{,}365 \to 18{,}25\text{ TL}$ + $E = 164{,}25\text{ kWh} \to 123{,}19\text{ TL}$ = **$141{,}44\text{ TL}$** *(Akkor'a göre **%66,5 tasarruf**)*.

**Yorum:** Satın alma fiyatı 50 kat pahalı ($50\text{ TL}$ vs $1\text{ TL}$) olmasına rağmen **elektrik fiyatı yükseldikçe** ($0{,}75\text{ TL/kWh}$) ve karşılaştırma süresi uzadıkça ($10\text{ yıl}$) **LED** tartışmasız en ekonomik çözümdür. *(Ayrıca $50\text{ W}$ Akkor ile $15\text{ W}$ LED arasında $10$ yılda tek bir noktada **$560\text{ TL}$** tasarruf oluşur.)*

> ⚠️ **Kritik Tuzak:** Lamba maliyetinde **$N = H / \text{Ömür}$** ondalıklı alınır (ör. LED $0{,}365$ adet); elektrik faturasında ise **$10.950\text{ saatin tamamı}$** kullanılır.

<!-- TOPIC_DIVIDER: 8 | 🔄 | VSD, HIZ KONTROLÜ VE LCC | Bölüm 8 • Değişken Hız Sürücüleri, Benzeşim Kanunları ve Ömür Boyu Maliyet -->

## Bölüm 8: Değişken Hız Sürücüleri (VSD), AC Motor Hız Kontrolü ve Ömür Boyu Maliyet (LCC)

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Finalde çıkan klasik soru:** **LCC (Life Cycle Cost) formülünü sırasıyla eksiksiz yaz**, terimlerini açıkla ve **pompa/fan veya kompresör yüzdelik dağılım grafiğini** çiz!
> * **Sayısal / kavram:** Fan ve pompalarda **benzeşim kanunları** ($Q \propto n$, $H \propto n^2$, $P \propto n^3$); *"hız %20 düşürülürse güç nasıl değişir?"*
> * **Sözel:** Yol verme yöntemleri, AC sürücü 4 ana bölümü ve kontrol yöntemleri (Skaler, Vektörel, DTC).
>
> **Temel Formül Kutusu:**
> * **Ömür Boyu Maliyet (LCC) — Sıralı 8 Terim:**
> $$LCC = C_{ic} + C_{in} + C_e + C_o + C_m + C_s + C_{env} + C_d$$
> * **Fan ve Pompa Benzeşim (Afinite) Kanunları:**
> $$\frac{Q_1}{Q_2} = \frac{n_1}{n_2}, \qquad \frac{H_1}{H_2} = \left(\frac{n_1}{n_2}\right)^2, \qquad \frac{P_1}{P_2} = \left(\frac{n_1}{n_2}\right)^3$$

![Ömür Boyu Maliyet (LCC) Bileşenleri Yüzdelik Dağılımı](images/eey_lcc_dagilim.svg)

---

#### Soru 8.1: LCC Formülünün Sıralı 8 Terimi ve Yüzdelik Dağılım Grafiği

> **Sınav Etiketi:** ✅ Kesin Çıkmış

**Ömür Boyu Maliyet (LCC — Life Cycle Cost)** denklemini sırasıyla eksiksiz yazınız, her terimi kısaca açıklayınız ve **pompa/fan ile kompresörlerdeki yüzdelik maliyet dağılımını** belirtiniz.

##### Basit Çözüm

$$LCC = C_{ic} + C_{in} + C_e + C_o + C_m + C_s + C_{env} + C_d$$

1. $C_{ic}$: İlk yatırım (satın alma) maliyeti
2. $C_{in}$: Kurulum ve devreye alma maliyeti
3. $C_e$: **Enerji maliyeti** *(en büyük kalem!)*
4. $C_o$: İşletme maliyeti
5. $C_m$: Bakım ve onarım maliyeti
6. $C_s$: Arıza ve üretim kaybı maliyeti
7. $C_{env}$: Çevresel maliyet
8. $C_d$: Kapatma ve elden çıkarma maliyeti

* **Pompa/Fan:** Enerji **%75**, İlk yatırım **%10**, Bakım **%10**, Diğer **%5**.
* **Kompresör:** Enerji **%80**, İlk yatırım **%9**, Bakım **%5**, Diğer **%6**.

##### Konu Anlatımlı Çözüm

**Sırasını Unutmamak İçin Hikâye Akışı ("Doğumdan Ölüme")**
Terimler kronolojik bir yaşam sırasını takip eder:
1. **Satın al** ($C_{ic}$ — *initial cost*) →
2. **Kur ve çalıştır** ($C_{in}$ — *installation*) →
3. **Elektrik/yakıt yak** ($C_e$ — *energy*) →
4. **İşlet** ($C_o$ — *operation*) →
5. **Bakım yap** ($C_m$ — *maintenance*) →
6. **Arıza/duruş yaşa** ($C_s$ — *downtime/spares*) →
7. **Çevre bedeli öde** ($C_{env}$ — *environmental*) →
8. **Sök ve elden çıkar** ($C_d$ — *decommissioning/disposal*).

**Neden Bu Tablo Enerji Yöneticisi İçin Kritik?**
Bir motor, pompa veya kompresörün ilk satış fiyatında %20 ucuz olanı seçmek toplam LCC'de yalnızca %2'lik bir kazanç getirirken, verimi düşük ekipmanın **$C_e$ enerji kalemini** yıllarca şişirerek toplam maliyeti katlayarak büyütür. Bu nedenle öncelikli iyileştirme alanları **pompalar, fanlar ve kompresörlerdir** (sanayi motorlarının ~%60'ı).

> ⚠️ **Kritik Tuzak:** Sınavda *"LCC sırasını komple yaz"* denildiğinde `C_e`'yi öne almak veya **$C_{env}$ (çevresel)** ile **$C_d$ (elden çıkarma)** terimlerini atlamak puan kırar. **8 terimi eksiksiz ve kronolojik sırayla** yaz!

---

#### Soru 8.2: Fan/Pompa Benzeşim Kanunları ve VSD Tasarruf/GÖS Hesabı

> **Sınav Etiketi:** 🎯 Derste Çözülen

**(a)** Bir santrifüj pompa motorunun hızı **%20 azaltılırsa** debi, basma yüksekliği ve harcanan güç teorik olarak nasıl değişir? **(b)** $55\text{ kW}$ gücünde, yılda **$4.000\text{ saat}$** çalışan bir pompada birim elektrik fiyatı **$3{,}5\text{ TL/kWh}$** olduğuna göre hızın %80'e indirilmesiyle sağlanacak yıllık tasarrufu ve **$120.000\text{ TL}$** maliyetli bir VSD yatırımının geri ödeme süresini bulunuz.

![VSD Hız Kontrolü ve Kısma Vanası Karşılaştırması — Kübik Güç Kanunu](images/eey_vsd_kubik.svg)

##### Basit Çözüm

* **(a)** $n_2 / n_1 = 0{,}8$:
  * **Debi:** $Q_2/Q_1 = 0{,}80$ (**%80'e** düşer)
  * **Basma yüksekliği:** $H_2/H_1 = 0{,}8^2 = 0{,}64$ (**%64'e** düşer)
  * **Güç:** $P_2/P_1 = 0{,}8^3 = \mathbf{0{,}512}$ (**%51,2'ye** düşer → **%48,8 tasarruf!**)
* **(b)** $P_2 = 55 \times 0{,}512 = 28{,}16\text{ kW} \implies \Delta P = 26{,}84\text{ kW}$.
  * $\Delta E = 26{,}84 \times 4.000 = \mathbf{107.360\text{ kWh/yıl}}$ | $\Delta M = \mathbf{375.760\text{ TL/yıl}}$.
  * $\text{GÖS} = 120.000 / 375.760 = \mathbf{0{,}32\text{ yıl } (\approx 3{,}8\text{ ay})}$.

##### Konu Anlatımlı Çözüm

**(a) Kübik Güç Kanununun Gücü**
Santrifüj pompa, fan ve blower'larda hız (dolayısıyla frekans $f$) ile debi doğrusal, basınç karesel, **mil gücü ise kübik** değişir:
* Hız **%10** düşerse ($0{,}9^3 = 0{,}729$) → güç **%27,1** düşer!
* Hız **%20** düşerse ($0{,}8^3 = 0{,}512$) → güç **%48,8** düşer!
* Hız **%50** düşerse ($0{,}5^3 = 0{,}125$) → güç teorik olarak **%87,5** düşer!

**(b) Kısma Vanası vs VSD Ekonomisi**
* Vana kısıldığında pompa motoru tam hızda dönmeye devam eder; fazla basınç sürtünme ve ısı olarak vana üzerinde **boşa harcanır**.
* VSD ise motor hızını ihtiyaca indirir; $55\text{ kW}$ pompa $28{,}16\text{ kW}$'a geriler ve **$120.000\text{ TL}$'lik sürücü yatırımını 4 aydan kısa sürede ($3{,}83$ ay)** geri öder. *(Gerçek sahada sürücü/motor kayıpları nedeniyle tasarruf teorik %48,8'in biraz altında, tipik ~%35–45 bandında gerçekleşir.)*

> ⚠️ **Kritik Tuzak:** Testte *"hız %20 azaltılırsa güç ne olur?"* sorusunda `%20 azalır` (%80) veya `%64'e düşer` şıkları çeldiricidir; doğru cevap **$0{,}8^3 = \%51{,}2$'ye düşer** (%48,8 azalır)!

---

#### Soru 8.3: Asenkron Motorlarda Yol Verme Yöntemleri ve AC Sürücü Yapısı

> **Sınav Etiketi:** 📘 Ek Pekiştirme

**(a)** Asenkron motorlarda kullanılan **4 temel yol verme yöntemini** kalkış akımı ve avantaj/dezavantajlarıyla karşılaştırınız. **(b)** Bir AC değişken hız sürücüsünün (VSD) **4 ana bölümünü** ve **kontrol yöntemlerini** yazınız.

##### Basit Çözüm

* **4 Yol Verme Yöntemi:** Direkt yol verme ($5\text{–}8{,}5\,I_n$), Yıldız–Üçgen ($\sim 3\,I_n$ geçiş), Soft Starter (yumuşak kalkış/duruş), VSD (tam hız/moment kontrolü).
* **AC Sürücü 4 Ana Bölüm:** (1) Doğrultucu, (2) Ara devre (DC bara), (3) Evirici (Inverter), (4) Elektronik kontrol ve izleme.
* **Kontrol Yöntemleri:** Skaler ($U/f$), Vektörel (açık/kapalı çevrim), Doğrudan Moment Kontrolü (DTC).

##### Konu Anlatımlı Çözüm

**(a) Yol Verme Yöntemlerinin Kıyaslaması**

| Yöntem | Kalkış Gerilimi / Akımı | Avantajı | Dezavantajı |
| :--- | :--- | :--- | :--- |
| **Direkt (DOL)** | $\%100\,U_n$ / $500\text{–}850\%\,I_n$ | Ucuz, kompakt ($<1\text{ sn}$) | Ani gerilim düşümü ve mekanik şok ($150\text{–}250\%\,M_n$) |
| **Yıldız–Üçgen** | $\%58\,U_n$ / geçişte $\sim 3\,I_n$ | Basit, düşük güçte ekonomik | 6 kablo, ayarlanamaz, koç başı akımı, korumasız |
| **Soft Starter** | Kademesiz ayarlı gerilim | Mekanik şok yok, yumuşak duruş/fren | Yük momentinin altına düşerse motor kalkamaz; hız ayarı yapmaz |
| **VSD (Hız Sürücüsü)** | Kontrollü $U$ ve $f$ | Yumuşak kalkış + **büyük enerji tasarrufu** | En yüksek ilk maliyet, **harmonik üretimi** |

**(b) AC Sürücünün 4 Bölümü (Enerji Akış Sırasıyla)**
1. **Doğrultucu:** $3$ fazlı $50\text{ Hz}$ AC şebeke gerilimini DC'ye çevirir *(diyot/tristör köprüsü)*.
2. **Ara Devre (DC Bara):** Kapasitör ve bobinlerle DC gerilimdeki dalgalanmaları filtreler.
3. **Evirici (Inverter):** IGBT anahtarlarıyla değişken genlik ve frekansta ($PWM$) AC çıkış üretir.
4. **Elektronik Kontrol/İzleme:** Skaler ($U/f$), Vektörel veya DTC algoritmalarıyla hız/tork ve koruma (PID dahil) yönetir.

> ⚠️ **Kritik Tuzak:** **Soft starter yalnızca kalkış ve duruşu yumuşatır**; sürekli işletmede motor hızını değiştirip kübik enerji tasarrufu **sağlamaz**. Enerji tasarrufu için **VSD** gerekir!

---

#### Soru 8.4: Yük Tipleri, Kompresörlerde VSD ve Sürücülerin Olumsuz Etkileri

> **Sınav Etiketi:** 📘 Ek Pekiştirme

**(a)** **Sabit momentli** ve **değişken momentli** yükleri örneklerle ayırt ediniz. **(b)** AC motor sürücü kullanmanın **4 temel faydasını** ve **olumsuz yanlarını** yazınız. **(c)** Vidalı kompresörde VSD ve basınç düşürme etkisi nedir?

##### Basit Çözüm

* **Sabit Moment ($P \propto n$):** Konveyör, ekstrüder, vakum pompası, vinç, vidalı kompresör.
* **Değişken/Karesel Moment ($P \propto n^3$):** Santrifüj pompa, fan, blower.
* **VSD Faydaları:** Bakım gideri düşer, üretim artar, enerji tasarrufu sağlar, ürün kalitesi artar.
* **VSD Olumsuz Yanları:** Yüksek ilk maliyet, fizibilite süresi, **harmonik oluşturma**, gerilim darbesiyle yalıtıma zarar.

##### Konu Anlatımlı Çözüm

**(a) Sabit vs Değişken Moment**
* **Sabit momentli yüklerde** güç hızla **doğrusal** değişir ($P \propto n$); devri yarıya düşürmek gücü yarıya indirir.
* **Değişken momentli yüklerde** güç hızın **kübüyle** değişir ($P \propto n^3$); en yüksek VSD tasarrufu bu gruptan elde edilir.

**(b) Basınçlı Hava Sistemlerinde Tasarruf**
* Vidalı kompresörde yüklü çalışma `%100`, yüksüz (boşta) çalışma **`%40–50`** enerji harcar; VSD ile **%15–35** tasarruf sağlanır.
* Basınçlı hava kaçakları toplam sistem enerjisinin **`%20–30`'unu** tüketir; sistem basıncını **$7\text{ bar}$'dan $6\text{ bar}$'a** düşürmek kaçakları **`%13`** azaltır.
* Mekanik ek faydalar: borularda **koç vuruşu** ve pompalarda **kavitasyon** azalır.

**(c) VSD Seçim Kriterleri**
Yük tipi, motor gücü/akımı/gerilimi, ortam sıcaklığı, rakım (çalışma yüksekliği), motor çalışma sınıfı ($S1, S2\dots$), kontrol şekli (PID) ve otomasyon altyapısı dikkate alınır.

> ⚠️ **Kritik Tuzak:** Sınavda *"sürücü zararları / dezavantajları"* sorulduğunda mutlaka **harmonik oluşturması (ısınma/ömür azalması)** ve **yüksek $dV/dt$ gerilim darbeleriyle motor yalıtımına zarar vermesi** maddelerini yaz.

<!-- TOPIC_DIVIDER: 9 | 🏭 | KOJENERASYON, BEP VE KAYIP GRAFİĞİ | Bölüm 9 • Kojenerasyon, Trijenerasyon, Kayıp Grafiği ve Binalarda Enerji Performansı -->

## Bölüm 9: Kojenerasyon, Trijenerasyon, Binalarda Enerji Performansı (BEP / EKB) ve Kayıp Grafiği

> [!TIP]
> **🎯 Sınavda Ne Çıkar?**
> * **Kesin çıkmış sözel:** **Kojenerasyon ve trijenerasyon** arasındaki yapısal/işlevsel fark nedir? Kojenerasyonun **avantajlarını (en az 5 madde)** yazınız. **Absorpsiyonlu soğutucunun** avantajları nelerdir?
> * **Kesin çıkmış grafik sorusu:** Elektrik enerjisi **üretimden son kullanıcıya** gelinceye kadar yaklaşık % kaça düşer? Basamaklı grafikle çizip üretim–iletim–dağıtım verimlilik önlemlerini açıklayınız.
> * **Seçim & bina:** Elektrik/Isı oranına göre gaz motoru vs türbin seçimi, **BEP / EKB**, ısı yalıtım direnci $R = d/\lambda$.
>
> **Temel Formül / Kural Kutusu:**
> * **Kojenerasyon (CHP) Verimi:** Ayrı üretim **~%58** → Birleşik üretim **~%85** *(mevzuat yüksek verim eşiği: $\ge \%80$; mikro kojenerasyon: $\le 50\text{ kW}_e$)*.
> * **Teknoloji Seçimi:** $\dfrac{E}{Q} \ge 1 \to$ **Gaz Motoru** · $\dfrac{E}{Q} \le 0{,}8 \to$ **Gaz Türbini** · $0{,}8 < \dfrac{E}{Q} < 1 \to$ kapasite/verime göre.
> * **Isıl Direnç:** $R = \dfrac{d}{\lambda} \quad [\text{m}^2\text{K/W}]$

![Ayrı Üretim, Kojenerasyon ve Trijenerasyon Karşılaştırması](images/eey_kojen_trijen.svg)

---

#### Soru 9.1: Kojenerasyon ve Trijenerasyon Farkları ile Avantajları

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Kojenerasyon ve trijenerasyon tesisleri arasındaki **yapısal ve işlevsel farkları** kısaca açıklayınız. Kojenerasyon tesislerinin **avantajlarını** (en az 5 adet) ve **absorpsiyonlu soğutmanın avantajlarını** maddeler halinde yazınız.

##### Basit Çözüm

* **Fark:**
  * **Kojenerasyon (CHP):** Tek yakıttan aynı anda **elektrik + ısı** üretimi *(verim ~%58 → ~%85)*.
  * **Trijenerasyon (CCHP):** Kojenerasyona **absorpsiyonlu soğutucu** eklenerek **elektrik + ısı + soğutma** üretimi.
* **Kojenerasyonun Başlıca Avantajları:** (1) Dışa bağımlılığı azaltır, (2) $\text{CO}_2$ emisyonunu düşürür, (3) Çevre kirliliğini azaltır, (4) Yakıt çeşitliliği sağlar, (5) Arz güvenilirliğini/kalitesini artırır, (6) Maliyeti düşürür, (7) İletim-dağıtım kayıplarını ortadan kaldırır, (8) Santral çeşitliliğini artırır.

##### Konu Anlatımlı Çözüm

**1. Yapısal ve İşlevsel Karşılaştırma**
* Klasik termik santralde atık ısı atmosfere/soğutma suyuna atılır; elektrik ayrıca şebekeden taşınır (~%7–8 İ&D kaybı).
* **Kojenerasyonda** tek yakıtla hem elektrik hem proses ısısı (buhar/sıcak su — tipik $5\text{–}7\text{ atm}$, $150\text{–}200^\circ\text{C}$) **yerinde** üretilir; toplam verim **%85** bandına çıkar.
* **Trijenerasyonda** ise yaz aylarında düşen ısıtma talebi yerine **absorpsiyonlu soğutucu** ile atık ısıdan **$7^\circ\text{C}$ soğuk su** üretilir; böylece tesis yıl boyunca yüksek verimle çalışır.

**2. Absorpsiyonlu Soğutucunun 5 Avantajı**
1. Hareketli parça az olduğundan **arıza yapma olasılığı düşüktür**.
2. Bakım ihtiyacı azdır.
3. Gürültü seviyesi düşüktür.
4. Elektrik kompresörü yerine atık ısı kullandığından enerji maliyeti düşüktür.
5. Zararlı soğutucu gaz kullanılmadığı için çevreyi kirletme etkisi yoktur.

> ⚠️ **Kritik Tuzak:** Sınavda *"en az 5 avantaj"* sorusunu eksiksiz puanlamak için **iletim-dağıtım kayıplarının kalkması**, **düşük $\text{CO}_2$ emisyonu** ve **arz güvenilirliği** maddelerini mutlaka yaz; ayrıca trijenerasyonda **`absorpsiyonlu soğutucu`** anahtar kelimesini kaçırma!

---

#### Soru 9.2: Birincil Enerjinin Son Kullanıcıya Kadar Kayıp Grafiği

> **Sınav Etiketi:** ✅ Kesin Çıkmış

Elektrik enerjisi üretimden son kullanıcıya gelinceye kadar **yaklaşık % kaç azalır?** Basamaklı grafikle izah ediniz ve **üretim, iletim, dağıtım** aşamalarında verimliliğin nasıl sağlanabileceğini açıklayınız.

##### Basit Çözüm

* **Basamaklı Kayıp Özeti:**
  `%100 (Birincil enerji)` $\xrightarrow{\text{Üretim kaybı } \%40\text{–}60}$ **`~%40`** $\xrightarrow{\text{İletim kaybı } \sim\%2}$ **`~%38`** $\xrightarrow{\text{Dağıtım kaybı } \%8\text{–}20}$ **`~%18–20`** *(toplam kayıp **~%80**!)*.
* **Verimlilik Yolları:**
  * *Üretim:* Kombine çevrim, kojenerasyon, atık ısı geri kazanımı.
  * *İletim:* Yüksek gerilim, uygun iletken kesiti, reaktif kompanzasyon.
  * *Dağıtım:* Düşük kayıplı trafo, kayıp-kaçak önleme, gerilim regülasyonu, harmonik filtreleme.

##### Konu Anlatımlı Çözüm

**Basamaklı Enerji Akış Şeması (Sınavda Çizilecek Yapı)**

| Aşama | Başlangıç (%) | Aşama Kaybı | Kalan Kullanılabilir (%) |
| :--- | :---: | :---: | :---: |
| **Birincil Enerji (Santral Girişi)** | `%100` | — | `%100` |
| **Üretim (Dönüşüm)** | `%100` | `%40 – %60` *(santral tipine göre)* | **`%40`** |
| **İletim (YG Hatları)** | `%40` | `~%2` | **`%38`** |
| **Dağıtım ve Son Kullanım** | `%38` | `%8 – %20` *(hat + kayıp-kaçak)* | **`%18 – %20`** |

* Sınavda yatay eksene *aşamaları* (Birincil → Üretim → İletim → Dağıtım), düşey eksene **`%100 → %40 → %38 → %18–20`** değerlerini basamak çizgi halinde işaretle.
* **Üretim Aşaması:** Klasik kömürlü/buhar santralinde ısı kaybı en büyük basamaktır (%40–60). Kombine çevrim ve kojenerasyon bu basamağı dramatik biçimde küçültür.
* **İletim ve Dağıtım:** Kayıplar $P_{\text{kayıp}} = 3 I^2 R$ bağıntısıyla azalır; gerilim yükseltildikçe akım düşer, kayıp karesel azalır. Dağıtımda yük dengeleme, düşük kayıplı transformatör ve kaçakların önlenmesi belirleyicidir.

> ⚠️ **Kritik Tuzak:** Bazı öğrenciler `%100` → `%80` sanıp *"kayıp %20"* yazar! Tam tersine: **toplam kayıp yaklaşık %80'dir; son kullanıcıya ulaşan enerji yalnızca ~%18–20'dir!**

---

#### Soru 9.3: Kojenerasyon Teknoloji Seçimi ve Karbondioksit Tasarrufu

> **Sınav Etiketi:** 🎯 Derste Çözülen

**(a)** Bir kojenerasyon yatırımında **gaz motoru** ile **gaz türbini** arasındaki teknoloji seçimi hangi orana göre yapılır? **(b)** Üç kojenerasyon tipini yararlanma oranı, elektrik/ısı oranı ve ömür bakımından karşılaştırınız. **(c)** Kojenerasyonun sağladığı birim $\text{CO}_2$ tasarrufunu ve bir gaz motorundaki atık ısı geri kazanım noktalarını yazınız.

##### Basit Çözüm

* **Seçim Kuralı:**
  * $\text{Elektrik / Isı} \ge 1 \implies$ **Gaz Motoru**
  * $\text{Elektrik / Isı} \le 0{,}8 \implies$ **Gaz Türbini**
  * $0{,}8 < \text{Elektrik / Isı} < 1 \implies$ kapasite ve verim değerlerine göre karar.
* **$\text{CO}_2$ Tasarrufu:** Yaklaşık **$250\text{ kg CO}_2 / \text{MWh}_e$**.
* **Gaz Motoru Atık Isı Noktaları:** Egzoz gazı (buhar/kızgın su), ceket suyu ($70\text{–}85^\circ\text{C}$), yağ soğutma ($70\text{–}85^\circ\text{C}$), turboşarj soğutma ($30\text{–}35^\circ\text{C}$).

##### Konu Anlatımlı Çözüm

**Kojenerasyon Sistemlerinin Karşılaştırma Tablosu**

| Santral Tipi | Enerjiden Yararlanma Oranı | Elektrik / Isı Oranı | Tipik Ömür (yıl) |
| :--- | :---: | :---: | :---: |
| **Dizel / Gaz Motoru** | $0{,}70$ *(modern CHP daha yüksek)* | **$1{,}0$** | $20$ |
| **Gaz Türbini** | $0{,}75$ | **$0{,}6$** | $17$ |
| **Buhar Türbini** | $0{,}80$ | **$0{,}4$** | $30$ |

* **Örnek Karar:** Bir tekstil fabrikası $8\text{ MW}$ elektrik ve $16\text{ MW}$ buhar ısısı talep ediyorsa $E/Q = 8/16 = 0{,}5 \le 0{,}8$ olduğundan **türbinli sistem**; bir hastane/ticari tesis $2\text{ MW}$ elektrik ve $1{,}8\text{ MW}$ ısı talep ediyorsa $E/Q = 1{,}11 \ge 1$ olduğundan **gaz motorlu sistem** seçilir.
* **Yatırım ve Emisyon Kıyaslaması:** Merkezi elektrik için $1.000\text{–}1.400\text{ €/kW}$ + İ&D hattı gerekirken kojenerasyonda **$700\text{–}1.000\text{ €/kW}$** yeterlidir. Gaz motoru enerji dengesi tipik olarak `%100` yakıt → **`%41` elektrik** + geri kazanılabilir atık ısı şeklindedir.

> ⚠️ **Kritik Tuzak:** $E/Q$ eşiklerini ters ezberleme: **Elektrik ihtiyacı yüksekse ($E/Q \ge 1$) motor**, **buhar/ısı ihtiyacı baskınsa ($E/Q \le 0{,}8$) türbin** seçilir!

---

#### Soru 9.4: Binalarda Enerji Performansı (BEP / EKB), Isıl Direnç ve Kamu Kuralları

> **Sınav Etiketi:** 📘 Ek Pekiştirme

**(a)** Isı iletkenlik katsayısı $\lambda = 0{,}040\text{ W/mK}$ ve kalınlığı **$16\text{ cm}$** olan bir yalıtım malzemesinin **ısıl direncini ($R$)** hesaplayınız. **(b)** **Enerji Kimlik Belgesi (EKB)** geçerlilik süresi ve kapsamındaki temel bilgiler nelerdir? **(c)** Kamu binalarındaki temel ısıtma/soğutma sıcaklık kurallarını yazınız.

##### Basit Çözüm

* **(a)** $R = \dfrac{d}{\lambda} = \dfrac{0{,}16\text{ m}}{0{,}040\text{ W/mK}} = \mathbf{4{,}0\text{ m}^2\text{K/W}}$.
* **(b) EKB:** **10 yıl** geçerlidir; binanın enerji ihtiyacını, yalıtımını, HVAC verimini, yenilenebilir oranını ve **A–G** ölçeğinde birincil enerji ile $\text{CO}_2$ salım sınıfını gösterir.
* **(c) Kamu Binaları:** Isıtma sezonunda iç ortam **maks. $22^\circ\text{C}$**; dış ortam **$30^\circ\text{C}$ altındayken** soğutma çalıştırılmaz, soğutmada iç ortam **min. $24^\circ\text{C}$**.

##### Konu Anlatımlı Çözüm

**(a) Birim Dönüşümüne Dikkat**
Kalınlık `cm` olarak verildiğinde mutlaka `m`'ye çevrilir ($16\text{ cm} = 0{,}16\text{ m}$):
$$R = \frac{0{,}16}{0{,}040} = \mathbf{4{,}0\text{ m}^2\text{K/W}}$$
Bir malzemenin yalıtım malzemesi sayılabilmesi için genellikle $10^\circ\text{C}$'de $\lambda \le 0{,}065\text{ W/mK}$ olması gerekir. Soğuk hatlarda yoğuşmayı önlemek için buhar difüzyon direnci yüksek **elastomerik kauçuk**, yüksek sıcaklıklarda ($650^\circ\text{C}$'ye kadar) **taşyünü** tercih edilir.

**(b) BEP Yönetmeliği Kapsam Dışı Yapılar**
Sanayi üretim binaları, toplam kullanım alanı **$50\text{ m}^2$ altı** yapılar, kullanım süresi $2$ yıldan az geçici yapılar, seralar, atölyeler ve ısıtılmayan/soğutulmayan depo, ardiye, ahır gibi yapılar BEP kapsamı dışındadır.

> ⚠️ **Kritik Tuzak:** $R = d/\lambda$ hesabında `16`'yı doğrudan `0,040`'a bölersen `400` bulursun! Mutlaka önce `0,16 m`'ye çevir. Kamu binalarında ise **"Kış: maks 22 °C / Yaz: min 24 °C"** sınırını ters yazma!

<!-- TOPIC_DIVIDER: 10 | 🎓 | SINAV STRATEJİSİ VE SÖZEL SORU BANKASI | Bölüm 10 • Hızlı Formül Tablosu ve 20 Kavramsal Soru -->

## Bölüm 10: Sınav Stratejisi, Hızlı Formül Tablosu ve Sözel Soru Bankası

### 10.1. Sınav Stratejisi ve Kontrol Listesi

* **Hesap makinesi ve birim kontrolü:**
  * **Tarife:** `kr/kWh` ve `kr/kW` ise **`100`'e böl**; güç bedelini **sözleşme gücü** ile çarp; ters tarifede bulduğun fiyatları fatura toplamıyla sağlama yap.
  * **TEP:** `1.000` birimlik katsayı verilmişse **`1.000`'e böl**; alt ısıl değer ($\text{kcal}$) verilmişse **`10^7`'ye böl**.
  * **Motor:** Verim farkında daima **`(1/η_eski − 1/η_yeni)`** kullan; *hurdaya ayrılıyorsa tam fiyat, ilave maliyet soruluyorsa fiyat farkı* ile GÖS hesapla.
  * **ELD:** İlk iterasyonda sınır ihlali çıkarsa o üniteyi sınırda sabitleyip **$\lambda$'yı kalan üniteler için yeniden çöz**; çift sınır ihlalinde toplam güç ve marjinal maliyet şartlarını kontrol et.
  * **Yatırım (NBD):** $t = 0$ yatırımını **iskonto etme**, hurda değerini yalnızca **$t = n$** tek ödeme faktörüyle indirge.
  * **Lamba:** **Adet** çarpanını hem lamba sayısına hem enerjiye uygula; `W` → `kWh` için `1.000`'e böl.
  * **Harmonik ($\mu$):** `1 + (THD%/100)²` kullan; $\mu$ daima **$0 < \mu \le 1$** aralığındadır!

### 10.2. Tek Bakışta Hızlı Formül Tablosu

| Konu | Temel Formül | Kritik Birim / Not |
| :--- | :--- | :--- |
| **TEP (Katsayı)** | $\sum (\text{Miktar} \times K) / 1.000$ | $1\text{ TEP} = 10^7\text{ kcal} \approx 11.600\text{ kWh}$ |
| **TEP (Alt Isıl Değer)** | $\sum (\text{Miktar} \times H_u) / 10^7$ | Ton ↔ kg dönüşümünü kontrol et |
| **Enerji Yoğunluğu & SET** | $\text{EY} = E/D \quad ; \quad \text{SET} = E/P = a/P + b$ | Düşük EY = yüksek verimlilik |
| **Tarife (Çift Puant)** | $\sum E_k f_k + P_s f_{\text{güç}}$ | `kr` → `TL` için `/100`; Özel = $(f_d+f_i+f_{\text{ö}})E_{\text{top}}$ |
| **ELD ($\lambda$ ve Güç)** | $\lambda_n = \frac{2P_T + \sum b_i/a_i}{\sum 1/a_i} \quad ; \quad P_i = \frac{\lambda - b_i}{2a_i}$ | $F_i = a_i P_i^2 + b_i P_i + c_i$ |
| **Kayıplı ELD** | $(2a_i P_i + b_i) \cdot PF_i = \lambda$ | $PF_i = 1 / (1 - \partial P_L / \partial P_i)$ |
| **Basit GÖS** | $I_0 / (\text{Tasarruf} - \text{Bakım})$ | Net yıllık kazanç kullanılır |
| **BD / NBD** | $A \frac{(1+i)^n - 1}{(1+i)^n i} + \frac{H}{(1+i)^n} - I_0$ | $\text{NBD} > 0 \Rightarrow$ KABUL |
| **İVO Enterpolasyon** | $r_1 + \frac{\text{NBD}_1}{\text{NBD}_1 - \text{NBD}_2}(r_2 - r_1)$ | $\text{NBD}_1 > 0,\ \text{NBD}_2 < 0$ |
| **Motor Tasarrufu** | $P \cdot LF \cdot h \cdot \left(\frac{1}{\eta_1} - \frac{1}{\eta_2}\right)$ | $\Delta M = \Delta E \cdot f_e$ |
| **THD & Güç Faktörü** | $\text{THD} = \frac{\sqrt{\sum C_k^2}}{C_1} \quad ; \quad PF = \mu \cos\varphi_1$ | $\mu = \frac{1}{\sqrt{1+(\text{THD}_{\%}/100)^2}}$ |
| **Kompanzasyon & Reaktör** | $Q_c = P(\tan\varphi_1 - \tan\varphi_2) \quad ; \quad n_0 = 1/\sqrt{p}$ | $p=0{,}07 \to 3{,}78$ · $p=0{,}14 \to 2{,}67$ |
| **Lamba Maliyeti** | $(H\cdot\text{ad}/\text{ömür})\cdot F + (H\cdot W\cdot\text{ad}/1000)\cdot f_e$ | $H = \text{yıl} \times \text{günlük sa} \times 365$ |
| **Benzeşim Kanunları** | $Q \propto n \quad ; \quad H \propto n^2 \quad ; \quad P \propto n^3$ | $0{,}8^3 = 0{,}512$ (%48,8 tasarruf) |
| **LCC (Sıralı 8 Terim)** | $C_{ic}+C_{in}+C_e+C_o+C_m+C_s+C_{env}+C_d$ | Pompa/Fan $C_e$: %75 · Kompresör: %80 |
| **Isıl Direnç** | $R = d / \lambda$ | $d$ metre (`m`) cinsinden! |

---

### 10.3. Sözel ve Kavramsal Sınav Soru Bankası (20 Soru)

*(Her sorunun cevabını görmek için altındaki **Cevabı Göster** kutusuna tıklayınız.)*

1. **Enerji yönetimi nedir?**
   * **Cevap:** Enerji kaynaklarının ve enerjinin üretim kalitesi, yaşam standardı ve hizmet düzeyini düşürmeden etkin ve verimli kullanılmasını sağlamak üzere yürütülen eğitim, etüt, ölçüm, izleme, planlama, raporlama ve uygulama faaliyetlerinin bütünüdür.

2. **Enerji verimliliği ile enerji tasarrufu arasındaki fark nedir?**
   * **Cevap:** Enerji verimliliği daha az enerjiyle aynı veya daha fazla iş/ürün elde etmeye odaklanır (teknoloji, tasarım ve proses iyileştirme). Enerji tasarrufu ise enerjinin gereksiz kullanım ve israfını azaltmaya yönelik önlemleri ve davranış değişikliklerini kapsar; enerjiyi hiç kullanmamak veya konfordan vazgeçmek değildir.

3. **Enerji yöneticisinin 5 ana görevi nelerdir?**
   * **Cevap:** (1) Enerji verileri toplama ve analiz, (2) Enerji satın alımının denetlenmesi, (3) Enerji tasarruf imkanlarının değerlendirilmesi, (4) Enerji tasarruf projelerinin denetlenmesi, (5) İletişim ve halkla ilişkiler.

4. **Endüstriyel işletme, ticari bina, kamu binası ve elektrik üretim tesislerinde enerji yöneticisi görevlendirme eşikleri nelerdir?**
   * **Cevap:** Endüstriyel işletme: $\ge 1.000\text{ TEP/yıl}$ ($\ge 50.000\text{ TEP/yıl}$ ise Enerji Yönetim Birimi kurulur); Ticari ve hizmet binaları: $\ge 20.000\text{ m}^2$ veya $\ge 500\text{ TEP/yıl}$; Kamu binaları: $\ge 10.000\text{ m}^2$ veya $\ge 250\text{ TEP/yıl}$; Elektrik üretim tesisleri: $\ge 100\text{ MW}$ kurulu güç. Bildirim her yıl Mart ayı sonuna kadar yapılır.

5. **Bir yatırım projesini ekonomik açıdan değerlendirirken dikkate alınan temel kriterler/parametreler nelerdir?**
   * **Cevap:** Yatırım tutarı ($I_0$), ekonomik ömür ($n$), hurda değeri ($H$), iskonto/faiz oranı ($i$) ve paranın zaman değeri (buna ek olarak yıllık net nakit kazancı / işletme-bakım giderleri).

6. **Basit Geri Ödeme Süresi (GÖS) yönteminin en önemli iki eksikliği nedir?**
   * **Cevap:** (1) Paranın zaman değerini (faiz/iskonto oranını) dikkate almaz, (2) Geri ödemeden sonraki yıllarda elde edilen nakit akımlarını ve hurda değerini göz ardı eder.

7. **Enerji yoğunluğu ile Spesifik Enerji Tüketimi (SET) arasındaki fark nedir?**
   * **Cevap:** Enerji yoğunluğu birim *ekonomik değer* (GSYH veya reel parasal hasıla) başına tüketilen enerjiyi ($\text{TEP}/1.000\text{ USD}$); SET ise birim *fiziksel üretim* başına tüketilen enerjiyi (ör. $\text{Gcal/ton}$ veya $\text{kWh/adet}$) ölçer.

8. **CUSUM (Kümülatif Toplam) grafiğinde negatif ve pozitif eğim ne anlama gelir?**
   * **Cevap:** Negatif eğim ve negatif bölgedeki alanlar hedefin altında enerji tüketildiğini (**iyi performans / tasarruf**), pozitif eğim ise aşırı tüketim ve verim kötüleşmesini gösterir.

9. **Tek terimli ve çift terimli elektrik tarifesi arasındaki temel fark nedir?**
   * **Cevap:** Tek terimli tarifede yalnızca harcanan enerji ($\text{kWh}$) bedeli ödenir. Çift terimli tarifede ise enerji bedeline ek olarak tüketimden bağımsız sabit bir **güç bedeli** ($\text{Sözleşme Gücü} \times \text{Güç Bedeli}$) ödenir; buna karşılık birim $\text{kWh}$ fiyatları daha düşüktür.

10. **Elektrik enerjisinde puant saat dilimi hangisidir ve üç zamanlı tarife ne zaman avantajlıdır?**
    * **Cevap:** Gündüz $06.00\text{–}17.00$, **Puant $17.00\text{–}22.00$** (en pahalı dilim), Gece $22.00\text{–}06.00$ (en ucuz dilim). Üç zamanlı tarife, gece tüketim payı yüksek olan (ör. %35–40+) veya yükünü puanttan geceye kaydırabilen işletmelerde avantajlıdır.

11. **Elektrik motorlarının toplam ömür boyu maliyet dağılımı ve kayıp bileşenleri (%) nasıldır?**
    * **Cevap:** Ömür boyu maliyet: Enerji **%97**, Satın alma **%2**, Sarım/tamir **%1**. Kayıp dağılımı: Stator bakır **%34**, Rotor **%24**, Sac paketi demir **%18**, Genel **%14**, Rulman/fan/sürtünme **%10**.

12. **Sanayide elektrik motorları niçin ihtiyacın üzerinde (büyük) seçilir ve bu durumun olumsuz sonucu nedir?**
    * **Cevap:** Gelecekte kapasite artırımı, yedek motor ihtiyacını azaltma, yük piklerinde güvenlik payı ve kritik proseslerin sürekliliği için büyük seçilirler. Olumsuz yanı; motorların düşük yükte (~%50) düşük verim ve düşük $\cos\varphi$ ile çalışması, yüksek ilk yatırım, büyük şalt malzemesi ve artan enerji kaybıdır.

13. **AC motor hız kontrol yöntemleri ve değişken hız sürücüsünün (VSD) 4 ana bölümü nelerdir?**
    * **Cevap:** Kontrol yöntemleri: Skaler ($U/f$), Vektörel (açık ve kapalı çevrim) ve Doğrudan Moment Kontrolü (DTC). 4 ana bölüm: Doğrultucu, Ara devre (DC bara), Evirici (Inverter) ve Elektronik kontrol/izleme birimi.

14. **LCC (Life Cycle Cost — Ömür Boyu Maliyet) formülünü sırasıyla yazıp terimlerini açıklayınız.**
    * **Cevap:** $LCC = C_{ic} + C_{in} + C_e + C_o + C_m + C_s + C_{env} + C_d$ — sırasıyla: ilk yatırım, kurulum ve devreye alma, enerji (en büyük kalem), işletme, bakım-onarım, arıza ve üretim kaybı, çevresel maliyet, kapatma ve elden çıkarma maliyeti.

15. **Güç faktörü ($PF$) nedir ve $\cos\varphi$'den farkı nedir?**
    * **Cevap:** Güç faktörü, harmonikler dahil aktif gücün toplam görünür güce oranıdır ($PF = P/S = \mu \cdot \cos\varphi_1$). $\cos\varphi_1$ yalnızca temel bileşene ($50\text{ Hz}$) ait yer değiştirme faktörüdür; sistemde harmonik yoksa $PF = \cos\varphi_1$ olur.

16. **Güç kalitesi nedir ve en çok hangi bozucu etkenler tarafından etkilenir?**
    * **Cevap:** Gerilim, akım ve frekanstaki değişimlerin kullanıcının sisteminde arıza veya istenmeyen çalışmaya yol açmamasıdır. En çok etkileyen etkenler: **Gerilim düşmesi (%30 — en yüksek)**, harmonikler (%18), gerilim dengesizliği (%18), gerilim yükselmesi (%13), kesintiler (%13) ve geçici olaylar (%9).

17. **Harmoniklerin elektrik şebekesine ve ekipmanlara başlıca etkileri nelerdir?**
    * **Cevap:** Dalga tepe değerinin (manyetik etki) ve RMS değerinin (termik etki) artması, sigorta atması, kablo/trafo/kondansatör ısınması ve yanması, demir-bakır kayıplarının artışı, rotorda ters manyetik alan, elektronik kart hasarı, haberleşmede veri kaybı ve yüksek nötr akımları.

18. **Kojenerasyon ve trijenerasyon arasındaki yapısal/işlevsel fark nedir; kojenerasyonun başlıca avantajları nelerdir?**
    * **Cevap:** Kojenerasyon (CHP) tek yakıttan aynı anda elektrik + ısı üretir (verim ~%58 → ~%85); trijenerasyon (CCHP) buna **absorpsiyonlu soğutucu** ekleyerek soğutma da üretir. Başlıca avantajları: dışa bağımlılığı azaltır, $\text{CO}_2$ emisyonunu düşürür, çevre kirliliğini azaltır, yakıt çeşitliliği ve arz güvenilirliği sağlar, maliyeti düşürür ve iletim-dağıtım kayıplarını ortadan kaldırır.

19. **Elektrik enerjisi üretimden son kullanıcıya gelinceye kadar yaklaşık % kaça düşer?**
    * **Cevap:** `%100` birincil enerjiden üretimde (%40–60 kayıpla) ~`%40`'a, iletimde (~%2 kayıpla) ~`%38`'e ve dağıtımda (%8–20 kayıp/kaçakla) son kullanıcıda yaklaşık **`%18–20`'ye** düşer (toplam kayıp ~`%80`).

20. **Enerji Kimlik Belgesi (EKB) nedir ve hangi temel bilgileri içerir?**
    * **Cevap:** BEP Yönetmeliği kapsamında **10 yıl geçerli** olan ve binanın enerji performansını belgeleyen sertifikadır. Binanın kullanım alanını ve amacını, yıllık enerji ihtiyacını, yalıtım/HVAC verimini, yenilenebilir enerji oranını ve **A–G** referans ölçeğinde birincil enerji tüketim sınıfı ile yıllık $\text{CO}_2$ salım sınıfını içerir.
