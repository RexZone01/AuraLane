# Arsitektur AuraLane

AuraLane menggabungkan **AuraTab Live Wallpaper** dan **macOS-style Desktop Shell + Auto-Tiling BSP** dalam satu aplikasi **Tauri v2**, satu *system tray*, dan satu konfigurasi terpusat (`%APPDATA%\AuraLane\config.json`).

## 1. Multi-Window Topology (Memory & Crash Isolation)

```text
+-------------------------------------------------------------------+
|                     Rust Core (auralane_lib)                      |
|  config.rs | taskbar.rs | guard.rs | tiling.rs | sys_media.rs     |
|  hotkeys.rs | wallpaper.rs | mission_control.rs | gestures.rs     |
+--------+-------------+------------+---------------+---------------+
         |             |            |               |
         v             v            v               v
   [wallpaper]      [notch]      [dock]      [settings] / [mission-control]
   WorkerW host   Top-center   Bottom-ctr    LAZY SPAWN (dibuat saat dibuka,
   (AuraTab)      always-on    always-on     di-destroy saat ditutup = 0 MB)
```

## 2. Guardrail Isolasi & Stabilitas

1. **Zero `unwrap()` di Win32 hooks / background threads** — gunakan `Result` & `let Ok(...)` agar error pada `tiling.rs` tidak ikut mematikan *live wallpaper*.
2. **Taskbar RAII Guard (`taskbar.rs`)** — state taskbar Windows awal disimpan sebelum `ABS_AUTOHIDE` dipasang, lalu otomatis dikembalikan saat aplikasi keluar (`Drop` + `RunEvent::Exit`). Tersedia tombol darurat **Restore Taskbar** di System Tray & Settings.
3. **Unified Guard (`guard.rs`)** — satu thread pengecekan *fullscreen* + daftar proses game untuk:
   - Mem-pause *live wallpaper* AuraTab
   - Menyembunyikan sementara *Notch* & *Dock*
   - Menangguhkan *global hotkey* tiling
4. **Eco Profile Otomatis** — jika baterai di bawah ambang atau laptop tidak di-charge (atau diaktifkan manual di ASUS X415MA), class `.eco-mode` mematikan `backdrop-filter: blur` berat dan menurunkan frekuensi polling.

## 3. Tata Letak Safe Zone (Auto-Tiling)

```text
+-------------------------------------------------------------------+
|  outer_gap.top (56px) -> ruang Dynamic Notch                      |
|  +-----------------------------+  +----------------------------+  |
|  |        Workspace I          |  |        Workspace I         |  |
|  |         (Window A)          |  |         (Window B)         |  |
|  +-----------------------------+  +----------------------------+  |
|  outer_gap.bottom (76px) -> ruang Liquid Dock (taskbar auto-hide) |
+-------------------------------------------------------------------+
```

## 4. Sinkronisasi State Antar Window

- Sumber kebenaran konfigurasi: `%APPDATA%\AuraLane\config.json` (disimpan atomik via `.tmp` + rename).
- Saat satu window (mis. `settings`) mengubah konfigurasi, Rust memvalidasi, menyimpan, lalu memancarkan event `config:updated` ke seluruh window aktif (`wallpaper`, `notch`, `dock`, `settings`).
