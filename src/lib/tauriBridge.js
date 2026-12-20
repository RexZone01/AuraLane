import { DEFAULT_CONFIG } from '../config/defaults.js';

/**
 * Cek apakah aplikasi berjalan di dalam runtime Tauri v2 atau browser preview biasa.
 */
export function isTauri() {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
}

/**
 * Invoke aman: saat preview di browser (`npm run dev`), kembalikan mock agar UI tetap bisa diuji.
 */
export async function safeInvoke(command, args = {}, fallback = null) {
  if (!isTauri()) {
    return typeof fallback === 'function' ? fallback(args) : fallback;
  }
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke(command, args);
}

export async function safeListen(eventName, handler) {
  if (!isTauri()) {
    return () => {};
  }
  const { listen } = await import('@tauri-apps/api/event');
  return listen(eventName, (event) => handler(event.payload));
}

export async function safeEmit(eventName, payload) {
  if (!isTauri()) return;
  const { emit } = await import('@tauri-apps/api/event');
  return emit(eventName, payload);
}

// High-level API wrapper
export const api = {
  getConfig: () => safeInvoke('get_config', {}, DEFAULT_CONFIG),
  saveConfig: (config) => safeInvoke('save_config', { config }, config),
  resetConfig: () => safeInvoke('reset_config', {}, DEFAULT_CONFIG),
  openSettings: () => safeInvoke('open_settings_window', {}),
  closeSettings: () => safeInvoke('close_settings_window', {}),
  openMissionControl: () => safeInvoke('open_mission_control', {}),
  closeMissionControl: () => safeInvoke('close_mission_control', {}),
  toggleModule: (module, enabled) => safeInvoke('set_module_enabled', { module, enabled }),
  setTaskbarAutoHide: (enabled) => safeInvoke('set_taskbar_autohide', { enabled }),
  restoreTaskbar: () => safeInvoke('restore_taskbar', {}),
  launchApp: (command) => safeInvoke('launch_app', { command }),
  focusWorkspace: (workspaceId) => safeInvoke('focus_workspace', { workspaceId }),
  moveToWorkspace: (workspaceId) => safeInvoke('move_window_to_workspace', { workspaceId }),
  toggleTilingPause: () => safeInvoke('toggle_tiling_pause', {}),
  toggleTilingDirection: () => safeInvoke('toggle_tiling_direction', {}),
  mediaControl: (action) => safeInvoke('media_control', { action }),
  setVolume: (level) => safeInvoke('set_volume', { level }),
  setBrightness: (level) => safeInvoke('set_brightness', { level }),
  getOpenWindows: () =>
    safeInvoke('list_open_windows', {}, [
      { hwnd: 1, title: 'Visual Studio Code — AuraLane', process: 'Code.exe', workspaceId: 1 },
      { hwnd: 2, title: 'Microsoft Edge', process: 'msedge.exe', workspaceId: 1 },
      { hwnd: 3, title: 'Windows Terminal', process: 'WindowsTerminal.exe', workspaceId: 2 },
    ]),
  focusWindow: (hwnd) => safeInvoke('focus_window_by_hwnd', { hwnd }),
  triggerFlowLauncher: () => safeInvoke('trigger_flow_launcher', {}),
};
