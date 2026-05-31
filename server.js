const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

// Hocam form verilerini okuyabilmek icin body-parser niyetine bunlari ekledim
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// CSS, resim ve JS gibi statik dosyalar icin public klasorunu disa aciyorum
app.use(express.static(path.join(__dirname, 'public')));

// Hocam burada session kontrolu icin ayarlar var, admin girisi vs buradan yonetilecek
app.use(session({
    secret: '251109078_ogrenci_gizli_anahtar',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // localhost oldugu icin false birakiyorum
        httpOnly: true, // XSS saldirilarina karsi cerez koruyor
        maxAge: 1000 * 60 * 60 * 24 // 1 gunluk oturum suresi verdim
    }
}));

// Yonlendirme (route) dosyalarini projeye bagliyorum
const apiRoutes = require('./routes/api');
const pagesRoutes = require('./routes/pages');

// Istenilen sekilde API rotalarinin onune ogrenci numarami ekledim
app.use('/api/251109078', apiRoutes);

// Sayfa yonlendirmeleri (html dosyalarina gidecek)
app.use('/', pagesRoutes);

// Hocam sunucuyu baslatiyorum, terminalde calistigini goreceksiniz
app.listen(PORT, () => {
    console.log(`Sunucu ayaga kalkti! http://localhost:${PORT} adresinden ulasabilirsiniz.`);
});
