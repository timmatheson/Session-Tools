const tokenInput = document.getElementById('tokenInput');
const setBtn = document.getElementById('setBtn');
const status = document.getElementById('status');

tokenInput.addEventListener('input', () => {
  setBtn.disabled = tokenInput.value.trim().length === 0;
});

setBtn.addEventListener('click', async () => {
  const token = tokenInput.value.trim();
  if (!token) return;

  setBtn.disabled = true;
  setBtn.textContent = 'Setting…';

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab?.id) throw new Error('No active tab found');

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (value) => {
        sessionStorage.setItem('accessToken', value);
        sessionStorage.setItem('CACHE_ID', value);
      },
      args: [token],
    });

    showStatus('Token set successfully ✓', 'success');
    tokenInput.value = '';
  } catch (err) {
    showStatus(`Error: ${err.message}`, 'error');
  } finally {
    setBtn.disabled = false;
    setBtn.textContent = 'Set Token';
  }
});

function showStatus(message, type) {
  status.textContent = message;
  status.className = `status ${type}`;
  setTimeout(() => {
    status.className = 'status hidden';
  }, 3000);
}
