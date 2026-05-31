const mysql = require('mysql2');

// Hocam burada veritabani baglanti havuzunu olusturuyorum, her seferinde baglanti acmak yerine havuz kullanmak daha performansli
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: '251109078_kitapkulubu',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4' // Turkce karakter destegi icin sart
});

// Hocam promise tabanli kullanim icin donusturuyorum, async/await ile calisabilelim
module.exports = pool.promise();
