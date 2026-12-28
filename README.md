# Tosya Şifa Bahçesi web sitesi

Astro ile üretilen statik site. Sunucu kodu, veritabanı, form ve çerez yok.

- Geliştirme: `npm run dev`
- Yayın çıktısı: `SITE_URL=https://alan-adiniz.com npm run build` (`dist/` klasörü)
- Telefon, adres ve bağlantılar: `src/isletme.ts`
- Güvenlik başlıkları: `vercel.json` (başka bir sunucuda aynı başlıkları elle tanımlayın)
- Açılış vitrini ve kampanya metinleri: `src/components/Giris.astro`
- Ürünler: `src/urunler.ts`. Gerçek fotoğraf `src/assets/urunler/<Shopier no>.jpg`, stüdyo görseli (varsa) `src/assets/gorsel/<Shopier no>.jpg`
- Raftaki ürünler: `src/components/Raf.astro` ve `src/assets/raf/`
