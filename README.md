# Dashboard Jualan

Dashboard penjualan berbasis browser: omzet, pesanan, produk, pelanggan, target bulanan,
ekspor Excel, serta invoice/kuitansi/struk (PDF & PNG).

Alamat: **https://app.maepmalop-photobooth.biz.id/**

![Tampilan dashboard](preview.png)

## Halaman

Halaman promosi dan demo untuk calon pembeli ada di repo terpisah `aefs257/maepdigital`
(https://maepdigital.my.id/). Repo ini hanya berisi dashboard milik toko.

Pengaturan toko (tombol ⚙): nama toko, logo (tampil juga di invoice, kuitansi, struk) dan 8 warna aksen.

## Cara kerja

- Satu file `index.html`, tanpa server dan tanpa build.
- Data tersimpan di browser (localStorage) di perangkat yang dipakai. Pakai
  **Cadangkan data (.json)** di bagian bawah halaman untuk membuat cadangan atau pindah perangkat,
  lalu **Pulihkan dari cadangan** di perangkat/alamat baru.

## Publikasi (GitHub Pages + domain sendiri)

1. **Settings → General → Danger Zone → Change visibility → Public**
   (GitHub Pages gratis hanya untuk repo publik; repo private butuh GitHub Pro).
   Data penjualan tidak ada di repo ini, jadi repo publik tidak membuka datamu.
2. **Settings → Pages → Build and deployment**: *Deploy from a branch*, branch `main`, folder `/ (root)`, **Save**.
3. Setelah 1–2 menit, dashboard tersedia di https://aefs257.github.io/dashboard-jualan/

### Domain

Domain `app.maepmalop-photobooth.biz.id` diatur lewat file `CNAME` dan record DNS
`CNAME app → aefs257.github.io` di Domain Murah. Centang **Enforce HTTPS** di Settings → Pages.
