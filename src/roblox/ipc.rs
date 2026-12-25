use futures_util::{SinkExt, StreamExt};
use parking_lot::RwLock;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::sync::Arc;
use tokio::net::{TcpListener, TcpStream};
use tokio::sync::mpsc;
use tokio_tungstenite::tungstenite::Message;
use tokio_tungstenite::WebSocketStream;

pub const DEFAULT_IPC_PORT: u16 = 34254;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExecutorLog {
    pub pid: u32,
    pub level: String,
    pub message: String,
    pub timestamp: u64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExecutorSetting {
    pub key: String,
    pub value: serde_json::Value,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type", content = "data")]
pub enum IpcMessage {
    Register { pid: u32 },
    Log(ExecutorLog),
    Execute { pid: u32, script: String },
    Setting(ExecutorSetting),
    Ping,
    Pong,
}

pub struct IpcServer {
    connections: Arc<RwLock<HashMap<u32, mpsc::UnboundedSender<String>>>>,
    settings: Arc<RwLock<HashMap<String, serde_json::Value>>>,
}

impl IpcServer {
    pub fn new() -> Self {
        Self {
            connections: Arc::new(RwLock::new(HashMap::new())),
            settings: Arc::new(RwLock::new(HashMap::new())),
        }
    }

    pub fn start(&self, port: u16) {
        let conns = self.connections.clone();
        let settings = self.settings.clone();

        tokio::spawn(async move {
            let addr = format!("127.0.0.1:{}", port);
            if let Ok(listener) = TcpListener::bind(&addr).await {
                while let Ok((stream, _)) = listener.accept().await {
                    let conns_clone = conns.clone();
                    let settings_clone = settings.clone();

                    tokio::spawn(async move {
                        Self::handle_connection(stream, conns_clone, settings_clone).await;
                    });
                }
            }
        });
    }

    async fn handle_connection(
        stream: TcpStream,
        connections: Arc<RwLock<HashMap<u32, mpsc::UnboundedSender<String>>>>,
        settings: Arc<RwLock<HashMap<String, serde_json::Value>>>,
    ) {
        let ws_stream = match tokio_tungstenite::accept_async(stream).await {
            Ok(ws) => ws,
            Err(_) => return,
        };

        let (mut ws_sender, mut ws_receiver) = ws_stream.split();
        let (tx, mut rx) = mpsc::unbounded_channel::<String>();

        let mut registered_pid: Option<u32> = None;

        let outgoing = tokio::spawn(async move {
            while let Some(msg) = rx.recv().await {
                if ws_sender.send(Message::Text(msg)).await.is_err() {
                    break;
                }
            }
        });

        while let Some(Ok(msg)) = ws_receiver.next().await {
            if let Message::Text(text) = msg {
                if let Ok(parsed) = serde_json::from_str::<IpcMessage>(&text) {
                    match parsed {
                        IpcMessage::Register { pid } => {
                            registered_pid = Some(pid);
                            connections.write().insert(pid, tx.clone());
                        }
                        IpcMessage::Setting(s) => {
                            settings.write().insert(s.key, s.value);
                        }
                        _ => {}
                    }
                }
            }
        }

        if let Some(pid) = registered_pid {
            connections.write().remove(&pid);
        }
        outgoing.abort();
    }

    pub fn execute(&self, pid: u32, script: &str) -> Result<(), String> {
        let conns = self.connections.read();
        if let Some(sender) = conns.get(&pid) {
            let msg = serde_json::to_string(&IpcMessage::Execute {
                pid,
                script: script.to_string(),
            })
            .map_err(|e| e.to_string())?;

            sender.send(msg).map_err(|e| e.to_string())?;
            Ok(())
        } else {
            Err(format!("Instance with PID {} not connected to IPC", pid))
        }
    }

    pub fn get_settings(&self) -> Vec<ExecutorSetting> {
        self.settings
            .read()
            .iter()
            .map(|(k, v)| ExecutorSetting {
                key: k.clone(),
                value: v.clone(),
            })
            .collect()
    }

    pub fn set_setting(&self, key: String, value: serde_json::Value) {
        self.settings.write().insert(key, value);
    }
}
