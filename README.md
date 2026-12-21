# Video Percakapan 3D — plugin Claude Code

Bikin video percakapan animasi 3D portrait 9:16 (1080×1920) dari voiceover dialog.
Tokoh 3D low-poly (anak sekolah perempuan, bapak, ibu berhijab) dengan mata berkedip dan mulut
yang bergerak mengikuti suara. Tanpa caption dan tanpa label nama.

## Instal
Di Claude Code:
```
git clone https://github.com/Susanto888/video3d-marketplace.git
cp -r video3d-marketplace/plugins/video-percakapan-3d/skills/video-percakapan-3d ~/.claude/skills/
```
```
atau sebagai Plugin:
/plugin marketplace add Susanto888/video3d-marketplace
/plugin install video-percakapan-3d@video3d-marketplace
```
Lalu kirim voiceover (MP3) + naskah dialog, atau ketik `/video-percakapan-3d`.

## Kebutuhan
- Node.js (untuk mengunduh alat render sekali saja, ±100 MB, ke `~/.claude/video3d-tools`)
- Python 3
- Google Chrome atau Microsoft Edge
- Diuji di Windows 11. Mac/Linux seharusnya jalan tapi belum diuji.

## Update
Setelah mengubah isi plugin, naikkan `version` di `plugins/video-percakapan-3d/.claude-plugin/plugin.json`,
lalu push. Pengguna menjalankan `/plugin marketplace update video3d-marketplace`.
