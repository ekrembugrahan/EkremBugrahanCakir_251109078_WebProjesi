// ==========================================
// KULLANICI OTURUM KONTROLU
// ==========================================
// Hocam sayfa yuklendiginde navbari oturum durumuna gore guncelliyorum
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const yanit = await fetch('/api/251109078/oturum');
        const sonuc = await yanit.json();

        const menuAlan = document.getElementById('menu-giris-alani');

        if (menuAlan) {
            if (sonuc.girisYapildi) {
                if (sonuc.kullanici.rol === 'admin') {
                    menuAlan.innerHTML = '<a href="/admin" class="e-menu-elemani"><i class="fa-solid fa-user-shield"></i> Admin Paneli</a>';
                } else {
                    menuAlan.innerHTML = '<a href="/api/251109078/cikis" class="e-menu-elemani" style="color:#ef4444;"><i class="fa-solid fa-right-from-bracket"></i> Cikis Yap</a>';
                }
            }
        }
    } catch (hata) {
        console.error("Oturum kontrolunde hata:", hata);
    }
});

// ==========================================
// HAMBURGER MENU (Mobil icin)
// ==========================================
// Hocam mobilde menuyu ac/kapa yapmak icin bu fonksiyonu yazdim
function menuAcKapa() {
    var menu = document.getElementById('ana-menu');
    menu.classList.toggle('e-menu-acik');
}

// ==========================================
// TOAST BILDIRIM FONKSIYONU
// ==========================================
// Hocam basarili islemlerde alert yerine modern toast bildirimi kullaniyorum
function bildirimGoster(mesaj, tip) {
    var kutu = document.getElementById('e-bildirim');
    if (!kutu) {
        kutu = document.createElement('div');
        kutu.id = 'e-bildirim';
        document.body.appendChild(kutu);
    }

    kutu.className = 'e-bildirim-kutusu';
    if (tip === 'basarili') {
        kutu.className += ' e-bildirim-basarili';
    } else {
        kutu.className += ' e-bildirim-hata';
    }
    kutu.textContent = mesaj;

    // Animasyon sinifini ekle
    setTimeout(function () {
        kutu.classList.add('e-bildirim-goster');
    }, 10);

    setTimeout(function () {
        kutu.classList.remove('e-bildirim-goster');
    }, 3000);
}

// ==========================================
// ARAMA FONKSIYONU
// ==========================================
// Hocam arama kutusu icin filtreleme fonksiyonu yazdim
function kitaplardaAra(e) {
    var kelime = e.target.value.toLowerCase();
    var satirlar = document.querySelectorAll('.e-veri-tablosu tbody tr');

    for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].cells.length > 1) {
            var metin = satirlar[i].textContent.toLowerCase();
            if (metin.indexOf(kelime) > -1) {
                satirlar[i].style.display = '';
            } else {
                satirlar[i].style.display = 'none';
            }
        }
    }
}

// ==========================================
// GIRIS / KAYIT ISLEMLERI
// ==========================================
async function girisYap(e) {
    e.preventDefault();
    var email = document.getElementById('g-email').value;
    var sifre = document.getElementById('g-sifre').value;
    var mesajKutusu = document.getElementById('giris-mesaj');

    try {
        var yanit = await fetch('/api/251109078/giris', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, sifre: sifre })
        });
        var sonuc = await yanit.json();

        if (sonuc.basarili) {
            mesajKutusu.className = 'e-basarili-mesaji';
            mesajKutusu.textContent = sonuc.mesaj;
            // Basarili giriste admine yonlendir
            setTimeout(function () {
                window.location.href = '/admin';
            }, 1000);
        } else {
            mesajKutusu.className = 'e-hata-mesaji';
            mesajKutusu.textContent = sonuc.mesaj;
        }
    } catch (hata) {
        mesajKutusu.className = 'e-hata-mesaji';
        mesajKutusu.textContent = "Baglanti hatasi. Sunucu calisiyor mu?";
    }
}

