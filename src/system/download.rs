use std::path::PathBuf;

pub struct DownloadManager;

impl DownloadManager {
    pub async fn download_file(url: &str, dest: PathBuf) -> Result<(), String> {
        let resp = reqwest::get(url)
            .await
            .map_err(|e| format!("HTTP request failed: {}", e))?;
        let bytes = resp
            .bytes()
            .await
            .map_err(|e| format!("Failed to read body bytes: {}", e))?;
        std::fs::write(&dest, bytes).map_err(|e| format!("Failed to write file: {}", e))?;
        Ok(())
    }
}
