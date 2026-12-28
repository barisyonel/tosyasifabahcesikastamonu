import type { ImageMetadata } from 'astro';

// Ürün eklemek için: fotoğrafı src/assets/urunler/<Shopier ürün no>.jpg olarak koyun ve aşağıya bir satır ekleyin.
// Fiyat bilerek yok; güncel fiyat Shopier'de.
// Stüdyo görseli varsa src/assets/gorsel/<no>.jpg olarak durur ve gerçek fotoğrafın yerine gösterilir. Yoksa gerçek fotoğraf görünür.
export type Urun = { id: string; grup: string; tur: string; ad: string; miktar: string };

export const gruplar = [
  { id: 'bitkiler', ad: 'Kurutulmuş bitkiler ve çaylar', kisa: 'Bitkiler ve çaylar', kapak: '43807771', metin: 'Çaylar, tohumlar, baharatlar ve bitki tozları.', ayrica: 'karnıyarık otu tohumu, defne tohumu, kekik, havlıcan, zencefil, karabiber ve ham kakao' },
  { id: 'yaglar', ad: 'Yağlar ve hidrosoller', kisa: 'Yağlar ve hidrosoller', kapak: '24580155', metin: 'Soğuk sıkım sabit yağlar, uçucu yağlar ve hidrosoller.', ayrica: 'aspir, keten tohumu, çörek otu, susam, ceviz, avokado ve zeytin yağı; nane, karanfil ve kekik hidrosolü' },
  { id: 'bakim', ad: 'Sabunlar ve kişisel bakım', kisa: 'Sabun ve bakım', kapak: '28372809', metin: 'Elle dökülen sabunlar, serumlar ve banyo ürünleri.', ayrica: 'katı şampuan, cilt bakım serumu, bakım merhemleri ve lavantalı banyo tuzu' },
  { id: 'mutfak', ad: 'Sirkeler ve yöresel lezzetler', kisa: 'Sirke ve lezzetler', kapak: '41878067', metin: 'Sirke, pekmez, bal, tahin ve şuruplar.', ayrica: 'biberiye, hayıt, kekik, üzüm, çilek, aronya ve kızılcık sirkesi, dut pekmezi, petek bal, polen, nar ekşisi, siyah sarımsak ve diyet ekmekler' },
  { id: 'ev', ad: 'Tütsüler ve ev kokuları', kisa: 'Tütsü ve ev', kapak: '23933944', metin: 'Tütsüler, buhurdanlıklar, lavanta ve el işi hediyeler.', ayrica: 'difüzörler, oda kokuları, doğal taşlar ve dönem dönem bakır ile taş baskı ürünler' },
];

