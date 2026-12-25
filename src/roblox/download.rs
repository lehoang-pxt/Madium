use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AccountLaunchResult {
    #[serde(rename = "accountId")]
    pub account_id: u64,
    pub success: bool,
    pub pid: Option<u32>,
    pub error: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PackageStatus {
    pub package: String,
    pub installed: bool,
    pub version: Option<String>,
}
