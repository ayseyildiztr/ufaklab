# Ufak Adımlar

Ufak Adımlar; 0–6 yaş çocukların gelişimini kaygı odaklı olmayan, gözlem temelli ve uzman yönlendirmesine açık bir şekilde ailelerin yanına taşıyan bir çocuk gelişimi takip platformudur.

İlk sürüm, ebeveynin çocuğun doğum bilgilerini kaydedip aylık gelişim basamaklarını gözlemlediği, evde uygulanabilecek kısa etkinliklere ulaşabildiği ve çocuğu bir uzmana götürürken kullanabileceği gelişim özetini hazırlayabildiği bir web deneyimini hedefler.

Bu depo, ürünün çalışır prototip aşamasını içerir. İçerik klinik tanı koymak amacıyla kullanılmaz.

## Ürün amacı

Ebeveynlerin çocuğunun gelişimini düzenli olarak takip etmesini kolaylaştırmak ve gerekli olduğunda zamanında uzman desteğine yönlendirmek amaçlanır.

Ürün tasarımında temel hedefler:

- Haftalık gelişim kontrolünü gereksiz tekrarlarla uzatmamak
- Her gelişim alanında evde uygulanabilir, kısa ve güvenli etkinlikler sunmak
- Gelişimi “başarısızlık” değil gözlem verisi olarak anlatmak
- Belirli yaşlarda beklenen becerilerin “zorunlu koşul” olmadığını açıklamak
- Kazanılmış becerinin kaybolması veya ciddi kırmızı bayraklarda sakin fakat açık bir uzman yönlendirmesi vermek
- Gelişim kayıtlarını uzmana sunulabilir, kısa ve okunabilir raporlar hâline getirmek

## İlk kapsam

İlk prototip 0–12 ay dönemini hedefler ve aşağıdaki akışları kapsar:

### Ebeveyn hesabı

- Kullanıcı kaydı
- E-posta ve şifre ile giriş
- Güvenli oturum kapatma
- Oturumların SQLite veritabanında tutulması
- Şifrelerin düz metin yerine scrypt hash olarak saklanması

### Çocuk profili

- Çocuk adı
- Doğum tarihi
- Cinsiyet
- Doğum haftası
- Prematüre bilgisi
- Boy, kilo ve baş çevresi ölçümleri
- Birden fazla çocuk desteğine hazırlık

Prototipte prematüre olan çocuklar için düzeltilmiş yaş hesabı ayrı bir modül olarak geliştirilmelidir.

### Gelişim takibi

- Kaba motor
- İnce motor
- Dil ve iletişim
- Bilişsel gelişim
- Sosyal-duygusal gelişim
- Öz bakım becerileri

Gelişim kartlarında ebeveyn gözlemlediği beceriyi işaretler. Bu bilgiler tanı koymaz; çocuğun son gözlemlerinin özetini oluşturur.

### Haftalık etkinlikler

Her geliştirme alanı için kısa süreli oyun, konuşma, hareket ve takip önerileri sunulur. Etkinlikler yaşa, gözlenen beceriye ve aile ortamına göre filtrelenecek şekilde tasarlanır.

### Sağlık takibi

İlk sürüm içinde şu verilerin eklenmesi hedeflenir:

- Aşı takvimi ve hatırlatmalar
- Randevu kaydı
- Boy, kilo ve baş çevresi grafikleri
- Geçmiş ölçüm karşılaştırmaları

### Günlük kayıtlar

Gelişimin tamamı kısa bir geliştirme kontrolünden ibaret değildir. Bunun için uyku, beslenme, ekran süresi, önemli olaylar ve aile notları ayrı olarak kaydedilecektir.

### Raporlama

Gelecek sürümlerde ebeveynin seçtiği döneme ait gözlem kayıtları; gelişim alanları, tamamlanan etkinlikler, sağlık notları ve uzmana gösterilecek sorularla birlikte PDF veya yazdırılabilir rapor hâline getirilecektir.

## Önemli klinik ilkeler

