use parking_lot::Mutex;
use serde::{Deserialize, Serialize};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Arc;
use windows::core::PCWSTR;
use windows::Win32::Foundation::{CloseHandle, HANDLE};
use windows::Win32::System::Threading::{CreateEventW, CreateMutexW};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MultiInstanceStatus {
    pub enabled: bool,
    #[serde(rename = "lastError")]
    pub last_error: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MultiInstanceConfig {
    pub enabled: bool,
}

pub struct MultiInstanceManager {
    enabled: AtomicBool,
    mutex_handle: Mutex<Option<HANDLE>>,
    event_handle: Mutex<Option<HANDLE>>,
    last_error: Mutex<Option<String>>,
}

impl MultiInstanceManager {
    pub fn new() -> Self {
        Self {
            enabled: AtomicBool::new(false),
            mutex_handle: Mutex::new(None),
            event_handle: Mutex::new(None),
            last_error: Mutex::new(None),
        }
    }

    pub fn is_enabled(&self) -> bool {
        self.enabled.load(Ordering::SeqCst)
    }

    pub fn status(&self) -> MultiInstanceStatus {
        MultiInstanceStatus {
            enabled: self.is_enabled(),
            last_error: self.last_error.lock().clone(),
        }
    }

    pub fn set_enabled(&self, enable: bool) -> Result<MultiInstanceStatus, String> {
        if enable {
            self.enable()
        } else {
            self.disable()
        }
    }

    fn enable(&self) -> Result<MultiInstanceStatus, String> {
        unsafe {
            // Encode singleton names in UTF-16
            let mutex_name: Vec<u16> = "ROBLOX_singletonMutex\0".encode_utf16().collect();
            let event_name: Vec<u16> = "ROBLOX_singletonEvent\0".encode_utf16().collect();

            let mutex = CreateMutexW(None, true, PCWSTR(mutex_name.as_ptr()))
                .map_err(|e| format!("Could not create ROBLOX_singletonMutex: {}", e))?;

            let event = CreateEventW(None, true, false, PCWSTR(event_name.as_ptr()))
                .map_err(|e| format!("Could not create ROBLOX_singletonEvent: {}", e))?;

            *self.mutex_handle.lock() = Some(mutex);
            *self.event_handle.lock() = Some(event);
            self.enabled.store(true, Ordering::SeqCst);
            *self.last_error.lock() = None;

            Ok(self.status())
        }
    }

    fn disable(&self) -> Result<MultiInstanceStatus, String> {
        unsafe {
            if let Some(h) = self.mutex_handle.lock().take() {
                let _ = CloseHandle(h);
            }
            if let Some(h) = self.event_handle.lock().take() {
                let _ = CloseHandle(h);
            }
            self.enabled.store(false, Ordering::SeqCst);
            *self.last_error.lock() = None;

            Ok(self.status())
        }
    }
}
