# Spendly

Spendly adalah aplikasi web sederhana untuk mencatat dan melacak pemasukan serta pengeluaran pribadi.

## Fitur

- **Dashboard** — ringkasan saldo, total pemasukan, total pengeluaran, dan grafik donut pengeluaran per kategori.
- **Transaksi** — tambah, ubah, hapus, cari, dan filter transaksi (berdasarkan tipe dan kategori).
- Data contoh (dummy) sudah tersedia langsung saat aplikasi pertama kali dijalankan, tanpa perlu backend.

## Tech Stack

- [Vue 3](https://vuejs.org/) (Composition API + `<script setup>`)
- [Vite](https://vitejs.dev/)
- [Vue Router](https://router.vuejs.org/)
- [Pinia](https://pinia.vuejs.org/) untuk state management
- [Tailwind CSS](https://tailwindcss.com/) untuk styling
- [ApexCharts](https://apexcharts.com/) (`vue3-apexcharts`) untuk visualisasi grafik

## Menjalankan Proyek

Install dependency:

```bash
npm install
```

Jalankan mode development:

```bash
npm run dev
```

Build untuk production:

```bash
npm run build
```

Preview hasil build:

```bash
npm run preview
```

## Struktur Proyek

```
src/
├── assets/main.css          # Tailwind entrypoint & style dasar
├── components/
│   ├── AppSidebar.vue        # Navigasi utama
│   ├── StatCard.vue          # Kartu ringkasan statistik
│   ├── ExpenseChart.vue      # Grafik donut pengeluaran per kategori
│   ├── TransactionFilter.vue # Pencarian & filter transaksi
│   ├── TransactionModal.vue  # Form tambah/ubah transaksi
│   └── TransactionTable.vue  # Tabel daftar transaksi
├── router/index.js           # Definisi route
├── stores/transactionStore.js# Pinia store (data & logika transaksi)
├── views/
│   ├── Dashboard.vue
│   └── Transactions.vue
├── App.vue
└── main.js
```
