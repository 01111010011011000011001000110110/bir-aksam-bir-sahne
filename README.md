# Bir Akşam, Bir Sahne ❤️

Fotoğraf yüklemeden oynanabilen, iki stilize 3D karakterin eşlik ettiği romantik ve seçimli bir hikâye oyunu.

## Özellikler

- Şifreli açılış ekranı (oyun şifresi: `26112026`)
- 6 ana sahne ve tamamlanabilir bir final
- Her sahnede diyaloglar ve oyuncu seçimleri
- Seçimlerin puana ve final anlatımına etkisi
- Hikâye ilerlemesini aynı tarayıcıda otomatik kaydetme
- Baştan başlatma ve önceki sahneye dönme
- Fare, dokunmatik ekran ve mobil cihaz desteği
- Three.js ile tarayıcıda üretilen stilize karakterler ve sahne dekorları
- GitHub Actions ile otomatik GitHub Pages dağıtımı

## Yerel olarak çalıştırma

Node.js 20 veya 22 önerilir.

```bash
npm install
npm run dev
```

Tarayıcıda Vite'ın gösterdiği yerel adresi açın.

Üretim sürümünü kontrol etmek için:

```bash
npm run build
npm run preview
```

## GitHub'a yükleme ve yayınlama

1. GitHub'da yeni bir repository oluşturun. Örneğin: `bir-aksam-bir-sahne`.
2. Bu klasörün içindeki **tüm dosyaları ve `.github` klasörünü** repository'nin kök dizinine yükleyin.
3. GitHub repository sayfasında **Settings → Pages → Build and deployment → Source** alanını **GitHub Actions** olarak seçin.
4. `main` branch'ine push yaptığınızda `.github/workflows/deploy.yml` otomatik olarak projeyi derler ve Pages'e yayınlar.
5. Repository'nin **Actions** sekmesinden `Deploy to GitHub Pages` iş akışının tamamlanmasını bekleyin. Başarılı olduğunda Pages adresi Actions/Deploy adımında görünür.

Vite yapılandırması GitHub Actions sırasında repository adını otomatik okuyarak doğru `/repository-name/` taban yolunu kullanır. Repository adını değiştirseniz de ayrıca `vite.config.ts` düzenlemeniz gerekmez.

### Git komutları

Repository'yi bilgisayarınıza klonladıktan sonra proje klasöründe:

```bash
git add .
git commit -m "Add Bir Akşam Bir Sahne game"
git push origin main
```

## Hikâye ve kayıt

- Açılış şifresi: `26112026`
- Seçimler aynı cihazdaki tarayıcının `localStorage` alanında tutulur.
- Başka cihazda açıldığında kayıt otomatik taşınmaz; oyun o cihazda baştan başlar.
- Hikâyeyi sıfırlamak için oyun içindeki **Baştan başla** düğmesini kullanın.

## Teknik notlar

- React, TypeScript, Vite, Three.js, React Three Fiber, Drei ve Framer Motion kullanır.
- Karakterler fotoğraflardan üretilmemiştir; prosedürel ve stilize 3D tasarımlardır.
- Uygulama için API anahtarı veya backend gerekmez.
- Şifre ekranı hikâyeye giriş için görsel bir kilittir; istemci tarafında bulunduğundan gerçek güvenlik/kimlik doğrulama sağlamaz.
