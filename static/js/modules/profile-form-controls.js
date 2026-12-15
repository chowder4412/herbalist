/**
 * HERBALIST AI — PROFILE FORM CONTROLS
 * Presentation-only toggle; profile requests and saved records remain inline.
 */

(function(window) {
    'use strict';

    function toggleAddProfileForm() {
        const form = document.getElementById('add-profile-form-container');
        if (form) form.style.display = (form.style.display === 'none' || !form.style.display) ? 'block' : 'none';
    }

    function renderActivePatientHeader(profile) {
        const nameEl = document.getElementById('recovery-active-patient-name');
        if (nameEl) {
            nameEl.innerText = profile.full_name.split(' (')[0];
            const subEl = nameEl.nextElementSibling;
            if (subEl) subEl.innerText = `${profile.weight_kg} kg • Age ${profile.age}`;
        }
    }

    window.toggleAddProfileForm = toggleAddProfileForm;
    window.HerbalistProfileUI = { renderActivePatientHeader };
})(window);
