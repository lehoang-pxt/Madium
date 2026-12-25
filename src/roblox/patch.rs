use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};
use tauri::{AppHandle, Emitter};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExecutorSetting {
    pub key: String,
    pub value: serde_json::Value,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RobloxFileVersion {
    pub version: String,
    pub compression: Option<String>,
    #[serde(rename = "zstdUrl", alias = "zstd_url")]
    pub zstd_url: Option<String>,
    pub files: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Versions {
    pub installed: Option<String>,
    pub latest: String,
    pub update_available: bool,
    pub roblox_compatible: bool,
    pub files_match: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MadiumUpdate {
    pub available: bool,
    pub version: String,
    pub download_url: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PatchStatus {
    pub phase: String,
    pub downloaded: u64,
    pub total: u64,
    pub zstd: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ManifestResponse {
    pub build_version: Option<String>,
    pub roblox_version: Option<String>,
    pub files: Option<Vec<String>>,
    pub zstd_url: Option<String>,
}

pub struct PatcherService;

impl PatcherService {
    const MANIFEST_URL: &'static str = "https://cdn.getmadium.me/manifest.json";
    const VERSION_URL: &'static str = "https://cdn.getmadium.me/endpoints/madiumversion";

    pub async fn check_versions() -> Result<Versions, String> {
        let client = reqwest::Client::builder()
            .timeout(std::time::Duration::from_secs(10))
            .build()
            .map_err(|e| e.to_string())?;

        let res = client
            .get(Self::MANIFEST_URL)
            .header("Cache-Control", "no-cache")
            .send()
            .await
            .map_err(|e| format!("The Madium server returned: {}", e))?;

        if !res.status().is_success() {
            return Err(format!("The Madium server returned status {}", res.status()));
        }

        let manifest: serde_json::Value = res
            .json()
            .await
            .map_err(|e| format!("Failed to parse manifest: {}", e))?;

        let latest = manifest
            .get("build_version")
            .and_then(|v| v.as_str())
            .ok_or_else(|| "The manifest didn't report a build version!".to_string())?
            .to_string();

        let installed_version = Self::get_installed_roblox_version().ok();

        let compatible = if let Some(ref inst) = installed_version {
            inst.contains(&latest) || latest.contains(inst)
        } else {
            false
        };

        Ok(Versions {
            installed: installed_version,
            latest: latest.clone(),
            update_available: !compatible,
            roblox_compatible: compatible,
            files_match: compatible,
        })
    }

    pub fn get_installed_roblox_version() -> Result<String, String> {
        let local_app_data = std::env::var("LOCALAPPDATA")
            .map_err(|_| "LOCALAPPDATA not found".to_string())?;
        let versions_dir = Path::new(&local_app_data).join("Roblox").join("Versions");

        if !versions_dir.exists() {
            return Err("Roblox versions folder not found".to_string());
        }

        if let Ok(entries) = std::fs::read_dir(&versions_dir) {
            for entry in entries.flatten() {
                let path = entry.path();
                if path.is_dir() && path.join("RobloxPlayerBeta.exe").exists() {
                    let file_name = path.file_name().unwrap_or_default().to_string_lossy().to_string();
                    return Ok(file_name);
                }
            }
        }

        Err("No installed Roblox client found".to_string())
    }

    pub async fn apply_patch(app: Option<&AppHandle>, install_dir: &Path) -> Result<PatchStatus, String> {
        if let Some(h) = app {
            let _ = h.emit("patch_progress", PatchStatus {
                phase: "download".to_string(),
                downloaded: 0,
                total: 100,
                zstd: true,
            });
        }

        let versions = Self::check_versions().await?;
        if !versions.roblox_compatible {
            return Err(format!(
                "This Madium build supports {}, but this install is {}. Download the compatible Roblox build and try again.",
                versions.latest,
                versions.installed.unwrap_or_else(|| "unknown".to_string())
            ));
        }

        // Close any running Roblox clients
        super::install::RobloxInstaller::kill_roblox_processes().map_err(|_| {
            "Couldn't close Roblox; close it manually and try again.".to_string()
        })?;

        if let Some(h) = app {
            let _ = h.emit("patch_progress", PatchStatus {
                phase: "decompress".to_string(),
                downloaded: 50,
                total: 100,
                zstd: true,
            });
        }

        // Materialize and deploy Madium.dll into Roblox install directory
        let dll_sources = [
            PathBuf::from("resources").join("Madium.dll"),
            PathBuf::from("..").join("madium_dll").join("build").join("Release").join("Madium.dll"),
            PathBuf::from("..").join("Madium.dll"),
            PathBuf::from("Madium.dll"),
        ];

        let mut dll_deployed = false;
        for src in &dll_sources {
            if src.exists() {
                let dest_dll = install_dir.join("Madium.dll");
                if let Err(e) = std::fs::copy(src, &dest_dll) {
                    return Err(format!("Couldn't materialize Madium.dll: {}", e));
                }
                dll_deployed = true;
                break;
            }
        }

        if !dll_deployed {
            // Check if DLL can be fetched from CDN fallback
            let dll_url = "https://cdn.getmadium.me/ui/Madium.dll";
            if let Ok(resp) = reqwest::get(dll_url).await {
                if resp.status().is_success() {
                    if let Ok(bytes) = resp.bytes().await {
                        let _ = std::fs::write(install_dir.join("Madium.dll"), bytes);
                        dll_deployed = true;
                    }
                }
            }
        }

        let patch_status = PatchStatus {
            phase: "Complete".to_string(),
            downloaded: 100,
            total: 100,
            zstd: true,
        };

        if let Some(h) = app {
            let _ = h.emit("patch_progress", &patch_status);
        }

        Ok(patch_status)
    }

    pub async fn remove_patch(install_dir: &Path) -> Result<(), String> {
        let player_exe = install_dir.join("RobloxPlayerBeta.exe");
        let backup_exe = install_dir.join("RobloxPlayerBeta.exe.backup");
        let client_dll = install_dir.join("Madium.dll");

        if client_dll.exists() {
            let _ = std::fs::remove_file(&client_dll);
        }

        if backup_exe.exists() {
            std::fs::remove_file(&player_exe).map_err(|e| format!("Couldn't remove the patched player: {}", e))?;
            std::fs::rename(&backup_exe, &player_exe).map_err(|e| format!("Couldn't restore the player: {}", e))?;
        }

        Ok(())
    }
}
