//! Monitoring CPU/RAM (`sysinfo`), Baterai (`GetSystemPowerStatus`), Volume, Brightness & SMTC Now Playing.

use serde::Serialize;
use std::time::Duration;
use sysinfo::System;
use tauri::{AppHandle, Emitter};

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SystemStatsPayload {
    pub cpu_usage: f32,
    pub memory_usage: f32,
    pub battery_percent: f32,
    pub is_charging: bool,
    pub wifi_connected: bool,
    pub wifi_ssid: String,
    pub bluetooth_enabled: bool,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MediaStatePayload {
    pub title: String,
    pub artist: String,
    pub is_playing: bool,
    pub has_session: bool,
}

pub fn spawn_stats_poller(app: AppHandle, poll_ms: u64) {
    let interval = Duration::from_millis(poll_ms.clamp(800, 10000));
    std::thread::spawn(move || {
        let mut sys = System::new();
        loop {
            sys.refresh_cpu_usage();
            sys.refresh_memory();

            let cpu_usage = sys.global_cpu_usage();
            let total_mem = sys.total_memory().max(1) as f32;
            let memory_usage = (sys.used_memory() as f32 / total_mem) * 100.0;
            let (battery_percent, is_charging) = read_battery_status();

            let payload = SystemStatsPayload {
                cpu_usage,
                memory_usage,
                battery_percent,
                is_charging,
                wifi_connected: true,
                wifi_ssid: "Wi-Fi".into(), // TODO(Fase 1): baca SSID via WLAN API
                bluetooth_enabled: true,
            };

            let _ = app.emit("system:stats", payload);
            std::thread::sleep(interval);
        }
    });
}

#[cfg(windows)]
fn read_battery_status() -> (f32, bool) {
    use windows::Win32::System::Power::{GetSystemPowerStatus, SYSTEM_POWER_STATUS};

    unsafe {
        let mut status = SYSTEM_POWER_STATUS::default();
        if GetSystemPowerStatus(&mut status).is_ok() {
            let pct = if status.BatteryLifePercent <= 100 {
                status.BatteryLifePercent as f32
            } else {
                100.0
            };
            let charging = status.ACLineStatus == 1;
            return (pct, charging);
        }
    }
    (100.0, true)
}

#[cfg(not(windows))]
fn read_battery_status() -> (f32, bool) {
    (100.0, true)
}

pub fn handle_media_control(action: &str) -> Result<(), String> {
    // TODO(Fase 1): hubungkan ke WinRT GlobalSystemMediaTransportControlsSessionManager (SMTC).
    eprintln!("[AuraLane] SMTC media_control stub: {action}");
    Ok(())
}

pub fn set_system_volume(level: u8) -> Result<(), String> {
    // TODO(Fase 1): hubungkan ke Windows Core Audio (IAudioEndpointVolume).
    eprintln!("[AuraLane] volume stub: {level}%");
    Ok(())
}

pub fn set_system_brightness(level: u8) -> Result<(), String> {
    // TODO(Fase 1): hubungkan ke WMI MonitorBrightness / DDC-CI untuk monitor eksternal.
    eprintln!("[AuraLane] brightness stub: {level}%");
    Ok(())
}
