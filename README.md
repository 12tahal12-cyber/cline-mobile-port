# Cline Mobile Port v0.1

Bağımsız, resmi olmayan NVIDIA sohbet istemcisi. Sürüm adları bundan sonraki güncellemelerde v0.2, v0.3 şeklinde ilerler.

## Render ile yayınlama
1. ZIP dosyasını çıkar. İçindeki `package.json`, `server.mjs`, `public` klasörü ve diğer dosyaları bir GitHub deposunun köküne yükle.
2. Render.com'da New → Web Service, GitHub deponu seç, Node kullan. Build Command: `npm install`. Start Command: `npm start`.
3. Render HTTPS adresini aç. Sunucu aynı HTML arayüzünü otomatik sunar. Arkadaşına adresi gönder.
4. Model seç, kendi NVIDIA API anahtarını gir. Anahtar kalıcı depoya kaydedilmez; sunucu üzerinden NVIDIA'ya iletilir.

## Tek HTML dosyası
Tek HTML'de CSS, JS ve logo gömülüdür. Chrome gibi JavaScript çalıştıran bir tarayıcıyla aç. Dosyayı WPS benzeri belge görüntüleyici yerine tarayıcı ile aç. İnternet üzerinden model kullanmak için API penceresinde güvenilir Render HTTPS adresini gir. Sunucu üzerinden açılırsa ek adres gerekmez. Sesli konuşma için HTTPS üzerinden açmak en uyumlu seçenektir. HTML arayüzü çevrimdışı görünür, model yanıtı internet gerektirir.

## Yerel sunucu
Node.js 20+ ile `npm start`, ardından http://localhost:3000. Termux veya Ubuntu arkadaşında gerekli değildir.

## Sınırlar
- Fotoğraf ve video desteği NVIDIA modeline bağlı. Metin/kod dosyaları desteklenir, PDF/DOCX ayrıştırılmaz.
- Sesli konuşma tarayıcının ses tanıma ve sesli okuma özelliğine bağlıdır. Model ve katalog erişimi NVIDIA hesabına bağlıdır.
- Cline'ın terminal çalıştırma ve proje dosyaları üzerinde işlem yapma özelliklerini içermez.
- Cline logosu resmi açık kaynak projesinden alınmıştır: https://github.com/cline/cline/blob/main/docs/assets/cline-icon-white.svg. Cline markası ilgili sahibine aittir; bu resmi Cline uygulaması değildir.
- Canlı NVIDIA API ve sunucu yayını bu paket hazırlanırken denenmedi.
