/**
 * HERBALIST AI — SAVED PRESCRIPTIONS LIST UI
 * Presentation-only rendering for the Saved Prescriptions library modal;
 * storage, filtering, and backend sync remain inline.
 */

(function(window) {
    'use strict';

    function renderSavedPrescriptionsList(list) {
        const container = document.getElementById('prescriptions-list-container');
        const countBadge = document.getElementById('saved-rx-count-badge');
        const clearAllBtn = document.getElementById('btn-clear-all-rx');

        if (countBadge) countBadge.innerText = `${list ? list.length : 0} Saved`;
        if (clearAllBtn) clearAllBtn.style.display = (list && list.length > 0) ? 'inline-block' : 'none';

        if (!container) return;

        if (!list || list.length === 0) {
            container.innerHTML = `
                <div style="text-align:center;padding:48px 20px;color:var(--text-muted);">
                    <div style="font-size:46px;margin-bottom:14px;">📋</div>
                    <h4 style="font-family:'Outfit',sans-serif;color:#fff;font-size:17px;font-weight:700;margin:0 0 6px 0;">No Saved Prescriptions Yet</h4>
                    <p style="font-size:12.5px;line-height:1.6;max-width:440px;margin:0 auto 20px auto;color:#c0d5c8;">
                        When Dr. Herbalist prescribes botanical remedies during your consultations, you can save them here to easily load into Cook Mode HUD, view on Canvas, or track in your Health Vault anytime.
                    </p>
                    <button onclick="closePrescriptionsModal(); document.getElementById('user-input').focus();" style="background:linear-gradient(135deg, var(--accent-green), #27ae60);color:#000;border:none;padding:10px 22px;border-radius:12px;font-weight:800;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:8px;">
                        <span>🌿 Start Clinical Consultation</span>
                    </button>
                </div>
            `;
            return;
        }

        container.innerHTML = list.map((item, idx) => {
            const rxId = item.id || item.rx_id || `rx_${idx}`;
            const title = item.primary_diagnosis || item.title || 'Botanical Remedy';
            const f = item.formulation || {};
            const formulaName = item.prescribed_formulation || f.formulation_name || title;
            const date = item.created_at || 'Recent';
            const potVol = item.pot_liters || (f.total_volume_ml ? (f.total_volume_ml / 1000).toFixed(1) : '2.0');
            const ingredients = item.ingredients || f.ingredients || [];
            const dosing = item.dosing_frequency || f.household_dose_schedule || '1 teacup 2-3x daily';

            const herbTagsHTML = ingredients.length > 0 ? ingredients.slice(0, 4).map(ing => {
                const herbName = ing.common_name || ing.name || ing.herb || 'Botanical';
                const herbMass = ing.weight_grams ? `${ing.weight_grams}g` : (ing.mass_g || ing.amount || '');
                return `<span style="background:rgba(46,204,113,0.12);border:1px solid rgba(46,204,113,0.3);color:var(--accent-green);font-size:11px;padding:3px 8px;border-radius:8px;font-weight:600;">🌿 ${herbName} ${herbMass}</span>`;
            }).join('') + (ingredients.length > 4 ? `<span style="color:var(--text-muted);font-size:10.5px;align-self:center;">+${ingredients.length - 4} more</span>` : '') : '<span style="color:var(--text-muted);font-size:11px;font-style:italic;">Standard Compounding Formula</span>';

            return `
                <div class="saved-rx-card" id="saved-rx-card-${rxId}" style="background:linear-gradient(135deg, rgba(255,255,255,0.03), rgba(46,204,113,0.03));border:1px solid rgba(46,204,113,0.25);border-radius:18px;padding:18px 20px;display:flex;flex-direction:column;gap:12px;box-shadow:0 6px 20px rgba(0,0,0,0.35);transition:border-color 0.2s ease;">
                    <!-- Header Row -->
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
                        <div>
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                <h4 style="font-family:'Outfit',sans-serif;font-size:16px;font-weight:700;color:#ffffff;margin:0;">${formulaName}</h4>
                                <span style="background:rgba(46,204,113,0.15);border:1px solid rgba(46,204,113,0.35);color:var(--accent-green);font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;text-transform:uppercase;">Verified Rx</span>
                                <span style="background:rgba(243,156,18,0.12);border:1px solid rgba(243,156,18,0.3);color:var(--accent-gold);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;">🍲 ${potVol} L Batch</span>
                            </div>
                            <div style="font-size:12px;color:rgba(255,255,255,0.7);margin-top:4px;">
                                <strong>Indication:</strong> ${title} • <span style="color:var(--text-muted);">Issued: ${date}</span>
                            </div>
                        </div>
                        <button onclick="deleteSavedPrescription('${rxId}')" title="Delete Saved Prescription" style="background:rgba(231,76,60,0.12);border:1px solid rgba(231,76,60,0.3);color:#ff7675;font-size:12px;font-weight:700;cursor:pointer;padding:5px 10px;border-radius:8px;display:flex;align-items:center;gap:4px;" onmouseover="this.style.background='rgba(231,76,60,0.25)'" onmouseout="this.style.background='rgba(231,76,60,0.12)'">
                            <span>🗑️</span>
                            <span>Delete</span>
                        </button>
                    </div>

                    <!-- Ingredients Tags Pill Bar -->
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:rgba(0,0,0,0.25);padding:8px 12px;border-radius:12px;border:1px solid rgba(255,255,255,0.04);">
                        <span style="font-size:10.5px;color:var(--text-muted);font-weight:700;text-transform:uppercase;margin-right:2px;">Formula:</span>
                        ${herbTagsHTML}
                    </div>

                    <!-- Dosing Schedule Info -->
                    <div style="font-size:11.5px;color:#d0e4d7;display:flex;align-items:center;gap:6px;">
                        <span>☕</span>
                        <span><strong>Dosing:</strong> ${dosing}</span>
                    </div>

                    <!-- Multi-Action Button Dock -->
                    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;border-top:1px solid rgba(255,255,255,0.06);padding-top:12px;margin-top:2px;">
                        <button onclick="loadSavedRxToCookMode('${rxId}')" style="background:linear-gradient(135deg, var(--accent-gold), #e67e22);color:#000;border:none;padding:7px 14px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;display:flex;align-items:center;gap:6px;box-shadow:0 2px 10px rgba(243,156,18,0.25);">
                            <span>🍲</span>
                            <span>Load in Cook Mode</span>
                        </button>
                        <button onclick="loadSavedRxToCanvas('${rxId}')" style="background:rgba(52,152,219,0.18);border:1px solid #3498db;color:#3498db;padding:7px 14px;border-radius:10px;font-weight:700;font-size:12px;cursor:pointer;display:flex;align-items:center;gap:6px;">
                            <span>📄</span>
                            <span>View in Canvas</span>
                        </button>
                        <button onclick="loadSavedRxToVault('${rxId}')" style="background:rgba(46,204,113,0.15);border:1px solid var(--accent-green);color:var(--accent-green);padding:7px 14px;border-radius:10px;font-weight:700;font-size:12px;cursor:pointer;display:flex;align-items:center;gap:6px;">
                            <span>📈</span>
                            <span>Track in Vault</span>
                        </button>
                        <button onclick="exportPrescriptionPDF(this)" style="background:rgba(255,255,255,0.06);border:1px solid var(--pill-border);color:#ffffff;padding:7px 14px;border-radius:10px;font-weight:600;font-size:12px;cursor:pointer;display:flex;align-items:center;gap:6px;margin-left:auto;">
                            <span>📥</span>
                            <span>Export PDF</span>
                        </button>
                        <button onclick="deleteSavedPrescription('${rxId}')" style="background:rgba(231,76,60,0.12);border:1px solid rgba(231,76,60,0.35);color:#ff7675;padding:7px 12px;border-radius:10px;font-weight:700;font-size:12px;cursor:pointer;display:flex;align-items:center;gap:5px;">
                            <span>🗑️</span>
                            <span>Delete</span>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    window.HerbalistPrescriptionsListUI = { renderList: renderSavedPrescriptionsList };
    window.renderSavedPrescriptionsList = renderSavedPrescriptionsList;
})(window);
