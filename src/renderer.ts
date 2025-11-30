const webview = document.getElementById('webview') as Electron.WebviewTag;
const urlInput = document.getElementById('urlInput') as HTMLInputElement;
const goBtn = document.getElementById('goBtn') as HTMLButtonElement;
const backBtn = document.getElementById('backBtn') as HTMLButtonElement;
const forwardBtn = document.getElementById('forwardBtn') as HTMLButtonElement;
const reloadBtn = document.getElementById('reloadBtn') as HTMLButtonElement;

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return 'https://www.google.com';
  return trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
}

goBtn.addEventListener('click', () => {
  const url = normalizeUrl(urlInput.value);
  load(url);
});

backBtn.addEventListener('click', () => {
  const currentWebview = document.getElementById('webview') as Electron.WebviewTag;
  if (currentWebview && currentWebview.canGoBack()) {
    currentWebview.goBack();
  }
});

forwardBtn.addEventListener('click', () => {
  const currentWebview = document.getElementById('webview') as Electron.WebviewTag;
  if (currentWebview && currentWebview.canGoForward()) {
    currentWebview.goForward();
  }
});

reloadBtn.addEventListener('click', () => {
  const currentWebview = document.getElementById('webview') as Electron.WebviewTag;
  if (currentWebview) {
    currentWebview.reload();
  }
});

urlInput.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === 'Enter') goBtn.click();
});

function load(url: string): void {
  const currentWebview = document.getElementById('webview') as Electron.WebviewTag;
  if (currentWebview) {
    currentWebview.src = url;
  }
}
