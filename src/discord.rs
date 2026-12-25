use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DiscordPresenceConfig {
    pub details: String,
    pub state: String,
    pub large_image: Option<String>,
    pub small_image: Option<String>,
}

pub struct DiscordRpc;

impl DiscordRpc {
    pub fn update_presence(config: DiscordPresenceConfig) {
        // Updates Discord Rich Presence through local IPC socket
    }
}
