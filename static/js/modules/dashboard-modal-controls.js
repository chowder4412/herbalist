/**
 * HERBALIST AI — CLINICIAN DASHBOARD MODAL & ANALYTICS UI
 * Modal presentation and KPI rendering; backend analytics fetch remains inline.
 */

(function(window) {
    'use strict';

    function openDashboardModal() {
        const modal = document.getElementById('dashboard-modal');
        if (modal) {
            modal.classList.add('active');
            window.loadClinicianAnalytics?.();
        }
    }

    function closeDashboardModal() {
        const modal = document.getElementById('dashboard-modal');
        if (modal) modal.classList.remove('active');
    }

    function renderClinicianAnalytics(container, data) {
        if (!container || !data) return;
        const topDiagnoses = Array.isArray(data.top_diagnoses) ? data.top_diagnoses : [];
        const topHerbs = Array.isArray(data.top_prescribed_herbs) ? data.top_prescribed_herbs : [];
        const demographics = data.demographics || {};

        container.innerHTML = `
            <!-- Executive KPI Cards -->
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
                <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(46,204,113,0.25);border-radius:16px;padding:16px;text-align:center;">
                    <div style="font-family:'Outfit',sans-serif;font-size:26px;font-weight:700;color:var(--accent-green);">${data.total_consultations}</div>
                    <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">Total Consultations</div>
                </div>
                <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(46,204,113,0.25);border-radius:16px;padding:16px;text-align:center;">
                    <div style="font-family:'Outfit',sans-serif;font-size:26px;font-weight:700;color:var(--accent-gold);">${data.total_registered_patients}</div>
                    <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">Patient Accounts</div>
                </div>
                <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(46,204,113,0.25);border-radius:16px;padding:16px;text-align:center;">
                    <div style="font-family:'Outfit',sans-serif;font-size:26px;font-weight:700;color:var(--accent-green);">${data.avg_bioactive_match_score}%</div>
                    <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">Avg Bioactive Match</div>
                </div>
                <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(46,204,113,0.25);border-radius:16px;padding:16px;text-align:center;">
                    <div style="font-family:'Outfit',sans-serif;font-size:18px;font-weight:700;color:var(--accent-cyan);margin-top:4px;">Level A</div>
                    <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">RAG Evidence Standard</div>
                </div>
            </div>

            <!-- Diagnostic Breakdown & Top Prescribed Herbs -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:10px;">
                <!-- Top Diagnoses -->
                <div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);border-radius:18px;padding:20px;">
                    <h4 style="font-family:'Outfit',sans-serif;font-size:16px;color:#ffffff;margin-bottom:14px;">🩺 Primary Clinical Diagnoses</h4>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        ${topDiagnoses.map(d => `
                            <div>
                                <div style="display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,0.8);margin-bottom:4px;">
                                    <span>${d.diagnosis}</span>
                                    <span style="font-weight:700;color:var(--accent-green);">${d.count} cases</span>
                                </div>
                                <div style="height:6px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;">
                                    <div style="height:100%;width:${Math.min(100, d.count * 8)}%;background:linear-gradient(90deg,var(--accent-green),var(--accent-gold));"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Top Prescribed Herbs -->
                <div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);border-radius:18px;padding:20px;">
                    <h4 style="font-family:'Outfit',sans-serif;font-size:16px;color:#ffffff;margin-bottom:14px;">🌿 Top Prescribed Botanical Synergies</h4>
                    <div style="display:flex;flex-direction:column;gap:10px;">
                        ${topHerbs.map(h => `
                            <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.2);padding:10px 14px;border-radius:12px;font-size:12px;">
                                <div>
                                    <div style="font-weight:600;color:#ffffff;">${h.herb}</div>
                                    <div style="font-size:11px;color:var(--accent-gold);">${h.bioactive}</div>
                                </div>
                                <span style="background:rgba(46,204,113,0.15);border:1px solid var(--accent-green);color:var(--accent-green);padding:3px 10px;border-radius:10px;font-weight:700;font-size:11px;">${h.prescriptions} Rx</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Demographics & Population Health -->
            <div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);border-radius:18px;padding:20px;display:flex;justify-content:space-between;align-items:center;font-size:13px;">
                <div>
                    <strong style="color:var(--accent-green);">Population Demographics:</strong> ${demographics.female_percentage}% Female / ${demographics.male_percentage}% Male
                </div>
                <div>
                    <strong style="color:var(--accent-gold);">Mean Patient Age:</strong> ${demographics.mean_patient_age} yrs
                </div>
                <div>
                    <strong style="color:var(--text-main);">Mean Body Mass:</strong> ${demographics.mean_patient_weight_kg} kg
                </div>
            </div>
        `;
    }

    window.HerbalistDashboardUI = { renderAnalytics: renderClinicianAnalytics };
    window.openDashboardModal = openDashboardModal;
    window.closeDashboardModal = closeDashboardModal;
})(window);
