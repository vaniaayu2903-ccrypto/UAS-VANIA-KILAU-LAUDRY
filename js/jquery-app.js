/* =========================================================
   jquery-app.js : jQuery (selector, event, efek) dan AJAX
   ========================================================= */
$(function () {

  // ---------- AJAX: ambil data layanan dari file JSON ----------
  function muatLayanan() {
    $("#status-ajax").removeClass("sukses gagal").text("Memuat data layanan...");

    $.ajax({
      url: "data/layanan.json",
      method: "GET",
      dataType: "json",
      cache: false
    })
    .done(function (data) {
      daftarLayanan = data;
      tampilkanLayanan("");
      isiPilihan();
      $("#cari").val("");
      $("#status-ajax").addClass("sukses").text(data.length + " layanan berhasil dimuat.");
    })
    .fail(function (xhr) {
      $("#status-ajax").addClass("gagal")
        .text("Gagal memuat data (status " + xhr.status + "). Jalankan website melalui Live Server atau server lokal.");
    });
  }

  // ---------- Tampilkan kartu layanan ----------
  function tampilkanLayanan(kataKunci) {
    $("#daftar-layanan .kartu, #daftar-layanan .tidak-ada").remove();
    let jumlahTampil = 0;

    for (const item of daftarLayanan) {
      // lewati layanan yang tidak cocok dengan pencarian
      if (!item.nama.toLowerCase().includes(kataKunci)) continue;

      const $kartu = $("<article>").addClass("kartu").attr("data-id", item.id);
      $kartu.append($("<img>").attr({ src: item.ikon, alt: "" }));
      $kartu.append($("<h3>").text(item.nama));
      $kartu.append($("<p>").text(item.deskripsi));
      $kartu.append($("<p>").addClass("harga").text(formatRupiah(item.harga) + " / " + item.satuan));
      $kartu.append($("<p>").html("Estimasi: <strong>" + item.hari + " hari</strong>"));
      $kartu.append($("<button>").attr("type", "button").addClass("tombol btn-pilih").text("Pilih"));
      $("#daftar-layanan").append($kartu);
      $kartu.hide().fadeIn(400);
      jumlahTampil++;
    }

    if (jumlahTampil === 0) {
      $("#daftar-layanan").append($("<p>").addClass("tidak-ada").text("Layanan tidak ditemukan."));
    }
  }

  function isiPilihan() {
    $("#layanan-pilih option:not(:first)").remove();
    for (const item of daftarLayanan) {
      $("#layanan-pilih").append($("<option>").val(item.id).text(item.nama));
    }
  }

  // ---------- Event pada elemen dinamis memakai .on() ----------
  $("#daftar-layanan")
    .on("click", ".btn-pilih", function () {
      const id = $(this).closest(".kartu").attr("data-id");
      $("#layanan-pilih").val(id);
      perbaruiRingkasan();
      tampilkanGalat(pilihLayanan, "");
      document.getElementById("pesan").scrollIntoView();
      notifikasi("Layanan dipilih. Lengkapi formulir.");
    })
    .on("mouseenter", ".kartu", function () { $(this).addClass("aktif"); })
    .on("mouseleave", ".kartu", function () { $(this).removeClass("aktif"); })
    .on("dblclick", ".kartu", function () { $(this).toggleClass("favorit"); });

  // Hapus satu pesanan
  $("#isi-tabel").on("click", ".btn-hapus", function () {
    const $baris = $(this).closest("tr");
    const kode = $baris.attr("data-kode");
    if (!confirm("Hapus pesanan " + kode + "?")) return;

    daftarPesanan = daftarPesanan.filter(function (p) { return p.kode !== kode; });
    simpanData();
    $baris.fadeOut(400, function () {
      $(this).remove();
      tampilkanPesanan();
      notifikasi("Pesanan " + kode + " dihapus.");
    });
  });

  $("#hapus-semua").click(function () {
    if (!confirm("Hapus semua pesanan?")) return;
    daftarPesanan = [];
    simpanData();
    tampilkanPesanan();
    notifikasi("Semua pesanan dihapus.");
  });

  // ---------- Event jQuery lainnya ----------
  $("#cari").keyup(function () {
    tampilkanLayanan($(this).val().trim().toLowerCase());
  });
  // tombol "x" bawaan input search
  $("#cari").on("search", function () {
    tampilkanLayanan($(this).val().trim().toLowerCase());
  });

  $("#catatan").on("input", function () {
    $("#hitung-karakter").text($(this).val().length + " / 150 karakter");
  });

  $("#form-pesan").find("input, select, textarea")
    .focus(function () { $(this).closest(".isian").addClass("fokus"); })
    .blur(function () { $(this).closest(".isian").removeClass("fokus"); });

  $("#tombol-info").click(function () {
    const $tombol = $(this);
    $("#ketentuan").slideToggle(300, function () {
      $tombol.text($(this).is(":visible") ? "Sembunyikan Ketentuan" : "Tampilkan Ketentuan");
    });
  });

  $("#muat-ulang").click(muatLayanan);

  muatLayanan();
});
