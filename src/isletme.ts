// İşletme bilgileri tek yerde. Değişiklik yaparken yalnızca burayı düzenleyin.
export const isletme = {
  ad: 'Tosya Şifa Bahçesi',
  slogan: 'Ne aldığınızı bilin',
  telefon: '0545 602 10 52',
  telefonLink: 'tel:+905456021052',
  eposta: 'botanicalzeze@gmail.com',
  instagram: 'https://www.instagram.com/tosyasifabahcesi',
  mesaj: 'https://ig.me/m/tosyasifabahcesi',
  magaza: 'https://www.shopier.com/Botanicalzeze',
  // Adresler ürün etiketlerindeki "Satış Yeri" bilgisinden alındı.
  dukkanlar: [
    { cadde: 'Kore Gazileri Caddesi No: 1', mahalle: 'Cumhuriyet Mahallesi', ilce: 'Tosya, Kastamonu' },
    { cadde: 'Mahmut Bamyacı Sokak No: 1/B', mahalle: 'Pınarbaşı Mahallesi', ilce: 'Tosya, Kastamonu' },
  ],
};
// Sitenin yapımcısı; mobil menüde ve alt bilgide görünür
export const yapimci = { ad: 'Media BCY DİJİTAL', adres: 'https://bariscanyonel.com' };
export const harita = (d: { cadde: string; mahalle: string; ilce: string }) =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${d.cadde}, ${d.mahalle}, ${d.ilce}`);
