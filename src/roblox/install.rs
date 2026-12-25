use super::clients::*;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

pub struct RobloxInstaller;

impl RobloxInstaller {
    pub fn get_versions_dir() -> Option<PathBuf> {
        let local_app_data = std::env::var("LOCALAPPDATA").ok()?;
        let path = PathBuf::from(local_app_data).join("Roblox").join("Versions");
        if path.exists() {
            Some(path)
        } else {
            None
        }
    }

    pub fn find_active_client_dir() -> Option<PathBuf> {
        let versions_dir = Self::get_versions_dir()?;
        let entries = fs::read_dir(versions_dir).ok()?;

        let mut candidate: Option<(PathBuf, std::time::SystemTime)> = None;

        for entry in entries.flatten() {
            let path = entry.path();
            if path.is_dir() {
                let player_exe = path.join("RobloxPlayerBeta.exe");
                if player_exe.exists() {
                    let modified = fs::metadata(&player_exe)
                        .and_then(|m| m.modified())
                        .unwrap_or(std::time::SystemTime::UNIX_EPOCH);

                    if let Some((_, prev_time)) = candidate {
                        if modified > prev_time {
                            candidate = Some((path, modified));
                        }
                    } else {
                        candidate = Some((path, modified));
                    }
                }
            }
        }

        candidate.map(|(p, _)| p)
    }

    pub fn detect_install() -> Option<RobloxInstall> {
        let active_dir = Self::find_active_client_dir()?;
        let player_exe = active_dir.join("RobloxPlayerBeta.exe");
        let launcher_exe = active_dir.join("RobloxPlayerLauncher.exe");

        let version_file = active_dir.join("version.txt");
        let file_version = if version_file.exists() {
            fs::read_to_string(version_file).unwrap_or_else(|_| "Unknown".to_string()).trim().to_string()
        } else {
            active_dir.file_name().unwrap_or_default().to_string_lossy().to_string()
        };

        Some(RobloxInstall {
            launcher: launcher_exe.to_string_lossy().to_string(),
            valid: player_exe.exists(),
            patched: false,
            file_version,
            madium_version: "0.1.0".to_string(),
            issue: None,
            expired: false,
        })
    }

    pub fn inspect_health() -> InstallHealth {
        let mut checks = Vec::new();

        let versions_dir = Self::get_versions_dir();
        checks.push(HealthCheck {
            name: "Roblox Directory".to_string(),
            passed: versions_dir.is_some(),
            detail: versions_dir.as_ref().map(|p| p.to_string_lossy().to_string()),
        });

        let active_dir = Self::find_active_client_dir();
        checks.push(HealthCheck {
            name: "Client Executable (RobloxPlayerBeta.exe)".to_string(),
            passed: active_dir.is_some(),
            detail: active_dir.as_ref().map(|p| p.to_string_lossy().to_string()),
        });

        InstallHealth {
            ready: versions_dir.is_some() && active_dir.is_some(),
            install: true,
            checks,
            update: false,
        }
    }

    pub fn launch_client(cookie: Option<&str>, place_id: Option<u64>) -> Result<u32, String> {
        let active_dir = Self::find_active_client_dir().ok_or("Roblox client directory not found")?;
        let exe = active_dir.join("RobloxPlayerBeta.exe");

        if !exe.exists() {
            return Err("RobloxPlayerBeta.exe does not exist".to_string());
        }

        let mut cmd = Command::new(&exe);
        cmd.arg("--app");

        if let Some(c) = cookie {
            cmd.env("ROBLOSECURITY", c);
        }

        if let Some(pid) = place_id {
            cmd.arg("-j");
            cmd.arg(format!("https://assetgame.roblox.com/game/PlaceLauncher.ashx?request=RequestGame&placeId={}", pid));
        }

        let child = cmd.spawn().map_err(|e| format!("Failed to spawn Roblox process: {}", e))?;
        Ok(child.id())
    }
}
