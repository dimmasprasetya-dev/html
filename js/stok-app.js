// ============================================================
//  stok-app.js  –  Logika Vue.js untuk Halaman Stok Bahan Ajar
//  Tugas Praktik 2 – SITTA UT
// ============================================================

const { createApp } = Vue;

createApp({
  // ── DATA ──────────────────────────────────────────────────
  data() {
    return {
      // Data utama bahan ajar (dari dataBahanAjar.js)
      daftarBahanAjar: dataBahanAjar,

      // State filter & pencarian
      filterStatus: "semua",
      filterFakultas: "semua",
      kataPencarian: "",

      // State form pemesanan
      showFormPesan: false,
      formPesan: {
        idBahanAjar: "",
        jumlah: "",
        penerima: "",
        alamat: "",
        kurir: "",
      },
      errorForm: {},

      // State notifikasi
      notifikasi: [],
      notifCounter: 0,

      // State detail modal
      detailDipilih: null,
      showDetail: false,

      // Watcher log (untuk demonstrasi watcher)
      logPencarian: [],
      logFilterStatus: [],
    };
  },

  // ── COMPUTED ──────────────────────────────────────────────
  computed: {
    // Daftar setelah filter + pencarian
    bahanAjarTerfilter() {
      return this.daftarBahanAjar.filter((item) => {
        const cocokanStatus =
          this.filterStatus === "semua" ||
          item.status === this.filterStatus;

        const cocokanFakultas =
          this.filterFakultas === "semua" ||
          item.fakultas === this.filterFakultas;

        const kata = this.kataPencarian.toLowerCase().trim();
        const cocokanCari =
          kata === "" ||
          item.judul.toLowerCase().includes(kata) ||
          item.kode.toLowerCase().includes(kata) ||
          item.program.toLowerCase().includes(kata);

        return cocokanStatus && cocokanFakultas && cocokanCari;
      });
    },

    // Statistik ringkasan
    totalJudulBuku() {
      return this.daftarBahanAjar.length;
    },
    totalStokTersedia() {
      return this.daftarBahanAjar.reduce((acc, b) => acc + b.stok, 0);
    },
    jumlahHampirHabis() {
      return this.daftarBahanAjar.filter((b) => b.status === "hampir_habis")
        .length;
    },
    jumlahStokHabis() {
      return this.daftarBahanAjar.filter((b) => b.status === "habis").length;
    },
    jumlahTersedia() {
      return this.daftarBahanAjar.filter((b) => b.status === "tersedia")
        .length;
    },

    // Opsi fakultas unik untuk filter
    daftarFakultas() {
      return [...new Set(this.daftarBahanAjar.map((b) => b.fakultas))];
    },

    // Validasi form (computed – reaktif)
    formValid() {
      return (
        this.formPesan.idBahanAjar !== "" &&
        Number(this.formPesan.jumlah) > 0 &&
        this.formPesan.penerima.trim() !== "" &&
        this.formPesan.alamat.trim() !== "" &&
        this.formPesan.kurir !== ""
      );
    },

    // Buku yang dipilih di form
    bukuDipilih() {
      return this.daftarBahanAjar.find(
        (b) => b.id === this.formPesan.idBahanAjar
      );
    },

    // Stok maksimal yang tersedia untuk buku dipilih
    stokMaksimal() {
      return this.bukuDipilih ? this.bukuDipilih.stok : 0;
    },
  },

  // ── WATCH ─────────────────────────────────────────────────
  watch: {
    // Watcher 1: Pantau kata pencarian → catat log
    kataPencarian(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.logPencarian.unshift({
          waktu: new Date().toLocaleTimeString("id-ID"),
          dari: oldVal || "(kosong)",
          ke: newVal || "(kosong)",
          hasilDitemukan: this.bahanAjarTerfilter.length,
        });
        // Batasi log maksimal 5
        if (this.logPencarian.length > 5) this.logPencarian.pop();
      }
    },

    // Watcher 2: Pantau perubahan filter status → tampilkan notifikasi
    filterStatus(newVal) {
      const labelMap = {
        semua: "Semua Status",
        tersedia: "Tersedia",
        hampir_habis: "Hampir Habis",
        habis: "Habis",
      };
      this.logFilterStatus.unshift({
        waktu: new Date().toLocaleTimeString("id-ID"),
        filter: labelMap[newVal] || newVal,
        jumlahHasil: this.bahanAjarTerfilter.length,
      });
      if (this.logFilterStatus.length > 5) this.logFilterStatus.pop();
    },

    // Watcher 3: Pantau jumlah form (validasi real-time)
    "formPesan.jumlah"(val) {
      if (val !== "" && (isNaN(val) || Number(val) <= 0)) {
        this.errorForm.jumlah = "Jumlah harus berupa angka positif.";
      } else if (this.bukuDipilih && Number(val) > this.stokMaksimal) {
        this.errorForm.jumlah = `Jumlah melebihi stok tersedia (${this.stokMaksimal}).`;
      } else {
        delete this.errorForm.jumlah;
      }
    },

    // Watcher 4: Reset jumlah jika buku berubah
    "formPesan.idBahanAjar"() {
      this.formPesan.jumlah = "";
      delete this.errorForm.jumlah;
    },
  },

  // ── METHODS ───────────────────────────────────────────────
  methods: {
    // ── Badge helper ──
    badgeKelas(status) {
      return {
        tersedia: "badge-success",
        hampir_habis: "badge-warning",
        habis: "badge-danger",
      }[status] || "badge-gray";
    },
    badgeLabel(status) {
      return {
        tersedia: "✔ Tersedia",
        hampir_habis: "⚠ Hampir Habis",
        habis: "✖ Habis",
      }[status] || status;
    },

    // ── Progress stok ──
    progressStok(item) {
      const total = item.stok + item.terjual;
      return total > 0 ? Math.round((item.stok / total) * 100) : 0;
    },
    progressKelas(item) {
      const p = this.progressStok(item);
      if (p > 50) return "background:var(--success)";
      if (p > 15) return "background:var(--warning)";
      return "background:var(--danger)";
    },

    // ── Format harga ──
    formatHarga(harga) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(harga);
    },

    // ── Detail modal ──
    bukaDetail(item) {
      this.detailDipilih = item;
      this.showDetail = true;
    },
    tutupDetail() {
      this.showDetail = false;
      this.detailDipilih = null;
    },

    // ── Form Pesan ──
    bukaFormPesan(item = null) {
      this.showFormPesan = true;
      this.errorForm = {};
      if (item) {
        this.formPesan.idBahanAjar = item.id;
      } else {
        this.formPesan.idBahanAjar = "";
      }
      this.formPesan.jumlah = "";
      this.formPesan.penerima = "";
      this.formPesan.alamat = "";
      this.formPesan.kurir = "";
    },
    tutupFormPesan() {
      this.showFormPesan = false;
    },

    validasiForm() {
      this.errorForm = {};
      if (!this.formPesan.idBahanAjar)
        this.errorForm.idBahanAjar = "Pilih bahan ajar terlebih dahulu.";
      const jml = Number(this.formPesan.jumlah);
      if (!this.formPesan.jumlah || isNaN(jml) || jml <= 0)
        this.errorForm.jumlah = "Masukkan jumlah yang valid (> 0).";
      else if (jml > this.stokMaksimal)
        this.errorForm.jumlah = `Jumlah melebihi stok (${this.stokMaksimal}).`;
      if (!this.formPesan.penerima.trim())
        this.errorForm.penerima = "Nama penerima wajib diisi.";
      if (!this.formPesan.alamat.trim())
        this.errorForm.alamat = "Alamat pengiriman wajib diisi.";
      if (!this.formPesan.kurir)
        this.errorForm.kurir = "Pilih kurir pengiriman.";
      return Object.keys(this.errorForm).length === 0;
    },

    submitPesan() {
      if (!this.validasiForm()) return;

      // Kurangi stok di data
      const idx = this.daftarBahanAjar.findIndex(
        (b) => b.id === this.formPesan.idBahanAjar
      );
      if (idx !== -1) {
        const jml = Number(this.formPesan.jumlah);
        this.daftarBahanAjar[idx].stok -= jml;
        this.daftarBahanAjar[idx].terjual += jml;
        // Update status otomatis
        const sisa = this.daftarBahanAjar[idx].stok;
        if (sisa === 0) this.daftarBahanAjar[idx].status = "habis";
        else if (sisa <= 15) this.daftarBahanAjar[idx].status = "hampir_habis";
        else this.daftarBahanAjar[idx].status = "tersedia";
      }

      this.tambahNotifikasi(
        `✅ Pesanan ${this.formPesan.jumlah} eks berhasil dibuat untuk ${this.formPesan.penerima}!`,
        "success"
      );
      this.tutupFormPesan();
    },

    // ── Notifikasi toast ──
    tambahNotifikasi(pesan, tipe = "success") {
      const id = ++this.notifCounter;
      this.notifikasi.push({ id, pesan, tipe });
      setTimeout(() => {
        this.notifikasi = this.notifikasi.filter((n) => n.id !== id);
      }, 3500);
    },
  },
}).mount("#app");
