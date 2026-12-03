/**
 * HERBALIST AI — PHARMACOPEIA & PUBMED RAG RESULT RENDERERS
 * Presentation-only card grid rendering; search queries and backend fetches remain inline.
 */

(function(window) {
    'use strict';

    function renderRagCitations(container, citations) {
        if (!container) return;
        if (!citations || citations.length === 0) {
            container.innerHTML = '<div style="color:var(--text-muted);text-align:center;padding:40px;">No PubMed citations found matching search query.</div>';
            return;
        }
        container.innerHTML = citations.map(c => `
            <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(46,204,113,0.2);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                    <h4 style="font-family:'Outfit',sans-serif;font-size:15px;color:#ffffff;margin:0;line-height:1.4;">${c.title}</h4>
                    <span style="background:rgba(46,204,113,0.12);border:1px solid rgba(46,204,113,0.3);color:var(--accent-green);font-size:10px;font-weight:700;padding:3px 8px;border-radius:8px;white-space:nowrap;">${c.evidence_level}</span>
                </div>
                <div style="font-size:12px;color:var(--accent-gold);font-style:italic;">
                    📖 Journal: ${c.journal} • PMID: ${c.pmid} • DOI: ${c.doi}
                </div>
                <div style="font-size:12px;color:rgba(255,255,255,0.8);line-height:1.5;background:rgba(0,0,0,0.3);padding:10px 12px;border-radius:10px;">
                    🔬 <strong>Key Scientific Findings:</strong> ${c.key_findings}
                </div>
            </div>
        `).join('');
    }

    function renderPharmacopeiaGrid(gridEl, herbs) {
        if (!gridEl) return;
        if (!herbs || herbs.length === 0) {
            gridEl.innerHTML = '<div style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px;">No medicinal herbs found matching filter criteria.</div>';
            return;
        }
        gridEl.innerHTML = herbs.map(h => `
            <div style="background:rgba(13,24,17,0.75);border:1px solid rgba(46,204,113,0.22);border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:10px;transition:all 0.2s ease;box-shadow:0 8px 24px rgba(0,0,0,0.3);" onmouseover="this.style.borderColor='var(--accent-green)';" onmouseout="this.style.borderColor='rgba(46,204,113,0.22)';">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                    <div>
                        <h4 style="font-family:'Outfit',sans-serif;font-size:16px;color:#ffffff;margin-bottom:2px;font-weight:700;">${h.common_name}</h4>
                        <div style="font-size:12px;font-style:italic;color:var(--accent-green);">${h.botanical_name}</div>
                    </div>
                    <span style="background:rgba(46,204,113,0.12);border:1px solid rgba(46,204,113,0.3);color:var(--accent-green);font-size:10px;font-weight:700;padding:3px 8px;border-radius:10px;white-space:nowrap;">${h.category}</span>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:2px;">
                    ${(h.active_bioactives || ['Bioactive Metabolites']).map(b => `<span style="font-size:10px;padding:2px 7px;border-radius:6px;background:rgba(243,156,18,0.12);border:1px solid rgba(243,156,18,0.3);color:var(--accent-gold);font-weight:600;">✨ ${b}</span>`).join('')}
                </div>
                <div style="font-size:12px;color:rgba(255,255,255,0.75);line-height:1.4;">
                    <strong style="color:var(--text-main);">Indications:</strong> ${h.clinical_indications ? h.clinical_indications.join(', ') : 'General Wellness'}
                </div>
                <div style="font-size:11px;color:var(--text-muted);background:rgba(0,0,0,0.35);padding:8px 10px;border-radius:8px;margin-top:auto;">
                    🥄 <strong>Kitchen Dose:</strong> ${h.household_measurement || '1 teacup infusion'}
                </div>
                <button onclick="prescribeHerbFromCatalog('${h.common_name}', '${h.botanical_name}')" style="width:100%;padding:9px;background:linear-gradient(135deg,var(--accent-green),#27ae60);color:#000;border:none;border-radius:10px;font-weight:700;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
                    🌿 Consult Herbalist with ${h.common_name}
                </button>
            </div>
        `).join('');
    }

    window.HerbalistLibraryUI = { renderRagCitations, renderPharmacopeiaGrid };
})(window);