async function kayitOl(e) {
    e.preventDefault();
    var ad_soyad = document.getElementById('k-ad').value;
    var email = document.getElementById('k-email').value;
    var sifre = document.getElementById('k-sifre').value;
    var mesajKutusu = document.getElementById('kayit-mesaj');

    try {
        var yanit = await fetch('/api/251109078/kayit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ad_soyad: ad_soyad, email: email, sifre: sifre })
        });
        var sonuc = await yanit.json();

        if (sonuc.basarili) {
            mesajKutusu.className = 'e-basarili-mesaji';
            mesajKutusu.textContent = sonuc.mesaj;
            document.getElementById('form-kayit').reset();
            setTimeout(function () {
                sekmeDegistir('giris');
            }, 1500);
        } else {
            mesajKutusu.className = 'e-hata-mesaji';
            mesajKutusu.textContent = sonuc.hata;
        }
    } catch (hata) {
        mesajKutusu.className = 'e-hata-mesaji';
        mesajKutusu.textContent = "Baglanti hatasi.";
    }
}

// ==========================================
// KITAPLARI LISTELEME ISLEMLERI
// ==========================================

// Hocam durum etiketinin rengini belirlemek icin yardimci fonksiyon yazdim
function durumSinifiGetir(durum) {
    if (durum === 'Okundu') return 'e-durum-okundu';
    if (durum === 'Okunuyor') return 'e-durum-okunuyor';
    return 'e-durum-planlandi';
}

// Normal kullanicilar icin (kitaplar.html sayfasinda calisir)
async function kitaplariGetirVeTabloyaYaz() {
    var govde = document.getElementById('kitap-tablosu-govde');
    if (!govde) return;

    try {
        var yanit = await fetch('/api/251109078/kitaplar');
        var kitaplar = await yanit.json();

        govde.innerHTML = '';
        if (kitaplar.length === 0) {
            govde.innerHTML = '<tr><td colspan="5" class="e-metin-merkez">Henuz kitap eklenmemis.</td></tr>';
            return;
        }

        var html = '';
        for (var i = 0; i < kitaplar.length; i++) {
            var kitap = kitaplar[i];
            html += '<tr>';
            html += '<td><strong>' + kitap.ad + '</strong></td>';
            html += '<td>' + kitap.yazar + '</td>';
            html += '<td>' + kitap.tur + '</td>';
            html += '<td><i class="fa-solid fa-star e-puan-yildiz"></i> ' + kitap.puan + '</td>';
            html += '<td><span class="e-durum-etiketi ' + durumSinifiGetir(kitap.durum) + '">' + kitap.durum + '</span></td>';
            html += '</tr>';
        }
        govde.innerHTML = html;
    } catch (hata) {
        govde.innerHTML = '<tr><td colspan="5" class="e-metin-merkez" style="color:#ef4444;">Veriler cekilirken hata olustu. Sunucu calisiyor mu?</td></tr>';
    }
}

// ==========================================
// ADMIN PANELI CRUD ISLEMLERI
// ==========================================
var adminKitapListesi = [];

