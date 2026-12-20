//! Registrasi global hotkey dinamis.
//! `Alt+Space` sengaja tidak didaftarkan agar tetap bebas dipakai Flow Launcher.

use tauri::AppHandle;
use tauri_plugin_global_shortcut::{GlobalShortcutExt, Shortcut};

use crate::config::ShortcutsConfig;
use crate::{commands, windows_manager};

pub fn register_default_hotkeys(app: &AppHandle, shortcuts: &ShortcutsConfig) -> Result<(), String> {
    let entries = [
        ("settings", shortcuts.open_settings.as_str()),
        ("mission", shortcuts.mission_control.as_str()),
        ("pause", shortcuts.toggle_pause.as_str()),
        ("direction", shortcuts.toggle_tiling_direction.as_str()),
    ];

    for (action, combo) in entries {
        if combo.eq_ignore_ascii_case("Alt+Space") {
            eprintln!("[AuraLane] Melewati Alt+Space karena direservasi untuk Flow Launcher.");
            continue;
        }
        let Ok(shortcut) = combo.parse::<Shortcut>() else {
            eprintln!("[AuraLane] Format hotkey tidak valid: {combo}");
            continue;
        };

        let action_owned = action.to_string();
        let _ = app
            .global_shortcut()
            .on_shortcut(shortcut, move |app_handle, _sc, _ev| match action_owned.as_str() {
                "settings" => {
                    let _ = windows_manager::open_settings(app_handle);
                }
                "mission" => {
                    let _ = windows_manager::open_mission_control(app_handle);
                }
                "pause" => {
                    let _ = commands::toggle_tiling_pause_inner(app_handle);
                }
                "direction" => {
                    let _ = commands::toggle_tiling_direction_inner(app_handle);
                }
                _ => {}
            });
    }

    Ok(())
}
