//! Mesin Auto-Tiling BSP ringan ala Hyprland / GlazeWM.
//! Arsitektur ini memisahkan pure-Rust tree layout dari panggilan Win32 (`SetWindowPos`).

use serde::{Deserialize, Serialize};
use tauri::{AppHandle, Emitter};

use crate::config::TilingConfig;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum SplitDirection {
    Horizontal,
    Vertical,
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize)]
pub struct Rect {
    pub x: i32,
    pub y: i32,
    pub width: i32,
    pub height: i32,
}

#[derive(Debug, Clone)]
pub enum BspNode {
    Empty,
    Leaf {
        hwnd: isize,
        floating: bool,
    },
    Split {
        direction: SplitDirection,
        ratio: f32,
        first: Box<BspNode>,
        second: Box<BspNode>,
    },
}

impl BspNode {
    /// Sisipkan jendela baru pada node terakhir sesuai arah split default (Hyprland dwindle-style).
    pub fn insert(&mut self, hwnd: isize, direction: SplitDirection, ratio: f32) {
        match self {
            BspNode::Empty => {
                *self = BspNode::Leaf {
                    hwnd,
                    floating: false,
                };
            }
            BspNode::Leaf { .. } => {
                let prev = std::mem::replace(self, BspNode::Empty);
                let next_dir = match direction {
                    SplitDirection::Horizontal => SplitDirection::Vertical,
                    SplitDirection::Vertical => SplitDirection::Horizontal,
                };
                *self = BspNode::Split {
                    direction: next_dir,
                    ratio: ratio.clamp(0.2, 0.8),
                    first: Box::new(prev),
                    second: Box::new(BspNode::Leaf {
                        hwnd,
                        floating: false,
                    }),
                };
            }
            BspNode::Split { second, .. } => {
                second.insert(hwnd, direction, ratio);
            }
        }
    }

    /// Hitung koordinat akhir tiap jendela (memperhitungkan `inner_gap`).
    pub fn compute_layout(&self, area: Rect, inner_gap: i32, out: &mut Vec<(isize, Rect)>) {
        match self {
            BspNode::Empty => {}
            BspNode::Leaf { hwnd, floating } => {
                if !floating {
                    out.push((*hwnd, area));
                }
            }
            BspNode::Split {
                direction,
                ratio,
                first,
                second,
            } => {
                let half_gap = inner_gap / 2;
                match direction {
                    SplitDirection::Horizontal => {
                        let first_w = ((area.width as f32) * ratio) as i32 - half_gap;
                        let second_w = (area.width - first_w - inner_gap).max(120);
                        first.compute_layout(
                            Rect {
                                x: area.x,
                                y: area.y,
                                width: first_w.max(120),
                                height: area.height,
                            },
                            inner_gap,
                            out,
                        );
                        second.compute_layout(
                            Rect {
                                x: area.x + first_w.max(120) + inner_gap,
                                y: area.y,
                                width: second_w,
                                height: area.height,
                            },
                            inner_gap,
                            out,
                        );
                    }
                    SplitDirection::Vertical => {
                        let first_h = ((area.height as f32) * ratio) as i32 - half_gap;
                        let second_h = (area.height - first_h - inner_gap).max(80);
                        first.compute_layout(
                            Rect {
                                x: area.x,
                                y: area.y,
                                width: area.width,
                                height: first_h.max(80),
                            },
                            inner_gap,
                            out,
                        );
                        second.compute_layout(
                            Rect {
                                x: area.x,
                                y: area.y + first_h.max(80) + inner_gap,
                                width: area.width,
                                height: second_h,
                            },
                            inner_gap,
                            out,
                        );
                    }
                }
            }
        }
    }
}

pub struct TilingManager {
    pub config: TilingConfig,
    pub active_workspace: u8,
    pub paused: bool,
    pub split_direction: SplitDirection,
    pub trees: Vec<BspNode>,
}

impl TilingManager {
    pub fn new(config: TilingConfig) -> Self {
        let count = config.workspaces.len().max(9);
        Self {
            config,
            active_workspace: 1,
            paused: false,
            split_direction: SplitDirection::Horizontal,
            trees: (0..count).map(|_| BspNode::Empty).collect(),
        }
    }

    pub fn update_config(&mut self, config: TilingConfig) {
        self.config = config;
    }

    pub fn toggle_pause(&mut self) -> bool {
        self.paused = !self.paused;
        self.paused
    }

    pub fn toggle_direction(&mut self) -> SplitDirection {
        self.split_direction = match self.split_direction {
            SplitDirection::Horizontal => SplitDirection::Vertical,
            SplitDirection::Vertical => SplitDirection::Horizontal,
        };
        self.split_direction
    }

    pub fn set_active_workspace(&mut self, workspace_id: u8) {
        let max_ws = self.trees.len() as u8;
        self.active_workspace = workspace_id.clamp(1, max_ws.max(1));
    }

    /// TODO(Fase 3): panggil `SetWindowPos` untuk tiap hasil `(hwnd, rect)` setelah `compute_layout`.
    pub fn apply_layout(&self, work_area: Rect) -> Vec<(isize, Rect)> {
        if self.paused || !self.config.enabled {
            return Vec::new();
        }
        let usable = Rect {
            x: work_area.x + self.config.outer_gap.left,
            y: work_area.y + self.config.outer_gap.top,
            width: (work_area.width - self.config.outer_gap.left - self.config.outer_gap.right)
                .max(200),
            height: (work_area.height - self.config.outer_gap.top - self.config.outer_gap.bottom)
                .max(200),
        };
        let mut placements = Vec::new();
        let idx = (self.active_workspace.saturating_sub(1)) as usize;
        if let Some(tree) = self.trees.get(idx) {
            tree.compute_layout(usable, self.config.inner_gap, &mut placements);
        }
        placements
    }
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct TilingStatePayload {
    pub active_workspace: u8,
    pub tiling_paused: bool,
    pub tiling_direction: SplitDirection,
}

pub fn emit_tiling_state(app: &AppHandle, manager: &TilingManager) {
    let payload = TilingStatePayload {
        active_workspace: manager.active_workspace,
        tiling_paused: manager.paused,
        tiling_direction: manager.split_direction,
    };
    let _ = app.emit("tiling:state", payload);
}

/// Thread hook Win32 (kerangka Fase 3).
/// TODO(Fase 3): pasang `SetWinEventHook` untuk `EVENT_OBJECT_CREATE`, `DESTROY`, `SYSTEM_FOREGROUND`,
/// filter jendela terhadap `rules.ignored_processes` & `ignored_classes`, lalu jalankan `apply_layout`.
pub fn spawn_window_hook(_app: AppHandle) {
    #[cfg(windows)]
    {
        eprintln!("[AuraLane] Tiling BSP engine ready (WinEventHook aktif di Fase 3).");
    }
}
