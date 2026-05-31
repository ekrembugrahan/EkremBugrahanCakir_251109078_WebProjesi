# Kitap Kulübü Yönetim Sistemi
Öğrenci Numarası: 251109078

Bu proje, Node.js, Express ve MySQL kullanılarak geliştirilmiş bir kitap kulübü yönetim sistemidir. Öğrenci projesi seviyesinde, modern ve temiz bir yapıda hazırlanmıştır.

## Kurulum Adımları
Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1. **Gerekli Paketlerin Kurulumu:**
   Terminalde proje dizinindeyken aşağıdaki komutu çalıştırın:
   ```bash
   npm install
   ```

2. **Veritabanı Kurulumu (Tamamen Otomatik!):**
   - XAMPP, WAMP veya benzeri bir sunucu ile MySQL'i başlatın.
   - **Manuel kuruluma gerek yoktur!** Sunucu ilk kez çalıştırıldığında, MySQL üzerinde `251109078_kitapkulubu` adında veritabanı yoksa otomatik olarak oluşturulacak ve `database.sql` içerisindeki tüm tablolar ile örnek veriler otomatik yüklenecektir. (Eğer phpMyAdmin üzerinden incelemek isterseniz yine manuel olarak da `database.sql` dosyasını içe aktarabilirsiniz.)

3. **.env Dosyası Ayarları:**
   Proje ana dizinindeki `.env` dosyasını kendi MySQL bilgilerinize göre güncelleyin (Eğer XAMPP kullanıyorsanız genelde şifre boştur).
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=251109078_kitapkulubu
   ```

4. **Projeyi Başlatma:**
   Geliştirme modu için:
   ```bash
   npm run dev
   ```
   veya normal başlatma için:
   ```bash
   npm start
   ```

5. Tarayıcınızda `http://localhost:3000` adresine giderek siteyi görüntüleyebilirsiniz.

## Admin Giriş Bilgileri
Sisteme admin olarak giriş yapabilmek için, örnek admin hesabını kullanabilir veya veritabanından `251109078_kullanicilar` tablosundaki herhangi bir kullanıcının `rol` sütununu `admin` olarak güncelleyebilirsiniz.
Normal kayıt sayfasından açılan yeni hesaplar artık otomatik olarak **"kullanici"** rolü ile açılmaktadır.

## Kullanılan Teknolojiler
- **Backend:** Node.js, Express.js
- **Veritabanı:** MySQL (mysql2/promise kütüphanesi ve pool mimarisi ile)
- **Güvenlik:** express-session, bcrypt, temel güvenlik header ayarları
- **Frontend:** Özel Tasarım HTML/CSS (Frameworksüz), Vanilla JS (Toast bildirimleri, Yükleniyor animasyonları, AJAX/Fetch API)
