# Tebak Kata

Butuh Node.js 18+.

1. Atur `ANTHROPIC_API_KEY` di environment (jangan ditaruh di folder `public`).
2. `npm run verifikasi` memeriksa soal lama ke Wikipedia.
3. `npm run soal` menambah soal baru.
4. `npm start`, lalu buka http://localhost:3000

Tanpa API key, game tetap jalan memakai soal di `server/bank.json`.

## Deploy ke Vercel

Root Directory = folder yang berisi `package.json`. Tambahkan environment variable `SESSION_SECRET` (teks acak panjang), lalu deploy ulang.

Sesi disimpan di token terenkripsi di browser, jadi tidak perlu database. Penambahan soal otomatis tidak berjalan di Vercel; jalankan `npm run soal` di komputer lalu deploy ulang.

Verifikasi soal bersifat otomatis; tinjau manual sebelum dipakai untuk hal penting.
