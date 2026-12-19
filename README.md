# Kilau Laundry - Website Layanan Laundry

UAS Pemrograman Web 1, Universitas Pamulang Kampus Serang, Semester Ganjil 2026/2027

## Identitas
| Nama | **[SILVANIA AYU HANDAYANI]** |
| NIM | **[241091700261]** |
| Nomor Absensi | 24 |
| Tema | Website Layanan Laundry |

## Tautan
- **Website** :https://vaniaayu2903-ccrypto.github.io/UAS-VANIA-KILAU-LAUDRY/
- **Video tutorial** :https://youtu.be/QtEO8nELAoY?is=j_fw97-uwPoV-X8P


## Deskripsi dan Tujuan
Kilau Laundry adalah website simulasi layanan laundry. Tujuannya membantu pelanggan melihat jenis layanan, harga, dan estimasi pengerjaan, lalu memesan secara online tanpa harus bertanya langsung ke outlet.

## Fitur Utama
- Halaman utama, cara memesan, dan kontak dengan navigasi (menu khusus di smartphone)
- Daftar layanan, harga, dan estimasi yang diambil dengan AJAX dari file JSON
- Pencarian layanan, tombol pilih, dan penanda favorit (klik dua kali)
- Formulir pemesanan dengan validasi nama, email, nomor HP, jumlah, tanggal, dan alamat
- Perhitungan otomatis total biaya dan tanggal selesai
- Daftar pesanan dalam tabel, hapus satu atau semua pesanan
- Data tersimpan di localStorage
- Tampilan responsif untuk komputer dan smartphone

## Teknologi
HTML5, CSS3, JavaScript, jQuery 3.6.1 (file lokal), dan AJAX (JSON).

## Struktur Folder
```
├── index.html
├── README.md
├── css/style.css
├── js/
│   ├── jquery.min.js
│   ├── script.js        (JavaScript: DOM, event, validasi, array)
│   └── jquery-app.js    (jQuery dan AJAX)
├── data/layanan.json
├── images/              (ilustrasi SVG)
└── screenshots/
```

## Cara Menjalankan
AJAX tidak berjalan jika `index.html` dibuka langsung (klik dua kali). Gunakan server lokal:
1. Buka folder proyek di Visual Studio Code.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html`, pilih **Open with Live Server**.

Alternatif: jalankan `python -m http.server 8000` di folder proyek, lalu buka `http://localhost:8000`.



