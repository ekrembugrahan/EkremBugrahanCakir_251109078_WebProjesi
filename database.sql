-- Hocam veritabani olusturma ve tablo yapilarini burada tanimladim
CREATE DATABASE IF NOT EXISTS 251109078_kitapkulubu CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;
USE 251109078_kitapkulubu;

-- Kulup tablosu, kuluplerin bilgilerini tutacak
CREATE TABLE IF NOT EXISTS 251109078_kulupler (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ad VARCHAR(255) NOT NULL,
    aciklama TEXT,
    kurulus_tarihi DATE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_turkish_ci;

-- Kullanici tablosu, sifre hashlenerek kaydedilecek
CREATE TABLE IF NOT EXISTS 251109078_kullanicilar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ad_soyad VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    sifre VARCHAR(255) NOT NULL,
    rol ENUM('kullanici', 'admin') DEFAULT 'kullanici',
    kayit_tarihi TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_turkish_ci;

-- Kitap tablosu, her kitap bir kulube ve ekleyen kullaniciya bagli olabilir
CREATE TABLE IF NOT EXISTS 251109078_kitaplar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ad VARCHAR(255) NOT NULL,
    yazar VARCHAR(255) NOT NULL,
    tur VARCHAR(100),
    puan DECIMAL(3,1),
    durum VARCHAR(50),
    kulup_id INT,
    ekleyen_id INT,
    eklenme_tarihi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (kulup_id) REFERENCES 251109078_kulupler(id) ON DELETE SET NULL,
    FOREIGN KEY (ekleyen_id) REFERENCES 251109078_kullanicilar(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_turkish_ci;

-- Ornek Kulupler
INSERT INTO 251109078_kulupler (ad, aciklama, kurulus_tarihi) VALUES 
('Bilim Kurgu Severler', 'Bilim kurgu turuyle ilgilenen okurlar icin', '2023-01-15'),
('Tarih Okumalari', 'Tarih kitaplarina merakli uyeler icin', '2023-05-20'),
('Modern Klasikler', 'Cagdas edebiyatin en iyi eserlerini okuyoruz', '2024-02-10');

-- Ornek Admin Kullanici: sifre "123456" bcrypt ile hashlenmistir
INSERT INTO 251109078_kullanicilar (ad_soyad, email, sifre, rol) VALUES 
('Ekrem Admin', 'admin@kulup.com', '$2b$10$sShv5eIhF6K72idZmHIGGOVFzkl3X5Js2DND222q4NyVye2ZorXze', 'admin');

-- Ornek Kitaplar (site dolu gorunsun diye cok sayida veri ekliyorum)
INSERT INTO 251109078_kitaplar (ad, yazar, tur, puan, durum, kulup_id) VALUES 
('Dune', 'Frank Herbert', 'Bilim Kurgu', 9.5, 'Okunuyor', 1),
('Vakif', 'Isaac Asimov', 'Bilim Kurgu', 9.2, 'Okundu', 1),
('Sapiens', 'Yuval Noah Harari', 'Tarih', 8.8, 'Planlandi', 2),
('1984', 'George Orwell', 'Roman', 9.0, 'Okundu', 3),
('Cesur Yeni Dunya', 'Aldous Huxley', 'Roman', 8.5, 'Okunuyor', 3),
('Yerdeniz Buyucusu', 'Ursula K. Le Guin', 'Fantastik', 8.7, 'Okundu', 1),
('Suç ve Ceza', 'Fyodor Dostoyevski', 'Roman', 9.3, 'Okundu', 3),
('Otostopçunun Galaksi Rehberi', 'Douglas Adams', 'Bilim Kurgu', 8.9, 'Okunuyor', 1),
('Simyaci', 'Paulo Coelho', 'Roman', 7.8, 'Planlandi', 3),
('Nutuk', 'Mustafa Kemal Ataturk', 'Tarih', 9.8, 'Okundu', 2);
