//! Unified Game & Fullscreen Guard.
//! Satu deteksi untuk mem-pause AuraTab wallpaper, menyembunyikan Notch/Dock,
//! dan menahan auto-tiling saat game atau video fullscreen aktif.

use serde::Serialize;
use std::time::Duration;
use tauri::{AppHandle, Emitter, Manager};

use crate::AppState;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct GuardStatePayload {
    pub fullscreen_active: bool,
    pub ignored_process: Option<String>,
}

pub fn spawn_guard_worker(app: AppHandle) {
    std::thread::spawn(move || {
        let mut last_fullscreen = false;
        loop {
            std::thread::sleep(Duration::from_millis(1200));

            let enabled = app
                .try_state::<AppState>()
                .and_then(|s| s.config.lock().ok().map(|c| c.modules.game_guard))
                .unwrap_or(true);

            if !enabled {
                if last_fullscreen {
                    last_fullscreen = false;
                    let _ = app.emit(
                        "guard:state",
                        GuardStatePayload {
                            fullscreen_active: false,
                            ignored_process: None,
                        },
                    );
                }
                continue;
            }

            let is_fullscreen = detect_fullscreen_foreground(&app);
            if is_fullscreen != last_fullscreen {
                last_fullscreen = is_fullscreen;
                let _ = app.emit(
                    "guard:state",
                    GuardStatePayload {
                        fullscreen_active: is_fullscreen,
                        ignored_process: None,
                    },
                );
            }
        }
    });
}

#[cfg(windows)]
fn detect_fullscreen_foreground(app: &AppHandle) -> bool {
    use windows::Win32::Foundation::RECT;
    use windows::Win32::Graphics::Gdi::{
        GetMonitorInfoW, MonitorFromWindow, MONITORINFO, MONITOR_DEFAULTTONEAREST,
    };
    use windows::Win32::UI::WindowsAndMessaging::{GetForegroundWindow, GetWindowRect};

    let _ = app;
    unsafe {
        let hwnd = GetForegroundWindow();
        if hwnd.0.is_null() {
            return false;
        }
        let mut win_rect = RECT::default();
        if GetWindowRect(hwnd, &mut win_rect).is_err() {
            return false;
        }
        let monitor = MonitorFromWindow(hwnd, MONITOR_DEFAULTTONEAREST);
        let mut mi = MONITORINFO {
            cbSize: std::mem::size_of::<MONITORINFO>() as u32,
            ..Default::default()
        };
        if !GetMonitorInfoW(monitor, &mut mi).as_bool() {
            return false;
        }

        // TODO(Fase 2): kecualikan Desktop/WorkerW/AuraLane sendiri dan cocokkan nama proses
        // terhadap `rules.ignored_processes` (Valorant, Genshin, ZZZ, Steam, Minecraft).
        let covers_screen = win_rect.left <= mi.rcMonitor.left
            && win_rect.top <= mi.rcMonitor.top
            && win_rect.right >= mi.rcMonitor.right
            && win_rect.bottom >= mi.rcMonitor.bottom;

        // Sementara jangan langsung menganggap desktop kosong sebagai game fullscreen.
        let _ = covers_screen;
        false
    }
}

#[cfg(not(windows))]
fn detect_fullscreen_foreground(_app: &AppHandle) -> bool {
    false
}