async function adminKitaplariGetir() {
    var govde = document.getElementById('admin-kitap-tablosu');
    if (!govde) return;

    try {
        var yanit = await fetch('/api/251109078/kitaplar');
        adminKitapListesi = await yanit.json();

        govde.innerHTML = '';
        if (adminKitapListesi.length === 0) {
            govde.innerHTML = '<tr><td colspan="6" class="e-metin-merkez">Kayitli kitap yok.</td></tr>';
            return;
        }

        // Hocam JSON verisi ile satirlari donguye sokup ekrana basiyorum
        var html = '';
        for (var i = 0; i < adminKitapListesi.length; i++) {
            var kitap = adminKitapListesi[i];
            html += '<tr>';
            html += '<td>' + kitap.ad + '</td>';
            html += '<td>' + kitap.yazar + '</td>';
            html += '<td>' + kitap.tur + '</td>';
            html += '<td>' + kitap.puan + '</td>';
            html += '<td><span class="e-durum-etiketi ' + durumSinifiGetir(kitap.durum) + '">' + kitap.durum + '</span></td>';
            html += '<td>';
            html += '<button class="e-kucuk-buton e-duzenle-butonu" onclick="duzenleFormunuDoldur(' + kitap.id + ')"><i class="fa-solid fa-pen"></i></button>';
            html += '<button class="e-kucuk-buton e-sil-butonu" onclick="adminKitapSil(' + kitap.id + ')"><i class="fa-solid fa-trash"></i></button>';
            html += '</td>';
            html += '</tr>';
        }
        govde.innerHTML = html;
    } catch (hata) {
        console.error(hata);
    }
}

async function adminKitapEkle(e) {
    e.preventDefault();
    var id = document.getElementById('a-kitap-id').value;

    var veriler = {
        ad: document.getElementById('a-ad').value,
        yazar: document.getElementById('a-yazar').value,
        tur: document.getElementById('a-tur').value,
        puan: parseFloat(document.getElementById('a-puan').value),
        durum: document.getElementById('a-durum').value
    };

    try {
        var url = '/api/251109078/kitaplar';
        var method = 'POST';

        // Eger gizli input olan id doluysa demek ki Guncelleme yapiyoruz
        if (id) {
            url = '/api/251109078/kitaplar/' + id;
            method = 'PUT';
        }

        var yanit = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(veriler)
        });

        var sonuc = await yanit.json();

        if (yanit.ok) {
            bildirimGoster(sonuc.mesaj, 'basarili');
            formSifirla();
            adminKitaplariGetir(); // Tabloyu yenile
        } else {
            bildirimGoster(sonuc.hata || "Islem basarisiz!", 'hata');
        }

    } catch (hata) {
        bildirimGoster("Bir hata olustu.", 'hata');
    }
}

async function adminKitapSil(id) {
    // Hocam silmeden once emin misin diye soruyorum
    if (confirm("Bu kitabi silmek istediginize emin misiniz?")) {
        try {
            var yanit = await fetch('/api/251109078/kitaplar/' + id, {
                method: 'DELETE'
            });
            var sonuc = await yanit.json();
            if (yanit.ok) {
                bildirimGoster(sonuc.mesaj || "Kitap silindi", 'basarili');
                adminKitaplariGetir(); // Tabloyu tekrar cek
            } else {
                bildirimGoster(sonuc.hata || "Hata", 'hata');
            }
        } catch (hata) {
            console.error(hata);
        }
    }
}

function duzenleFormunuDoldur(id) {
    var kitap = null;
    for (var i = 0; i < adminKitapListesi.length; i++) {
        if (adminKitapListesi[i].id === id) {
            kitap = adminKitapListesi[i];
            break;
        }
    }
    if (kitap) {
        document.getElementById('a-kitap-id').value = kitap.id;
        document.getElementById('a-ad').value = kitap.ad;
        document.getElementById('a-yazar').value = kitap.yazar;
        document.getElementById('a-tur').value = kitap.tur;
        document.getElementById('a-puan').value = kitap.puan;
        document.getElementById('a-durum').value = kitap.durum;

        document.getElementById('a-kaydet-btn').innerHTML = '<i class="fa-solid fa-pen"></i> Kitabi Guncelle';
        document.getElementById('a-iptal-btn').style.display = 'block';

        // Forma dogru kaydir
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function formSifirla() {
    document.getElementById('admin-kitap-form').reset();
    document.getElementById('a-kitap-id').value = '';
    document.getElementById('a-kaydet-btn').innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Kitap Ekle';
    document.getElementById('a-iptal-btn').style.display = 'none';
}
