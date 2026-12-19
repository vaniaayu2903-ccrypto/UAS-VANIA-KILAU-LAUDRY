/* =========================================================
   script.js : JavaScript murni (DOM, event, validasi, data)
   ========================================================= */
const BIAYA_ANTAR = 10000;           // number
const KUNCI = "pesananKilau";        // string
let daftarLayanan = [];              // array, diisi oleh AJAX (jquery-app.js)
let daftarPesanan = ambilData();     // array of object

// ---------- Elemen DOM ----------
const form = document.getElementById("form-pesan");
const inputNama = document.getElementById("nama");
const inputEmail = document.getElementById("email");
const inputTelepon = document.getElementById("telepon");
const pilihLayanan = document.getElementById("layanan-pilih");
const inputJumlah = document.getElementById("jumlah");
const inputTanggal = document.getElementById("tanggal");
const cekAntar = document.getElementById("antar");
const inputAlamat = document.getElementById("alamat");
const inputCatatan = document.getElementById("catatan");
const isiTabel = document.getElementById("isi-tabel");

// ---------- localStorage ----------
function ambilData() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}
function simpanData() {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(daftarPesanan));
  } catch (e) {
    console.warn("localStorage tidak tersedia");
  }
}

// ---------- Fungsi bantu ----------
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}
function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}
// Tanggal hari ini (waktu lokal) dalam format YYYY-MM-DD
function hariIni() {
  const d = new Date();
  const bulan = String(d.getMonth() + 1).padStart(2, "0");
  const hari = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + bulan + "-" + hari;
}
// Mencari layanan berdasarkan id (contoh perulangan + break)
function cariLayanan(id) {
  let hasil = null;
  for (let i = 0; i < daftarLayanan.length; i++) {
    if (daftarLayanan[i].id === id) {
      hasil = daftarLayanan[i];
      break;                         // sudah ketemu, hentikan perulangan
    }
  }
  return hasil;
}
function hitungTotal(layanan, jumlah, antar) {
  return layanan.harga * jumlah + (antar ? BIAYA_ANTAR : 0);
}
function hitungSelesai(tanggalAntar, lamaHari) {
  const tanggal = new Date(tanggalAntar + "T00:00:00");
  tanggal.setDate(tanggal.getDate() + lamaHari);
  return formatTanggal(tanggal);
}

// ---------- Ringkasan otomatis ----------
function perbaruiRingkasan() {
  const layanan = cariLayanan(pilihLayanan.value);
  const jumlah = Number(inputJumlah.value);
  const label = document.getElementById("label-jumlah");

  label.textContent = layanan ? "Jumlah (" + layanan.satuan + ")" : "Berat / jumlah";
  if (layanan) {
    inputJumlah.setAttribute("min", layanan.minimal);
    inputJumlah.setAttribute("step", layanan.satuan === "kg" ? "0.5" : "1");
  }
  document.getElementById("total").textContent =
    layanan && jumlah > 0 ? formatRupiah(hitungTotal(layanan, jumlah, cekAntar.checked)) : "Rp0";
  document.getElementById("selesai").textContent =
    layanan && inputTanggal.value ? hitungSelesai(inputTanggal.value, layanan.hari) : "-";
}

// Alamat hanya wajib jika antar-jemput dipilih
function aturAlamat() {
  document.getElementById("tanda-alamat").style.display = cekAntar.checked ? "inline" : "none";
}

// ---------- Validasi ----------
function tampilkanGalat(elemen, pesan) {
  document.getElementById("galat-" + elemen.id).textContent = pesan;
  elemen.classList.toggle("input-salah", pesan !== "");
  elemen.setAttribute("aria-invalid", pesan !== "");
}