export const urunler: Urun[] = [
  { id: "44568684", grup: "bitkiler", tur: "Çiçek ve yaprak", ad: "Altınbaşak çiçeği", miktar: "30 g" },
  { id: "43807842", grup: "bitkiler", tur: "Çiçek ve yaprak", ad: "Sığır kuyruğu otu", miktar: "35 g" },
  { id: "43807771", grup: "bitkiler", tur: "Çiçek ve yaprak", ad: "Karabaş otu", miktar: "35 g" },
  { id: "38966459", grup: "bitkiler", tur: "Çiçek ve yaprak", ad: "Yasemin çiçeği", miktar: "20 g" },
  { id: "31263274", grup: "bitkiler", tur: "Çiçek ve yaprak", ad: "Beyaz çay", miktar: "50 g" },
  { id: "29650623", grup: "bitkiler", tur: "Çiçek ve yaprak", ad: "Gül hatmi", miktar: "30 g" },
  { id: "29626776", grup: "bitkiler", tur: "Çiçek ve yaprak", ad: "Mercanköşk", miktar: "30 g" },
  { id: "41022819", grup: "bitkiler", tur: "Tohum", ad: "Çörek otu tohumu", miktar: "250 g" },
  { id: "29650460", grup: "bitkiler", tur: "Tohum", ad: "Kenevir tohumu", miktar: "100 g" },
  { id: "25917784", grup: "bitkiler", tur: "Toz ve baharat", ad: "Toz zerdeçal", miktar: "70 g" },
  { id: "27263270", grup: "bitkiler", tur: "Toz ve baharat", ad: "Toz salep", miktar: "25 g" },
  { id: "25917520", grup: "bitkiler", tur: "Toz ve baharat", ad: "Öğütülmüş dağ sumağı", miktar: "100 g" },
  { id: "37867540", grup: "yaglar", tur: "Sabit yağ", ad: "Hindistan cevizi yağı", miktar: "" },
  { id: "28509061", grup: "yaglar", tur: "Sabit yağ", ad: "Jojoba yağı", miktar: "20 ml" },
  { id: "28372995", grup: "yaglar", tur: "Uçucu yağ", ad: "Lavanta yağı", miktar: "5 ml" },
  { id: "28373037", grup: "yaglar", tur: "Uçucu yağ", ad: "Gül yağı", miktar: "2 ml" },
  { id: "28509688", grup: "yaglar", tur: "Uçucu yağ", ad: "Ylang ylang yağı", miktar: "5 ml" },
  { id: "25288729", grup: "yaglar", tur: "Uçucu yağ", ad: "Bergamot yağı", miktar: "5 ml" },
  { id: "25288765", grup: "yaglar", tur: "Uçucu yağ", ad: "Portakal yağı", miktar: "5 ml" },
  { id: "28461896", grup: "yaglar", tur: "Hidrosol", ad: "Lavanta hidrosolü", miktar: "100 ml" },
  { id: "24580155", grup: "yaglar", tur: "Hidrosol", ad: "Gül hidrosolü", miktar: "100 ml" },
  { id: "24580158", grup: "yaglar", tur: "Hidrosol", ad: "Biberiye hidrosolü", miktar: "100 ml" },
  { id: "28372809", grup: "bakim", tur: "Sabun", ad: "Lavanta sabunu", miktar: "" },
  { id: "28372846", grup: "bakim", tur: "Sabun", ad: "Zeytinyağlı sabun", miktar: "" },
  { id: "28372765", grup: "bakim", tur: "Sabun", ad: "Kefir sabunu", miktar: "" },
  { id: "24579456", grup: "bakim", tur: "Sabun", ad: "Defne sabunu", miktar: "" },
  { id: "24579452", grup: "bakim", tur: "Sabun", ad: "Bıttım sabunu", miktar: "" },
  { id: "23737590", grup: "bakim", tur: "Sabun", ad: "Keçi sütü sabunu", miktar: "" },
  { id: "49850417", grup: "bakim", tur: "Serum ve bakım seti", ad: "Saç bakım seti", miktar: "" },
  { id: "49363777", grup: "bakim", tur: "Serum ve bakım seti", ad: "Sakal bıyık bakım serumu", miktar: "10 ml" },
  { id: "49319116", grup: "bakim", tur: "Serum ve bakım seti", ad: "Kaş kirpik serumu", miktar: "10 ml" },
  { id: "44568957", grup: "bakim", tur: "Banyo ve dudak bakımı", ad: "El, ayak ve banyo topu", miktar: "3 adet" },
  { id: "24579391", grup: "bakim", tur: "Banyo ve dudak bakımı", ad: "Dudak nemlendirici", miktar: "" },
  { id: "38966335", grup: "bakim", tur: "Sabun", ad: "Kurumsal hediyelik sabunlar", miktar: "" },
  { id: "41878067", grup: "mutfak", tur: "Pekmez, bal ve tahin", ad: "Manavgat susam tahini", miktar: "1 kg" },
  { id: "28593511", grup: "mutfak", tur: "Pekmez, bal ve tahin", ad: "Andız pekmezi", miktar: "230 g" },
  { id: "28593488", grup: "mutfak", tur: "Pekmez, bal ve tahin", ad: "Keçiboynuzu pekmezi", miktar: "230 g" },
  { id: "38997445", grup: "mutfak", tur: "Şurup ve kuru meyve", ad: "Karadut şurubu", miktar: "250 ml" },
  { id: "28593545", grup: "mutfak", tur: "Pekmez, bal ve tahin", ad: "Çörek otlu bal", miktar: "240 g" },
  { id: "31234595", grup: "mutfak", tur: "Şurup ve kuru meyve", ad: "Dut kurusu", miktar: "120 g" },
  { id: "23876984", grup: "mutfak", tur: "Sirke", ad: "Gül sirkesi", miktar: "" },
  { id: "23877075", grup: "mutfak", tur: "Sirke", ad: "Alıç sirkesi", miktar: "" },
  { id: "25917725", grup: "mutfak", tur: "Sirke", ad: "Kuşburnu sirkesi", miktar: "500 ml" },
  { id: "23894851", grup: "mutfak", tur: "Sirke", ad: "Elma sirkesi", miktar: "" },
  { id: "23940205", grup: "mutfak", tur: "Sirke", ad: "Lavanta sirkesi", miktar: "" },
  { id: "28372883", grup: "ev", tur: "Buhurdanlık", ad: "Yaprak detaylı buhurdanlık", miktar: "" },
  { id: "23933944", grup: "ev", tur: "Buhurdanlık", ad: "Terakota buhurdanlık", miktar: "" },
  { id: "23933960", grup: "ev", tur: "Buhurdanlık", ad: "Otantik buhurdanlık", miktar: "" },
  { id: "24034897", grup: "ev", tur: "Tütsü", ad: "Adaçayı tütsü", miktar: "" },
  { id: "24034971", grup: "ev", tur: "Tütsü", ad: "Lavanta tütsü", miktar: "" },
  { id: "37972030", grup: "ev", tur: "Lavanta ve koku", ad: "Lavanta demeti", miktar: "" },
  { id: "24050704", grup: "ev", tur: "Lavanta ve koku", ad: "Ham bez lavanta kesesi", miktar: "" },
  { id: "24580466", grup: "ev", tur: "Lavanta ve koku", ad: "Keçe kurutma ve koku topu", miktar: "" },
  { id: "49363741", grup: "ev", tur: "Hediyelik", ad: "İsmid sürmesi ve pirinç sürmedanlık", miktar: "" },
  { id: "28088483", grup: "ev", tur: "Hediyelik", ad: "Aromaterapi hediye paketi", miktar: "" },
];

type Dosyalar = Record<string, { default: ImageMetadata }>;
const fotolar: Dosyalar = import.meta.glob('./assets/urunler/*.jpg', { eager: true });
const gorseller: Dosyalar = import.meta.glob('./assets/gorsel/*.jpg', { eager: true });
// Stüdyo görseli, yoksa gerçek fotoğraf
export const foto = (id: string) => (gorseller[`./assets/gorsel/${id}.jpg`] ?? fotolar[`./assets/urunler/${id}.jpg`]).default;
export const gercekFoto = (id: string) => fotolar[`./assets/urunler/${id}.jpg`].default;
export const adres = (id: string) => `https://www.shopier.com/Botanicalzeze/${id}`;
