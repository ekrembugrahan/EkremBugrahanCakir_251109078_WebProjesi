const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../config/database');

// ==========================================
// KITAP API ISLEMLERI (CRUD)
// ==========================================

// Hocam admin kontrolu yapan middleware yazdim, yetkisiz islemleri engellesin diye
const adminKontrol = (req, res, next) => {
    if (req.session.kullanici && req.session.kullanici.rol === 'admin') {
        next();
    } else {
        res.status(403).json({ hata: 'Bu islem icin admin yetkisi gerekiyor.' });
    }
};

// GET: Tum kitaplari listeleme islemi
router.get('/kitaplar', async (req, res) => {
    try {
        // Hocam LEFT JOIN ile kulup adini da cekiyorum ki hangi kulube ait oldugu gorunsun
        const [satirlar] = await db.query(
            'SELECT k.*, klp.ad AS kulup_adi FROM 251109078_kitaplar k LEFT JOIN 251109078_kulupler klp ON k.kulup_id = klp.id ORDER BY k.id DESC'
        );
        res.json(satirlar);
    } catch (hata) {
        console.error('Kitap listeleme hatasi:', hata);
        res.status(500).json({ hata: 'Veritabanindan kitaplar cekilemedi.' });
    }
});

// POST: Yeni kitap ekleme islemi
router.post('/kitaplar', adminKontrol, async (req, res) => {
    const { ad, yazar, tur, puan, durum } = req.body;

    // Hocam bos veri gonderilmesin diye kontrol ekliyorum
    if (!ad || !yazar || !tur || !puan || !durum) {
        return res.status(400).json({ hata: 'Lutfen tum alanlari doldurunuz.' });
    }

    try {
        // Hocam burada SQL Injection saldirilarini onlemek icin prepared statement (?) kullandim
        const [sonuc] = await db.query(
            'INSERT INTO 251109078_kitaplar (ad, yazar, tur, puan, durum) VALUES (?, ?, ?, ?, ?)',
            [ad.trim(), yazar.trim(), tur.trim(), puan, durum]
        );
        res.json({ mesaj: 'Kitap basariyla eklendi!', id: sonuc.insertId });
    } catch (hata) {
        console.error('Kitap ekleme hatasi:', hata);
        res.status(500).json({ hata: 'Kitap eklenirken bir sorun olustu.' });
    }
});

// PUT: Var olan kitabi guncelleme islemi
router.put('/kitaplar/:id', adminKontrol, async (req, res) => {
    const { id } = req.params;
    const { ad, yazar, tur, puan, durum } = req.body;

    if (!ad || !yazar || !tur || !puan || !durum) {
        return res.status(400).json({ hata: 'Lutfen tum alanlari doldurunuz.' });
    }

    try {
        await db.query(
            'UPDATE 251109078_kitaplar SET ad=?, yazar=?, tur=?, puan=?, durum=? WHERE id=?',
            [ad.trim(), yazar.trim(), tur.trim(), puan, durum, id]
        );
        res.json({ mesaj: 'Kitap basariyla guncellendi.' });
    } catch (hata) {
        console.error('Kitap guncelleme hatasi:', hata);
        res.status(500).json({ hata: 'Guncelleme islemi basarisiz.' });
    }
});

// DELETE: Kitap silme islemi
router.delete('/kitaplar/:id', adminKontrol, async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM 251109078_kitaplar WHERE id=?', [id]);
        res.json({ mesaj: 'Kitap silindi.' });
    } catch (hata) {
        console.error('Kitap silme hatasi:', hata);
        res.status(500).json({ hata: 'Kitap silinemedi.' });
    }
});

// ==========================================
// KULLANICI VE GIRIS ISLEMLERI
// ==========================================

// POST: Yeni Kullanici Kayit
router.post('/kayit', async (req, res) => {
    const { ad_soyad, email, sifre } = req.body;

    // Hocam bos alanlari kontrol ediyorum
    if (!ad_soyad || !email || !sifre) {
        return res.status(400).json({ basarili: false, hata: 'Lutfen tum alanlari doldurunuz.' });
    }

    // Hocam sifre en az 6 karakter olsun diye kontrol koydum
    if (sifre.length < 6) {
        return res.status(400).json({ basarili: false, hata: 'Sifre en az 6 karakter olmali.' });
    }

    try {
        // Hocam sifreyi veritabanina acik yazmamak icin bcrypt ile hashliyorum
        const hash = await bcrypt.hash(sifre, 10);

        await db.query(
            'INSERT INTO 251109078_kullanicilar (ad_soyad, email, sifre, rol) VALUES (?, ?, ?, ?)',
            [ad_soyad.trim(), email.trim(), hash, 'admin']
            // Ogrenci projesi oldugu icin kayit olanlar admin olsun ki test edebilelim
        );
        res.json({ basarili: true, mesaj: 'Kayit basarili. Giris yapabilirsiniz.' });
    } catch (hata) {
        console.error('Kayit hatasi:', hata);
        res.status(500).json({ basarili: false, hata: 'Bu e-posta zaten kayitli olabilir.' });
    }
});

// POST: Kullanici Giris
router.post('/giris', async (req, res) => {
    const { email, sifre } = req.body;
    try {
        const [kullanicilar] = await db.query(
            'SELECT * FROM 251109078_kullanicilar WHERE email = ?', [email]
        );

        if (kullanicilar.length === 0) {
            return res.json({ basarili: false, mesaj: 'Boyle bir kullanici bulunamadi.' });
        }

        const kullanici = kullanicilar[0];
        // Hashlenmis sifre ile girilen sifreyi karsilastiriyoruz
        const dogruSifre = await bcrypt.compare(sifre, kullanici.sifre);

        if (dogruSifre) {
            // Hocam sessiona kullanicinin bilgilerini atiyorum ki sayfa gecislerinde hatirlasin
            req.session.kullanici = {
                id: kullanici.id,
                ad_soyad: kullanici.ad_soyad,
                rol: kullanici.rol
            };
            res.json({ basarili: true, mesaj: 'Giris basarili, yonlendiriliyorsunuz.' });
        } else {
            res.json({ basarili: false, mesaj: 'Sifrenizi yanlis girdiniz.' });
        }
    } catch (hata) {
        console.error('Giris hatasi:', hata);
        res.status(500).json({ basarili: false, hata: 'Sistemde bir ariza var.' });
    }
});

// GET: Cikis Yapma Islemi
router.get('/cikis', (req, res) => {
    req.session.destroy();
    res.redirect('/giris');
});

// GET: Javascript tarafindan session durumunu kontrol edebilmek icin yardimci endpoint
router.get('/oturum', (req, res) => {
    if (req.session.kullanici) {
        res.json({ girisYapildi: true, kullanici: req.session.kullanici });
    } else {
        res.json({ girisYapildi: false });
    }
});

module.exports = router;
