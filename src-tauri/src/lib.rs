pub mod commands;
pub mod config;
pub mod gestures;
pub mod guard;
pub mod hotkeys;
pub mod mission_control;
pub mod sys_media;
pub mod taskbar;
pub mod tiling;
pub mod wallpaper;
pub mod windows_manager;

use std::sync::{Arc, Mutex};
use tauri::{
    menu::{Menu, MenuItem, PredefinedMenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    Manager, RunEvent,
};

use config::AppConfig;
use taskbar::TaskbarGuard;
use tiling::TilingManager;

pub struct AppState {
    pub config: Mutex<AppConfig>,
    pub taskbar: Mutex<TaskbarGuard>,
    pub tiling: Arc<Mutex<TilingManager>>,
}

pub fn run() {
    let initial_config = AppConfig::load_or_default();
    let initial_autohide = initial_config.modules.auto_hide_taskbar;

    let app_state = AppState {
        config: Mutex::new(initial_config.clone()),
        taskbar: Mutex::new(TaskbarGuard::new()),
        tiling: Arc::new(Mutex::new(TilingManager::new(initial_config.tiling.clone()))),
    };

    let app = tauri::Builder::default()
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_shell::init())
        .manage(app_state)
        .setup(move |app| {
            let handle = app.handle().clone();

            // 1. Posisikan Notch (top-center) & Dock (bottom-center)
            windows_manager::position_overlay_windows(&handle);

            // 2. Embed wallpaper ke WorkerW (integrasi AuraTab)
            if initial_config.modules.wallpaper {
                if let Err(err) = wallpaper::attach_to_workerw(&handle) {
                    eprintln!("[AuraLane] wallpaper attach note: {err}");
                }
            }

            // 3. Aktifkan auto-hide taskbar Windows jika modul aktif
            if initial_autohide {
                if let Some(state) = handle.try_state::<AppState>() {
                    if let Ok(mut tb) = state.taskbar.lock() {
                        tb.set_autohide(true);
                    }
                }
            }

            // 4. Daftarkan Global Hotkeys (Alt+Space sengaja bebas untuk Flow Launcher)
            if let Err(err) = hotkeys::register_default_hotkeys(&handle, &initial_config.shortcuts)
            {
                eprintln!("[AuraLane] hotkey setup warning: {err}");
            }

            // 5. Jalankan background worker (stats, guard, tiling hook skeleton)
            sys_media::spawn_stats_poller(handle.clone(), initial_config.performance.stats_poll_ms);
            guard::spawn_guard_worker(handle.clone());
            tiling::spawn_window_hook(handle.clone());

            // 6. System Tray terpadu
            build_tray(&handle)?;

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::get_config,
            commands::save_config,
            commands::reset_config,
            commands::open_settings_window,
            commands::close_settings_window,
            commands::open_mission_control,
            commands::close_mission_control,
            commands::set_module_enabled,
            commands::set_taskbar_autohide,
            commands::restore_taskbar,
            commands::launch_app,
            commands::focus_workspace,
            commands::move_window_to_workspace,
            commands::toggle_tiling_pause,
            commands::toggle_tiling_direction,
            commands::media_control,
            commands::set_volume,
            commands::set_brightness,
            commands::list_open_windows,
            commands::focus_window_by_hwnd,
            commands::trigger_flow_launcher,
        ])
        .build(tauri::generate_context!())
        .expect("Gagal membangun aplikasi AuraLane");

    app.run(|app_handle, event| {
        if let RunEvent::Exit = event {
            // Pastikan taskbar Windows selalu dikembalikan ke state semula saat exit
            if let Some(state) = app_handle.try_state::<AppState>() {
                if let Ok(mut tb) = state.taskbar.lock() {
                    tb.restore();
                }
            }
        }
    });
}

fn build_tray(app: &tauri::AppHandle) -> tauri::Result<()> {
    let settings_item = MenuItem::with_id(app, "settings", "Pengaturan AuraLane", true, None::<&str>)?;
    let mission_item = MenuItem::with_id(app, "mission", "Mission Control", true, None::<&str>)?;
    let pause_item = MenuItem::with_id(app, "pause", "Pause / Resume Tiling", true, None::<&str>)?;
    let restore_tb = MenuItem::with_id(app, "restore_taskbar", "Pulihkan Taskbar Windows", true, None::<&str>)?;
    let sep = PredefinedMenuItem::separator(app)?;
    let quit_item = MenuItem::with_id(app, "quit", "Keluar (Quit)", true, None::<&str>)?;

    let menu = Menu::with_items(app, &[&settings_item, &mission_item, &pause_item, &restore_tb, &sep, &quit_item])?;

    let mut builder = TrayIconBuilder::new()
        .menu(&menu)
        .on_menu_event(|app, event| match event.id.as_ref() {
            "settings" => {
                let _ = windows_manager::open_settings(app);
            }
            "mission" => {
                let _ = windows_manager::open_mission_control(app);
            }
            "pause" => {
                let _ = commands::toggle_tiling_pause_inner(app);
            }
            "restore_taskbar" => {
                if let Some(state) = app.try_state::<AppState>() {
                    if let Ok(mut tb) = state.taskbar.lock() {
                        tb.restore();
                    }
                }
            }
            "quit" => {
                app.exit(0);
            }
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                let _ = windows_manager::open_settings(tray.app_handle());
            }
        });

    if let Some(icon) = app.default_window_icon() {
        builder = builder.icon(icon.clone());
    }

    builder.build(app)?;
    Ok(())
}
