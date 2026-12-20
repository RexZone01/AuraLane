//! Manajemen auto-hide Taskbar Windows menggunakan `SHAppBarMessage`.
//! Menggunakan RAII (`Drop`) sehingga taskbar otomatis kembali ke kondisi awal saat AuraLane keluar.

pub struct TaskbarGuard {
    original_state: Option<usize>,
    applied_autohide: bool,
}

impl Default for TaskbarGuard {
    fn default() -> Self {
        Self::new()
    }
}

impl TaskbarGuard {
    pub fn new() -> Self {
        Self {
            original_state: None,
            applied_autohide: false,
        }
    }

    #[cfg(windows)]
    pub fn set_autohide(&mut self, enable: bool) {
        use windows::Win32::UI::Shell::{
            SHAppBarMessage, ABM_GETSTATE, ABM_SETSTATE, ABS_AUTOHIDE, APPBARDATA,
        };
        use windows::Win32::UI::WindowsAndMessaging::FindWindowW;
        use windows::core::w;

        unsafe {
            let hwnd = match FindWindowW(w!("Shell_TrayWnd"), None) {
                Ok(h) => h,
                Err(_) => return,
            };

            let mut abd = APPBARDATA {
                cbSize: std::mem::size_of::<APPBARDATA>() as u32,
                hWnd: hwnd,
                ..Default::default()
            };

            if self.original_state.is_none() {
                let current = SHAppBarMessage(ABM_GETSTATE, &mut abd);
                self.original_state = Some(current);
            }

            let base = self.original_state.unwrap_or(0);
            let target = if enable {
                base | (ABS_AUTOHIDE as usize)
            } else {
                base & !(ABS_AUTOHIDE as usize)
            };

            abd.lParam = windows::Win32::Foundation::LPARAM(target as isize);
            SHAppBarMessage(ABM_SETSTATE, &mut abd);
            self.applied_autohide = enable;
        }
    }

    #[cfg(not(windows))]
    pub fn set_autohide(&mut self, enable: bool) {
        self.applied_autohide = enable;
    }

    #[cfg(windows)]
    pub fn restore(&mut self) {
        use windows::Win32::UI::Shell::{SHAppBarMessage, ABM_SETSTATE, APPBARDATA};
        use windows::Win32::UI::WindowsAndMessaging::FindWindowW;
        use windows::core::w;

        let Some(orig) = self.original_state.take() else {
            return;
        };

        unsafe {
            if let Ok(hwnd) = FindWindowW(w!("Shell_TrayWnd"), None) {
                let mut abd = APPBARDATA {
                    cbSize: std::mem::size_of::<APPBARDATA>() as u32,
                    hWnd: hwnd,
                    lParam: windows::Win32::Foundation::LPARAM(orig as isize),
                    ..Default::default()
                };
                SHAppBarMessage(ABM_SETSTATE, &mut abd);
            }
        }
        self.applied_autohide = false;
    }

    #[cfg(not(windows))]
    pub fn restore(&mut self) {
        self.original_state = None;
        self.applied_autohide = false;
    }
}

impl Drop for TaskbarGuard {
    fn drop(&mut self) {
        if self.applied_autohide || self.original_state.is_some() {
            self.restore();
        }
    }
}
