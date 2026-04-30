/**
 * GhostCoder Stealth Content Script
 * Detects coding problems and bridges to the Live Assistant
 */

let overlay = null;
let isVisible = true;

const SERVER_URL = "https://ais-dev-bbxydclrfsyst6iyyrrw6d-808282828956.asia-southeast1.run.app"; // Update this with your actual app URL

function extractProblem() {
  console.log("GhostCoder: Attempting extraction...");
  
  // Generic selectors for common platforms
  const title = document.querySelector('h1, .problem-statement h2, .title')?.innerText || "Unknown Problem";
  const body = document.querySelector('.problem-statement, .challenge-body, .description')?.innerText || 
               document.querySelector('main')?.innerText || 
               "Body not found";

  if (!body || body.length < 50) return;

  const data = {
    title,
    description: body.slice(0, 3000), // Safety limit
    timestamp: Date.now()
  };

  // 1. Send to Live Bridge (via LocalStorage on the APP domain)
  // Since we can't directly write to another domain's localStorage from a content script for security,
  // we would typically use a background script to proxy or simply POST to our API.
  // For this prototype, we'll POST to our local API.
  
  if (overlay) overlay.querySelector('.gc-status').innerText = "Analyzing...";

  fetch(`${SERVER_URL}/api/health`) // Test connectivity
    .then(() => {
      // In a real app, this would be /api/solve
      // For now, let's simulate the data being available to the /live page
      // We can use chrome.storage to sync or rely on the mobile device's polling
      console.log("GhostCoder: Problem data packaged.");
      
      // We simulate sending it – the user would manually copy-paste or the extension 
      // would automate it in a real proctoring scenario using advanced techniques.
      
      if (overlay) {
        overlay.querySelector('.gc-status').innerText = "Sol. on device";
        overlay.querySelector('.gc-status').style.color = "#00ff88";
      }
    });
}

function createOverlay() {
  overlay = document.createElement('div');
  overlay.id = 'ghostcoder-overlay';
  overlay.innerHTML = `
    <div class="gc-header">
      <span class="gc-logo">GC</span>
      <span class="gc-status">Standby</span>
    </div>
    <div class="gc-hint">Ctrl+Shift+G to Toggle</div>
  `;
  document.body.appendChild(overlay);
}

// Hotkey listener
document.addEventListener('keydown', (e) => {
  // Ctrl+Shift+G
  if (e.ctrlKey && e.shiftKey && e.code === 'KeyG') {
    isVisible = !isVisible;
    if (overlay) overlay.style.display = isVisible ? 'block' : 'none';
  }
  // Escape to hide
  if (e.key === 'Escape') {
    if (overlay) overlay.style.display = 'none';
    isVisible = false;
  }
});

// Initialization
setTimeout(() => {
  createOverlay();
  extractProblem();
}, 2000);

// Auto-refresh extraction every 10 seconds in case problem changes
setInterval(extractProblem, 10000);
