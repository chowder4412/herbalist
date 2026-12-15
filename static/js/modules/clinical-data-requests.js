/** Transport only: callers retain ownership of patient data and response handling. */
(function(window) {
    'use strict';

    function postJson(url, payload, headers = { 'Content-Type': 'application/json' }) {
        return fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload)
        });
    }

    function submitLabResults(payload) {
        return postJson('/api/upload-lab-results', payload);
    }

    function submitRecoveryCheckin(payload) {
        return postJson('/api/recovery-timeline/log', payload);
    }

    function submitVoiceDiagnosis(payload, headers) {
        return postJson('/api/diagnose', payload, headers);
    }

    function submitStreamingDiagnosis(payload, headers) {
        return fetch('/api/diagnose/stream', {
            method: 'POST',
            headers,
            credentials: 'same-origin',
            body: JSON.stringify(payload)
        });
    }

    window.HerbalistClinicalDataRequests = { submitLabResults, submitRecoveryCheckin, submitVoiceDiagnosis, submitStreamingDiagnosis };
})(window);