- Uygulama tanı koymaz.
- Gelişim süreci tek bir hafta veya ölçümle değerlendirilmez.
- Gelişim basamakları yaş aralıkları içinde öneri niteliğindedir.
- Kazanılmış bir becerinin kaybolması kırmızı bayrak olarak ele alınmalı ve bekletilmeden uzman desteğine başvurulmalıdır.
- Prematüre çocuklarda kronolojik yaş yerine düzeltilmiş yaş kullanılmalıdır.
- Etkinlikler ve beklentiler uzman onayından geçen içerikler temel alınarak güncellenmelidir.
- Lisans gerektiren tarama testleri kayıtsız veya izinsiz sisteme eklenmez.

M-CHAT-R/F, Denver II ve AGTE gibi testlerin gerçek kullanımında lisans ve kullanım hakkı ayrı olarak değerlendirilmelidir.

## İçerik kaynakları

İçerik geliştirme sürecinde öncelikli kaynaklar:

- CDC Çocuk Gelişimi Kilometre Taşları
- Dünya Sağlık Örgütü çocuk büyüme standartları
- T.C. Sağlık Bakanlığı çocuk izlem rehberleri
- Çocuk gelişimi, çocuk doktorluğu ve özel eğitim alanında uzmanların kurumsal onayı

Her içerik kaynağı; yaş aralığı, kaynak, inceleme tarihi ve uzman onay durumu ile birlikte veri modelinde saklanmalıdır.

## Teknoloji altyapısı

Mevcut prototip:

- React
- Vite
- Vanilla CSS
- Node.js
- Express API
- SQLite
- Node.js `crypto` modülü ile scrypt şifre hashleme
- Oturum tablosu ve rastgele oturum tokenları

Hedef uzun dönem mimari:

- Next.js ve TypeScript
- PostgreSQL
- Prisma
- Recharts
- PWA desteği
- Mobil uygulama için ortak API katmanı

SQLite bu prototipte temel giriş akışını hızlı ve taşınabilir şekilde doğrulamak için seçilmiştir. Üretim ortamında kullanıcı, çocuk, geçmiş ölçüm ve sağlık verileri nedeniyle PostgreSQL kullanılması önerilir.

## Veritabanı modeli

İlk SQLite modelinde şu tablolar bulunur:

### users

Ebeveyn kullanıcı bilgilerini tutar:

- `id`
- `name`
- `email`
- `password_hash`
- `password_salt`
- `created_at`

### sessions

Sunucu tarafında oturumları ve çıkış işlemlerini izlemek için kullanılır:

- `token`
- `user_id`
- `created_at`

Sonraki geliştirme aşamasında aşağıdaki tablolar eklenmelidir:

- `children`
- `growth_records`
- `milestone_definitions`
- `milestone_observations`
- `activities`
- `activity_completions`
- `appointments`
- `vaccinations`
- `daily_logs`
- `reports`
- `consents`
- `audit_logs`

## Proje yapısı

```text
ufaklab/
├── src/
│   ├── App.jsx          # Uygulama ekranları ve kullanıcı akışları
│   ├── App.css          # Bileşen ve sayfa stilleri
│   └── index.css        # Küresel stiller
├── public/              # Statik varlıklar
├── server.mjs           # Express API ve SQLite bağlantısı
├── ufaklab.db           # SQLite veritabanı
├── vite.config.js       # Vite ve geliştirme API proxy yapılandırması
└── package.json
```

## Kurulum

Gereksinimler:

- Node.js 22 veya üzeri
- npm

Bağımlılıkları yükleyin:

```powershell
npm install
```

Geliştirme sunucusunu çalıştırın:

```powershell
npm run dev
```

API sunucusunu ayrı bir terminalde çalıştırın:

```powershell
npm run server
```

Üretim derlemesi:

```powershell
npm run build
```

Derlenmiş uygulama ve API’yi birlikte çalıştırmak için:

```powershell
npm start
```

Varsayılan adresler:

- Vite geliştirme uygulaması: `http://127.0.0.1:5173`
- SQLite API sunucusu: `http://127.0.0.1:3001`

Portlar boşta değilse Vite farklı bir port seçebilir.

## API uçları

### Hesap oluştur

```text
POST /api/register
```

İstek gövdesi:

