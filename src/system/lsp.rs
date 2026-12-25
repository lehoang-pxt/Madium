use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Mutex;

pub struct LspServer {
    child: Mutex<Option<Child>>,
    running: AtomicBool,
}

impl LspServer {
    pub fn new() -> Self {
        Self {
            child: Mutex::new(None),
            running: AtomicBool::new(false),
        }
    }

    /// Locates the luau-lsp.exe executable in local app directory or fallback search paths
    pub fn find_lsp_binary(base_dir: &Path) -> Option<PathBuf> {
        let candidates = [
            base_dir.join("Bin").join("lsp").join("luau-lsp.exe"),
            base_dir.join("Bin").join("luau-lsp.exe"),
            base_dir.join("luau-lsp.exe"),
            PathBuf::from("luau-lsp.exe"),
        ];

        for path in candidates {
            if path.exists() {
                return Some(path);
            }
        }
        None
    }

    /// Starts the Luau Language Server with global definition files and docs
    pub fn start(&self, base_dir: &Path, port: u16) -> Result<u16, String> {
        if self.running.swap(true, Ordering::SeqCst) {
            return Ok(port);
        }

        let lsp_exe = Self::find_lsp_binary(base_dir)
            .ok_or_else(|| "Could not locate luau-lsp.exe binary".to_string())?;

        let defs_path = base_dir.join("resources").join("lsp").join("globalTypes.d.luau");
        let docs_path = base_dir.join("resources").join("lsp").join("docs.json");

        let mut cmd = Command::new(&lsp_exe);
        cmd.arg("lsp")
            .arg("--stdio")
            .stdout(Stdio::piped())
            .stdin(Stdio::piped())
            .stderr(Stdio::null());

        if defs_path.exists() {
            cmd.arg(format!("--definitions={}", defs_path.display()));
        }

        if docs_path.exists() {
            cmd.arg(format!("--docs={}", docs_path.display()));
        }

        let child = cmd
            .spawn()
            .map_err(|e| format!("Failed to spawn luau-lsp process: {}", e))?;

        let mut lock = self.child.lock().map_err(|e| e.to_string())?;
        *lock = Some(child);

        Ok(port)
    }

    /// Stops the running Luau LSP server
    pub fn stop(&self) {
        self.running.store(false, Ordering::SeqCst);
        if let Ok(mut lock) = self.child.lock() {
            if let Some(mut child) = lock.take() {
                let _ = child.kill();
                let _ = child.wait();
            }
        }
    }
}

impl Drop for LspServer {
    fn drop(&mut self) {
        self.stop();
    }
}
