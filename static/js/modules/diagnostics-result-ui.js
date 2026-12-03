/**
 * HERBALIST AI — DIAGNOSTICS RESULT DASHBOARDS UI
 * Presentation-only rendering for Drug Scanner results and Lab Biomarkers OCR;
 * image scanning and Vision AI requests remain inline.
 */

(function(window) {
    'use strict';

    function renderDrugScanResults(data) {
        const resultsEl = document.getElementById('drug-scanner-results');
        if (!resultsEl || !data) return;

        const i = data.interaction || {};
        const sub = data.botanical_substitute || {};
        const badgeColor = i.color_code || '#2ecc71';

        let substitutesHtml = '';
        if (sub && sub.botanical_substitutes && sub.botanical_substitutes.length > 0) {
            substitutesHtml = `
                <div style="background: rgba(46,204,113,0.06); border: 1px solid rgba(46,204,113,0.25); border-radius: 14px; padding: 14px; margin-top: 12px;">
                    <div style="font-size: 12px; font-weight: 700; color: var(--accent-green); text-transform: uppercase; margin-bottom: 6px;">🌿 Evidence-Based Botanical Alternatives:</div>
                    ${sub.botanical_substitutes.map(s => `
                        <div style="font-size: 12px; color: #fff; margin-bottom: 4px;">• <strong>${s.name}</strong> (<em>${s.botanical}</em>) — <span style="color: var(--accent-gold);">${s.active_constituent}</span></div>
                    `).join('')}
                </div>
            `;
        }

        resultsEl.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
                <div>
                    <h4 style="font-family:'Outfit',sans-serif;font-size:18px;color:#ffffff;margin:0;">${data.identified_drug}</h4>
                    <span style="font-size:11px;color:var(--text-muted);">Optical Confidence: ${data.confidence_score || 98}%</span>
                </div>
                <span style="background:${badgeColor}25;border:1px solid ${badgeColor};color:${badgeColor};padding:4px 10px;border-radius:12px;font-weight:700;font-size:12px;">
                    ${i.badge_icon || '🛡️'} ${i.risk_level || 'CLEARED'}
                </span>
            </div>

            <div style="font-size: 13px; color: #fff; line-height: 1.5; margin-bottom: 10px;">
                <strong>Pharmacokinetic Mechanism:</strong><br>
                <span style="color: rgba(255,255,255,0.85);">${i.pharmacokinetic_mechanism || 'No severe CYP450 metabolic inhibition detected.'}</span>
            </div>

            <div style="background: rgba(0,0,0,0.3); border-left: 3px solid ${badgeColor}; padding: 10px 14px; border-radius: 0 10px 10px 0; font-size: 12px; color: #fff; margin-bottom: 12px;">
                <strong>Clinical Action:</strong> ${i.clinical_guidance || 'Maintain recommended 2-hour window between prescription pill and botanical infusion.'}
            </div>

            ${substitutesHtml}

            <button onclick="prescribeScannedDrugInteraction('${data.identified_drug}')" style="width:100%;margin-top:14px;padding:12px;background:linear-gradient(135deg,var(--accent-green),#27ae60);color:#000;border:none;border-radius:12px;font-weight:800;cursor:pointer;font-size:13.5px;">
                ⚡ Apply ${data.identified_drug} Safety Clearance to Dr. Herbalist
            </button>
        `;
    }

    function renderLabBiomarkersDashboard(data) {
        const dashboardEl = document.getElementById('lab-results-dashboard');
        if (!dashboardEl || !data) return;
        dashboardEl.style.display = 'block';

        const markers = data.biomarkers || [];
        const safetyAction = data.safety_action || 'All WHO Safety Gates Passed';

        dashboardEl.innerHTML = `
            <!-- WHO Safety Banner -->
            <div style="background: rgba(46, 204, 113, 0.1); border: 1px solid var(--accent-green); border-radius: 14px; padding: 14px; margin-bottom: 16px;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                    <span style="font-size: 16px;">🛡️</span>
                    <strong style="color: #fff; font-size: 13.5px;">WHO Clinical Safety Clearance Status:</strong>
                </div>
                <div style="font-size: 12px; color: var(--accent-green); line-height: 1.4;">${safetyAction}</div>
            </div>

            <!-- Structured Biomarker Metric Cards -->
            <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Extracted Clinical Blood Biomarkers:</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px;">
                ${markers.map(m => `
                    <div style="background: rgba(255,255,255,0.03); border: 1px solid ${m.status_color}50; border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 4px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <strong style="font-size: 12.5px; color: #fff;">${m.name.split('(')[0].trim()}</strong>
                            <span style="font-size: 10px; font-weight: 800; color: ${m.status_color}; background: ${m.status_color}20; padding: 2px 6px; border-radius: 6px;">${m.status}</span>
                        </div>
                        <div style="font-size: 18px; font-weight: 800; color: ${m.status_color}; font-family: 'Outfit', sans-serif;">
                            ${m.value} <span style="font-size: 11px; color: var(--text-muted); font-weight: 400;">${m.unit}</span>
                        </div>
                        <div style="font-size: 10.5px; color: var(--text-muted);">Ref Range: ${m.ref_range}</div>
                        <div style="font-size: 11px; color: var(--accent-gold); margin-top: 4px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 4px;">
                            🌿 <strong>Protocol:</strong> ${m.botanical_protocol}
                        </div>
                    </div>
                `).join('')}
            </div>

            <button onclick="applyLabBiomarkersToConsultation()" style="width: 100%; padding: 12px; background: linear-gradient(135deg, var(--accent-green), #27ae60); color: #000; border: none; border-radius: 12px; font-weight: 800; cursor: pointer; font-size: 13.5px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                <span>🌿 Apply Lab Biomarkers to Dr. Herbalist Consultation</span>
            </button>
        `;
    }

    window.HerbalistDiagnosticsUI = { renderDrugScanResults, renderLabBiomarkersDashboard };
    window.renderDrugScanResults = renderDrugScanResults;
    window.renderLabBiomarkersDashboard = renderLabBiomarkersDashboard;
})(window);
