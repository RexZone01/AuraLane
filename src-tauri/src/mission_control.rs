//! Enumerasi jendela aktif & kerangka DWM live thumbnail (`DwmRegisterThumbnail`).

use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OpenWindowInfo {
    pub hwnd: isize,
    pub title: String,
    pub process: String,
    pub workspace_id: u8,
}

pub fn list_open_windows() -> Vec<OpenWindowInfo> {
    // TODO(Fase 4): EnumWindows -> filter visible/non-cloaked -> ambil judul & nama proses.
    Vec::new()
}

pub fn focus_window_by_hwnd(hwnd: isize) -> Result<(), String> {
    #[cfg(windows)]
    {
        use windows::Win32::Foundation::HWND;
        use windows::Win32::UI::WindowsAndMessaging::SetForegroundWindow;
        unsafe {
            let _ = SetForegroundWindow(HWND(hwnd as *mut _));
        }
        return Ok(());
    }
    #[cfg(not(windows))]
    {
        let _ = hwnd;
        Ok(())
    }
}
