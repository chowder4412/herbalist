/**
 * HERBALIST AI — PATIENT CARE SUITE & CLINICAL TOOLKIT MODAL SHELL
 * Controls modal visibility and tab orchestration across Hologram, Cook Mode,
 * Synergy Lab, Recovery Vault, and Smart Scale tabs.
 */

(function(window) {
    'use strict';

    window.activeToolkitTab = window.activeToolkitTab || 'hologram';

    function openPatientCareToolkitModal(defaultTab = 'hub') {
        const modal = document.getElementById('patient-care-toolkit-modal');
        if (!modal) return;
        switchToolkitTab(defaultTab);
        modal.classList.add('open');
        modal.classList.add('active');
    }

    function closePatientCareToolkitModal() {
        const modal = document.getElementById('patient-care-toolkit-modal');
        if (modal) {
            modal.classList.remove('open');
            modal.classList.remove('active');
        }
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        if (typeof window.pauseKitchenTimer === 'function') window.pauseKitchenTimer();
    }

    function switchToolkitTab(tab = 'hub') {
        window.activeToolkitTab = tab;
        const tabs = ['hub', 'hologram', 'cook', 'synergy', 'recovery', 'scale'];

        tabs.forEach(t => {
            const btn = document.getElementById(`tab-btn-${t}`);
            const panel = document.getElementById(`toolkit-panel-${t}`);
            if (btn) {
                if (t === tab) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            }
            if (panel) {
                panel.style.display = (t === tab) ? 'flex' : 'none';
            }
        });

        // Toggle top sub-tab bar: hidden on hub dashboard, visible when inside a specific tool
        const mainTabsBar = document.getElementById('toolkit-main-tabs');
        if (mainTabsBar) {
            mainTabsBar.style.display = (tab === 'hub') ? 'none' : 'flex';
        }

        try {
            // Initialize/refresh sub-panel states
            if (tab === 'hologram') {
                window.renderOrganHologramTabs?.();
                window.selectAnatomicalOrgan?.(window.activeHologramOrganKey || 'stomach_liver');
            } else if (tab === 'cook') {
                if (typeof window.hasCookSteps === 'function' && !window.hasCookSteps()) {
                    window.initKitchenCookData?.();
                } else if (typeof window.renderCookStep === 'function') {
                    window.renderCookStep();
                } else {
                    window.initKitchenCookData?.();
                }
            } else if (tab === 'synergy') {
                window.renderSynergyConditionPills?.();
                window.switchSynergyCondition?.(window.currentSynergyCondition || 'malaria');
            } else if (tab === 'recovery') {
                window.renderRecoveryTrajectoryChart?.();
                window.loadVaultPatientProfiles?.();
            } else if (tab === 'scale') {
                window.updateScaleUIStatus?.();
            }
        } catch (err) {
            console.error("Toolkit sub-tab switch error:", err);
        }
    }

    window.openPatientCareToolkitModal = openPatientCareToolkitModal;
    window.closePatientCareToolkitModal = closePatientCareToolkitModal;
    window.switchToolkitTab = switchToolkitTab;
})(window);
