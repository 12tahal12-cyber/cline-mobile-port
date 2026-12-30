# Cline Mobile Port v0.8
1. Bu ZIP'i aç. İçindeki server.mjs ve package.json dosyalarını GitHub deposunun kökünde eskilerinin üzerine yükle. VERSION ve README.md bilgi içindir.
2. Render başlangıç komutu node server.mjs. Ek paket veya public klasörü gerekmez.
3. Dağıtım tamamlanınca https://cline-mobile-port.onrender.com/api/health adresindeki version değerinin 0.8 olduğunu kontrol et.
4. Telefonunda Chrome ile https://cline-mobile-port.onrender.com adresini aç. Eski HTML ile paketlenmiş bir APK bağımsızdır. Güncel HTML ile yeniden paketlemek gerekir.

NVIDIA anahtarı yalnızca NVIDIA isteklerinde Render'a iletilir. Groq seçersen sohbet doğrudan Groq'a gider ve ayrı Groq anahtarı gerekir. Mevcut sohbet sağlayıcı değişiminde onaydan sonra gönderilir. Sunucuya anahtar ekleme. Hatırlama açıksa tarayıcı yerel depolamasına şifresiz kaydedilir. Paylaşılan cihazda kapat. Ayarlar > Gerçek yanıtı test et tek bir kısa mesaj gönderir. NVIDIA metin sohbetinde 12 saniye içinde ilk içerik gelmezse veya geçici bir hata olursa ikinci modele istek yapılabilir. İlk metin geldiğinde diğeri durdurulur. Ek kota kullanılabilir. Ayarlardan kapatılabilir.

Gemma 3 1B yerel metin seçeneğidir. İlk kullanımda Transformers.js 4.4.0, ONNX Runtime ve Hugging Face model verileri indirilir. Yaklaşık 900 MB veri, çalışma sırasında daha fazla RAM gerekir. Yetersiz depolamada tekrar indirebilir. Kısa metinler içindir. Küçük modeller yanlış yanıt verebilir.

Kod bloklarında dosya kartına dokun. Tam yanıtı TXT olarak almak için altındaki indirme simgesini kullan. İçerik otomatik çalıştırılmaz. Bazı APK oluşturucuların WebView bileşeni dosya indirme, mikrofon veya paylaşımı engelleyebilir. Chrome ile dene.
