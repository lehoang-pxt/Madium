use parking_lot::RwLock;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use sysinfo::{Pid, System};
use windows::Win32::Foundation::{BOOL, HWND, LPARAM};
use windows::Win32::UI::WindowsAndMessaging::{
    EnumWindows, GetWindowTextLengthW, GetWindowTextW, GetWindowThreadProcessId, IsWindowVisible,
};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RobloxInstance {
    pub pid: u32,
    pub user_id: Option<u64>,
    pub avatar_url: Option<String>,
    pub start_time: u64,
    pub memory_mb: f64,
    pub cpu_percent: f32,
    pub in_game: bool,
    pub place_id: Option<u64>,
    pub universe_id: Option<u64>,
    pub attached: bool,
    pub client_version: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChannelVersions {
    pub live: String,
    pub beta: String,
    #[serde(rename = "clientVersion")]
    pub client_version: String,
}

pub struct InstancesManager {
    system: RwLock<System>,
    instances: RwLock<HashMap<u32, RobloxInstance>>,
}

impl InstancesManager {
    pub fn new() -> Self {
        let mut sys = System::new_all();
        sys.refresh_all();
        Self {
            system: RwLock::new(sys),
            instances: RwLock::new(HashMap::new()),
        }
    }

    pub fn scan_instances(&self) -> Vec<RobloxInstance> {
        let mut sys = self.system.write();
        sys.refresh_processes(sysinfo::ProcessesToUpdate::All, true);

        let mut current_map = self.instances.write();
        let mut result = Vec::new();

        for (pid, process) in sys.processes() {
            let name = process.name().to_string_lossy().to_lowercase();
            if name.contains("robloxplayerbeta") || name.contains("eurotrucks2") {
                let pid_u32 = pid.as_u32();
                let mem = (process.memory() as f64) / (1024.0 * 1024.0);
                let cpu = process.cpu_usage();

                let instance = current_map.entry(pid_u32).or_insert_with(|| RobloxInstance {
                    pid: pid_u32,
                    user_id: None,
                    avatar_url: None,
                    start_time: process.start_time(),
                    memory_mb: mem,
                    cpu_percent: cpu,
                    in_game: true,
                    place_id: None,
                    universe_id: None,
                    attached: false,
                    client_version: None,
                });

                instance.memory_mb = mem;
                instance.cpu_percent = cpu;
                result.push(instance.clone());
            }
        }

        current_map.retain(|pid, _| result.iter().any(|r| r.pid == *pid));
        result
    }

    pub fn get_instance_hwnds() -> Vec<isize> {
        unsafe {
            struct EnumCtx {
                hwnds: Vec<isize>,
            }
            let mut ctx = EnumCtx { hwnds: Vec::new() };

            unsafe extern "system" fn enum_proc(hwnd: HWND, lparam: LPARAM) -> BOOL {
                let ctx = &mut *(lparam.0 as *mut EnumCtx);
                if IsWindowVisible(hwnd).as_bool() {
                    let len = GetWindowTextLengthW(hwnd);
                    if len > 0 {
                        let mut buf = vec![0u16; (len + 1) as usize];
                        GetWindowTextW(hwnd, &mut buf);
                        let title = String::from_utf16_lossy(&buf);
                        if title.contains("Roblox") {
                            ctx.hwnds.push(hwnd.0 as isize);
                        }
                    }
                }
                BOOL(1)
            }

            let _ = EnumWindows(Some(enum_proc), LPARAM(&mut ctx as *mut EnumCtx as isize));
            ctx.hwnds
        }
    }

    pub fn kill_pid(&self, pid: u32) -> Result<(), String> {
        let sys = self.system.read();
        if let Some(proc) = sys.process(Pid::from_u32(pid)) {
            if proc.kill() {
                Ok(())
            } else {
                Err("Failed to terminate process".to_string())
            }
        } else {
            Err("PID not found".to_string())
        }
    }

    pub fn kill_all(&self) -> usize {
        let instances = self.scan_instances();
        let mut count = 0;
        for inst in instances {
            if self.kill_pid(inst.pid).is_ok() {
                count += 1;
            }
        }
        count
    }
}
