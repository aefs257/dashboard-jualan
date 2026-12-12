# Dashboard Jualan

Dashboard penjualan berbasis browser: omzet, pesanan, produk, pelanggan, target bulanan,
ekspor Excel, serta invoice/kuitansi/struk (PDF & PNG).

Alamat: **https://aefs257.github.io/dashboard-jualan/**

![Tampilan dashboard](preview.png)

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

### Domain sendiri (opsional, nanti)

Setelah membeli domain (misalnya `sr12bekasi.id`):
1. Di pengelola DNS domain itu, tambahkan record `CNAME` · host `app` · target `aefs257.github.io`.
2. **Settings → Pages → Custom domain**: isi `app.sr12bekasi.id`, **Save**, lalu centang **Enforce HTTPS**.
