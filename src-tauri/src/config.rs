use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct AppConfig {
    pub version: u32,
    pub app_name: String,
    pub modules: ModulesConfig,
    pub notch: NotchConfig,
    pub dock: DockConfig,
    pub tiling: TilingConfig,
    pub rules: RulesConfig,
    pub shortcuts: ShortcutsConfig,
    pub theme: ThemeConfig,
    pub performance: PerformanceConfig,
    pub wallpaper: WallpaperConfig,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct ModulesConfig {
    pub wallpaper: bool,
    pub notch: bool,
    pub dock: bool,
    pub auto_hide_taskbar: bool,
    pub auto_tiling: bool,
    pub game_guard: bool,
    pub mission_control: bool,
    pub touchpad_gestures: bool,
    pub genie120_hz: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct NotchConfig {
    pub position: String,
    pub compact_width: u32,
    pub compact_height: u32,
    pub expanded_width: u32,
    pub expanded_height: u32,
    pub top_offset: u32,
    pub hover_to_expand: bool,
    pub stealth_mode: bool,
    pub show_workspace_pills: bool,
    pub show_media_mini: bool,
    pub show_stats_mini: bool,
    pub active_widgets: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct DockPinnedApp {
    pub id: String,
    pub name: String,
    pub command: String,
    pub icon: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct DockConfig {
    pub icon_size: u32,
    pub magnification: f32,
    pub bottom_offset: u32,
    pub auto_hide: bool,
    pub stealth_mode: bool,
    pub show_running_indicators: bool,
    pub pinned_apps: Vec<DockPinnedApp>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct GapInsets {
    pub top: i32,
    pub right: i32,
    pub bottom: i32,
    pub left: i32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct WorkspaceItem {
    pub id: u8,
    pub display_name: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct TilingConfig {
    pub enabled: bool,
    pub algorithm: String,
    pub default_split_ratio: f32,
    pub inner_gap: i32,
    pub outer_gap: GapInsets,
    pub active_border_color: String,
    pub inactive_border_color: String,
    pub focus_follows_cursor: bool,
    pub workspaces: Vec<WorkspaceItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct RulesConfig {
    pub pause_on_fullscreen: bool,
    pub ignored_processes: Vec<String>,
    pub ignored_classes: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct ShortcutsConfig {
    pub open_settings: String,
    pub mission_control: String,
    pub toggle_pause: String,
    pub reload_config: String,
    pub toggle_floating: String,
    pub toggle_fullscreen: String,
    pub toggle_tiling_direction: String,
    pub close_focused: String,
    pub focus_left: String,
    pub focus_right: String,
    pub focus_up: String,
    pub focus_down: String,
    pub move_left: String,
    pub move_right: String,
    pub move_up: String,
    pub move_down: String,
    pub swap_monitor: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct ThemeOverrides {
    pub notch_bg: String,
    pub notch_border: String,
    pub dock_bg: String,
    pub dock_border: String,
    pub control_bg: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct ThemeConfig {
    pub preset_id: String,
    pub accent: String,
    pub accent_secondary: String,
    pub surface: String,
    pub border_muted: String,
    pub text: String,
    pub text_muted: String,
    pub glass_alpha: f32,
    pub blur_px: u32,
    pub stealth_alpha: f32,
    pub overrides: ThemeOverrides,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct PerformanceConfig {
    pub eco_mode: String,
    pub eco_battery_threshold: u8,
    pub stats_poll_ms: u64,
    pub auto_start: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct WallpaperConfig {
    pub dim: f32,
    pub blur: u32,
    pub playback_rate: f32,
    pub muted: bool,
    pub particles_enabled: bool,
    pub parallax_enabled: bool,
    pub audio_visualizer: bool,
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            version: 1,
            app_name: "AuraLane".into(),
            modules: ModulesConfig::default(),
            notch: NotchConfig::default(),
            dock: DockConfig::default(),
            tiling: TilingConfig::default(),
            rules: RulesConfig::default(),
            shortcuts: ShortcutsConfig::default(),
            theme: ThemeConfig::default(),
            performance: PerformanceConfig::default(),
            wallpaper: WallpaperConfig::default(),
        }
    }
}

impl Default for ModulesConfig {
    fn default() -> Self {
        Self {
            wallpaper: true,
            notch: true,
            dock: true,
            auto_hide_taskbar: true,
            auto_tiling: true,
            game_guard: true,
            mission_control: true,
            touchpad_gestures: false,
            genie120_hz: false,
        }
    }
}

impl Default for NotchConfig {
    fn default() -> Self {
        Self {
            position: "top-center".into(),
            compact_width: 360,
            compact_height: 36,
            expanded_width: 520,
            expanded_height: 260,
            top_offset: 8,
            hover_to_expand: true,
            stealth_mode: false,
            show_workspace_pills: true,
            show_media_mini: true,
            show_stats_mini: true,
            active_widgets: vec!["media".into(), "focus".into(), "note".into(), "clipboard".into(), "stats".into()],
        }
    }
}

impl Default for DockPinnedApp {
    fn default() -> Self {
        Self { id: String::new(), name: String::new(), command: String::new(), icon: "app".into() }
    }
}

impl Default for DockConfig {
    fn default() -> Self {
        Self {
            icon_size: 46,
            magnification: 1.38,
            bottom_offset: 10,
            auto_hide: false,
            stealth_mode: false,
            show_running_indicators: true,
            pinned_apps: vec![
                DockPinnedApp { id: "explorer".into(), name: "Explorer".into(), command: "explorer.exe".into(), icon: "folder".into() },
                DockPinnedApp { id: "terminal".into(), name: "Terminal".into(), command: "wt.exe".into(), icon: "terminal".into() },
                DockPinnedApp { id: "vscode".into(), name: "VS Code".into(), command: "code".into(), icon: "code".into() },
                DockPinnedApp { id: "browser".into(), name: "Browser".into(), command: "msedge.exe".into(), icon: "globe".into() },
                DockPinnedApp { id: "flow".into(), name: "Flow Launcher".into(), command: "flow-launcher-trigger".into(), icon: "search".into() },
                DockPinnedApp { id: "settings".into(), name: "AuraLane".into(), command: "auralane:settings".into(), icon: "settings".into() },
            ],
        }
    }
}

impl Default for GapInsets {
    fn default() -> Self {
        Self { top: 56, right: 12, bottom: 76, left: 12 }
    }
}

impl Default for WorkspaceItem {
    fn default() -> Self {
        Self { id: 1, display_name: "I".into() }
    }
}

impl Default for TilingConfig {
    fn default() -> Self {
        let romans = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
        Self {
            enabled: true,
            algorithm: "bsp".into(),
            default_split_ratio: 0.52,
            inner_gap: 10,
            outer_gap: GapInsets::default(),
            active_border_color: "#F2C14E".into(),
            inactive_border_color: "#4A3F32".into(),
            focus_follows_cursor: false,
            workspaces: romans
                .iter()
                .enumerate()
                .map(|(i, d)| WorkspaceItem { id: (i + 1) as u8, display_name: (*d).into() })
                .collect(),
        }
    }
}

impl Default for RulesConfig {
    fn default() -> Self {
        Self {
            pause_on_fullscreen: true,
            ignored_processes: vec![
                "VALORANT-Win64-Shipping",
                "RiotClientServices",
                "RiotClientUx",
                "GenshinImpact",
                "ZenlessZoneZero",
                "steam",
                "steamwebhelper",
                "javaw",
                "EpicGamesLauncher",
                "Flow.Launcher",
                "AuraLane",
            ]
            .into_iter()
            .map(String::from)
            .collect(),
            ignored_classes: vec!["UnrealWindow", "UnityWndClass", "Shell_TrayWnd", "Progman", "WorkerW"]
                .into_iter()
                .map(String::from)
                .collect(),
        }
    }
}

impl Default for ShortcutsConfig {
    fn default() -> Self {
        Self {
            open_settings: "Alt+Shift+S".into(),
            mission_control: "Alt+Shift+Tab".into(),
            toggle_pause: "Alt+Shift+P".into(),
            reload_config: "Alt+Shift+R".into(),
            toggle_floating: "Alt+Shift+Space".into(),
            toggle_fullscreen: "Alt+F".into(),
            toggle_tiling_direction: "Alt+V".into(),
            close_focused: "Alt+Shift+Q".into(),
            focus_left: "Alt+H".into(),
            focus_right: "Alt+L".into(),
            focus_up: "Alt+K".into(),
            focus_down: "Alt+J".into(),
            move_left: "Alt+Shift+H".into(),
            move_right: "Alt+Shift+L".into(),
            move_up: "Alt+Shift+K".into(),
            move_down: "Alt+Shift+J".into(),
            swap_monitor: "Alt+Shift+M".into(),
        }
    }
}

impl Default for ThemeOverrides {
    fn default() -> Self {
        Self {
            notch_bg: String::new(),
            notch_border: String::new(),
            dock_bg: String::new(),
            dock_border: String::new(),
            control_bg: String::new(),
        }
    }
}

impl Default for ThemeConfig {
    fn default() -> Self {
        Self {
            preset_id: "reze-sunflower".into(),
            accent: "#F2C14E".into(),
            accent_secondary: "#D9A026".into(),
            surface: "#1F1B18".into(),
            border_muted: "#4A3F32".into(),
            text: "#F4EFE2".into(),
            text_muted: "#8B9690".into(),
            glass_alpha: 0.78,
            blur_px: 14,
            stealth_alpha: 0.35,
            overrides: ThemeOverrides::default(),
        }
    }
}

impl Default for PerformanceConfig {
    fn default() -> Self {
        Self {
            eco_mode: "auto".into(),
            eco_battery_threshold: 30,
            stats_poll_ms: 1500,
            auto_start: false,
        }
    }
}

impl Default for WallpaperConfig {
    fn default() -> Self {
        Self {
            dim: 0.15,
            blur: 0,
            playback_rate: 1.0,
            muted: true,
            particles_enabled: true,
            parallax_enabled: true,
            audio_visualizer: false,
        }
    }
}

impl AppConfig {
    pub fn config_path() -> Option<PathBuf> {
        dirs::config_dir().map(|d| d.join("AuraLane").join("config.json"))
    }

    pub fn load_or_default() -> Self {
        let Some(path) = Self::config_path() else {
            return Self::default();
        };
        let Ok(raw) = fs::read_to_string(&path) else {
            let defaults = Self::default();
            let _ = defaults.save();
            return defaults;
        };
        serde_json::from_str::<Self>(&raw).unwrap_or_default()
    }

    /// Simpan atomik (tulis ke .tmp lalu rename) supaya config tidak corrupt saat crash.
    pub fn save(&self) -> Result<(), String> {
        let path = Self::config_path().ok_or("Direktori config tidak ditemukan")?;
        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent).map_err(|e| format!("Gagal membuat folder config: {e}"))?;
        }
        let tmp = path.with_extension("json.tmp");
        let json = serde_json::to_string_pretty(self)
            .map_err(|e| format!("Gagal serialize config: {e}"))?;
        fs::write(&tmp, json).map_err(|e| format!("Gagal menulis file sementara: {e}"))?;
        fs::rename(&tmp, &path).map_err(|e| format!("Gagal mengganti config.json: {e}"))?;
        Ok(())
    }
}
