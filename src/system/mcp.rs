use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use windows::Win32::Foundation::{HWND, RECT};
use windows::Win32::UI::WindowsAndMessaging::{
    GetSystemMetrics, MoveWindow, SM_CXSCREEN, SM_CYSCREEN,
};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WindowLayoutResult {
    pub arranged: u32,
    pub columns: u32,
    pub rows: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MultiLaunchResult {
    pub requested: u32,
    #[serde(rename = "launchedPids")]
    pub launched_pids: Vec<u32>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct McpClientInfo {
    pub id: String,
    pub name: String,
    pub detected: bool,
    pub configured: bool,
    #[serde(rename = "configError")]
    pub config_error: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct McpClientPatch {
    #[serde(rename = "clientId")]
    pub client_id: String,
    #[serde(rename = "backupPath")]
    pub backup_path: Option<String>,
    pub changed: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct McpInfo {
    #[serde(rename = "binaryPath")]
    pub binary_path: String,
    #[serde(rename = "binaryDir")]
    pub binary_dir: String,
    #[serde(rename = "configPath")]
    pub config_path: String,
    #[serde(rename = "runtimeSettings")]
    pub runtime_settings: serde_json::Value,
    #[serde(rename = "clientJson")]
    pub client_json: String,
    #[serde(rename = "clientToml")]
    pub client_toml: String,
    pub clients: Vec<McpClientInfo>,
}

pub struct McpManager;

impl McpManager {
    fn claude_config_path() -> Option<PathBuf> {
        let app_data = std::env::var("APPDATA").ok()?;
        Some(PathBuf::from(app_data).join("Claude").join("claude_desktop_config.json"))
    }

    fn cursor_config_path() -> Option<PathBuf> {
        let user_profile = std::env::var("USERPROFILE").ok()?;
        Some(PathBuf::from(user_profile).join(".cursor").join("mcp.json"))
    }

    pub fn get_info() -> McpInfo {
        let app_dir = dirs::data_local_dir().unwrap_or_else(|| PathBuf::from(".")).join("Madium");
        let mcp_bin = app_dir.join("mcp-server.exe");

        let claude_cfg = Self::claude_config_path();
        let claude_detected = claude_cfg.as_ref().map(|p| p.parent().unwrap().exists()).unwrap_or(false);
        let claude_configured = claude_cfg
            .as_ref()
            .and_then(|p| fs::read_to_string(p).ok())
            .map(|c| c.contains("madium"))
            .unwrap_or(false);

        let cursor_cfg = Self::cursor_config_path();
        let cursor_detected = cursor_cfg.as_ref().map(|p| p.parent().unwrap().exists()).unwrap_or(false);
        let cursor_configured = cursor_cfg
            .as_ref()
            .and_then(|p| fs::read_to_string(p).ok())
            .map(|c| c.contains("madium"))
            .unwrap_or(false);

        let clients = vec![
            McpClientInfo {
                id: "claude".to_string(),
                name: "Claude Desktop".to_string(),
                detected: claude_detected,
                configured: claude_configured,
                config_error: None,
            },
            McpClientInfo {
                id: "cursor".to_string(),
                name: "Cursor IDE".to_string(),
                detected: cursor_detected,
                configured: cursor_configured,
                config_error: None,
            },
            McpClientInfo {
                id: "windsurf".to_string(),
                name: "Windsurf".to_string(),
                detected: false,
                configured: false,
                config_error: None,
            },
        ];

        McpInfo {
            binary_path: mcp_bin.to_string_lossy().to_string(),
            binary_dir: app_dir.to_string_lossy().to_string(),
            config_path: app_dir.join("mcp-config.json").to_string_lossy().to_string(),
            runtime_settings: serde_json::json!({
                "port": 34882,
                "host": "127.0.0.1",
                "auto_start": true
            }),
            client_json: r#"{"mcpServers":{"madium":{"command":"mcp-server.exe"}}}"#.to_string(),
            client_toml: r#"[mcp.madium]\ncommand = "mcp-server.exe""#.to_string(),
            clients,
        }
    }

    pub fn configure_client(client_id: &str) -> Result<McpClientPatch, String> {
        let app_dir = dirs::data_local_dir().unwrap_or_else(|| PathBuf::from(".")).join("Madium");
        let mcp_bin = app_dir.join("mcp-server.exe");

        let target_cfg = match client_id {
            "claude" => Self::claude_config_path(),
            "cursor" => Self::cursor_config_path(),
            _ => return Err(format!("Unsupported client: {}", client_id)),
        }
        .ok_or("Could not locate client configuration path")?;

        let backup_path = target_cfg.with_extension("json.bak");
        if target_cfg.exists() {
            let _ = fs::copy(&target_cfg, &backup_path);
        }

        if let Some(parent) = target_cfg.parent() {
            let _ = fs::create_dir_all(parent);
        }

        let mut config_json: serde_json::Value = if target_cfg.exists() {
            fs::read_to_string(&target_cfg)
                .ok()
                .and_then(|data| serde_json::from_str(&data).ok())
                .unwrap_or_else(|| serde_json::json!({}))
        } else {
            serde_json::json!({})
        };

        if !config_json.is_object() {
            config_json = serde_json::json!({});
        }

        let servers = config_json
            .as_object_mut()
            .unwrap()
            .entry("mcpServers")
            .or_insert_with(|| serde_json::json!({}));

        if let Some(obj) = servers.as_object_mut() {
            obj.insert(
                "madium".to_string(),
                serde_json::json!({
                    "command": mcp_bin.to_string_lossy(),
                    "args": []
                }),
            );
        }

        let formatted = serde_json::to_string_pretty(&config_json)
            .map_err(|e| format!("Failed to serialize config: {}", e))?;
        fs::write(&target_cfg, formatted)
            .map_err(|e| format!("Failed to write configuration: {}", e))?;

        Ok(McpClientPatch {
            client_id: client_id.to_string(),
            backup_path: Some(backup_path.to_string_lossy().to_string()),
            changed: true,
        })
    }

    pub fn remove_client(client_id: &str) -> Result<(), String> {
        let target_cfg = match client_id {
            "claude" => Self::claude_config_path(),
            "cursor" => Self::cursor_config_path(),
            _ => return Err(format!("Unsupported client: {}", client_id)),
        }
        .ok_or("Could not locate client configuration path")?;

        if !target_cfg.exists() {
            return Ok(());
        }

        if let Ok(content) = fs::read_to_string(&target_cfg) {
            if let Ok(mut json) = serde_json::from_str::<serde_json::Value>(&content) {
                if let Some(servers) = json.get_mut("mcpServers").and_then(|s| s.as_object_mut()) {
                    servers.remove("madium");
                    let _ = fs::write(&target_cfg, serde_json::to_string_pretty(&json).unwrap_or_default());
                }
            }
        }
        Ok(())
    }

    pub fn arrange_windows(mut hwnds: Vec<isize>, cols: u32, rows: u32) -> WindowLayoutResult {
        if hwnds.is_empty() {
            hwnds = super::super::roblox::instances::InstancesManager::get_instance_hwnds();
        }

        if hwnds.is_empty() || cols == 0 || rows == 0 {
            return WindowLayoutResult {
                arranged: 0,
                columns: cols,
                rows,
            };
        }

        unsafe {
            let screen_w = GetSystemMetrics(SM_CXSCREEN);
            let screen_h = GetSystemMetrics(SM_CYSCREEN);

            let cell_w = screen_w / cols as i32;
            let cell_h = screen_h / rows as i32;

            let mut count = 0;
            for (i, hwnd_val) in hwnds.iter().enumerate() {
                if i >= (cols * rows) as usize {
                    break;
                }
                let c = (i as i32) % (cols as i32);
                let r = (i as i32) / (cols as i32);

                let x = c * cell_w;
                let y = r * cell_h;

                let hwnd = HWND(*hwnd_val as *mut _);
                let _ = MoveWindow(hwnd, x, y, cell_w, cell_h, true);
                count += 1;
            }

            WindowLayoutResult {
                arranged: count,
                columns: cols,
                rows,
            }
        }
    }
}
