/**
 * HERBALIST AI — RECOVERY TRAJECTORY SVG CHART UI
 * Presentation-only SVG trajectory chart rendering; symptom log persistence
 * and `herbalist_symptom_log` writes remain inline.
 */

(function(window) {
    'use strict';

    function renderRecoverySummary(data) {
        const velEl = document.getElementById('recovery-velocity-stat');
        const sevEl = document.getElementById('recovery-severity-stat');
        const lblEl = document.getElementById('recovery-status-label');
        const tapEl = document.getElementById('recovery-tapering-text');
        if (velEl) velEl.innerText = `${data.recovery_velocity_percent}%`;
        if (sevEl) sevEl.innerText = `${data.current_severity} / 10`;
        if (lblEl) lblEl.innerText = data.status_label || 'Resolution Rate';
        if (tapEl) tapEl.innerText = data.tapering_recommendation;
    }

    window.HerbalistRecoverySummaryUI = { renderRecoverySummary };

    function renderRecoveryTrajectoryChart(logs) {
        const container = document.getElementById('recovery-chart-container');
        if (!container) return;

        const symptomLog = Array.isArray(logs) ? logs : (window.patientSymptomLog || []);

        if (!symptomLog || symptomLog.length === 0) {
            container.innerHTML = `
                <div style="color:var(--text-muted);text-align:center;padding:24px 10px;font-size:11.5px;line-height:1.5;">
                    <span style="font-size:22px;display:block;margin-bottom:4px;">📈</span>
                    No daily check-ins logged yet. Use the slider above or log your daily doses to plot your live recovery trajectory curve.
                </div>
            `;
            return;
        }

        const w = 560;
        const h = 130;
        const padX = 40;
        const padY = 20;
        const maxDays = Math.max(5, symptomLog.length);
        const stepX = (w - padX * 2) / (maxDays - 1 || 1);

        const points = symptomLog.map((log, idx) => {
            const x = padX + (idx * stepX);
            const y = h - padY - ((log.severity / 10) * (h - padY * 2));
            return { x, y, ...log };
        });

        const pathD = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
        const areaD = `${pathD} L ${points[points.length - 1].x} ${h - padY} L ${points[0].x} ${h - padY} Z`;

        container.innerHTML = `
            <svg viewBox="0 0 560 130" style="width:100%;height:130px;filter:drop-shadow(0 0 10px rgba(46,204,113,0.2));">
                <!-- Grid Lines -->
                <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="2,2"/>
                <line x1="${padX}" y1="${h / 2}" x2="${w - padX}" y2="${h / 2}" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="2,2"/>
                <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>

                <!-- Shaded Recovery Trajectory Area -->
                <path d="${areaD}" fill="url(#recoveryGrad)" />
                <defs>
                    <linearGradient id="recoveryGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#2ecc71" stop-opacity="0.35"/>
                        <stop offset="100%" stop-color="#2ecc71" stop-opacity="0.0"/>
                    </linearGradient>
                </defs>

                <!-- Glow Trajectory Line -->
                <path d="${pathD}" fill="none" stroke="#2ecc71" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

                <!-- Data Hotspot Nodes -->
                ${points.map((p) => `
                    <g>
                        <circle cx="${p.x}" cy="${p.y}" r="6" fill="#080e0a" stroke="#2ecc71" stroke-width="2.5"/>
                        <circle cx="${p.x}" cy="${p.y}" r="3" fill="#2ecc71"/>
                        <text x="${p.x}" y="${p.y - 10}" fill="#2ecc71" font-size="11" font-weight="800" text-anchor="middle" font-family="'Outfit', sans-serif">${p.severity}/10</text>
                        <text x="${p.x}" y="${h - 8}" fill="rgba(255,255,255,0.6)" font-size="10" text-anchor="middle" font-family="'Outfit', sans-serif">Day ${p.day}</text>
                    </g>
                `).join('')}
            </svg>
        `;
    }

    window.HerbalistRecoveryChartUI = { renderTrajectoryChart: renderRecoveryTrajectoryChart };
    window.renderRecoveryTrajectoryChart = renderRecoveryTrajectoryChart;
})(window);
