# Daftar karakter (model 3D low-poly)

Semua karakter dibuat di `templates/20_karakter.js` lewat `person({ kind, ... })`. Model ini terikat pada **peran**, bukan nama. Nama di naskah boleh apa saja, asal perannya cocok.

| Variabel | kind | Peran | Ciri visual (sudah disetujui user) |
|---|---|---|---|
| `KID` | `kid` | Anak sekolah perempuan (SD), contoh: Dinda | Seragam SD: kemeja putih, rok dan dasi merah. Rambut hitam dikuncir dua dengan ikat merah, pipi merona, mata besar. Tinggi ±1,2 m. |
| `DAD` | `dad` | Bapak / ayah, contoh: Abah | Batik cokelat `#7A4526` berbintik emas, celana gelap `#2F3640`, kumis, rambut pendek hitam. Tinggi ±1,8 m. |
| `RT` | `rt` | Ibu berhijab / tetangga / Bu RT | Hijab marun `#9C2F4E` dengan selendang, atasan ungu `#6A3D7A` berbintik pink, rok hijau panjang (tanpa kaki terlihat). |

Kalau ada tokoh baru di naskah atau voiceover, **tanyakan dulu perannya** (lihat SKILL.md Langkah 1). Lalu ikuti salah satu jalur berikut:
1. **Perannya sama dengan model yang ada.** Pakai model itu. Kalau dua tokoh memakai model yang sama dalam satu video, bedakan warnanya. Buat `person({...})` kedua dengan warna baju, hijab, atau rambut lain (salin opsi dari baris `const DAD/RT/KID`). Untuk baju, ubah warna yang di-hardcode di cabang `kind`-nya pada salinan `karakter.js` lokal.
2. **Peran baru** (nenek, kakek, guru laki-laki, anak laki-laki, ibu tanpa hijab, dan sebagainya). Salin `20_karakter.js` ke folder kerja sebagai `karakter.js` (otomatis dipakai oleh `rakit.sh`). Tambahkan cabang `kind` baru di `person()`, lalu tambahkan `const NAMA = person({...})`. Render pratinjau wajah dan seluruh badan, lalu minta persetujuan user **sebelum** render video.

## Anatomi cabang `kind` (pola yang harus diikuti)
- **`body`**: badan, baju, leher. Pakai `ell()` (ellipsoid), `cyl`, `box`, dan `extrude`.
- **`leg`**: satu kaki di sekitar x=0. Diayun lewat `st.leg` dari titik `P.hip = [jarakX, tinggiPinggul]`. Isi `P.hip = null` untuk rok panjang (kaki tidak terlihat).
- **`arm`**: satu lengan dengan bahu di titik (0,0,0) dan arah ke bawah. `P.handY` = posisi y telapak tangan (negatif). `P.sh = [jarakBahuX, tinggiBahu]`.
- **`P.neckTop`**: tinggi pangkal kepala.
- **Kepala**: `ell(head, ...)` berjari-jari `R`. Rambut atau hijab memakai filter segitiga `keep(d)` supaya wajah tetap terbuka.
- **Mata, alis, dan mulut** adalah mesh terpisah yang dibuat otomatis dari opsi `eyeS, ex, ey, bw, bt, mw, lip, iris`. Mata berkedip (skala y), mulut membuka (skala y × suara), alis bisa naik dan miring.
- Contoh ukuran: anak `R .158`, bapak `R .17`, ibu `R .165`. Mata besar terlihat imut (`eyeS .235`), mata kecil terlihat dewasa (`.17`).

## Pelajaran dari pratinjau (jangan diulang)
- Wajah gelap di bagian bawah: kepala digambar dengan `emis: .2`, dan cahaya dibuat lebih frontal.
- Bapak terlihat terlalu kurus dan tinggi. Pakai kaki pendek dan torso lebar.
- Jangan menaruh cakram di dagu (terlihat aneh).
- Hijab warna terang terlihat seperti rambut pirang. Pakai warna tua (marun) plus selendang ellipsoid di dada, jangan bentuk kerucut (terlihat seperti kap lampu).
- Wajah "pucat" jangan dibuat dengan tint, karena rambut ikut abu-abu. Pakai garis biru `GLOOM` di dahi (`st.pale`).
- Opsi di `person()` jangan memakai nama `eye`, `body`, dan sejenisnya, karena akan menimpa mesh. Contoh: `eyeS`, bukan `eye`.

## Status pose `st` (dipakai `pose()` dan `drawPerson()`)
`pos, yaw, hy, hp, hr` (kepala: geleng, angguk, miring), `blink, wink, mouth (0..1), mw (lebar mulut), brow (naik), browT (+ = cemas), eyeBig, pale, leg, arm: [[maju, keluar, putar] kiri, [..] kanan]`.
Lengan diangkat ke depan: `arm[i][0]` ±1,0. Tangan ke atas: ±2,5–2,9. Tangan di pinggang: `[-.25, .55, 0]`.
Agar tangan mengikuti titik tertentu (memegang pulpen dan sebagainya), pakai `aimArm(P, Q, i, titik)` dan `frameY()` dari `contoh_nilai_seratus.js`.