```json
{
  "name": "Ayşe Yıldız",
  "email": "ayse@example.com",
  "password": "guvenli-sifre"
}
```

### Giriş yap

```text
POST /api/login
```

### Oturumu kapat

```text
POST /api/logout
```

### Oturum kontrolü

Oturum doğrulama uç noktası sonraki sürümde `Authorization: Bearer <token>` desteği ile ayrı bir API katmanına taşınmalıdır.

## Güvenlik ve KVKK yaklaşımı

Bu ürün çocuk ve aile sağlık verilerini işleyebileceği için ilk tasarımdan itibaren aşağıdaki kontroller esas alınmalıdır:

- Açık rıza ve veri işleme amacı kayıtları
- Veri minimizasyonu
- HTTPS zorunluluğu
- Depolama sırasında şifreleme
- Yedekleme ve kurtarma prosedürleri
- Hesap silme ve sağa erişim hakkı süreçleri
- Kullanıcı verilerini silme ve dışa aktarma seçenekleri
- Düzenli erişim denetimleri
- Şüpheli giriş ve oturum geçmişi
- Hastane, uzman veya okul entegrasyonu için ayrı yetki modeli
- Veritabanının bulunduğu ülke ve alt yüklenici süreçlerinin hukuki onayı

Uygulamada açık rıza metinleri; sözleşme metni olarak değil, veri işleme amacıyla ayrı ve anlaşılır adımlarla sunulmalıdır.

## Yol haritası

### Aşama 0 — Keşif

- Ebeveyn ve uzman görüşmeleri
- Klinik ve yasal kapsamın belirlenmesi
- Kaynak ve lisans araştırması

### Aşama 1 — İçerik ve tasarım

- 0–12 ay gelişim tablosu
- Ekran akışları
- Veri modeli
- Uzman onay süreçleri

### Aşama 2 — MVP

- Kullanıcı hesabı
- Çocuk profili
- Aylık gelişim kontrolü
- Haftalık etkinlikler
- Aşı hatırlatmaları
- SQLite prototipinden PostgreSQL’e geçiş

### Aşama 3 — Pilot

- 20–30 aile ile kontrollü kullanım
- Kullanılabilirlik gözlemleri
- Dil ve yönlendirme düzeltmeleri
- İçerik hatalarının uzman tarafından incelenmesi

### Aşama 4 — Genişleme

- 1–6 yaş geliştirme içeriği
- Boy, kilo ve baş çevresi grafikleri
- Yazdırılabilir gelişim raporu
- Uzman paneli
- Birden fazla çocuk desteği

### Aşama 5 — İleri ürün

- Kişiselleştirilmiş haftalık plan
- Yapay zekâ destekli soru asistanı
- PWA
- Mobil bildirimler
- Mobil uygulama

## Pilot hazırlık kriterleri

Pilot başlamadan önce:

- İçeriklerin uzman tarafından imzalanmış olması
- Kırmızı bayrakların yanlışlıkla geciktirilmemesi
- Veri silme ve hesabı kapatma akışlarının çalışması
- Oturum güvenliğinin doğrulanması
- Rapor çıktısının anlaşılır olması
- Prematüre yaş hesaplamasının test edilmesi
- Lisans gerektiren testlerin kapsam dışı tutulması

## Bilinen prototip sınırları

Mevcut sürüm bir tasarım ve teknik doğrulama prototipidir. Henüz aşağıdaki özellikler tam olarak uygulanmamıştır:

- Çocuk verilerinin kalıcı profilde tutulması
- Gerçek tıbbi içerik kaynağı eşleştirmesi
- Uzman onay iş akışı
- PDF rapor üretimi
- E-posta ve bildirim sistemi
- İki faktörlü kimlik doğrulama
- Oturum süresi ve yenileme mekanizması
- KVKK veri talepleri paneli
- Production düzeyinde PostgreSQL yapılandırması

## Lisans

Bu depo ürün prototipini içerir. Üretime geçmeden önce klinik onaylı içerik lisansları, yazılım lisansı, sağlık verisi işleme sözleşmeleri ve çocuk verilerine ilişkin hukukî değerlendirme tamamlanmalıdır.
