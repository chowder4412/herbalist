/**
 * HERBALIST AI — INTERACTIVE ANATOMICAL ORGAN HOLOGRAM ENGINE
 * Anatomical receptor systems database, tab rendering, hotspot selection,
 * and organ-to-consultation handoff.
 */

(function(window) {
    'use strict';

    const ANATOMICAL_SYSTEMS_DB = {
        brain_neuro: {
            name: "Central Nervous System & Brain",
            tag: "NEUROLOGICAL & COGNITIVE",
            icon: "🧠",
            color: "#00f2fe",
            nodeId: "node-brain",
            summary: "Neural plasticity, neurotransmitter synthesis (GABA, Serotonin, Dopamine), and hypothalamic-pituitary-adrenal (HPA) stress axis regulation.",
            biomarkers: [
                { name: "BDNF", desc: "Neurotrophic Factor" },
                { name: "GABA-A", desc: "Inhibitory Tone" },
                { name: "AChE", desc: "Acetylcholine Decay" },
                { name: "Cortisol", desc: "HPA Axis Output" }
            ],
            receptors: [
                "GABA-A Allosteric Modulation (Anxiolytic calming without motor sedation)",
                "Acetylcholinesterase (AChE) Inhibition (Cognitive recall & synaptic acetylcholine)",
                "5-HT1A Serotonergic Agonism (Mood stabilization & neuroprotection)"
            ],
            botanicals: [
                { herb: "Bacopa monnieri (Brahmi)", constituent: "Bacosides A & B", indication: "Synaptic repair, memory consolidation, dendritic arborization." },
                { herb: "Withania somnifera (Ashwagandha)", constituent: "Withanolides (Withaferin A)", indication: "Cortisol reduction, GABAergic neuro-calming, adrenal support." },
                { herb: "Ginkgo biloba", constituent: "Flavonol Glycosides & Bilobalide", indication: "Cerebral microcirculation & neuronal antioxidant defense." }
            ],
            clinicalIndications: ["Brain Fog", "Chronic Stress / Anxiety", "Tension Headaches", "Cognitive Fatigue", "Sleep Fragmentation"]
        },
        heart_cardio: {
            name: "Cardiovascular & Endothelial System",
            tag: "CARDIOVASCULAR & HEMODYNAMICS",
            icon: "🫀",
            color: "#e74c3c",
            nodeId: "node-heart",
            summary: "Endothelial vasodilation, arterial nitric oxide synthesis, cardiac contractility, and lipid peroxidation cytoprotection.",
            biomarkers: [
                { name: "eNOS", desc: "Endothelial Nitric Oxide" },
                { name: "ACE", desc: "Angiotensin Converting" },
                { name: "oxLDL", desc: "Oxidized Lipoprotein" },
                { name: "CRP", desc: "Vascular C-Reactive" }
            ],
            receptors: [
                "eNOS Upregulation (Endothelial nitric oxide release & blood vessel relaxation)",
                "Mild Natural ACE Inhibition (Angiotensin I to II block for healthy blood pressure)",
                "Myocardial Ca2+ ATPase Enhancement (Positive inotropic cardiac tone)"
            ],
            botanicals: [
                { herb: "Crataegus oxyacantha (Hawthorn)", constituent: "Oligomeric Proanthocyanidins", indication: "Coronary perfusion, myocardial oxygen efficiency, arrhythmia protection." },
                { herb: "Allium sativum (Aged Garlic)", constituent: "S-Allylcysteine & Allicin", indication: "Arterial plaque stability, natural vasodilation, LDL oxidation block." },
                { herb: "Hibiscus sabdariffa", constituent: "Anthocyanins & Delphinidin", indication: "Natural ACE inhibition and endothelial elasticity." }
            ],
            clinicalIndications: ["Hypertension Support", "Palpitations / Stress Heart", "Poor Peripheral Circulation", "Vascular Oxidative Stress"]
        },
        lungs_respiratory: {
            name: "Pulmonary & Respiratory Airways",
            tag: "RESPIRATORY & BRONCHIAL",
            icon: "🫁",
            color: "#2ecc71",
            nodeId: "node-lungs",
            summary: "Bronchial smooth muscle tone, alveolar surfactant maintenance, leukotriene inflammatory inhibition, and mucociliary clearance.",
            biomarkers: [
                { name: "β2-Receptors", desc: "Smooth Muscle Tone" },
                { name: "5-LOX", desc: "Leukotriene Pathway" },
                { name: "IgE", desc: "Allergic Hyperresponse" },
                { name: "Cilia", desc: "Mucociliary Escalator" }
            ],
            receptors: [
                "β2-Adrenergic Stimulation (Bronchodilation & airway opening)",
                "5-Lipoxygenase (5-LOX) Blockade (Inhibition of bronchoconstricting leukotrienes)",
                "Secretolytic Surfactant Activation (Thinning of viscous airway mucus)"
            ],
            botanicals: [
                { herb: "Thymus vulgaris (Thyme)", constituent: "Thymol & Carvacrol", indication: "Spasmolytic bronchodilation, antimicrobial airway clearing." },
                { herb: "Eucalyptus globulus", constituent: "1,8-Cineole (Eucalyptol)", indication: "Mucociliary escalator stimulation, bronchial anti-inflammatory." },
                { herb: "Adhatoda vasica (Malabar Nut)", constituent: "Vasicine Alkaloids", indication: "Natural bronchodilation, mucosal liquefaction." }
            ],
            clinicalIndications: ["Dry Spasmodic Cough", "Asthmatic Tightness", "Bronchial Congestion", "Allergic Airway Rhinitis"]
        },
        stomach_liver: {
            name: "Gastrointestinal & Hepatic System",
            tag: "GASTRIC & HEPATIC DETOX",
            icon: "🫄",
            color: "#f39c12",
            nodeId: "node-digestive",
            summary: "Gastric mucosal barrier defense, H+/K+ ATPase proton balance, liver Phase I/II cytochrome P450 detoxification, and gut microbiome integrity.",
            biomarkers: [
                { name: "ALT / AST", desc: "Transaminase Enzymes" },
                { name: "H+/K+ ATPase", desc: "Gastric Proton Pump" },
                { name: "PGE2", desc: "Mucosal Cytoprotection" },
                { name: "CYP450", desc: "Phase I/II Detox" }
            ],
            receptors: [
                "Prostaglandin E2 (PGE2) Upregulation (Thick protective gastric mucus lining against acid)",
                "H. pylori VacA / CagA Neutralization (Bacterial adhesion & urease inhibition)",
                "Nuclear Factor Nrf2 Activation (Hepatic glutathione synthesis & Phase II detox)"
            ],
            botanicals: [
                { herb: "Glycyrrhiza glabra (DGL Licorice)", constituent: "Glabridin & Glycyrrhizin", indication: "Gastric mucosal restoration, ulcer healing, acid buffering." },
                { herb: "Silybum marianum (Milk Thistle)", constituent: "Silymarin (Silybin A/B)", indication: "Hepatocyte membrane stabilization, elevated ALT/AST normalization." },
                { herb: "Zingiber officinale (Ginger)", constituent: "Gingerols & Shogaols", indication: "5-HT3 receptor gastric prokinetic, anti-nausea, bile secretion." }
            ],
            clinicalIndications: ["Peptic / Gastric Ulcers", "Acid Reflux (GERD)", "Fatty Liver Support", "Gastritis & Bloating"]
        },
        joints_musculo: {
            name: "Musculoskeletal & Joint Articular System",
            tag: "MUSCULOSKELETAL & COLLAGEN",
            icon: "🦴",
            color: "#9b59b6",
            nodeId: "node-joints",
            summary: "Synovial fluid lubrication, articular cartilage chondrocyte protection, COX-2/5-LOX dual enzymatic suppression, and muscle spasm relief.",
            biomarkers: [
                { name: "COX-2", desc: "Cyclooxygenase Pathway" },
                { name: "5-LOX", desc: "Synovial Leukotrienes" },
                { name: "MMP-13", desc: "Collagenase Enzyme" },
                { name: "TNF-α", desc: "Joint Inflammatory Cytokine" }
            ],
            receptors: [
                "Selective Dual COX-2 / 5-LOX Inhibition (Without gastric bleeding risk)",
                "MMP-13 Matrix Metalloproteinase Suppression (Halts cartilage matrix loss)",
                "NF-κB Nuclear Translocation Block (Quenches synovial inflammation cascade)"
            ],
            botanicals: [
                { herb: "Boswellia serrata (Indian Frankincense)", constituent: "AKBA (3-O-acetyl-11-keto-β-boswellic acid)", indication: "Direct 5-LOX inhibition, joint stiffness relief, mobility recovery." },
                { herb: "Curcuma longa (Turmeric)", constituent: "Curcuminoids & Turmerones", indication: "Broad NF-κB and COX-2 cytokine downregulation." },
                { herb: "Salix alba (White Willow Bark)", constituent: "Salicin", indication: "Natural articular analgesic without gastric ulceration." }
            ],
            clinicalIndications: ["Osteoarthritis Pain", "Synovial Stiffness", "Muscle Spasms & Myalgia", "Lower Back Inflammation"]
        },
        immune_lymph: {
            name: "Immune & Lymphatic Defense Network",
            tag: "IMMUNOMODULATION & DEFENSE",
            icon: "🛡️",
            color: "#1abc9c",
            nodeId: "node-immune",
            summary: "Macrophage phagocytosis, Natural Killer (NK) cell activation, Toll-like receptor (TLR4) priming, and viral replication inhibition.",
            biomarkers: [
                { name: "NK Cells", desc: "Cytotoxicity Activity" },
                { name: "IFN-γ", desc: "Interferon Antiviral" },
                { name: "TLR4", desc: "Pathogen Priming" },
                { name: "sIgA", desc: "Secretory Mucosal Defense" }
            ],
            receptors: [
                "Toll-like Receptor 4 (TLR4) Activation (Primes first-line macrophage phagocytosis)",
                "Viral Hemagglutinin Glycoprotein Neutralization (Blocks viral cellular entry)",
                "T-Helper Th1/Th2 Cytokine Balancing (Prevents hyper-inflammatory cytokine storms)"
            ],
            botanicals: [
                { herb: "Echinacea purpurea", constituent: "Alkylamides & Cichoric Acid", indication: "Cannabinoid CB2 immunomodulation, macrophage phagocytosis upregulation." },
                { herb: "Astragalus membranaceus", constituent: "Astragalosides & Polysaccharides", indication: "T-cell proliferation, long-term immune resilience, bone marrow support." },
                { herb: "Sambucus nigra (Elderberry)", constituent: "Cyanidin-3-Glucoside (Anthocyanins)", indication: "Viral neuraminidase inhibition, early upper respiratory defense." }
            ],
            clinicalIndications: ["Seasonal Immune Defense", "Viral Prophylaxis", "Lymphatic Stagnation", "Post-Viral Convalescence"]
        }
    };

    let activeHologramOrganKey = 'stomach_liver';
    window.activeHologramOrganKey = activeHologramOrganKey;

    function renderOrganHologramTabs() {
        const tabsContainer = document.getElementById('organ-hologram-tabs');
        if (!tabsContainer) return;
        tabsContainer.innerHTML = Object.keys(ANATOMICAL_SYSTEMS_DB).map(key => {
            const sys = ANATOMICAL_SYSTEMS_DB[key];
            return `
                <button class="organ-system-tab ${key === activeHologramOrganKey ? 'active' : ''}" onclick="selectAnatomicalOrgan('${key}')" id="tab-${key}">
                    <span>${sys.icon}</span>
                    <span>${sys.name.split('&')[0].trim()}</span>
                </button>
            `;
        }).join('');
    }

    function selectAnatomicalOrgan(key) {
        if (!ANATOMICAL_SYSTEMS_DB[key]) return;
        activeHologramOrganKey = key;
        window.activeHologramOrganKey = key;
        const data = ANATOMICAL_SYSTEMS_DB[key];

        // Update tab button highlights
        document.querySelectorAll('.organ-system-tab').forEach(tab => tab.classList.remove('active'));
        const activeTab = document.getElementById(`tab-${key}`);
        if (activeTab) activeTab.classList.add('active');

        // Update SVG hotspot node states
        document.querySelectorAll('.organ-hotspot-node').forEach(node => node.classList.remove('active'));
        const activeNode = document.getElementById(data.nodeId);
        if (activeNode) activeNode.classList.add('active');

        // Render right inspector panel
        const panel = document.getElementById('organ-inspector-content');
        if (!panel) return;

        const biomarkersHTML = data.biomarkers.map(b => `
            <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:8px 12px;text-align:center;">
                <strong style="color:${data.color};font-size:13px;display:block;font-family:'Outfit',sans-serif;">${b.name}</strong>
                <span style="font-size:10.5px;color:rgba(255,255,255,0.7);">${b.desc}</span>
            </div>
        `).join('');

        const receptorsHTML = data.receptors.map(r => `
            <li style="font-size:12.5px;color:#d5e8db;line-height:1.5;margin-bottom:6px;display:flex;align-items:flex-start;gap:8px;">
                <span style="color:${data.color};font-size:14px;line-height:1.2;">⚡</span>
                <span>${r}</span>
            </li>
        `).join('');

        const botanicalsHTML = data.botanicals.map(bot => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(255,255,255,0.03);border:1px solid rgba(46,204,113,0.25);border-radius:14px;margin-bottom:8px;">
                <div style="display:flex;align-items:center;gap:12px;">
                    <div style="width:34px;height:34px;border-radius:10px;background:rgba(46,204,113,0.15);border:1px solid var(--accent-green);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 19 2c1 2 2 4.1 2 9 0 4.9-4 9-9 9z"></path>
                            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                        </svg>
                    </div>
                    <div>
                        <strong style="font-size:14px;color:#ffffff;display:block;">${bot.herb}</strong>
                        <div style="font-size:11.5px;color:var(--accent-gold);font-weight:600;">Constituent: ${bot.constituent}</div>
                        <div style="font-size:11px;color:rgba(255,255,255,0.65);">${bot.indication}</div>
                    </div>
                </div>
            </div>
        `).join('');

        const indicationsHTML = data.clinicalIndications.map(ind => `
            <span style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);padding:4px 10px;border-radius:8px;font-size:11px;color:#fff;font-weight:600;">
                ${ind}
            </span>
        `).join('');

        panel.innerHTML = `
            <!-- Organ Header -->
            <div style="background:rgba(255,255,255,0.03);border:1px solid ${data.color}40;border-radius:18px;padding:16px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
                    <div style="display:flex;align-items:center;gap:10px;">
                        <span style="font-size:26px;">${data.icon}</span>
                        <div>
                            <h4 style="font-family:'Outfit',sans-serif;font-size:18px;color:#fff;margin:0;">${data.name}</h4>
                            <span style="font-size:10.5px;font-weight:800;color:${data.color};letter-spacing:1px;">${data.tag}</span>
                        </div>
                    </div>
                    <span style="font-size:11px;background:rgba(46,204,113,0.15);color:var(--accent-green);border:1px solid rgba(46,204,113,0.3);padding:3px 10px;border-radius:8px;font-weight:700;">PHYTO-OPTIMIZED</span>
                </div>
                <p style="font-size:13px;color:#c0d5c8;line-height:1.5;margin:0;">${data.summary}</p>
            </div>

            <!-- Cellular Biomarkers Grid -->
            <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:8px;">
                ${biomarkersHTML}
            </div>

            <!-- Receptor Pathways Box -->
            <div style="background:rgba(0,0,0,0.35);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:14px;">
                <div style="font-size:12px;font-weight:800;color:${data.color};text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">
                    🧬 Molecular Receptor & Enzyme Affinities
                </div>
                <ul style="list-style:none;padding:0;margin:0;">
                    ${receptorsHTML}
                </ul>
            </div>

            <!-- Evidence-Backed Synergies -->
            <div>
                <div style="font-size:12px;font-weight:800;color:var(--accent-green);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">
                    🌿 Pharmacopeia Targeted Botanical Synergies
                </div>
                ${botanicalsHTML}
            </div>

            <!-- Clinical Indications & 1-Click Consultation CTA -->
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:4px;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span style="font-size:11px;color:var(--text-muted);font-weight:700;">Indications:</span>
                    ${indicationsHTML}
                </div>
                <button class="kitchen-hud-btn primary" onclick="consultForOrgan('${key}')" style="padding:10px 18px;font-size:13px;background:linear-gradient(135deg, ${data.color}, #27ae60);color:#000;">
                    <span>Consult Dr. Herbalist for ${data.name.split('&')[0].trim()}</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
        `;
    }

    function openOrganHologramModal(key = 'stomach_liver') {
        window.openPatientCareToolkitModal?.('hologram');
        if (key) selectAnatomicalOrgan(key);
    }

    function closeOrganHologramModal() {
        window.closePatientCareToolkitModal?.();
    }

    function consultForOrgan(key) {
        closeOrganHologramModal();
        const data = ANATOMICAL_SYSTEMS_DB[key];
        if (!data) return;
        const promptText = `I would like a clinical phytotherapy consultation for my ${data.name} focusing on ${data.clinicalIndications.slice(0, 3).join(', ')}. What evidence-backed herbal decoctions and active constituents are recommended?`;

        const inputField = document.getElementById('user-input');
        if (inputField) {
            inputField.value = promptText;
            window.submitQuery?.();
        }
    }

    window.ANATOMICAL_SYSTEMS_DB = ANATOMICAL_SYSTEMS_DB;
    window.renderOrganHologramTabs = renderOrganHologramTabs;
    window.selectAnatomicalOrgan = selectAnatomicalOrgan;
    window.openOrganHologramModal = openOrganHologramModal;
    window.closeOrganHologramModal = closeOrganHologramModal;
    window.consultForOrgan = consultForOrgan;
})(window);
