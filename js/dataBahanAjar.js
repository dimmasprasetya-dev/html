// ============================================================
//  dataBahanAjar.js  –  Data dummy SITTA UT
//  Digunakan bersama oleh stok-app.js dan tracking-app.js
// ============================================================

const dataBahanAjar = [
  { id: "BA001", kode: "ADPU4130", judul: "Pengantar Ilmu Administrasi Negara", fakultas: "FHISIP", program: "S1 Administrasi Negara", stok: 120, terjual: 45, harga: 75000,  edisi: "3", status: "tersedia" },
  { id: "BA002", kode: "EKMA4116", judul: "Manajemen", fakultas: "FEB",   program: "S1 Manajemen", stok: 85,  terjual: 60, harga: 85000,  edisi: "2", status: "tersedia" },
  { id: "BA003", kode: "MSIM4101", judul: "Pengantar Sistem Informasi", fakultas: "FMIPA", program: "S1 Sistem Informasi", stok: 10,  terjual: 90, harga: 80000,  edisi: "1", status: "hampir_habis" },
  { id: "BA004", kode: "MKDK4001", judul: "Pengantar Pendidikan", fakultas: "FKIP",  program: "S1 PGSD", stok: 0,   terjual: 150, harga: 70000, edisi: "4", status: "habis" },
  { id: "BA005", kode: "HKUM4101", judul: "Pengantar Ilmu Hukum", fakultas: "FHISIP", program: "S1 Hukum", stok: 200, terjual: 30,  harga: 90000, edisi: "2", status: "tersedia" },
  { id: "BA006", kode: "EKMA4213", judul: "Manajemen Keuangan", fakultas: "FEB",   program: "S1 Manajemen", stok: 55,  terjual: 75, harga: 88000,  edisi: "3", status: "tersedia" },
  { id: "BA007", kode: "MSIM4302", judul: "Basis Data", fakultas: "FMIPA", program: "S1 Sistem Informasi", stok: 8,   terjual: 92, harga: 82000,  edisi: "2", status: "hampir_habis" },
  { id: "BA008", kode: "PDGK4201", judul: "Pembelajaran PKn di SD", fakultas: "FKIP",  program: "S1 PGSD", stok: 140, terjual: 40,  harga: 72000,  edisi: "1", status: "tersedia" },
  { id: "BA009", kode: "EKSI4203", judul: "Teori Portofolio dan Investasi", fakultas: "FEB",   program: "S1 Akuntansi", stok: 30,  terjual: 80, harga: 95000,  edisi: "2", status: "tersedia" },
  { id: "BA010", kode: "MSIM4406", judul: "Rekayasa Perangkat Lunak", fakultas: "FMIPA", program: "S1 Sistem Informasi", stok: 0,   terjual: 110, harga: 87000, edisi: "1", status: "habis" },
];

