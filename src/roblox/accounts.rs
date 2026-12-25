use parking_lot::RwLock;
use reqwest::header::{HeaderMap, HeaderValue, COOKIE, USER_AGENT};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::path::PathBuf;
use windows::Win32::Security::Cryptography::{
    CryptProtectData, CryptUnprotectData, CRYPT_INTEGER_BLOB,
};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AccountPublic {
    #[serde(rename = "userId")]
    pub user_id: u64,
    pub username: String,
    #[serde(rename = "displayName")]
    pub display_name: String,
    pub description: Option<String>,
    #[serde(rename = "gameTarget")]
    pub game_target: Option<String>,
    #[serde(rename = "avatarUrl")]
    pub avatar_url: Option<String>,
    #[serde(rename = "credentialState")]
    pub credential_state: String,
    #[serde(rename = "createdAt")]
    pub created_at: String,
    #[serde(rename = "lastUsedAt")]
    pub last_used_at: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StoredAccount {
    pub public: AccountPublic,
    #[serde(rename = "protectedCookie")]
    pub protected_cookie: String,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct AccountStore {
    pub accounts: HashMap<u64, StoredAccount>,
    #[serde(rename = "imageUrl")]
    pub image_url: Option<String>,
}

pub struct AccountManager {
    store_path: PathBuf,
    store: RwLock<AccountStore>,
    client: reqwest::Client,
}

impl AccountManager {
    pub fn new(app_dir: PathBuf) -> Self {
        let store_path = app_dir.join("accounts.json");
        let store = Self::load_from_disk(&store_path).unwrap_or_default();
        Self {
            store_path,
            store: RwLock::new(store),
            client: reqwest::Client::builder()
                .timeout(std::time::Duration::from_secs(10))
                .build()
                .unwrap_or_default(),
        }
    }

    fn load_from_disk(path: &PathBuf) -> Option<AccountStore> {
        if !path.exists() {
            return None;
        }
        let data = fs::read_to_string(path).ok()?;
        serde_json::from_str(&data).ok()
    }

    pub fn save_to_disk(&self) -> Result<(), String> {
        let store = self.store.read();
        if let Some(parent) = self.store_path.parent() {
            let _ = fs::create_dir_all(parent);
        }
        let json = serde_json::to_string_pretty(&*store)
            .map_err(|e| format!("Could not serialize account data: {}", e))?;
        fs::write(&self.store_path, json)
            .map_err(|e| format!("Could not write saved accounts: {}", e))
    }

    pub fn list(&self) -> Vec<AccountPublic> {
        self.store
            .read()
            .accounts
            .values()
            .map(|a| a.public.clone())
            .collect()
    }

    pub async fn verify_and_fetch_cookie(&self, raw_cookie: &str) -> Result<AccountPublic, String> {
        let clean_cookie = raw_cookie.trim();
        let cookie_header = if clean_cookie.starts_with(".ROBLOSECURITY=") {
            clean_cookie.to_string()
        } else {
            format!(".ROBLOSECURITY={}", clean_cookie)
        };

        let mut headers = HeaderMap::new();
        headers.insert(
            COOKIE,
            HeaderValue::from_str(&cookie_header)
                .map_err(|e| format!("Invalid cookie header: {}", e))?,
        );
        headers.insert(
            USER_AGENT,
            HeaderValue::from_static("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Madium/0.1.0"),
        );

        let resp = self
            .client
            .get("https://users.roblox.com/v1/users/authenticated")
            .headers(headers)
            .send()
            .await
            .map_err(|e| format!("Network error reaching Roblox API: {}", e))?;

        if !resp.status().is_success() {
            return Err("Roblox rejected cookie. Authentication expired or invalid.".to_string());
        }

        let json: serde_json::Value = resp
            .json()
            .await
            .map_err(|e| format!("Failed to parse user profile: {}", e))?;

        let user_id = json["id"].as_u64().ok_or("Missing user id in response")?;
        let username = json["name"].as_str().unwrap_or("Player").to_string();
        let display_name = json["displayName"].as_str().unwrap_or(&username).to_string();

        let avatar_url = self.fetch_avatar_thumbnail(user_id).await.ok();

        let now = chrono::Utc::now().to_rfc3339();
        Ok(AccountPublic {
            user_id,
            username,
            display_name,
            description: None,
            game_target: None,
            avatar_url,
            credential_state: "Valid".to_string(),
            created_at: now.clone(),
            last_used_at: Some(now),
        })
    }

    async fn fetch_avatar_thumbnail(&self, user_id: u64) -> Result<String, String> {
        let url = format!(
            "https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds={}&size=150x150&format=Png&isCircular=false",
            user_id
        );
        let resp = self
            .client
            .get(&url)
            .send()
            .await
            .map_err(|e| e.to_string())?;

        let json: serde_json::Value = resp.json().await.map_err(|e| e.to_string())?;
        if let Some(item) = json["data"].as_array().and_then(|arr| arr.first()) {
            if let Some(image_url) = item["imageUrl"].as_str() {
                return Ok(image_url.to_string());
            }
        }
        Err("Thumbnail not found".to_string())
    }

    pub fn add(&self, public: AccountPublic, raw_cookie: &str) -> Result<(), String> {
        let protected_cookie = Self::protect_secret(raw_cookie)?;
        let stored = StoredAccount {
            public: public.clone(),
            protected_cookie,
        };
        self.store.write().accounts.insert(public.user_id, stored);
        self.save_to_disk()
    }

    pub fn update(&self, user_id: u64, display_name: Option<String>) -> Result<(), String> {
        let mut store = self.store.write();
        if let Some(acc) = store.accounts.get_mut(&user_id) {
            if let Some(name) = display_name {
                acc.public.display_name = name;
            }
            drop(store);
            return self.save_to_disk();
        }
        Err("Account not found".to_string())
    }

    pub fn remove(&self, user_id: u64) -> Result<(), String> {
        self.store.write().accounts.remove(&user_id);
        self.save_to_disk()
    }

    pub fn get_cookie(&self, user_id: u64) -> Result<String, String> {
        let store = self.store.read();
        let acc = store
            .accounts
            .get(&user_id)
            .ok_or_else(|| "Account not found".to_string())?;
        Self::unprotect_secret(&acc.protected_cookie)
    }

    pub fn protect_secret(secret: &str) -> Result<String, String> {
        unsafe {
            let bytes = secret.as_bytes();
            let mut in_blob = CRYPT_INTEGER_BLOB {
                cbData: bytes.len() as u32,
                pbData: bytes.as_ptr() as *mut u8,
            };
            let mut out_blob = CRYPT_INTEGER_BLOB::default();

            CryptProtectData(
                &mut in_blob,
                None,
                None,
                None,
                None,
                0,
                &mut out_blob,
            )
            .map_err(|e| format!("Windows DPAPI protection failed: {}", e))?;

            let encrypted = std::slice::from_raw_parts(out_blob.pbData, out_blob.cbData as usize);
            let encoded = base64::Engine::encode(
                &base64::engine::general_purpose::STANDARD,
                encrypted,
            );
            Ok(encoded)
        }
    }

    pub fn unprotect_secret(encoded: &str) -> Result<String, String> {
        unsafe {
            let bytes = base64::Engine::decode(
                &base64::engine::general_purpose::STANDARD,
                encoded,
            )
            .map_err(|e| format!("Base64 decode failed: {}", e))?;

            let mut in_blob = CRYPT_INTEGER_BLOB {
                cbData: bytes.len() as u32,
                pbData: bytes.as_ptr() as *mut u8,
            };
            let mut out_blob = CRYPT_INTEGER_BLOB::default();

            CryptUnprotectData(
                &mut in_blob,
                None,
                None,
                None,
                None,
                0,
                &mut out_blob,
            )
            .map_err(|e| format!("Windows DPAPI unprotection failed: {}", e))?;

            let decrypted = std::slice::from_raw_parts(out_blob.pbData, out_blob.cbData as usize);
            String::from_utf8(decrypted.to_vec())
                .map_err(|e| format!("UTF-8 decode failed: {}", e))
        }
    }
}
