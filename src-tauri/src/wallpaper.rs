//! Host embedding Live Wallpaper ke layer WorkerW Windows (integrasi dari AuraTab `desktop-tauri`).
//!
//! TODO(AuraTab-merge):
//! Salin fungsi attachment WorkerW yang sudah teruji dari `RexZone01/AuraTab` branch `desktop-tauri`
//! (`SendMessageTimeoutW(Progman, 0x052C, ...)` -> cari `SHELLDLL_DefView` -> `SetParent` window `wallpaper`).

use tauri::{AppHandle, Manager};

pub fn attach_to_workerw(app: &AppHandle) -> Result<(), String> {
    let Some(_win) = app.get_webview_window("wallpaper") else {
        return Err("Window 'wallpaper' belum tersedia".into());
    };

    #[cfg(windows)]
    {
        // Placeholder aman sampai logika WorkerW AuraTab dipindahkan ke sini.
        // Hindari `unwrap()` agar jika explorer restart, AuraLane tidak crash.
        eprintln!("[AuraLane] TODO: pindahkan attach WorkerW dari AuraTab desktop-tauri.");
    }

    Ok(())
}