const dataDeliveryOrders = [
  {
    id: "DO-2024-001",
    nomorDO: "DO/UT/2024/0001",
    tanggalPesan: "2024-11-01",
    tanggalKirim: "2024-11-03",
    tanggalEstimasi: "2024-11-07",
    penerima: "UPBJJ Bandung",
    alamat: "Jl. Wastukancana No.11, Bandung, Jawa Barat 40117",
    items: [
      { kode: "ADPU4130", judul: "Pengantar Ilmu Administrasi Negara", jumlah: 50 },
      { kode: "EKMA4116", judul: "Manajemen", jumlah: 30 }
    ],
    totalItem: 80,
    kurir: "JNE",
    noResi: "JNE202411030001",
    statusTerkini: "dikirim",
    progres: 60,
    riwayat: [
      { status: "dipesan",    label: "Pesanan Dibuat",       tanggal: "2024-11-01 09:00", lokasi: "Jakarta Pusat",  keterangan: "Pesanan berhasil dibuat dan dikonfirmasi." },
      { status: "diproses",   label: "Sedang Diproses",     tanggal: "2024-11-02 10:30", lokasi: "Gudang UT",      keterangan: "Bahan ajar sedang disiapkan di gudang." },
      { status: "dikirim",    label: "Dalam Pengiriman",    tanggal: "2024-11-03 14:00", lokasi: "Hub JNE Jakarta", keterangan: "Paket dalam perjalanan ke tujuan." },
      { status: "tiba",       label: "Tiba di Tujuan",      tanggal: null, lokasi: null,             keterangan: null },
      { status: "selesai",    label: "Diterima Penerima",   tanggal: null, lokasi: null,             keterangan: null },
    ]
  },
  {
    id: "DO-2024-002",
    nomorDO: "DO/UT/2024/0002",
    tanggalPesan: "2024-11-05",
    tanggalKirim: "2024-11-06",
    tanggalEstimasi: "2024-11-10",
    penerima: "UPBJJ Surabaya",
    alamat: "Jl. Pucang Anom Timur No.23, Surabaya, Jawa Timur 60282",
    items: [
      { kode: "MSIM4101", judul: "Pengantar Sistem Informasi", jumlah: 45 },
      { kode: "HKUM4101", judul: "Pengantar Ilmu Hukum", jumlah: 20 }
    ],
    totalItem: 65,
    kurir: "TIKI",
    noResi: "TIKI20241106002",
    statusTerkini: "selesai",
    progres: 100,
    riwayat: [
      { status: "dipesan",  label: "Pesanan Dibuat",     tanggal: "2024-11-05 08:15", lokasi: "Jakarta Pusat",  keterangan: "Pesanan dikonfirmasi." },
      { status: "diproses", label: "Sedang Diproses",   tanggal: "2024-11-05 13:00", lokasi: "Gudang UT",      keterangan: "Bahan ajar disiapkan." },
      { status: "dikirim",  label: "Dalam Pengiriman",  tanggal: "2024-11-06 09:00", lokasi: "Hub TIKI Sby",   keterangan: "Paket dalam perjalanan." },
      { status: "tiba",     label: "Tiba di Tujuan",    tanggal: "2024-11-09 11:30", lokasi: "UPBJJ Surabaya", keterangan: "Paket tiba di UPBJJ Surabaya." },
      { status: "selesai",  label: "Diterima Penerima", tanggal: "2024-11-09 14:00", lokasi: "UPBJJ Surabaya", keterangan: "Diterima dan ditandatangani oleh petugas." },
    ]
  },
  {
    id: "DO-2024-003",
    nomorDO: "DO/UT/2024/0003",
    tanggalPesan: "2024-11-10",
    tanggalKirim: null,
    tanggalEstimasi: "2024-11-15",
    penerima: "UPBJJ Medan",
    alamat: "Jl. Gedung Arca No.52, Medan, Sumatera Utara 20217",
    items: [
      { kode: "EKMA4213", judul: "Manajemen Keuangan", jumlah: 35 },
      { kode: "MSIM4406", judul: "Rekayasa Perangkat Lunak", jumlah: 25 }
    ],
    totalItem: 60,
    kurir: "SiCepat",
    noResi: null,
    statusTerkini: "diproses",
    progres: 30,
    riwayat: [
      { status: "dipesan",  label: "Pesanan Dibuat",   tanggal: "2024-11-10 10:00", lokasi: "Jakarta Pusat", keterangan: "Pesanan berhasil dibuat." },
      { status: "diproses", label: "Sedang Diproses", tanggal: "2024-11-11 08:00", lokasi: "Gudang UT",     keterangan: "Sedang dalam proses pengemasan." },
      { status: "dikirim",  label: "Dalam Pengiriman", tanggal: null, lokasi: null, keterangan: null },
      { status: "tiba",     label: "Tiba di Tujuan",   tanggal: null, lokasi: null, keterangan: null },
      { status: "selesai",  label: "Diterima Penerima",tanggal: null, lokasi: null, keterangan: null },
    ]
  },
  {
    id: "DO-2024-004",
    nomorDO: "DO/UT/2024/0004",
    tanggalPesan: "2024-11-12",
    tanggalKirim: null,
    tanggalEstimasi: "2024-11-18",
    penerima: "UPBJJ Makassar",
    alamat: "Jl. A.P. Pettarani No.99, Makassar, Sulawesi Selatan 90231",
    items: [
      { kode: "PDGK4201", judul: "Pembelajaran PKn di SD", jumlah: 60 }
    ],
    totalItem: 60,
    kurir: "Wahana",
    noResi: null,
    statusTerkini: "dipesan",
    progres: 10,
    riwayat: [
      { status: "dipesan",  label: "Pesanan Dibuat",   tanggal: "2024-11-12 09:30", lokasi: "Jakarta Pusat", keterangan: "Pesanan baru masuk ke sistem." },
      { status: "diproses", label: "Sedang Diproses", tanggal: null, lokasi: null, keterangan: null },
      { status: "dikirim",  label: "Dalam Pengiriman", tanggal: null, lokasi: null, keterangan: null },
      { status: "tiba",     label: "Tiba di Tujuan",   tanggal: null, lokasi: null, keterangan: null },
      { status: "selesai",  label: "Diterima Penerima",tanggal: null, lokasi: null, keterangan: null },
    ]
  }
];
