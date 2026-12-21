---
name: video-percakapan-3d
description: Bikin video percakapan animasi 3D portrait 9:16 (1080x1920) dari voiceover yang sudah ada. Tokoh 3D low-poly punya mata (berkedip), alis, dan mulut yang bergerak mengikuti suara. Model siap pakai: anak sekolah perempuan, bapak, dan ibu berhijab (Bu RT). Tanpa caption dan tanpa label nama. Pakai setiap kali user minta video percakapan/obrolan/drama/sketsa 3D antar tokoh, upload voiceover dialog (misalnya dari ElevenLabs) untuk dijadikan animasi 3D, atau menyebut tokoh Dinda, Abah, Bu RT.
---

# Video Percakapan 3D

Skill ini mengubah voiceover dialog dan naskahnya menjadi MP4 animasi 3D low-poly (kode WebGL2, bukan Blender). Tokohnya saling menatap, bicara dengan mulut mengikuti kekerasan suara, berkedip, dan bergerak sesuai cerita.

Bicara dengan user dalam **Bahasa Indonesia** yang santai dan jelas.

## Aturan tetap dari user
- **Tanpa caption, subtitle, label nama, atau penunjuk siapa yang bicara** di video. Siapa yang bicara cukup terlihat dari mulut, kamera, dan gestur.
- **Tokoh baru → tanya dulu perannya.** Kalau naskah atau voiceover memuat tokoh yang belum jelas modelnya, tanyakan perannya sebelum lanjut (lihat Langkah 1).
- Tanpa watermark atau logo. Tanpa musik, kecuali user memberi sendiri.
- Revisi: ubah hanya yang diminta, render ulang hanya frame yang terdampak, kirim dengan nama versi baru (`-v2`, `-v3`).

## Spesifikasi hasil
| Hal | Aturan |
|---|---|
| Ukuran | 1080×1920, 30 fps konstan |
| Format | MP4 H.264 yuv420p + AAC 48 kHz |
| Durasi | `DUR = ceil(durasi_vo + 2.5)`. Suara mulai di detik 1, ada fade masuk dan keluar |

## Isi skill
```
$K = folder skill ini ("Base directory for this skill" saat skill dipanggil)
$K/karakter.md                      daftar model, peran, cara menambah karakter baru  ← baca saat ada tokoh
$K/templates/00_head.html           kepala HTML (font Windows, memuat env.js)
$K/templates/10_engine.js           GENERIK, jangan diubah: math, M4, shader, bayangan, MB, ell()
$K/templates/20_karakter.js         person(), pose(), drawPerson(): KID, DAD, RT
$K/templates/30_ruang_tamu.js       ruang tamu (sofa, jendela, tirai, jam, tas, kulkas)
$K/templates/35_luar_rumah.js       depan rumah (jalan, pagar hijau, rumah genteng, pohon, tiang listrik)
$K/templates/40_cerita_dasar.js     cerita GENERIK: CAST + TURNS → tatap-menatap, mulut, kamera otomatis
$K/templates/contoh_nilai_seratus.js contoh lengkap yang sudah disetujui (54 dtk, 3 tokoh, properti, efek)
$K/scripts/suara.py   vo → env.js (gerak mulut) + DUR + potongan suara untuk TURNS
$K/scripts/rakit.sh   rakit scene.html dari template + cerita.js (+ karakter.js lokal kalau ada)
$K/scripts/render.mjs pratinjau / render frame (Chrome atau Edge headless, SwiftShader)
$K/scripts/lembar.sh  lembar kontak prev/*.png → sheet.png
$K/scripts/ekspor.sh  frames + vo → MP4      $K/scripts/cek.sh  cek hasil + cek_sheet.png
$K/scripts/setup.sh   unduh ffmpeg, ffprobe, playwright-core sekali saja ke ~/.claude/video3d-tools
```

**Persiapan (setiap sesi, sebelum skrip lain)**: di Bash, isi `K` dengan base directory skill ini (pakai garis miring `/`), lalu jalankan:
```bash
T="${VIDEO3D_TOOLS:-$HOME/.claude/video3d-tools}"; bash "$K/scripts/setup.sh" && export PATH="$(cygpath -u "$T" 2>/dev/null || echo "$T")/bin:$PATH"
```
Pada pemakaian pertama, setup mengunduh sekitar 100 MB lewat npm (butuh Node.js), jadi beri tahu user. Setelah itu langsung selesai. Juga butuh Python 3 (`python` atau `python3`) dan Chrome/Edge (atau set env `CHROME`). Kalau WebGL2 tidak tersedia, jelaskan terus terang.

## Alur kerja

### Langkah 1: terima voiceover dan naskah, tentukan pemeran
1. Salin MP3 ke folder kerja sebagai `vo.mp3`. Tulis `baris.txt`, satu baris dialog per baris dengan format `ID|kalimat`. Tag ElevenLabs seperti `[dramatic]` dan `[laughs]` tidak diucapkan, jadi buang dari teks.
2. Cocokkan setiap tokoh di naskah dengan model di `karakter.md`:
   - Dinda / anak sekolah perempuan → `KID`, Abah / bapak → `DAD`, Bu RT / ibu berhijab → `RT`.
   - **Tokoh lain (nama baru, atau perannya tidak jelas dari naskah): BERHENTI dan tanyakan dulu ke user.** Sebutkan nama tokohnya, lalu tanyakan perannya (misalnya anak laki-laki, ibu, nenek, guru, teman), perkiraan umur, dan ciri khas pakaian. Tawarkan model yang ada kalau cocok. Contoh: "Tokoh *Raka* ini perannya apa? Kakak laki-laki, teman sekolah, atau yang lain? Ada ciri pakaian khusus?" Pakai AskUserQuestion kalau tersedia.
   - Kalau perannya butuh model baru, buat model itu (panduan di `karakter.md`), render pratinjau wajah dan seluruh badan, lalu minta persetujuan sebelum lanjut.
