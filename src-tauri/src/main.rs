// Mencegah jendela konsol tambahan di mode release Windows
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    auralane_lib::run();
}
