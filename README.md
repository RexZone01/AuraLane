# AuraLane

Desktop shell Windows **Full macOS-style + Auto-Tiling ringan ala Hyprland/GlazeWM** yang dibangun di atas fondasi **AuraTab** (`Tauri v2 + Rust + React + Tailwind CSS v4`).

Tema bawaan: **Reze Sunflower — Golden Hour** (`#F2C14E`, `#D9A026`, `#1F1B18`, `#4A3F32`, `#F4EFE2`, `#8B9690`), lengkap dengan Tema Hex bebas, mode Stealth, override warna per-komponen, dan **Eco Mode** untuk menghemat daya & RAM.

## Fitur yang Disiapkan (Kerangka Lengkap)

| Modul | Status Scaffold | File Utama |
| :--- | :--- | :--- |
| **Dynamic Notch + Control Center** | UI + state + IPC ready | `src/windows/NotchWindow.jsx`, `src-tauri/src/sys_media.rs` |
| **Liquid Dock (Spring Magnify)** | UI + pinned apps + active dots | `src/windows/DockWindow.jsx` |
| **Windows Taskbar Auto-Hide + Auto-Restore** | Win32 `SHAppBarMessage` + RAII `Drop` | `src-tauri/src/taskbar.rs` |
| **Auto-Tiling BSP Ringan (I–IX)** | BSP tree engine + Win32 hooks skeleton | `src-tauri/src/tiling.rs` |
| **Live Wallpaper Host (AuraTab Merge)** | Drop-in slot WorkerW + auto-pause | `src/components/wallpaper/WallpaperHost.jsx`, `src-tauri/src/wallpaper.rs` |
| **Unified Game & Fullscreen Guard** | Process rules + fullscreen detector | `src-tauri/src/guard.rs` |
| **Settings & Theme Studio (Lazy Window)** | 8 tab lengkap + Export/Import JSON | `src/windows/SettingsWindow.jsx`, `src/components/settings/` |
| **Global Hotkeys + Shortcut Recorder** | Konflik guard (`Alt+Space` bebas buat Flow Launcher) | `src-tauri/src/hotkeys.rs` |
| **Mission Control (Lazy Window)** | Skeleton DWM live thumbnail | `src/windows/MissionControlWindow.jsx`, `src-tauri/src/mission_control.rs` |
| **Touchpad Gestures & Genie 120Hz** | Experimental skeleton (default OFF) | `src-tauri/src/gestures.rs` |

## Palet Tema Bawaan (Reze Sunflower)

- Primary Accent / Border Aktif: `#F2C14E`
- Secondary Accent / Hover: `#D9A026`
- Glass Panel Surface: `#1F1B18`
- Muted Border / Non-Aktif: `#4A3F32`
- Primary Text: `#F4EFE2`
- Secondary / Muted Text: `#8B9690`

## Cara Mulai (Integrasi ke Repo `RexZone01/AuraTab`)

Lihat panduan lengkap di [`docs/MIGRATION_FROM_AURATAB.md`](docs/MIGRATION_FROM_AURATAB.md). Ringkasnya:

```powershell
# 1. Buat branch baru dari desktop-tauri (jangan ganggu branch stabil)
git checkout desktop-tauri
git checkout -b feat/auralane

# 2. Salin ikon dari AuraTab lama ke src-tauri/icons/ (lihat src-tauri/icons/README.md)
# 3. Install dependency frontend
npm install

# 4. Preview UI cepat di browser (tanpa Rust)
npm run dev

# 5. Cek kompilasi Rust & jalankan Tauri desktop
cargo check --manifest-path src-tauri/Cargo.toml
npm run tauri:dev
```

## Pintasan Default (Bebas Bentrok Windows & Flow Launcher)

- **`Alt + Space`**: Sengaja dikosongkan untuk **Flow Launcher**
- **`Alt + Shift + S`**: Buka/tutup Panel Pengaturan AuraLane
- **`Alt + Shift + Tab`**: Buka/tutup Mission Control
- **`Alt + 1` .. `Alt + 9`**: Pindah workspace (`I` .. `IX`)
- **`Alt + Shift + 1` .. `Alt + Shift + 9`**: Pindahkan jendela aktif ke workspace
- **`Alt + H/J/K/L`**: Pindah fokus jendela (kiri/bawah/atas/kanan)
- **`Alt + Shift + H/J/K/L`**: Tukar posisi jendela
- **`Alt + V`**: Toggle arah split BSP (`horizontal` / `vertical`)
- **`Alt + Shift + Space`**: Toggle floating jendela aktif
- **`Alt + F`**: Toggle fullscreen jendela aktif
- **`Alt + Shift + Q`**: Tutup jendela aktif
- **`Alt + Shift + P`**: Pause/resume Auto-Tiling & overlay sementara
- **`Alt + Shift + R`**: Reload konfigurasi AuraLane

## Catatan Penting Saat `cargo check` Pertama

Versi crate pada `src-tauri/Cargo.toml` (khususnya fitur `windows` crate & plugin Tauri v2) adalah kerangka awal. Saat pertama kali menjalankan `npm run tauri:dev` atau `cargo check`, sesuaikan versi minor jika Cargo memberi peringatan kompatibilitas.

## Dokumentasi

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Arsitektur multi-window, isolasi crash, dan anggaran RAM
- [`docs/MIGRATION_FROM_AURATAB.md`](docs/MIGRATION_FROM_AURATAB.md) — Langkah merge aman dari `desktop-tauri`
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — Tahapan pengerjaan Fase 1–4