3. Tanyakan latar kalau tidak jelas dari naskah. Default: ruang tamu, dan depan rumah kalau ceritanya pindah ke luar.

### Langkah 2: ukur suara dan susun giliran bicara
```bash
python $K/scripts/suara.py vo.mp3
```
Skrip ini menulis `env.js` dan mencetak `DUR` serta potongan suara dalam waktu video. Susun `TURNS = [[id, mulai, selesai], ...]` dengan mencocokkan urutan `baris.txt` ke potongan suara. Pergantian pembicara biasanya jatuh di jeda yang lebih panjang, tapi satu baris bisa terdiri dari beberapa potongan. Giliran pertama dimulai di 1.0, dan giliran terakhir berakhir di `DUR`.
Claude tidak bisa mendengar audio, jadi TURNS adalah perkiraan (±0,2 dtk). Sampaikan ini ke user dan minta mereka melapor per detik kalau mulut yang bergerak salah.

### Langkah 3: rencana adegan, minta "oke"
Tampilkan tabel `# | Waktu | Siapa & kalimat | Visual 3D (pose, ekspresi, properti) | Kamera`. Satu ide visual per kalimat penting, misalnya properti yang menjelaskan cerita (kertas ulangan, pulpen), efek (air mata, bintang, koin), atau pindah lokasi. **Tanpa caption.** Tunggu sampai user membalas "oke".

### Langkah 4: bangun cerita
- **Cepat**: `cp $K/templates/40_cerita_dasar.js cerita.js`, lalu isi `DUR`, `CAST`, `TURNS`, `lokasiAt`, `EKSPRESI`, `KAMERA`, dan `particles()`. Mesin generik sudah menangani tatap-menatap, mulut, kedip, gerak tangan saat bicara, tokoh masuk berjalan (`muncul`, `dari`), serta kamera otomatis yang berganti antara shot lebar dan close-up pembicara.
- **Adegan khusus** (memegang dan mengoper benda, menulis, memeluk, lompat kaget, pindah lokasi): ambil pola dari `contoh_nilai_seratus.js`. Contohnya `kidState/dadState` per rentang waktu, kertas yang mengikuti tangan (`S.PM`), `aimArm` + `frameY` untuk tangan yang memegang pulpen, kamera top-down dengan vektor up `[0,0,1]`, efek air mata, bintang, dan koin, serta pindah ke `outside`.
- Rakit: `bash $K/scripts/rakit.sh cerita.js` → `scene.html`.

Aturan teknis (dari bug nyata):
- Warna hex selalu 6 digit. Setiap mesh dinamis memanggil `clear()` dan `build(true)` per frame.
- `const` yang sudah ada di template (`dyn`, `dynT`, `room`, `outside`, `fridge`, `desk`, dan sebagainya) jangan dideklarasikan ulang di cerita.
- Saat tokoh berjalan masuk, pastikan kamera tidak memotong tokoh itu di tepi layar (pernah terjadi di detik 22).
- Kamera close-up: titik pandang sedikit di bawah kepala (head −0,2) supaya wajah berada di sepertiga atas layar.

### Langkah 5: pratinjau, lalu render
```bash
node $K/scripts/render.mjs prev scene.html 0.5,5,12,20,30,40,50 && bash $K/scripts/lembar.sh
```
Buka `sheet.png` dan periksa: wajah terang, tidak ada tokoh terpotong, yang bicara terlihat, properti tampak. Perbaiki sampai rapi. Lalu render penuh dengan 3 proses paralel di latar belakang (Bash `run_in_background`, sekitar 3 dtk/frame per proses kalau 3 proses jalan bersamaan):
```bash
node $K/scripts/render.mjs run scene.html 0 540 frames & node $K/scripts/render.mjs run scene.html 540 1080 frames & node $K/scripts/render.mjs run scene.html 1080 FRAMES frames & wait; ls frames | grep -c png$
```
Frame yang sudah ada dilewati, jadi kalau terputus cukup jalankan perintah yang sama lagi, lalu cek jumlah frame sebelum menyimpulkan render gagal.

### Langkah 6: ekspor, cek, serahkan
```bash
bash $K/scripts/ekspor.sh frames vo.mp3 "Video <Judul> 3D.mp4" DUR
bash $K/scripts/cek.sh "Video <Judul> 3D.mp4" DUR
```
Buka `cek_sheet.png` dan periksa sendiri. Kirim MP4 dengan SendUserFile. Pesan serah terima singkat berisi angka hasil cek, isi adegan per bagian, keterbatasan (3D low-poly lewat kode, waktu giliran bicara hanya perkiraan), dan ajakan revisi per detik.

### Revisi
Ubah `cerita.js`. Hapus frame lama di rentang yang terdampak (`frame = detik × 30`), render ulang hanya rentang itu, lalu ekspor dan cek ulang. Kirim sebagai `-v2`.
