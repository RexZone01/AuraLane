use std::process::Command;
use tauri::{AppHandle, Emitter, Manager};

use crate::config::AppConfig;
use crate::mission_control::{self, OpenWindowInfo};
use crate::sys_media;
use crate::tiling;
use crate::windows_manager;
use crate::AppState;

#[tauri::command]
pub fn get_config(state: tauri::State<AppState>) -> Result<AppConfig, String> {
    state
        .config
        .lock()
        .map(|c| c.clone())
        .map_err(|_| "Gagal membaca state config".into())
}

#[tauri::command]
pub fn save_config(
    app: AppHandle,
    state: tauri::State<AppState>,
    config: AppConfig,
) -> Result<AppConfig, String> {
    config.save()?;
    {
        let mut guard = state
            .config
            .lock()
            .map_err(|_| "Gagal mengunci state config")?;
        *guard = config.clone();
    }
    if let Ok(mut tiling_mgr) = state.tiling.lock() {
        tiling_mgr.update_config(config.tiling.clone());
    }
    let _ = app.emit("config:updated", &config);
    Ok(config)
}

#[tauri::command]
pub fn reset_config(app: AppHandle, state: tauri::State<AppState>) -> Result<AppConfig, String> {
    let defaults = AppConfig::default();
    save_config(app, state, defaults)
}

#[tauri::command]
pub fn open_settings_window(app: AppHandle) -> Result<(), String> {
    windows_manager::open_settings(&app)
}

#[tauri::command]
pub fn close_settings_window(app: AppHandle) -> Result<(), String> {
    windows_manager::close_settings(&app)
}

#[tauri::command]
pub fn open_mission_control(app: AppHandle) -> Result<(), String> {
    windows_manager::open_mission_control(&app)
}

#[tauri::command]
pub fn close_mission_control(app: AppHandle) -> Result<(), String> {
    windows_manager::close_mission_control(&app)
}

#[tauri::command]
pub fn set_module_enabled(
    app: AppHandle,
    module: String,
    enabled: bool,
) -> Result<(), String> {
    match module.as_str() {
        "notch" => {
            if let Some(w) = app.get_webview_window("notch") {
                if enabled {
                    let _ = w.show();
                } else {
                    let _ = w.hide();
                }
            }
        }
        "dock" => {
            if let Some(w) = app.get_webview_window("dock") {
                if enabled {
                    let _ = w.show();
                } else {
                    let _ = w.hide();
                }
            }
        }
        _ => {}
    }
    Ok(())
}

#[tauri::command]
pub fn set_taskbar_autohide(state: tauri::State<AppState>, enabled: bool) -> Result<(), String> {
    let mut tb = state
        .taskbar
        .lock()
        .map_err(|_| "Gagal mengunci TaskbarGuard")?;
    tb.set_autohide(enabled);
    Ok(())
}

#[tauri::command]
pub fn restore_taskbar(state: tauri::State<AppState>) -> Result<(), String> {
    let mut tb = state
        .taskbar
        .lock()
        .map_err(|_| "Gagal mengunci TaskbarGuard")?;
    tb.restore();
    Ok(())
}

#[tauri::command]
pub fn launch_app(command: String) -> Result<(), String> {
    #[cfg(windows)]
    {
        Command::new("cmd")
            .args(["/C", "start", "", &command])
            .spawn()
            .map_err(|e| format!("Gagal menjalankan {command}: {e}"))?;
        return Ok(());
    }
    #[cfg(not(windows))]
    {
        let _ = command;
        Ok(())
    }
}

#[tauri::command]
pub fn focus_workspace(
    app: AppHandle,
    state: tauri::State<AppState>,
    workspace_id: u8,
) -> Result<(), String> {
    let mut mgr = state
        .tiling
        .lock()
        .map_err(|_| "Gagal mengunci TilingManager")?;
    mgr.set_active_workspace(workspace_id);
    tiling::emit_tiling_state(&app, &mgr);
    Ok(())
}

#[tauri::command]
pub fn move_window_to_workspace(workspace_id: u8) -> Result<(), String> {
    // TODO(Fase 3): pindahkan foreground HWND antar BspNode workspace.
    eprintln!("[AuraLane] move_window_to_workspace stub -> WS {workspace_id}");
    Ok(())
}

pub fn toggle_tiling_pause_inner(app: &AppHandle) -> Result<bool, String> {
    let state = app.try_state::<AppState>().ok_or("AppState tidak siap")?;
    let mut mgr = state
        .tiling
        .lock()
        .map_err(|_| "Gagal mengunci TilingManager")?;
    let paused = mgr.toggle_pause();
    tiling::emit_tiling_state(app, &mgr);
    Ok(paused)
}

#[tauri::command]
pub fn toggle_tiling_pause(app: AppHandle) -> Result<bool, String> {
    toggle_tiling_pause_inner(&app)
}

pub fn toggle_tiling_direction_inner(app: &AppHandle) -> Result<String, String> {
    let state = app.try_state::<AppState>().ok_or("AppState tidak siap")?;
    let mut mgr = state
        .tiling
        .lock()
        .map_err(|_| "Gagal mengunci TilingManager")?;
    let dir = mgr.toggle_direction();
    tiling::emit_tiling_state(app, &mgr);
    Ok(format!("{dir:?}").to_lowercase())
}

#[tauri::command]
pub fn toggle_tiling_direction(app: AppHandle) -> Result<String, String> {
    toggle_tiling_direction_inner(&app)
}

#[tauri::command]
pub fn media_control(action: String) -> Result<(), String> {
    sys_media::handle_media_control(&action)
}

#[tauri::command]
pub fn set_volume(level: u8) -> Result<(), String> {
    sys_media::set_system_volume(level.min(100))
}

#[tauri::command]
pub fn set_brightness(level: u8) -> Result<(), String> {
    sys_media::set_system_brightness(level.min(100))
}

#[tauri::command]
pub fn list_open_windows() -> Vec<OpenWindowInfo> {
    mission_control::list_open_windows()
}

#[tauri::command]
pub fn focus_window_by_hwnd(hwnd: isize) -> Result<(), String> {
    mission_control::focus_window_by_hwnd(hwnd)
}

#[tauri::command]
pub fn trigger_flow_launcher() -> Result<(), String> {
    // TODO(Fase 2): kirim event shortcut Alt+Space atau jalankan Flow.Launcher.exe langsung.
    #[cfg(windows)]
    {
        if let Some(local) = dirs::data_local_dir() {
            let exe = local.join("FlowLauncher").join("Flow.Launcher.exe");
            if exe.exists() {
                Command::new(exe)
                    .spawn()
                    .map_err(|e| format!("Gagal memicu Flow Launcher: {e}"))?;
            }
        }
    }
    Ok(())
}