// Mengembalikan pesan kesalahan; string kosong berarti valid
function cekKolom(elemen) {
  const nilai = elemen.value.trim();
  const layanan = cariLayanan(pilihLayanan.value);

  switch (elemen.id) {
    case "nama":
      if (nilai === "") return "Nama wajib diisi.";
      if (!/^[A-Za-z .']{3,50}$/.test(nilai)) return "Nama 3-50 karakter, hanya huruf, spasi, titik, atau apostrof.";
      break;
    case "email":
      if (nilai === "") return "Email wajib diisi.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(nilai)) return "Format email salah. Contoh: nama@email.com";
      break;
    case "telepon":
      if (nilai === "") return "Nomor HP wajib diisi.";
      if (!/^08\d{8,11}$/.test(nilai)) return "Nomor HP harus diawali 08, berisi 10-13 digit angka.";
      break;
    case "layanan-pilih":
      if (nilai === "") return "Silakan pilih jenis layanan.";
      break;
    case "jumlah": {
      const jumlah = Number(nilai);
      if (nilai === "") return "Berat / jumlah wajib diisi.";
      if (layanan && jumlah < layanan.minimal) return "Minimal " + layanan.minimal + " " + layanan.satuan + ".";
      if (jumlah <= 0 || jumlah > 100) return "Isi angka lebih dari 0 dan maksimal 100.";
      if (layanan && layanan.satuan !== "kg" && !Number.isInteger(jumlah)) return "Jumlah harus bilangan bulat.";
      break;
    }
    case "tanggal":
      if (nilai === "") return "Tanggal antar wajib diisi.";
      if (nilai < hariIni()) return "Tanggal tidak boleh sebelum hari ini.";
      break;
    case "alamat":
      if (cekAntar.checked && nilai.length < 10) return "Alamat minimal 10 karakter untuk antar-jemput.";
      break;
  }
  return "";
}

function validasiForm() {
  const kolom = [inputNama, inputEmail, inputTelepon, pilihLayanan, inputJumlah, inputTanggal, inputAlamat];
  let pertamaSalah = null;
  for (const elemen of kolom) {
    const pesan = cekKolom(elemen);
    tampilkanGalat(elemen, pesan);
    if (pesan !== "" && pertamaSalah === null) pertamaSalah = elemen;
  }
  if (pertamaSalah) pertamaSalah.focus();
  return pertamaSalah === null;
}

// ---------- Tabel pesanan (manipulasi DOM) ----------
function buatSel(label, teks) {
  const td = document.createElement("td");
  td.setAttribute("data-label", label);
  td.textContent = teks;             // textContent aman dari injeksi HTML
  return td;
}

function tampilkanPesanan() {
  isiTabel.innerHTML = "";
  let totalSemua = 0;

  if (daftarPesanan.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 7;
    td.className = "kosong";
    td.textContent = "Belum ada pesanan. Isi formulir di atas.";
    tr.appendChild(td);
    isiTabel.appendChild(tr);
  }

  for (const p of daftarPesanan) {
    const tr = document.createElement("tr");
    tr.setAttribute("data-kode", p.kode);
    tr.appendChild(buatSel("Kode", p.kode));
    tr.appendChild(buatSel("Pelanggan", p.nama + " (" + p.telepon + ")"));
    tr.appendChild(buatSel("Layanan", p.layanan + (p.antar ? " + antar-jemput" : "")));
    tr.appendChild(buatSel("Jumlah", p.jumlah + " " + p.satuan));
    tr.appendChild(buatSel("Selesai", p.selesai));
    tr.appendChild(buatSel("Total", formatRupiah(p.total)));

    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "tombol tombol-bahaya btn-hapus";
    tombol.style.marginTop = "0";
    tombol.textContent = "Hapus";
    const aksi = buatSel("Aksi", "");
    aksi.appendChild(tombol);
    tr.appendChild(aksi);
    isiTabel.appendChild(tr);
    totalSemua += p.total;
  }

  document.getElementById("info-pesanan").textContent =
    "Jumlah pesanan: " + daftarPesanan.length + " | Total nilai: " + formatRupiah(totalSemua);
  document.getElementById("hapus-semua").disabled = daftarPesanan.length === 0;
}

// Notifikasi (dipakai juga oleh jquery-app.js)
function notifikasi(pesan, gagal) {
  const toast = document.createElement("div");
  toast.className = gagal ? "toast gagal" : "toast";
  toast.textContent = pesan;
  document.getElementById("notifikasi").appendChild(toast);
  setTimeout(function () { toast.remove(); }, 3500);
}

// ---------- Event handling ----------
form.addEventListener("submit", function (event) {
  event.preventDefault();            // cegah halaman dimuat ulang

  if (!validasiForm()) {
    notifikasi("Periksa kembali isian yang bertanda merah.", true);
    return;
  }
  const layanan = cariLayanan(pilihLayanan.value);
  const jumlah = Number(inputJumlah.value);
  const pesanan = {
    kode: "KL-" + Date.now().toString().slice(-6),
    nama: inputNama.value.trim(),
    email: inputEmail.value.trim(),
    telepon: inputTelepon.value.trim(),
    layanan: layanan.nama,
    satuan: layanan.satuan,
    jumlah: jumlah,
    antar: cekAntar.checked,         // boolean
    alamat: inputAlamat.value.trim(),
    catatan: inputCatatan.value.trim(),
    selesai: hitungSelesai(inputTanggal.value, layanan.hari),
    total: hitungTotal(layanan, jumlah, cekAntar.checked)
  };
  daftarPesanan.push(pesanan);
  simpanData();
  tampilkanPesanan();
  form.reset();
  aturAlamat();
  perbaruiRingkasan();
  document.getElementById("hitung-karakter").textContent = "0 / 150 karakter";
  notifikasi("Pesanan " + pesanan.kode + " berhasil disimpan.");
});

// Validasi ulang saat pengguna memperbaiki isian
form.addEventListener("input", function (event) {
  if (event.target.classList.contains("input-salah")) {
    tampilkanGalat(event.target, cekKolom(event.target));
  }
  perbaruiRingkasan();
});
form.addEventListener("change", function () {
  aturAlamat();
  if (!cekAntar.checked) tampilkanGalat(inputAlamat, "");
  perbaruiRingkasan();
});

const tombolMenu = document.getElementById("tombol-menu");
const menu = document.getElementById("menu");
function tutupMenu() {
  menu.classList.remove("terbuka");
  tombolMenu.setAttribute("aria-expanded", "false");
}
tombolMenu.addEventListener("click", function () {
  const terbuka = menu.classList.toggle("terbuka");
  tombolMenu.setAttribute("aria-expanded", terbuka);
});
menu.addEventListener("click", tutupMenu);
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") tutupMenu();
});

// ---------- Jalankan saat halaman dibuka ----------
inputTanggal.min = hariIni();
aturAlamat();
tampilkanPesanan();
