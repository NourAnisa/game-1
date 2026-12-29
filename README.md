# Petualangan Garuda Muda — Game Edukasi PKn Anak SD

Media pembelajaran gamifikasi interaktif **Pendidikan Pancasila dan Kewarganegaraan (PKn / Pendidikan Pancasila)** berbasis web untuk siswa Sekolah Dasar (SD/MI Kelas 1–6).

## Fitur Utama

### 1. Peta Petualangan 5 Pulau Kurikulum PKn SD
1. **Pulau Bintang & Rantai**: Mengenal lambang Garuda Pancasila, 5 sila dan simbol perisainya, makna jumlah bulu Garuda (17-8-19-45), serta semboyan Bhinneka Tunggal Ika.
2. **Pulau Beringin Rindang**: Penerapan nilai-nilai Pancasila dalam kehidupan sehari-hari di rumah, sekolah, dan lingkungan bermain.
3. **Pulau Tertib & Adil**: Memahami aturan, tata tertib, norma, serta membedakan hak dan kewajiban anak SD.
4. **Pulau Bhinneka Nusantara**: Mengenal keberagaman suku, rumah adat, tarian daerah, alat musik tradisional, dan sikap saling menghormati.
5. **Pulau Merah Putih**: Simbol Negara Kesatuan Republik Indonesia, lagu kebangsaan Indonesia Raya, Proklamasi 17 Agustus 1945, dan Sumpah Pemuda.

### 2. Empat Mini-Game Interaktif
- **Pasangkan Simbol & Sila**: Mencocokkan 5 perisai SVG Pancasila dengan bunyi silanya masing-masing.
- **Pilah Hak vs Kewajiban**: Mengelompokkan kartu aktivitas anak SD ke kotak Hak atau Kewajiban dengan umpan balik langsung.
- **Detektif Sikap Pancasila**: Mengevaluasi perilaku sehari-hari (Terpuji vs Perlu Diperbaiki) beserta alasan dan silanya.
- **Susun Urutan Teks**: Menyusun urutan 5 Sila Pancasila dan 3 butir Sumpah Pemuda secara runtut.

### 3. Mode Cerdas Cermat Garuda
- Tantangan soal acak lintas pulau dengan timer **15 detik** per soal, 3 nyawa, dan sistem **Combo Multiplier** (`x1` hingga `x4`).
- Papan rekor tertinggi tersimpan otomatis di `localStorage`.

### 4. Ensiklopedia Mini & Sertifikat Digital
- **Ruang Baca Garuda**: Ringkasan visual interaktif sebelum bermain (lambang Pancasila, arti bulu Garuda, daftar hak & kewajiban, dan peta budaya Nusantara).
- **Sertifikat Penghargaan Duta Pancasila**: Sertifikat siap cetak / simpan PDF dengan nama siswa, kelas, asal sekolah, predikat kelulusan, dan kolom tanda tangan guru.
- **Web Audio API Synthesizer**: Efek suara klik, benar, salah, combo, dan fanfare kemenangan tanpa file audio eksternal.
- **Ramah Semua Perangkat**: Dapat dimainkan di HP, Tablet, Laptop, dan Smart TV kelas (dukungan shortcut tombol `1–4` dan Layar Penuh).

## Akses Online (GitHub Pages)
https://nouranisa.github.io/game-1/

## Menjalankan Secara Lokal
Buka langsung file `index.html` di browser modern, atau jalankan server statis lokal:
```bash
python -m http.server 8080
```
Lalu buka `http://localhost:8080`.
