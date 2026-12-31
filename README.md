# Tebak Kata

Butuh Node.js 18+. Jalankan `npm start`, lalu buka http://localhost:3000. Soal ada di dalam folder `server`; game tidak memanggil API AI atau LLM.

## Deploy ke Vercel

Root Directory = folder yang berisi `package.json`. Tambahkan environment variable `SESSION_SECRET` (teks acak panjang), lalu deploy ulang.

Sesi disimpan di token terenkripsi di browser, jadi tidak perlu database. 

Verifikasi soal bersifat otomatis; tinjau manual sebelum dipakai untuk hal penting.

## AI pencari soal (bahasa Indonesia)

Model Naive Bayes kecil, tanpa API atau LLM.

1. `npm run ambil -- Kompas Barometer` (artikel tersimpan di `teks/`).
2. `npm run cari -- teks/Kompas.txt`
3. Periksa `ai/kandidat.json`, ubah `pakai` menjadi `true` untuk soal yang benar.
4. `npm run terima`, lalu deploy ulang.

Server juga membaca semua file `teks/*.txt` saat mulai dan langsung memakai kandidat dengan keyakinan minimal 0,8 (tanpa pemeriksaan manual). Tambahkan teks ke folder itu lalu deploy ulang.

Hanya kalimat berpola "X adalah/merupakan/ialah ..." yang dikenali. Latih ulang dengan `npm run latih`.
