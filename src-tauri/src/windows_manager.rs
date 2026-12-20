use tauri::{AppHandle, LogicalPosition, Manager, WebviewUrl, WebviewWindowBuilder};

/// Posisikan Notch (top-center) dan Dock (bottom-center) mengikuti ukuran monitor utama.
pub fn position_overlay_windows(app: &AppHandle) {
    let monitor = app.primary_monitor().ok().flatten();
    let (mon_w, mon_h) = match monitor {
        Some(m) => {
            let scale = m.scale_factor();
            (m.size().width as f64 / scale, m.size().height as f64 / scale)
        }
        None => (1920.0, 1080.0),
    };

    if let Some(notch) = app.get_webview_window("notch") {
        let w = 560.0;
        let x = ((mon_w - w) / 2.0).max(0.0);
        let _ = notch.set_position(LogicalPosition::new(x, 0.0));
    }

    if let Some(dock) = app.get_webview_window("dock") {
        let w = 680.0;
        let h = 115.0;
        let x = ((mon_w - w) / 2.0).max(0.0);
        let y = (mon_h - h).max(0.0);
        let _ = dock.set_position(LogicalPosition::new(x, y));
    }
}

/// Lazy Spawn: window Settings hanya memakan RAM saat dibuka.
pub fn open_settings(app: &AppHandle) -> Result<(), String> {
    if let Some(existing) = app.get_webview_window("settings") {
        let _ = existing.show();
        let _ = existing.set_focus();
        return Ok(());
    }

    WebviewWindowBuilder::new(app, "settings", WebviewUrl::App("settings.html".into()))
        .title("AuraLane — Pengaturan")
        .inner_size(940.0, 640.0)
        .min_inner_size(760.0, 520.0)
        .center()
        .decorations(true)
        .resizable(true)
        .build()
        .map_err(|e| format!("Gagal membuka Settings: {e}"))?;

    Ok(())
}

pub fn close_settings(app: &AppHandle) -> Result<(), String> {
    if let Some(win) = app.get_webview_window("settings") {
        win.close().map_err(|e| e.to_string())?;
    }
    Ok(())
}

/// Lazy Spawn: window Mission Control hanya hidup saat Alt+Shift+Tab ditekan.
pub fn open_mission_control(app: &AppHandle) -> Result<(), String> {
    if let Some(existing) = app.get_webview_window("mission-control") {
        let _ = existing.show();
        let _ = existing.set_focus();
        return Ok(());
    }

    WebviewWindowBuilder::new(
        app,
        "mission-control",
        WebviewUrl::App("mission-control.html".into()),
    )
    .title("AuraLane — Mission Control")
    .fullscreen(true)
    .decorations(false)
    .transparent(true)
    .always_on_top(true)
    .skip_taskbar(true)
    .build()
    .map_err(|e| format!("Gagal membuka Mission Control: {e}"))?;

    Ok(())
}

pub fn close_mission_control(app: &AppHandle) -> Result<(), String> {
    if let Some(win) = app.get_webview_window("mission-control") {
        win.close().map_err(|e| e.to_string())?;
    }
    Ok(())
}
