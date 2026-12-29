# video-bukti-kebenaran-al-qur-an

Video pendek 9:16 berbahasa Indonesia untuk @kanghamdan.s, beserta rujukan dan kode animasinya.

## Video (`video/`)

| File | Isi |
|---|---|
| 01-tiga-alasan-al-quran.mp4 | Tiga alasan umat Islam yakin Al-Qur’an dari Allah |
| 02-muhammad-bukan-tokoh-fiktif-bagian-1.mp4 | Pengantar dan catatan non-Muslim, bagian 1 |
| 03-muhammad-bukan-tokoh-fiktif-bagian-2.mp4 | Catatan non-Muslim, bagian 2 |
| 04-hidup-yang-bisa-diperiksa.mp4 | Bukti kenabian: hidup yang tercatat rinci |
| 05-raja-india-dan-bulan-terbelah.mp4 | Terbelahnya bulan dan kisah raja Malabar |

`arsip/` berisi versi lama yang sudah diganti. **Jangan diunggah**: sebagian masih memakai kata "fiksi", memakai suara TTS berlisensi non-komersial (CC BY-NC-SA), atau memuat narasi yang sudah dikoreksi.

## Isi lain

- `naskah.md`: narasi tiap video.
- `rujukan/`: gambar halaman sumber dengan sorotan.
- `code/`: kode adegan (canvas), render, dan penyelarasan.
- `proj*/`: data waktu per kata dan potongan halaman yang dipakai adegan. `proj` = video 01, `proj2` = 02, `proj3` = 03, `proj5` = pengantar 02, `proj6` = 04, `proj7` = 05.
- `moon/`, `src/`: halaman sumber dan posisi kata dari archive.org.

## Yang tidak disimpan

- Rekaman suara (suara kloning Kanghamdan) dan musik latar. Keduanya dibuat di ElevenLabs dan dapat diunduh lagi dari riwayat akun.
- Frame render, paket terpasang, model, dan unduhan yang bisa diambil ulang.
- Video asli dari pihak lain yang dijadikan bahan.

## Membangun ulang

`npm install`, lalu misalnya `node code/build7.js` dan `node code/render7.js 0 2130` (perlu Playwright/Chromium, folder `frames7/`, dan FFmpeg). Audio harus disediakan lagi sebelum enkode. Skrip disimpan sebagaimana dipakai; sebagian adalah tambalan sekali pakai.

## Catatan hak cipta

Halaman sumber berasal dari pindaian di archive.org. Sebagian adalah terbitan modern (misalnya *Sahih al-Bukhari* terjemahan Darussalam) yang hak ciptanya tetap milik penerbit.
