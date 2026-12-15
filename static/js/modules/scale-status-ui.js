/** Smart-scale status presentation; connection and weight state remain inline. */
(function(window) {
    'use strict';

    function renderConnectionStatus(isConnected) {
        const statusEl = document.getElementById('scale-connection-status');
        if (statusEl) {
            statusEl.innerText = isConnected ? 'Status: 🟢 Connected (BLE GATT 0x181D Stream Active)' : 'Status: Disconnected (Click Pair Scale to Connect)';
            statusEl.style.color = isConnected ? 'var(--accent-green)' : 'var(--text-muted)';
        }
    }

    window.HerbalistScaleStatusUI = { renderConnectionStatus };
})(window);
