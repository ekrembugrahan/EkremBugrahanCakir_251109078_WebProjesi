const express = require('express');
const router = express.Router();
const path = require('path');

// Hocam sayfalari gondermek icin tekrara dusmemek adina bu fonksiyonu yazdim
const gonderSayfa = (sayfa) => (req, res) => {
    res.sendFile(path.join(__dirname, '../views', sayfa));
};

// Ana sayfa rotasi
router.get('/', gonderSayfa('index.html'));

// Kitap listesinin gosterilecegi sayfa
router.get('/kitaplar', gonderSayfa('kitaplar.html'));

// Giris ve Kayit sayfasi
router.get('/giris', (req, res) => {
    // Eger hali hazirda giris yapmissa direkt admine yonlendiriyorum
    if (req.session.kullanici) {
        return res.redirect('/admin');
    }
    res.sendFile(path.join(__dirname, '../views', 'giris.html'));
});

// Iletisim formu sayfasi
router.get('/iletisim', gonderSayfa('iletisim.html'));

// Admin paneli rotasi (Guvenlik korumali)
// Hocam burada session kontrolu yaptim giris olmadan admin acilmasin diye
router.get('/admin', (req, res) => {
    if (!req.session.kullanici || req.session.kullanici.rol !== 'admin') {
        return res.redirect('/giris');
    }
    res.sendFile(path.join(__dirname, '../views', 'admin.html'));
});

module.exports = router;
