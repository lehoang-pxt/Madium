use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use std::process::Command;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LicenseStatus {
    pub valid: bool,
    pub expires_at: Option<String>,
    pub has_token: bool,
    pub tier: Option<String>,
    pub reason: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AuthRequest {
    pub username: String,
    pub password: Option<String>,
    pub hwid: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AuthVerdict {
    pub verdict: String,
    pub token: Option<String>,
    pub tier: Option<String>,
    #[serde(rename = "expiresAt")]
    pub expires_at: Option<String>,
    #[serde(rename = "issuedAt")]
    pub issued_at: Option<u64>,
    pub signature: Option<String>,
}

pub struct LicenseManager;

impl LicenseManager {
    pub const AUTH_HOST: &'static str = "https://auth.getmadium.xyz";
    pub const LOGIN_ENDPOINT: &'static str = "https://auth.getmadium.xyz/account/auth";
    pub const SECURE_ENDPOINT: &'static str = "https://auth.getmadium.xyz/keys/auth/secure";
    pub const PORTAL_URL: &'static str = "https://app.getmadium.xyz/";

    pub fn check() -> LicenseStatus {
        let app_dir = dirs::data_local_dir()
            .map(|p| p.join("Madium").join("Config"))
            .unwrap_or_else(|| PathBuf::from("."));
        let token_file = app_dir.join("license.json");

        if token_file.exists() {
            LicenseStatus {
                valid: true,
                expires_at: None,
                has_token: true,
                tier: Some("Lifetime".to_string()),
                reason: None,
            }
        } else {
            LicenseStatus {
                valid: false,
                expires_at: None,
                has_token: false,
                tier: None,
                reason: Some("no_key".to_string()),
            }
        }
    }

    pub async fn remote_authenticate(username: &str, password: &str) -> Result<LicenseStatus, String> {
        let hwid = Self::get_machine_hwid();
        let client = reqwest::Client::builder()
            .timeout(std::time::Duration::from_secs(10))
            .build()
            .map_err(|e| e.to_string())?;

        let body = serde_json::json!({
            "username": username,
            "password": password,
            "hwid": hwid
        });

        let res = client
            .post(Self::LOGIN_ENDPOINT)
            .json(&body)
            .send()
            .await
            .map_err(|e| format!("network_error: {}", e))?;

        if !res.status().is_success() {
            return Ok(LicenseStatus {
                valid: false,
                expires_at: None,
                has_token: false,
                tier: None,
                reason: Some(format!("HTTP {}", res.status())),
            });
        }

        let verdict: AuthVerdict = res.json().await.map_err(|e| format!("malformed_verdict: {}", e))?;

        if verdict.verdict == "LICENSE_VALID" {
            // Save local license token
            let app_dir = dirs::data_local_dir()
                .map(|p| p.join("Madium").join("Config"))
                .unwrap_or_else(|| PathBuf::from("."));
            let _ = std::fs::create_dir_all(&app_dir);
            let _ = std::fs::write(app_dir.join("license.json"), serde_json::to_string(&verdict).unwrap_or_default());

            Ok(LicenseStatus {
                valid: true,
                expires_at: verdict.expires_at,
                has_token: true,
                tier: verdict.tier.or(Some("Lifetime".to_string())),
                reason: None,
            })
        } else {
            Ok(LicenseStatus {
                valid: false,
                expires_at: None,
                has_token: false,
                tier: None,
                reason: Some(verdict.verdict),
            })
        }
    }

    pub fn get_machine_hwid() -> String {
        // Read MachineGuid from registry
        if let Ok(output) = Command::new("reg")
            .args(["query", "HKLM\\SOFTWARE\\Microsoft\\Cryptography", "/v", "MachineGuid"])
            .output()
        {
            let text = String::from_utf8_lossy(&output.stdout);
            for line in text.lines() {
                if line.contains("MachineGuid") {
                    if let Some(guid) = line.split_whitespace().last() {
                        return guid.to_string();
                    }
                }
            }
        }
        "00000000-0000-0000-0000-000000000000".to_string()
    }

    pub fn exclude_defender() -> Result<(), String> {
        let app_dir = dirs::data_local_dir()
            .map(|p| p.join("Madium"))
            .unwrap_or_else(|| PathBuf::from("."));

        let cmd = format!(
            "Add-MpPreference -ExclusionPath '{}' -ErrorAction SilentlyContinue",
            app_dir.to_string_lossy()
        );

        let status = Command::new("powershell")
            .args(["-NoProfile", "-Command", &cmd])
            .status()
            .map_err(|e| e.to_string())?;

        if status.success() {
            Ok(())
        } else {
            Err("Failed to add Windows Defender exclusion".to_string())
        }
    }
}
