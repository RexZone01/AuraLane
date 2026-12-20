# Panduan Integrasi dari Repo `RexZone01/AuraTab`

Folder `auralane/` ini dirancang agar bisa langsung menjadi **branch baru (`feat/auralane`)** di dalam repo `AuraTab` tanpa menyentuh branch utama (ekstensi Chrome/Edge v1.0.0) maupun branch `desktop-tauri` yang sudah stabil.

## Langkah Aman (PowerShell)

```powershell
# 1. Pastikan working tree AuraTab bersih
git status

# 2. Pindah ke branch desktop-tauri & buat branch baru feat/auralane
git checkout desktop-tauri
git checkout -b feat/auralane

# 3. Backup file desktop-tauri yang akan digabung (opsional, karena git sudah menyimpan histori)
git branch backup/desktop-tauri-pre-auralane
```

## Peta Pemindahan File Lama -> Struktur AuraLane

| File / Fitur di `AuraTab` (`desktop-tauri`) | Tujuan di `AuraLane` |
| :--- | :--- |
| `src/App.jsx` (Canvas particles, video IndexedDB, parallax, audio visualizer) | `src/components/wallpaper/WallpaperHost.jsx` |
| `src/components/SettingsDrawer.jsx` (opsi wallpaper lama) | `src/components/settings/tabs/WallpaperTab.jsx` |
| `src-tauri/src/` (logika WorkerW embedding yang sudah berhasil) | `src-tauri/src/wallpaper.rs` |
| `src-tauri/icons/` (semua `.ico`, `.png`, `.icns`) | `src-tauri/icons/` |
| Logika fullscreen auto-pause lama | Gabungkan ke `src-tauri/src/guard.rs` |

## Checklist Setelah Penggabungan

1. Jalankan `npm install` agar dependency baru (`lucide-react`, `@tauri-apps/plugin-global-shortcut`, dll.) terpasang.
2. Jalankan `cargo check --manifest-path src-tauri/Cargo.toml` untuk memverifikasi crate `windows` & plugin Tauri v2.
3. Jalankan `npm run tauri:dev` dan cek:
   - Wallpaper WorkerW muncul di belakang ikon desktop
   - Dynamic Notch muncul di tengah atas layar
   - Liquid Dock muncul di tengah bawah layar
   - Taskbar Windows berubah ke *auto-hide*, dan **kembali normal** saat kamu klik **Exit / Quit** di System Tray
4. Commit bertahap di branch `feat/auralane`, lalu uji di **Advan Work Plus** dan **ASUS X415MA** (aktifkan *Eco Mode* di ASUS X415MA jika ingin lebih ringan).
