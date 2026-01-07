# Hava Durumu Uygulaması

## Başlarken

Sırasıyla aşağıdaki adımları takip ederek projeyi kendi bilgisayarınızda çalıştırabilirsiniz.

### 1. Projeyi Klonlayın

```bash
git clone <repo-url>
cd havadurumu
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
# veya
yarn
# veya
pnpm install
```

### 3. API Anahtarını Yapılandırın

Bu uygulama hava durumu verilerini çekmek için **WeatherAPI.com** servisini kullanır.

1. [https://www.weatherapi.com/](https://www.weatherapi.com/) adresine gidin ve üye olun.
2. Üyelik panelinden kendi API anahtarınızı (API Key) alın.
3. Proje ana dizininde `.env.local` adında bir dosya oluşturun.
4. Aşağıdaki satırı bu dosyaya ekleyin ve `AP_ANAHTARINIZ` kısmına aldığınız anahtarı yapıştırın:

```env
NEXT_PUBLIC_WEATHER_API_KEY=AP_ANAHTARINIZ
```

### 4. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresine giderek uygulamayı görebilirsiniz.

## Özellikler

- Anlık hava durumu
- Günlük ve haftalık tahminler
- Şehir arama
- Detaylı hava verileri (Nem, Rüzgar, vb.)
