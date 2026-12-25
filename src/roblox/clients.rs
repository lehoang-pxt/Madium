use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RobloxClientInfo {
    pub name: String,
    pub installable: bool,
    pub uninstallable: bool,
    #[serde(rename = "latest_tag")]
    pub latest_tag: Option<String>,
    #[serde(rename = "asset_size")]
    pub asset_size: Option<u64>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InstallFile {
    pub name: String,
    pub browser_download_url: String,
    pub tag_name: String,
    pub assets: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct HealthCheck {
    pub name: String,
    pub passed: bool,
    pub detail: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InstallHealth {
    pub ready: bool,
    pub install: bool,
    pub checks: Vec<HealthCheck>,
    pub update: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RobloxInstall {
    pub launcher: String,
    pub valid: bool,
    pub patched: bool,
    pub file_version: String,
    pub madium_version: String,
    pub issue: Option<String>,
    pub expired: bool,
}
