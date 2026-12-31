# Tebak Kata

Butuh Node.js 18+.

1. Atur `ANTHROPIC_API_KEY` di environment (jangan ditaruh di folder `public`).
2. `npm run verifikasi` memeriksa soal lama ke Wikipedia.
3. `npm run soal` menambah soal baru.
4. `npm start`, lalu buka http://localhost:3000

Tanpa API key, game tetap jalan memakai soal di `server/bank.json`.

Deploy ke hosting yang menjalankan Node terus-menerus (bukan hosting statis). Sesi disimpan di memori, jadi hilang saat server restart, dan hanya cocok untuk satu instance.

Verifikasi bersifat otomatis; tinjau manual sebelum dipakai untuk hal penting.
