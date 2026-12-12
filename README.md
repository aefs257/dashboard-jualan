# Dashboard Jualan

Dashboard penjualan berbasis browser: omzet, pesanan, produk, pelanggan, target bulanan,
ekspor Excel, serta invoice/kuitansi/struk (PDF & PNG).

Alamat: **https://app.sr12bekasi.id/**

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
3. Di pengelola DNS domain `sr12bekasi.id`, tambahkan record:
   `CNAME` · host `app` · target `aefs257.github.io`
4. **Settings → Pages → Custom domain** akan terisi `app.sr12bekasi.id` dari file `CNAME`.
   Setelah sertifikat siap, centang **Enforce HTTPS**.
