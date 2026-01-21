/**
 * PiP Studio - Popup Script
 */

document.addEventListener('DOMContentLoaded', () => {
    const pipBtn = document.getElementById('pip-btn');
    const statusText = document.getElementById('status-text');
    const logMessage = document.getElementById('log-message');
    const buttonText = pipBtn.querySelector('.button-text');
    const buttonIcon = pipBtn.querySelector('.button-icon');

    // Update status message
    function updateStatus(message, isActive = false) {
        if (statusText) {
            statusText.textContent = message;
        }
    }

    // Update log message
    function updateLog(message, icon = '💡') {
        if (logMessage) {
            logMessage.innerHTML = `<span class="message-icon">${icon}</span>${message}`;
        }
    }

    // Handle PiP button click
    pipBtn.addEventListener('click', async () => {
        try {
            // Disable button during operation
            pipBtn.disabled = true;
            buttonText.textContent = 'Activating...';
            buttonIcon.textContent = '⏳';
            updateStatus('Activating', true);
            updateLog('Requesting Picture-in-Picture mode...', '⚙️');

            // Get active tab
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

            if (!tab) {
                throw new Error('No active tab found');
            }

            // Hide site-specific error but still check for valid URL if needed
            if (tab.url.startsWith('chrome://') || tab.url.startsWith('edge://')) {
                throw new Error('Extension cannot run on browser system pages');
            }

            // Send message to content script
            let response;
            try {
                response = await chrome.tabs.sendMessage(tab.id, { action: 'ACTIVATE_PIP' });
            } catch (msgError) {
                console.warn('Content script not found, attempting to inject...', msgError);

                try {
                    // Inject content script manually
                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        files: ['src/content/pip-inject.js']
                    });

                    // Wait a moment for script to initialize
                    await new Promise(resolve => setTimeout(resolve, 100));

                    // Try sending the message again
                    response = await chrome.tabs.sendMessage(tab.id, { action: 'ACTIVATE_PIP' });
                } catch (injectError) {
                    console.error('Failed to inject/contact content script:', injectError);
                    throw new Error('Please refresh this page to enable PiP Studio');
                }
            }

            if (response && response.success) {
                updateStatus('Active', true);
                updateLog('Picture-in-Picture mode activated! 🎉', '✅');
                buttonText.textContent = 'PiP Activated';
                buttonIcon.textContent = '✓';

                // Reset button after 2 seconds
                setTimeout(() => {
                    buttonText.textContent = 'Activate PiP';
                    buttonIcon.textContent = '▶';
                    pipBtn.disabled = false;
                }, 2000);
            } else {
                throw new Error(response?.error || 'Failed to activate PiP');
            }

        } catch (error) {
            console.error('PiP Error:', error);
            updateStatus('Error', false);
            updateLog(error.message || 'Failed to activate PiP mode', '❌');
            buttonText.textContent = 'Try Again';
            buttonIcon.textContent = '↻';
            pipBtn.disabled = false;
        }
    });

    // Initialize
    updateStatus('Ready', false);
    updateLog('Click the button to enable Picture-in-Picture mode', '💡');
});
