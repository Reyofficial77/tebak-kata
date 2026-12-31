# Tebak Kata

Buka `index.html` di browser. Tanpa instalasi dan build.

- Tes: `node --test`
- Deploy: unggah folder ini ke hosting statis (Vercel, Netlify, GitHub Pages).
- Tambah soal: tambahkan objek di `facts.js` (id, answer, clue, difficulty, source, language).

## Batasan
- Sumber fakta masih tautan pencarian Wikipedia dan belum diverifikasi manual.
- Jawaban bisa dilihat lewat developer tools.
- Deteksi offline dan tab tersembunyi tergantung browser.
- Data hanya di LocalStorage.
- Belum ada: integration test, sitemap dan canonical URL (butuh domain), TypeScript.
