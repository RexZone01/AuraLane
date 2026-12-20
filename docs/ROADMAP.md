# Roadmap Pengerjaan AuraLane

## Fase 1 — Fondasi, Notch & Taskbar Aman
- [ ] Merge ikon & kode WorkerW AuraTab ke `src-tauri/src/wallpaper.rs` dan `WallpaperHost.jsx`
- [ ] Verifikasi `taskbar.rs` auto-hide & restore-on-exit (termasuk tombol darurat System Tray)
- [ ] Hubungkan `sys_media.rs` ke API real: `sysinfo` CPU/RAM, `GetSystemPowerStatus` baterai, Core Audio volume
- [ ] Integrasi SMTC WinRT untuk Now Playing (Spotify, Chrome/YouTube) di `NotchExpanded.jsx`
- [ ] Sempurnakan animasi expand/collapse `NotchWindow` (tema **Reze Sunflower**)

## Fase 2 — Liquid Dock, Guard & Flow Launcher Bridge
- [ ] Enumerasi aplikasi berjalan + pencocokan ikon untuk indikator dot aktif di `DockWindow.jsx`
- [ ] Launch/focus aplikasi saat ikon Dock diklik (`ShellExecuteW` / focus existing window)
- [ ] Finalisasi `guard.rs` (fullscreen + process rules: Valorant, Genshin, ZZZ, Steam, Minecraft)
- [ ] Bridge tombol Search di Notch/Dock ke hotkey Flow Launcher (`Alt + Space`)
- [ ] Fokus timer Pomodoro & Quick Note persistence di `config.json` / localStorage

## Fase 3 — Auto-Tiling BSP Ala Hyprland/GlazeWM & Shortcut Dinamis
- [ ] Hubungkan `SetWinEventHook` (`EVENT_OBJECT_CREATE`, `DESTROY`, `LOCATIONCHANGE`, `SYSTEM_FOREGROUND`) di `tiling.rs`
- [ ] Terapkan layout BSP otomatis + `inner_gap` & `outer_gap` dinamis mengikuti ukuran Notch/Dock
- [ ] Active window border highlight berwarna `#F2C14E` (DWM border color / Windows 11 `DWMWA_BORDER_COLOR`)
- [ ] Multi-monitor enumeration & `swap_with_monitor`
- [ ] Hubungkan `ShortcutRecorder.jsx` ke registrasi dinamis `hotkeys.rs`

## Fase 4 — Mission Control & Eksperimental
- [ ] Live thumbnail window overview dengan `DwmRegisterThumbnail` di `mission_control.rs`
- [ ] Plugin/slot micro-widget JSON lokal di Control Center
- [ ] (Eksperimental) Precision Touchpad raw input (`WM_INPUT`) di `gestures.rs`
- [ ] (Eksperimental) Efek animasi Genie 120Hz & rilis binary di GitHub `RexZone01`
