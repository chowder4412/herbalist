/** Read-only requests used by the existing consultation and recovery flows. */
(function(window) {
    'use strict';

    async function findRecentCase(sessionId) {
        const response = await fetch('/api/recents');
        if (!response.ok) return null;
        const data = await response.json();
        return (data.recents || []).find((entry) => entry.case_id === sessionId);
    }

    async function fetchRecoveryTimeline(profileId) {
        const response = await fetch(`/api/recovery-timeline?profile_id=${profileId}`);
        return response.json();
    }

    window.HerbalistFrontendDataReads = { findRecentCase, fetchRecoveryTimeline };
})(window);
