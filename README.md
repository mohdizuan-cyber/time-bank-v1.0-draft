# PointPay — Aplikasi Tugasan & Ganjaran Keluarga

**PointPay** ialah aplikasi web mesra keluarga yang membantu ibu bapa dan anak-anak mengurus tugasan harian, mengumpul mata masa (*points*), dan menebus ganjaran dengan cara yang menyeronokkan.

## Cuba Aplikasi Secara Langsung

Anda boleh terus mencuba aplikasi ini melalui pautan di bawah:

**[Buka Aplikasi PointPay](https://ais-pre-ji3ohqilbrkviu3wpyqzg6-997319690506.asia-northeast1.run.app)**
**[Buka Aplikasi PointPay v2](https://pointpay-demo.web.app/)**

---

## Apa yang Ada dalam Aplikasi Ini?

1. **Utama (Tugasan Harian)**
   - Paparan baki mata semasa dan sasaran mata harian untuk setiap anak (contohnya **Adam - 11 Tahun** dan **Sara - 8 Tahun**).
   - Senarai tugasan harian seperti *Basuh Pinggan Lepas Makan*, *Siapkan Kerja Sekolah*, *Kemas Bilik Tidur*, dan *Solat Zuhur On Time*.
   - Sokongan penukaran profil anak dengan satu klik.

2. **Hantar Bukti Tugasan**
   - Anak boleh mengambil gambar atau memuat naik foto dari peranti sebagai bukti tugasan telah disiapkan sebelum dihantar kepada ibu bapa.

3. **Tebus (Katalog Ganjaran)**
   - Anak boleh menukar mata yang dikumpul dengan ganjaran seperti **Masa Skrin 30 Minit**, **Wang Saku RM5**, atau **Monthly Mystery Gift (ZUS / Tealive)**.
   - Baki mata ditolak secara automatik dan disemak mengikut had bulanan.

4. **Rekod (Penyata PointPay)**
   - Penyata lengkap semua mata masuk dan keluar yang boleh ditapis mengikut kategori (**Semua**, **Masuk**, **Bonus**, **Penalti**, dan **Tebus**).

5. **Admin (Semakan Mak Ayah & Beri Bonus)**
   - Mod khas untuk ibu bapa menyemak gambar bukti tugasan anak.
   - Tekan **Lulus** untuk kreditkan mata atau **Tolak & Penalti** jika tugasan tidak memuaskan.
   - Butang **+ Beri Bonus** membolehkan ibu bapa memberi mata ganjaran tambahan secara terus beserta sebabnya.

---

## Cara Menggunakan Data Demo

- Semua perubahan (penghantaran bukti, kelulusan, bonus, dan penebusan hadiah) disimpan secara automatik dalam pelayar (`localStorage`).
- Jika anda ingin kembali ke keadaan asal demo, klik ikon **loceng notifikasi** di penjuru kanan atas dan pilih **Set Semula Demo**.

---

## Cara Jalankan Secara Tempatan (Local)

Jika anda ingin menjalankan projek ini di komputer sendiri:

```bash
# 1. Pasang pakej yang diperlukan
npm install

# 2. Jalankan pelayan pembangunan
npm run dev
```

Kemudian buka pelayar anda pada alamat `http://localhost:3000`.
