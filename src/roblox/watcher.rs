use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Arc;
use std::time::Duration;
use tauri::{AppHandle, Emitter};

pub struct RobloxWatcher {
    running: AtomicBool,
}

impl RobloxWatcher {
    pub fn new() -> Self {
        Self {
            running: AtomicBool::new(false),
        }
    }

    pub fn start(&self, app: AppHandle) {
        if self.running.swap(true, Ordering::SeqCst) {
            return; // Already running
        }

        let is_running = Arc::new(AtomicBool::new(true));
        let flag = is_running.clone();

        tokio::spawn(async move {
            let mut known_pids = std::collections::HashSet::new();

            while flag.load(Ordering::Relaxed) {
                // Poll every 1.5 seconds for new processes
                tokio::time::sleep(Duration::from_millis(1500)).await;

                let instances = app.state::<super::instances::InstancesManager>().scan_instances();
                let current_pids: std::collections::HashSet<u32> = instances.iter().map(|i| i.pid).collect();

                // Check for new pids
                for inst in &instances {
                    if !known_pids.contains(&inst.pid) {
                        let _ = app.emit("roblox_game_opened", inst);
                    }
                }

                if current_pids != known_pids {
                    let _ = app.emit("roblox_instances_changed", &instances);
                    known_pids = current_pids;
                }
            }
        });
    }

    pub fn stop(&self) {
        self.running.store(false, Ordering::SeqCst);
    }
}
