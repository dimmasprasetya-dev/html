// ============================================================
//  tracking-app.js  –  Logika Vue.js untuk Halaman Tracking DO
//  Tugas Praktik 2 – SITTA UT
// ============================================================

const { createApp } = Vue;

createApp({
  // ── DATA ──────────────────────────────────────────────────
  data() {
    return {
      // Data delivery orders (dari dataBahanAjar.js)
      daftarDO: dataDeliveryOrders,

      // Input pencarian resi / nomor DO
      inputResi: "",
      hasilTracking: null,
      pesanError: "",
      sudahCari: false,

      // Filter status DO di tabel
      filterStatusDO: "semua",

      // Form tambah DO baru
      showFormDO: false,
      formDO: {
        penerima: "",
        alamat: "",
        kurir: "",
        items: [{ kode: "", judul: "", jumlah: "" }],
      },
      errorFormDO: {},

      // Notifikasi
      notifikasi: [],
      notifCounter: 0,

      // Log watcher (demonstrasi)
      logInputResi: [],
      logFilterDO: [],
    };
  },

  // ── COMPUTED ──────────────────────────────────────────────
  computed: {
    // Daftar DO setelah filter
    daftarDOTerfilter() {
      if (this.filterStatusDO === "semua") return this.daftarDO;
      return this.daftarDO.filter((d) => d.statusTerkini === this.filterStatusDO);
    },

    // Statistik DO
    totalDO() {
      return this.daftarDO.length;
    },
    doSelesai() {
      return this.daftarDO.filter((d) => d.statusTerkini === "selesai").length;
    },
    doProses() {
      return this.daftarDO.filter(
        (d) => d.statusTerkini === "diproses" || d.statusTerkini === "dipesan"
      ).length;
    },
    doDikirim() {
      return this.daftarDO.filter((d) => d.statusTerkini === "dikirim").length;
    },

    // Validasi form DO baru
    formDOValid() {
      return (
        this.formDO.penerima.trim() !== "" &&
        this.formDO.alamat.trim() !== "" &&
        this.formDO.kurir !== "" &&
        this.formDO.items.length > 0 &&
        this.formDO.items.every(
          (it) => it.kode.trim() !== "" && Number(it.jumlah) > 0
        )
      );
    },

    // Label dan warna status
    statusInfo() {
      return {
        dipesan:   { label: "Dipesan",        kelas: "badge-info" },
        diproses:  { label: "Diproses",       kelas: "badge-warning" },
        dikirim:   { label: "Dalam Pengiriman",kelas: "badge-info" },
        tiba:      { label: "Tiba di Tujuan", kelas: "badge-success" },
        selesai:   { label: "Selesai",        kelas: "badge-success" },
      };
    },
  },

  // ── WATCH ─────────────────────────────────────────────────
  watch: {
    // Watcher 1: Pantau input resi – log perubahan
    inputResi(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.logInputResi.unshift({
          waktu: new Date().toLocaleTimeString("id-ID"),
          nilai: newVal || "(kosong)",
        });
        if (this.logInputResi.length > 5) this.logInputResi.pop();

        // Auto-reset hasil jika input dikosongkan
        if (newVal.trim() === "") {
          this.hasilTracking = null;
          this.pesanError = "";
          this.sudahCari = false;
        }
      }
    },

    // Watcher 2: Pantau perubahan filter status DO
    filterStatusDO(newVal) {
      this.logFilterDO.unshift({
        waktu: new Date().toLocaleTimeString("id-ID"),
        filter: newVal,
        jumlah: this.daftarDOTerfilter.length,
      });
      if (this.logFilterDO.length > 5) this.logFilterDO.pop();
    },

    // Watcher 3: Deep watch item form – auto-isi judul dari kode
    "formDO.items": {
      handler(items) {
        items.forEach((item) => {
          if (item.kode) {
            const ditemukan = dataBahanAjar.find(
              (b) => b.kode.toLowerCase() === item.kode.toLowerCase()
            );
            if (ditemukan && !item.judul) {
              item.judul = ditemukan.judul;
            }
          }
        });
      },
      deep: true,
    },
  },

  // ── METHODS ───────────────────────────────────────────────
  methods: {
    // ── Tracking resi ──
    cariTracking() {
      this.sudahCari = true;
      const kata = this.inputResi.trim().toLowerCase();
      if (!kata) {
        this.pesanError = "Masukkan nomor resi atau nomor DO.";
        this.hasilTracking = null;
        return;
      }
      const hasil = this.daftarDO.find(
        (d) =>
          (d.noResi && d.noResi.toLowerCase() === kata) ||
          d.nomorDO.toLowerCase().includes(kata) ||
          d.id.toLowerCase() === kata
      );
      if (hasil) {
        this.hasilTracking = hasil;
        this.pesanError = "";
      } else {
        this.hasilTracking = null;
        this.pesanError = `Tidak ditemukan DO dengan resi / nomor "${this.inputResi}".`;
      }
    },

    resetTracking() {
      this.inputResi = "";
      this.hasilTracking = null;
      this.pesanError = "";
      this.sudahCari = false;
    },

    // ── Status timeline ──
    statusTimelineKelas(step, statusTerkini) {
      const urutan = ["dipesan", "diproses", "dikirim", "tiba", "selesai"];
      const idxStep = urutan.indexOf(step.status);
      const idxTerkini = urutan.indexOf(statusTerkini);
      if (idxStep < idxTerkini) return "done";
      if (idxStep === idxTerkini) return "active";
      return "pending";
    },

    // ── Badge ──
    badgeKelas(status) {
      return this.statusInfo[status]?.kelas || "badge-gray";
    },
    badgeLabel(status) {
      return this.statusInfo[status]?.label || status;
    },

    // ── Progress bar warna ──
    progressKelas(progres) {
      if (progres === 100) return "background:var(--success)";
      if (progres >= 50)  return "background:var(--primary)";
      if (progres >= 25)  return "background:var(--warning)";
      return "background:var(--danger)";
    },

    // ── Form DO Baru ──
    bukaFormDO() {
      this.showFormDO = true;
      this.errorFormDO = {};
      this.formDO = {
        penerima: "",
        alamat: "",
        kurir: "",
        items: [{ kode: "", judul: "", jumlah: "" }],
      };
    },
    tutupFormDO() {
      this.showFormDO = false;
    },
    tambahItem() {
      this.formDO.items.push({ kode: "", judul: "", jumlah: "" });
    },
    hapusItem(idx) {
      if (this.formDO.items.length > 1) {
        this.formDO.items.splice(idx, 1);
      }
    },

    validasiFormDO() {
      this.errorFormDO = {};
      if (!this.formDO.penerima.trim())
        this.errorFormDO.penerima = "Nama penerima wajib diisi.";
      if (!this.formDO.alamat.trim())
        this.errorFormDO.alamat = "Alamat wajib diisi.";
      if (!this.formDO.kurir)
        this.errorFormDO.kurir = "Pilih kurir.";
      const itemInvalid = this.formDO.items.some(
        (it) => !it.kode.trim() || !(Number(it.jumlah) > 0)
      );
      if (itemInvalid)
        this.errorFormDO.items = "Semua item harus memiliki kode dan jumlah valid.";
      return Object.keys(this.errorFormDO).length === 0;
    },

    submitDO() {
      if (!this.validasiFormDO()) return;

      const nomorUrut = String(this.daftarDO.length + 1).padStart(4, "0");
      const nomorDO = `DO/UT/2024/${nomorUrut}`;
      const hari = new Date().toISOString().split("T")[0];
      const totalItem = this.formDO.items.reduce(
        (acc, it) => acc + Number(it.jumlah), 0
      );

      const doBaru = {
        id: `DO-2024-${nomorUrut}`,
        nomorDO,
        tanggalPesan: hari,
        tanggalKirim: null,
        tanggalEstimasi: null,
        penerima: this.formDO.penerima,
        alamat: this.formDO.alamat,
        items: this.formDO.items.map((it) => ({
          kode: it.kode,
          judul: it.judul || it.kode,
          jumlah: Number(it.jumlah),
        })),
        totalItem,
        kurir: this.formDO.kurir,
        noResi: null,
        statusTerkini: "dipesan",
        progres: 10,
        riwayat: [
          { status: "dipesan",  label: "Pesanan Dibuat",    tanggal: `${hari} ${new Date().toLocaleTimeString("id-ID")}`, lokasi: "Jakarta Pusat", keterangan: "Pesanan baru dibuat melalui sistem." },
          { status: "diproses", label: "Sedang Diproses",  tanggal: null, lokasi: null, keterangan: null },
          { status: "dikirim",  label: "Dalam Pengiriman", tanggal: null, lokasi: null, keterangan: null },
          { status: "tiba",     label: "Tiba di Tujuan",   tanggal: null, lokasi: null, keterangan: null },
          { status: "selesai",  label: "Diterima Penerima",tanggal: null, lokasi: null, keterangan: null },
        ],
      };

      this.daftarDO.unshift(doBaru);
      this.tambahNotifikasi(
        `✅ DO ${nomorDO} berhasil dibuat untuk ${this.formDO.penerima}!`,
        "success"
      );
      this.tutupFormDO();
    },

    // ── Notifikasi toast ──
    tambahNotifikasi(pesan, tipe = "success") {
      const id = ++this.notifCounter;
      this.notifikasi.push({ id, pesan, tipe });
      setTimeout(() => {
        this.notifikasi = this.notifikasi.filter((n) => n.id !== id);
      }, 4000);
    },

    // ── Format tanggal ──
    formatTgl(tgl) {
      if (!tgl) return "-";
      const d = new Date(tgl.split(" ")[0]);
      return d.toLocaleDateString("id-ID", {
        day: "2-digit", month: "short", year: "numeric",
      });
    },
  },
}).mount("#app");
