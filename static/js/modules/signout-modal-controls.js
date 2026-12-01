/**
 * HERBALIST AI — SIGN-OUT MODAL CONTROLS
 * Presentation-only open/close modal controls; account lookup and sign-out behavior remain inline.
 */

(function(window) {
    'use strict';

    function openSignOutModal(displayEmail) {
        const modal = document.getElementById('signout-confirm-modal');
        const emailEl = document.getElementById('signout-modal-email');
        if (emailEl) {
            emailEl.innerText = displayEmail || 'Your Account';
        }
        if (modal) modal.classList.add('active');
    }

    function closeSignOutModal() {
        const modal = document.getElementById('signout-confirm-modal');
        if (modal) modal.classList.remove('active');
    }

    window.HerbalistSignoutModalControls = { openSignOutModal, closeSignOutModal };
    window.closeSignOutModal = closeSignOutModal;
})(window);
