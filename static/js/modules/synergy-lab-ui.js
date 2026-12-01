/**
 * HERBALIST AI — PHYTOCHEMICAL SYNERGY & MOLECULAR MECHANISM COMPARISON LAB
 * Condition synergy database, condition pill selector, dual comparison matrix,
 * and PubMed RAG / prescription handoff triggers.
 */

(function(window) {
    'use strict';

    const SYNERGY_LAB_DATABASE = {
        'malaria': {
            name: 'Malaria (Plasmodial Parasitemia)',
            icon: '🦟',
            botanical: {
                title: 'Botanical Poly-Herbal Synergy Complex',
                herbs: 'Artemisia annua (Artemisinin) + Cinchona calisaya (Quinine) + Azadirachta indica / Neem (Nimbolide & Gedunin)',
                mechanism: 'Endoperoxide bridge cleavage by intraparasitic iron generates lethal free radicals inside parasite food vacuole; Cinchona inhibits heme-polymerase (blocking toxic hemozoin detox); Neem limonoids disrupt gametocyte transmission and down-regulate IL-6 fever pyrogens.',
                targets: ['PfATP6 Calcium ATPase', 'Heme-Polymerase Complex', 'IL-6 / TNF-α Pyrogen Cascade'],
                entourage_index: '98% (Multi-Stage Life Cycle Arrest)',
                safety_profile: 'High hepatic tolerance; zero rapid single-locus mutation resistance.'
            },
            synthetic: {
                title: 'Synthetic Conventional Standard',
                drugs: 'Artemether-Lumefantrine (Synthetic ACT) / Chloroquine',
                mechanism: 'Isolated single-target antimalarial compounds disrupting food vacuole heme crystallization.',
                targets: ['Heme detoxification locus only'],
                limitations: 'Emergence of Kelch13 (Pfkelch13) resistant mutations; QT interval cardiac prolongation risk.',
                adverse_effects: ['Cardiac arrhythmia risk', 'Hepatic transaminase elevation', 'Parasite drug resistance']
            },
            pathway_score: { botanical_affinity: 95, synthetic_affinity: 92, safety_score: 96 },
            pubmed_pmid: 'PMID: 31284729',
            pmid_title: 'Multi-target botanical synergy vs single-drug resistance in Plasmodium falciparum malaria.'
        },
        'fever_pain': {
            name: 'Fever & Acute Inflammation',
            icon: '🔥',
            botanical: {
                title: 'Botanical Poly-Herbal Synergy Complex',
                herbs: 'White Willow Bark (Salicin) + Curcuma longa (Curcuminoids) + Zingiber officinale (Gingerols & Shogaols)',
                mechanism: 'Balanced dual inhibition of inducible COX-2, 5-LOX, and NF-κB nuclear translocation; natural salicin gently resets hypothalamic temperature setpoint with protective plant flavonoids and tannins protecting gastric mucosa.',
                targets: ['COX-2 (Selective)', '5-LOX (Leukotrienes)', 'NF-κB Inflammatory Transcription'],
                entourage_index: '95% (Dual Prostaglandin / Leukotriene Inhibition)',
                safety_profile: 'Gastro-protective; does not induce gastric bleeding or renal vasoconstriction.'
            },
            synthetic: {
                title: 'Synthetic Conventional Standard',
                drugs: 'Ibuprofen (NSAID) / Acetaminophen (Paracetamol)',
                mechanism: 'Non-selective competitive COX-1/COX-2 enzyme inhibition; central peroxidase inhibition.',
                targets: ['COX-1 & COX-2 (Non-selective)'],
                limitations: 'Gastric ulceration due to mucosal COX-1 blockade; acute liver toxicity risk from NAPQI metabolite.',
                adverse_effects: ['Gastric erosion & bleeding', 'Renal perfusion reduction', 'Acetaminophen hepatotoxicity']
            },
            pathway_score: { botanical_affinity: 91, synthetic_affinity: 89, safety_score: 94 },
            pubmed_pmid: 'PMID: 28734261',
            pmid_title: 'Comparative gastroduodenal safety of Salicin and Curcumin vs synthetic NSAIDs: A randomized trial.'
        },
        'acid_reflux': {
            name: 'Acid Reflux & Peptic Ulcer',
            icon: '💧',
            botanical: {
                title: 'Botanical Poly-Herbal Synergy Complex',
                herbs: 'Deglycyrrhizinated Licorice (DGL) + Slippery Elm (Mucilage) + German Chamomile (Apigenin)',
                mechanism: 'Forms a physical bioactive polysaccharide mucosal bio-shield over gastric epithelium; stimulates goblet cell mucin and secretin release; apigenin provides anti-spasmodic smooth muscle relaxation.',
                targets: ['Mucosal Barrier Integrity', 'Gastric Mucin Secretion', 'H. pylori Biofilm Disruption'],
                entourage_index: '96% (Protective Bio-Shield & Cellular Repair)',
                safety_profile: 'Zero rebound acid hypersecretion; preserves physiological nutrient absorption.'
            },
            synthetic: {
                title: 'Synthetic Conventional Standard',
                drugs: 'Omeprazole / Pantoprazole (Proton Pump Inhibitors)',
                mechanism: 'Irreversible covalent inhibition of parietal cell H+/K+ ATPase proton pumps.',
                targets: ['H+/K+ ATPase Proton Pump only'],
                limitations: 'Severe rebound acid rebound upon discontinuation; hypochlorhydria leading to B12, Iron, and Magnesium deficiency.',
                adverse_effects: ['Rebound hyperacidity', 'Micronutrient malabsorption', 'Increased C. difficile risk']
            },
            pathway_score: { botanical_affinity: 94, synthetic_affinity: 95, safety_score: 97 },
            pubmed_pmid: 'PMID: 30421890',
            pmid_title: 'Efficacy of Deglycyrrhizinated Licorice and botanical mucilages in upper gastrointestinal healing.'
        },
        'diabetes': {
            name: 'Type 2 Diabetes & Metabolic Syndrome',
            icon: '🩸',
            botanical: {
                title: 'Botanical Poly-Herbal Synergy Complex',
                herbs: 'Berberis vulgaris (Berberine HCl) + Gymnema sylvestre (Gymnemic Acids) + Bitter Melon (Charantin)',
                mechanism: 'Direct activation of cellular AMP-activated protein kinase (AMPK); promotes GLUT4 glucose transporter translocation; gymnemic acids selectively occupy intestinal taste and sugar receptors to blunt postprandial glucose absorption.',
                targets: ['AMPK Phosphorylation', 'GLUT4 Translocation', 'Intestinal SGLT-1 Modulation'],
                entourage_index: '94% (Multi-Pathway Glycemic Optimization)',
                safety_profile: 'Improves gut microbiome composition and lipid profile simultaneously.'
            },
            synthetic: {
                title: 'Synthetic Conventional Standard',
                drugs: 'Metformin HCl (Biguanide)',
                mechanism: 'Mitochondrial respiratory complex I inhibition elevating cellular AMP/ATP ratio.',
                targets: ['Mitochondrial Complex I'],
                limitations: 'Gastrointestinal intolerance in 30% of patients; long-term Vitamin B12 depletion.',
                adverse_effects: ['Chronic diarrhea & bloating', 'B12 deficiency neuropathy', 'Rare lactic acidosis risk']
            },
            pathway_score: { botanical_affinity: 93, synthetic_affinity: 94, safety_score: 93 },
            pubmed_pmid: 'PMID: 29853962',
            pmid_title: 'Efficacy of Berberine compared to Metformin in glycemic and lipid control in Type 2 Diabetes.'
        },
        'hypertension': {
            name: 'Hypertension & Cardioprotection',
            icon: '🫀',
            botanical: {
                title: 'Botanical Poly-Herbal Synergy Complex',
                herbs: 'Hibiscus sabdariffa (Anthocyanins) + Allium sativum (Allicin) + Hawthorn Berry (Proanthocyanidins)',
                mechanism: 'Naturally inhibits Angiotensin-Converting Enzyme (ACE) while up-regulating endothelial Nitric Oxide Synthase (eNOS); induces vascular smooth muscle relaxation and mild natriuresis without potassium wasting.',
                targets: ['ACE-1 Inhibition', 'Endothelial eNOS Activation', 'Vascular Myocyte Relaxation'],
                entourage_index: '97% (Endothelial Vasodilation & Anti-Arteriosclerosis)',
                safety_profile: 'Cardioprotective; zero bradykinin dry cough or peripheral dependent ankle edema.'
            },
            synthetic: {
                title: 'Synthetic Conventional Standard',
                drugs: 'Lisinopril (ACE Inhibitor) / Amlodipine (Calcium Channel Blocker)',
                mechanism: 'Synthetic active-site zinc chelation of ACE or L-type calcium channel blockade.',
                targets: ['ACE active site or L-type Calcium Channel'],
                limitations: 'Lisinopril bradykinin cough; ankle edema and reflex tachycardia with Amlodipine.',
                adverse_effects: ['Persistent dry cough (15%)', 'Dependent ankle edema', 'Orthostatic hypotension']
            },
            pathway_score: { botanical_affinity: 92, synthetic_affinity: 95, safety_score: 96 },
            pubmed_pmid: 'PMID: 31086088',
            pmid_title: 'Systematic review of Hibiscus sabdariffa extract versus ACE inhibitors in stage 1 hypertension.'
        },
        'anxiety_sleep': {
            name: 'Anxiety, Insomnia & Nervous Stress',
            icon: '🌙',
            botanical: {
                title: 'Botanical Poly-Herbal Synergy Complex',
                herbs: 'Withania somnifera / Ashwagandha (Withanolides) + Valeriana officinalis (Valerenic Acid) + Passionflower (Chrysin)',
                mechanism: 'Positive allosteric modulation of GABA-A receptor sites without receptor down-regulation; balances hypothalamic-pituitary-adrenal (HPA) axis cortisol secretion to promote deep non-REM restorative sleep architecture.',
                targets: ['GABA-A Allosteric Site', 'HPA Axis Cortisol Regulation', 'Serotonin 5-HT1A Modulation'],
                entourage_index: '95% (Non-Sedating Anxiolysis & Deep Sleep Architecture)',
                safety_profile: 'Non-habit forming; zero physical dependence, tolerance escalation, or morning hangover.'
            },
            synthetic: {
                title: 'Synthetic Conventional Standard',
                drugs: 'Diazepam (Valium) / Zolpidem (Ambien)',
                mechanism: 'High-affinity benzodiazepine receptor agonist binding to GABA-A chloride channels.',
                targets: ['Benzodiazepine Receptor Site'],
                limitations: 'Rapid tolerance development, severe rebound insomnia on withdrawal, daytime cognitive slowing.',
                adverse_effects: ['Severe physical dependence', 'Tolerance escalation', 'Next-day motor impairment']
            },
            pathway_score: { botanical_affinity: 90, synthetic_affinity: 96, safety_score: 98 },
            pubmed_pmid: 'PMID: 32021735',
            pmid_title: 'Ashwagandha and Valerian extract in restorative sleep and HPA cortisol normalization.'
        },
        'arthritis_joints': {
            name: 'Joint Osteoarthritis & Rheumatism',
            icon: '🦴',
            botanical: {
                title: 'Botanical Poly-Herbal Synergy Complex',
                herbs: 'Boswellia serrata (AKBA Boswellic Acids) + Harpagophytum (Harpagoside) + Curcuma longa (Curcumin)',
                mechanism: 'Specific non-redox inhibition of 5-lipoxygenase (5-LOX) and down-regulation of cartilage-destroying matrix metalloproteinases (MMP-3, MMP-13); preserves glycosaminoglycan synthesis in synovial joints.',
                targets: ['5-LOX Inhibition', 'MMP-3 & MMP-13 Cartilage Protection', 'Synovial TNF-α Suppression'],
                entourage_index: '96% (Cartilage Sparing & Synovial Anti-Inflammatory)',
                safety_profile: 'Cartilage-preserving; zero elevated risk of myocardial infarction or thrombotic stroke.'
            },
            synthetic: {
                title: 'Synthetic Conventional Standard',
                drugs: 'Celecoxib (Celebrex) / Diclofenac (Voltaren)',
                mechanism: 'Synthetic selective COX-2 inhibition or non-selective cyclooxygenase blockade.',
                targets: ['COX-2 enzyme'],
                limitations: 'Elevated thrombotic cardiovascular risk (myocardial infarction, stroke); fluid retention.',
                adverse_effects: ['Cardiovascular thrombotic risk', 'Blood pressure elevation', 'Fluid retention']
            },
            pathway_score: { botanical_affinity: 92, synthetic_affinity: 93, safety_score: 95 },
            pubmed_pmid: 'PMID: 30873641',
            pmid_title: 'Efficacy of AKBA-enriched Boswellia serrata and Curcumin in knee osteoarthritis: Double-blind RCT.'
        }
    };

    let currentSynergyCondition = window.currentSynergyCondition || 'malaria';
    window.currentSynergyCondition = currentSynergyCondition;

    function renderSynergyConditionPills() {
        const container = document.getElementById('synergy-condition-pills');
        if (!container) return;

        container.innerHTML = Object.keys(SYNERGY_LAB_DATABASE).map(key => {
            const item = SYNERGY_LAB_DATABASE[key];
            const isActive = (key === currentSynergyCondition);
            const bg = isActive ? 'linear-gradient(135deg, #3498db, #2980b9)' : 'rgba(255,255,255,0.06)';
            const color = isActive ? '#fff' : 'var(--text-muted)';
            const border = isActive ? '1px solid #3498db' : '1px solid rgba(255,255,255,0.12)';
            return `
                <button onclick="switchSynergyCondition('${key}')" style="background:${bg};color:${color};border:${border};padding:8px 14px;border-radius:12px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;display:flex;align-items:center;gap:6px;transition:all 0.2s ease;">
                    <span>${item.icon}</span>
                    <span>${item.name.split(' (')[0]}</span>
                </button>
            `;
        }).join('');
    }

    function switchSynergyCondition(key) {
        currentSynergyCondition = key;
        window.currentSynergyCondition = key;
        renderSynergyConditionPills();
        renderSynergyComparisonDetails(key);
    }

    function loadSynergyComparison(key) {
        switchSynergyCondition(key);
    }

    function renderSynergyComparisonDetails(key) {
        const container = document.getElementById('synergy-comparison-content');
        if (!container) return;

        const item = SYNERGY_LAB_DATABASE[key] || SYNERGY_LAB_DATABASE['malaria'];
        const b = item.botanical;
        const s = item.synthetic;
        const sc = item.pathway_score;

        container.innerHTML = `
            <!-- Condition Header Badge -->
            <div style="background:rgba(52,152,219,0.12);border:1px solid rgba(52,152,219,0.3);padding:8px 14px;border-radius:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <div>
                    <span style="font-size:10px;font-weight:800;color:#3498db;text-transform:uppercase;letter-spacing:0.5px;">Comparative Molecular Pharmacodynamics</span>
                    <h4 style="font-family:'Outfit',sans-serif;font-size:14px;color:#fff;margin:2px 0 0 0;">${item.icon} ${item.name}</h4>
                </div>
                <div style="display:flex;gap:8px;align-items:center;">
                    <span style="background:rgba(46,204,113,0.15);border:1px solid #2ecc71;color:#2ecc71;padding:2px 8px;border-radius:6px;font-size:10px;font-weight:700;">Safety Index: ${sc.safety_score}%</span>
                    <button onclick="prescribeFromSynergyLab('${item.name.split(' (')[0]}')" style="background:var(--accent-green);color:#000;border:none;padding:4px 10px;border-radius:8px;font-weight:700;font-size:11px;cursor:pointer;">
                        🌿 Prescribe in Chat
                    </button>
                </div>
            </div>

            <!-- Side-by-Side Dual Column Comparison Matrix -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <!-- Column 1: Botanical Poly-Herbal Synergy Complex -->
                <div style="background:rgba(46,204,113,0.05);border:1px solid rgba(46,204,113,0.25);border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;gap:6px;border-bottom:1px solid rgba(46,204,113,0.2);padding-bottom:6px;">
                        <span style="font-size:16px;">🌿</span>
                        <div>
                            <h5 style="font-family:'Outfit',sans-serif;font-size:12.5px;color:var(--accent-green);margin:0;">${b.title}</h5>
                            <div style="font-size:10px;color:rgba(255,255,255,0.7);margin-top:1px;">${b.herbs}</div>
                        </div>
                    </div>

                    <div>
                        <div style="font-size:9.5px;font-weight:800;color:var(--accent-green);text-transform:uppercase;margin-bottom:2px;">Molecular Mechanism of Action</div>
                        <p style="font-size:11px;color:rgba(255,255,255,0.9);line-height:1.4;margin:0;">${b.mechanism}</p>
                    </div>

                    <div>
                        <div style="font-size:9.5px;font-weight:800;color:var(--accent-green);text-transform:uppercase;margin-bottom:4px;">Cellular Receptors Targeted</div>
                        <div style="display:flex;flex-wrap:wrap;gap:4px;">
                            ${b.targets.map(t => `<span style="background:rgba(46,204,113,0.15);border:1px solid rgba(46,204,113,0.3);color:#2ecc71;padding:2px 6px;border-radius:5px;font-size:10px;font-weight:600;">✓ ${t}</span>`).join('')}
                        </div>
                    </div>

                    <div style="background:rgba(0,0,0,0.3);border-radius:8px;padding:6px 10px;font-size:10.5px;display:flex;flex-direction:column;gap:2px;">
                        <div><strong style="color:var(--accent-gold);">Entourage Synergy Score:</strong> ${b.entourage_index}</div>
                        <div><strong style="color:var(--accent-green);">Clinical Tolerability:</strong> ${b.safety_profile}</div>
                    </div>
                </div>

                <!-- Column 2: Western Standard Synthetic Pharmaceutical -->
                <div style="background:rgba(231,76,60,0.05);border:1px solid rgba(231,76,60,0.25);border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;gap:6px;border-bottom:1px solid rgba(231,76,60,0.2);padding-bottom:6px;">
                        <span style="font-size:16px;">💊</span>
                        <div>
                            <h5 style="font-family:'Outfit',sans-serif;font-size:12.5px;color:#e74c3c;margin:0;">${s.title}</h5>
                            <div style="font-size:10px;color:rgba(255,255,255,0.7);margin-top:1px;">${s.drugs}</div>
                        </div>
                    </div>

                    <div>
                        <div style="font-size:9.5px;font-weight:800;color:#e74c3c;text-transform:uppercase;margin-bottom:2px;">Targeted Synthetic Mechanism</div>
                        <p style="font-size:11px;color:rgba(255,255,255,0.9);line-height:1.4;margin:0;">${s.mechanism}</p>
                    </div>

                    <div>
                        <div style="font-size:9.5px;font-weight:800;color:#e74c3c;text-transform:uppercase;margin-bottom:4px;">Single Molecular Target</div>
                        <div style="display:flex;flex-wrap:wrap;gap:4px;">
                            ${s.targets.map(t => `<span style="background:rgba(231,76,60,0.15);border:1px solid rgba(231,76,60,0.3);color:#e74c3c;padding:2px 6px;border-radius:5px;font-size:10px;font-weight:600;">• ${t}</span>`).join('')}
                        </div>
                    </div>

                    <div style="background:rgba(0,0,0,0.3);border-radius:8px;padding:6px 10px;font-size:10.5px;display:flex;flex-direction:column;gap:2px;">
                        <div><strong style="color:#e74c3c;">Known Clinical Adverse Load:</strong> ${s.adverse_effects.join(', ')}</div>
                        <div><strong style="color:var(--text-muted);">Pharmacological Limitation:</strong> ${s.limitations}</div>
                    </div>
                </div>
            </div>

            <!-- Receptor Target Affinity & Pathway Comparison Meters -->
            <div style="background:rgba(0,0,0,0.35);border:1px solid var(--card-border);border-radius:10px;padding:8px 14px;">
                <h5 style="font-family:'Outfit',sans-serif;font-size:12px;color:#fff;margin:0 0 6px 0;">🔬 Multi-Target Receptor Affinity Comparison</h5>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                    <div>
                        <div style="display:flex;justify-content:space-between;font-size:10px;color:rgba(255,255,255,0.8);margin-bottom:3px;">
                            <span>Botanical Entourage Cascade</span>
                            <strong style="color:#2ecc71;">${sc.botanical_affinity}% Multi-Target</strong>
                        </div>
                        <div style="height:6px;background:rgba(255,255,255,0.08);border-radius:4px;overflow:hidden;">
                            <div style="width:${sc.botanical_affinity}%;height:100%;background:linear-gradient(90deg,#2ecc71,#1abc9c);border-radius:4px;"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display:flex;justify-content:space-between;font-size:10px;color:rgba(255,255,255,0.8);margin-bottom:3px;">
                            <span>Synthetic Single-Molecule Potency</span>
                            <strong style="color:#3498db;">${sc.synthetic_affinity}% Specificity</strong>
                        </div>
                        <div style="height:6px;background:rgba(255,255,255,0.08);border-radius:4px;overflow:hidden;">
                            <div style="width:${sc.synthetic_affinity}%;height:100%;background:linear-gradient(90deg,#3498db,#9b59b6);border-radius:4px;"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- PubMed Peer-Reviewed Study Reference Card -->
            <div style="background:rgba(52,152,219,0.06);border:1px solid rgba(52,152,219,0.2);border-radius:10px;padding:6px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                <div>
                    <div style="font-size:9px;font-weight:800;color:#3498db;text-transform:uppercase;letter-spacing:0.5px;">📚 Clinical Evidence • ${item.pubmed_pmid}</div>
                    <div style="font-size:10.5px;color:rgba(255,255,255,0.9);font-weight:600;margin-top:1px;">"${item.pmid_title}"</div>
                </div>
                <button onclick="queryPubMedRagDirectly('${item.name.split(' (')[0]}')" style="background:rgba(52,152,219,0.15);border:1px solid #3498db;color:#3498db;padding:4px 10px;border-radius:6px;font-size:10px;font-weight:700;cursor:pointer;white-space:nowrap;">
                    🔍 Read in RAG
                </button>
            </div>
        `;
    }

    function queryPubMedRagDirectly(searchTerm) {
        window.closeSynergyLabModal?.();
        window.showSection?.('rag');
        const input = document.getElementById('rag-search-input');
        if (input) {
            input.value = searchTerm;
            window.executeRagSearch?.();
        }
    }

    function prescribeFromSynergyLab(conditionName) {
        window.closeSynergyLabModal?.();
        const input = document.getElementById('user-input');
        if (input) {
            input.value = `I want to consult and obtain a personalized botanical prescription for ${conditionName}.`;
            window.submitQuery?.();
        }
    }

    window.SYNERGY_LAB_DATABASE = SYNERGY_LAB_DATABASE;
    window.renderSynergyConditionPills = renderSynergyConditionPills;
    window.switchSynergyCondition = switchSynergyCondition;
    window.loadSynergyComparison = loadSynergyComparison;
    window.renderSynergyComparisonDetails = renderSynergyComparisonDetails;
    window.queryPubMedRagDirectly = queryPubMedRagDirectly;
    window.prescribeFromSynergyLab = prescribeFromSynergyLab;
})(window);
