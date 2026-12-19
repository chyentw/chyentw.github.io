// Date shown in the footer as "Last Updated" (YYYY-MM-DD). Update it whenever content changes.
const SITE_LAST_UPDATED = '2026-12-12';

// ============================================================
// Publications Data
// ============================================================
const publications = [
    // ---- Journal Papers ----
    {
        type: 'journal', year: 2026,
        authors: 'Yao-Feng Hu†, <strong>Chia-Heng Yen</strong>†, Yen-Cheng Lin, Ting-Yu Chen, and Shinn-Ying Ho',
        title: 'Prediction of eGFR and uACR Using Evolutionary Learning for Identifying High-Risk Individuals in Renal Disease Prevention',
        venue: 'Journal of Clinical Laboratory Analysis, vol. 40, no. 23, Art. no. e70371, Dec. 2026.',
        doi: 'https://doi.org/10.1002/jcla.70371',
        topics: ['biomed-data']
    },
    {
        type: 'journal', year: 2026,
        authors: 'Jin-Tai Yan and <strong>Chia-Heng Yen</strong>',
        title: 'Layer-Constrained Bottleneck Channel Routing for Area Minimization in VLSI Designs',
        venue: 'IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD), vol. 45, no. 11, pp. 5437–5450, Nov. 2026.',
        doi: 'https://doi.org/10.1109/TCAD.2026.3684168',
        topics: ['physical-design']
    },
    {
        type: 'journal', year: 2026,
        authors: 'Yi Ting Li, <strong>Chia-Heng Yen</strong>, Shu-Wen Li, Po-Yang Ke, Shuo-Wen Chang, Ying-Hua Chu, Mango Chia-Tso Chao, and Kai-Chiang Wu',
        title: 'An Improved Wafer-View GDBN Method Using MetaFormer Variant',
        venue: 'IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD), vol. 45, no. 10, pp. 4954–4967, Oct. 2026.',
        doi: 'https://doi.org/10.1109/TCAD.2026.3656320',
        topics: ['ic-testing']
    },
    {
        type: 'journal', year: 2026,
        authors: 'Jin-Tai Yan and <strong>Chia-Heng Yen</strong>',
        title: 'Layer-Constrained GNR Area Routing With CNT-Via Insertion for Via Minimization',
        venue: 'IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD), vol. 45, no. 4, pp. 1677–1690, Apr. 2026.',
        doi: 'https://doi.org/10.1109/TCAD.2025.3604646',
        topics: ['physical-design']
    },
    {
        type: 'journal', year: 2024,
        authors: 'I-Cheng Lee, Yung-Ping Tsai, Yen-Cheng Lin, Ting-Chun Chen, <strong>Chia-Heng Yen</strong>, Nai-Chi Chiu, Hsuen-En Hwang, Chien-An Liu, Jia-Guan Huang, Rheun-Chuan Lee, Yee Chao, Shinn-Ying Ho, and Yi-Hsiang Huang',
        title: 'A Hierarchical Fusion Strategy of Deep Learning Networks for Detection and Segmentation of Hepatocellular Carcinoma from Computed Tomography Images',
        venue: 'Cancer Imaging, vol. 24, no. 1, Art. no. 43, Mar. 2024.',
        doi: 'https://doi.org/10.1186/s40644-024-00686-8',
        topics: ['medical-image']
    },
    {
        type: 'journal', year: 2024,
        authors: '<strong>Chia-Heng Yen</strong> and Jin-Tai Yan',
        title: 'Design and Analysis of Sum-Prediction Adder',
        venue: 'Integration, the VLSI Journal, vol. 96, Art. no. 102139, May 2024.',
        doi: 'https://doi.org/10.1016/j.vlsi.2024.102139',
        topics: ['circuit-design']
    },
    {
        type: 'journal', year: 2024,
        authors: '<strong>Chia-Heng Yen</strong>, Ting-Rui Wang, Ching-Min Liu, Cheng-Hao Yang, Chun-Teng Chen, Ying-Yen Chen, Jih-Nung Lee, Shu-Yi Kao, Kai-Chiang Wu, and Mango Chia-Tso Chao',
        title: 'Identifying Good-Dice-in-Bad-Neighborhoods Using Artificial Neural Networks',
        venue: 'IEEE Transactions on Semiconductor Manufacturing (TSM), vol. 37, no. 3, pp. 280–292, Aug. 2024.',
        doi: 'https://doi.org/10.1109/TSM.2024.3406395',
        topics: ['ic-testing']
    },
    {
        type: 'journal', year: 2023,
        authors: 'Tzu-Ting Huang, Yi-Chen Lin, <strong>Chia-Heng Yen</strong>, Jui Lan, Chiun-Chieh Yu, Wei-Che Lin, Yueh-Shng Chen, Cheng-Kang Wang, Eng-Yen Huang, and Shinn-Ying Ho',
        title: 'Prediction of Extranodal Extension in Head and Neck Squamous Cell Carcinoma by CT Images Using an Evolutionary Learning Model',
        venue: 'Cancer Imaging, vol. 23, no. 1, Art. no. 84, Sep. 2023.',
        doi: 'https://doi.org/10.1186/s40644-023-00601-7',
        topics: ['medical-image']
    },
    {
        type: 'journal', year: 2023,
        authors: '<strong>Chia-Heng Yen</strong>, Chun-Teng Chen, Cheng-Yen Wen, Ying-Yen Chen, Jih-Nung Lee, Shu-Yi Kao, Kai-Chiang Wu, and Mango Chia-Tso Chao',
        title: 'CNN-Based Stochastic Regression for IDDQ Outlier Identification',
        venue: 'IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD), vol. 42, no. 11, pp. 4282–4295, Nov. 2023.',
        doi: 'https://doi.org/10.1109/TCAD.2023.3253043',
        topics: ['ic-testing']
    },
    {
        type: 'journal', year: 2021,
        authors: 'I-Cheng Lee, Jo-Yu Huang, Ting-Chun Chen, <strong>Chia-Heng Yen</strong>, Nai-Chi Chiu, Hsuen-En Hwang, Jia-Guan Huang, Chien-An Liu, Gar-Yang Chau, Rheun-Chuan Lee, Yi-Ping Hung, Yee Chao, Shinn-Ying Ho, and Yi-Hsiang Huang',
        title: 'Evolutionary Learning-Derived Clinical-Radiomic Models for Predicting Early Recurrence of Hepatocellular Carcinoma After Resection',
        venue: 'Liver Cancer, vol. 10, no. 6, pp. 572–582, Sep. 2021.',
        doi: 'https://doi.org/10.1159/000518728',
        topics: ['medical-image']
    },
    // ---- Conference Papers ----
    {
        type: 'conference', year: 2026,
        authors: 'Hsu-Feng Liu and <strong>Chia-Heng Yen</strong>',
        title: 'CF-DRP: Cross-Fitted Drug Response Prediction with Calibrated Uncertainty for Unseen Cell Lines',
        venue: 'IEEE Biomedical Circuits and Systems Conference (BioCAS), Incheon, Korea, Oct. 2026.',
        poster: { img: 'images/posters/BioCAS2026_CF-DRP_poster.jpg', pdf: 'images/posters/BioCAS2026_CF-DRP_poster.pdf' },
        topics: ['biomed-data']
    },
    {
        type: 'conference', year: 2026,
        authors: 'Ching-Heng Lin and <strong>Chia-Heng Yen</strong>',
        title: 'Multi-Annotator Learning for Uncertainty-Aware Carotid IMT Estimation via Mixture Density Networks',
        venue: 'IEEE Biomedical Circuits and Systems Conference (BioCAS), Incheon, Korea, Oct. 2026.',
        poster: { img: 'images/posters/BioCAS2026_CIMT_poster.jpg', pdf: 'images/posters/BioCAS2026_CIMT_poster.pdf' },
        topics: ['medical-image']
    },
    {
        type: 'conference', year: 2026,
        authors: 'Mu-Xuan Shen and <strong>Chia-Heng Yen</strong>',
        title: 'Graph Convolution on Fixed Die Topology for Efficient GDBN Identification',
        venue: 'IEEE Asia Pacific Conference on Circuits and Systems (APCCAS), Fukuoka, Japan, Oct. 2026.',
        topics: ['ic-testing']
    },
    {
        type: 'conference', year: 2026,
        authors: 'Jin-Tai Yan, Chia-Hsun Yen, and <strong>Chia-Heng Yen</strong>',
        title: 'Delay-Driven GNR Routing Tree with CNT-Vias for Nano-Scale Interconnects',
        venue: 'IEEE Asia Pacific Conference on Circuits and Systems (APCCAS), Fukuoka, Japan, Oct. 2026.',
        topics: ['physical-design']
    },
    {
        type: 'conference', year: 2026,
        authors: 'Bing-Xin Chen and <strong>Chia-Heng Yen</strong>',
        title: 'Backdoor Attack on GNN-Based Hardware Trojan Detectors Under Continual Learning',
        venue: 'IEEE Asia Pacific Conference on Circuits and Systems (APCCAS), Fukuoka, Japan, Oct. 2026.',
        topics: ['hw-security', 'ai-security']
    },
    {
        type: 'conference', year: 2026,
        authors: 'Yu-Ting Hsu and <strong>Chia-Heng Yen</strong>',
        title: 'Layer-Selective ECC Allocation for BF16 KV Cache Reliability in LLM Inference',
        venue: 'IEEE Asia Pacific Conference on Circuits and Systems (APCCAS), Fukuoka, Japan, Oct. 2026.',
        topics: ['ai-reliability']
    },
    {
        type: 'conference', year: 2024,
        authors: 'Cheng-Che Lu, Chi-Chih Chang, <strong>Chia-Heng Yen</strong>, Shuo-Wen Chang, Ying-Hua Chu, Kai-Chiang Wu, and Mango Chia-Tso Chao',
        title: 'Transformer and Its Variants for Identifying Good Dice in Bad Neighborhoods',
        venue: 'IEEE VLSI Test Symposium (VTS), pp. 1–7, Tempe, AZ, USA, Apr. 2024.',
        doi: 'https://doi.org/10.1109/VTS60656.2024.10538654',
        topics: ['ic-testing']
    },
    {
        type: 'conference', year: 2024,
        authors: 'Yu-Chen Hsiao, <strong>Chia-Heng Yen</strong>, Bo-Yang Ke, and Kai-Chiang Wu',
        title: 'Synergizing GCN and GAT for Hardware Trojan Detection and Localization',
        venue: 'IEEE/IFIP International Conference on Dependable Systems and Networks - Supplemental Volume (DSN-S), pp. 161–162, Brisbane, Australia, Jun. 2024.',
        doi: 'https://doi.org/10.1109/DSN-S60304.2024.00047',
        topics: ['hw-security']
    },
    {
        type: 'conference', year: 2024,
        authors: 'Shu-Wen Li, <strong>Chia-Heng Yen</strong>, Shuo-Wen Chang, Ying-Hua Chu, Kai-Chiang Wu, and Mango Chia-Tso Chao',
        title: 'Wafer-View Defect-Pattern-Prominent GDBN Method Using MetaFormer Variant',
        venue: 'IEEE International Test Conference (ITC), pp. 76–80, San Diego, CA, USA, Nov. 2024.',
        doi: 'https://doi.org/10.1109/ITC51657.2024.00023',
        topics: ['ic-testing']
    },
    {
        type: 'conference', year: 2023,
        authors: '<strong>Chia-Heng Yen</strong>, Jung-Che Tsai, and Kai-Chiang Wu',
        title: 'Using Path Features for Hardware Trojan Detection Based on Machine Learning Techniques',
        venue: 'International Symposium on Quality Electronic Design (ISQED), pp. 1–8, San Francisco, CA, USA, Apr. 2023.',
        doi: 'https://doi.org/10.1109/ISQED57927.2023.10129300',
        topics: ['hw-security']
    },
    {
        type: 'conference', year: 2023,
        authors: 'Ching-Min Liu, <strong>Chia-Heng Yen</strong>, Shu-Wen Lee, Kai-Chiang Wu, and Mango Chia-Tso Chao',
        title: 'Enhancing Good-Die-in-Bad-Neighborhood Methodology with Wafer-Level Defect Pattern Information',
        venue: 'IEEE International Test Conference (ITC), pp. 357–366, Anaheim, CA, USA, Oct. 2023.',
        doi: 'https://doi.org/10.1109/ITC51656.2023.00053',
        topics: ['ic-testing']
    },
    {
        type: 'conference', year: 2023,
        authors: '<strong>Chia-Heng Yen</strong> and Jin-Tai Yan',
        title: 'Layer-Minimization-Oriented GNR Area Routing',
        venue: 'IEEE International Conference on Electronics, Circuits and Systems (ICECS), pp. 1–4, Istanbul, Türkiye, Dec. 2023.',
        doi: 'https://doi.org/10.1109/ICECS58634.2023.10382834',
        topics: ['physical-design']
    },
    {
        type: 'conference', year: 2021,
        authors: 'Cheng-Hao Yang, <strong>Chia-Heng Yen</strong>, Ting-Rui Wang, Chun-Teng Chen, Mason Chern, Ying-Yen Chen, Jih-Nung Lee, Shu-Yi Kao, Kai-Chiang Wu, and Mango Chia-Tso Chao',
        title: 'Identifying Good-Dice-in-Bad-Neighborhoods Using Artificial Neural Networks',
        venue: 'IEEE VLSI Test Symposium (VTS), pp. 1–6, San Diego, CA, USA (Virtual), Apr. 2021.',
        doi: 'https://doi.org/10.1109/VTS50974.2021.9441055',
        topics: ['ic-testing']
    },
    {
        type: 'conference', year: 2020,
        authors: 'Chun-Teng Chen, <strong>Chia-Heng Yen</strong>, Cheng-Yen Wen, Cheng-Hao Yang, Kai-Chiang Wu, Mason Chern, Ying-Yen Chen, Chun-Yi Kuo, Jih-Nung Lee, Shu-Yi Kao, and Mango Chia-Tso Chao',
        title: 'CNN-based Stochastic Regression for IDDQ Outlier Identification',
        venue: 'IEEE VLSI Test Symposium (VTS), pp. 1–6, San Diego, CA, USA (Virtual), Apr. 2020.',
        doi: 'https://doi.org/10.1109/VTS48691.2020.9107570',
        topics: ['ic-testing']
    },
    {
        type: 'conference', year: 2019,
        authors: 'Jin-Tai Yan and <strong>Chia-Heng Yen</strong>',
        title: 'Construction of Delay-Driven GNR Routing Tree',
        venue: 'IEEE International New Circuits and Systems Conference (NEWCAS), pp. 1–4, Munich, Germany, Jun. 2019.',
        doi: 'https://doi.org/10.1109/NEWCAS44328.2019.8961288',
        topics: ['physical-design']
    },
    {
        type: 'conference', year: 2018,
        authors: 'Jin-Tai Yan and <strong>Chia-Heng Yen</strong>',
        title: 'Feasible Assignment of Micro-Bumps in 3D ICs',
        venue: 'IEEE International New Circuits and Systems Conference (NEWCAS), pp. 296–299, Montréal, QC, Canada, Jun. 2018.',
        doi: 'https://doi.org/10.1109/NEWCAS.2018.8585566',
        topics: ['physical-design']
    },
    {
        type: 'conference', year: 2018,
        authors: 'Tzu-Yun Lo, Pei-Yin Wei, <strong>Chia-Heng Yen</strong>, Jiing-Feng Lirng, Muh-Hwa Yang, Pen-Yuan Chu, and Shinn-Ying Ho',
        title: 'Prediction of Metastasis in Head and Neck Cancer from Computed Tomography Images',
        venue: 'International Conference on Robotics and Artificial Intelligence (ICRAI), pp. 18–23, Guangzhou, China, Nov. 2018.',
        doi: 'https://doi.org/10.1145/3297097.3297108',
        topics: ['medical-image']
    },
    {
        type: 'conference', year: 2016,
        authors: 'Jin-Tai Yan, Meng-Tian Chen, and <strong>Chia-Heng Yen</strong>',
        title: 'Cell-Aware MBFF Utilization for Clock Power Reduction',
        venue: 'IEEE International Conference on Electronics, Circuits and Systems (ICECS), pp. 648–651, Monte Carlo, Monaco, Dec. 2016.',
        doi: 'https://doi.org/10.1109/ICECS.2016.7841285',
        topics: ['physical-design']
    },
    {
        type: 'conference', year: 2014,
        authors: 'Jin-Tai Yan, Yu-Jen Tseng, and <strong>Chia-Heng Yen</strong>',
        title: 'Feasible Region Assignment of Routing Nets in Single-Layer Routing',
        venue: 'IEEE International Symposium on Circuits and Systems (ISCAS), pp. 393–396, Melbourne, VIC, Australia, Jun. 2014.',
        doi: 'https://doi.org/10.1109/ISCAS.2014.6865148',
        topics: ['physical-design']
    },
    {
        type: 'conference', year: 2014,
        authors: 'Jin-Tai Yan, Yu-Jen Tseng, and <strong>Chia-Heng Yen</strong>',
        title: 'Efficient Micro-Bump Assignment for RDL Routing in 3DICs',
        venue: 'IEEE International Conference on Electronics, Circuits and Systems (ICECS), pp. 195–198, Marseille, France, Dec. 2014.',
        doi: 'https://doi.org/10.1109/ICECS.2014.7049955',
        topics: ['physical-design']
    },
    // ---- Posters & Non-Archival Presentations ----
    // type: 'poster'. No DOI needed; add an optional `link` (poster PDF, abstract page).
    // Template:
    // {
    //     type: 'poster', year: 2026,
    //     authors: 'Student Name and <strong>Chia-Heng Yen</strong>',
    //     title: 'Poster Title',
    //     venue: 'Workshop / Symposium Name (Poster), City, Month Year.',
    //     link: 'https://...',
    //     topics: ['ic-testing']
    // },
    {
        type: 'poster', year: 2026,
        authors: 'Yin-Hsuan Chien and <strong>Chia-Heng Yen</strong>',
        title: 'Uncertainty-Aware Diabetic Retinopathy Grading Using a Mixture Density Network',
        venue: 'Asia Pacific Bioinformatics Conference (APBC), Poster, Hsinchu, Taiwan, Oct. 2026.',
        topics: ['medical-image']
    },
    {
        type: 'poster', year: 2026,
        authors: 'Hung-Hsun Lee and <strong>Chia-Heng Yen</strong>',
        title: 'Reliability-Aware Survival Prediction in Colon Adenocarcinoma Using CNN-VAE and a Dynamic Gating Mixture Density Network',
        venue: 'Asia Pacific Bioinformatics Conference (APBC), Poster, Hsinchu, Taiwan, Oct. 2026.',
        topics: ['biomed-data']
    },
];

// Non-archival items (posters) are listed on the Publications page but are
// left out of the Home "Publications" counter and the Research page lists.
const ARCHIVAL_TYPES = ['journal', 'conference'];
const archivalPubs = () => publications.filter(p => ARCHIVAL_TYPES.includes(p.type));

// ── Topic label map (L2 — used in Publications filter & pills) ──
const TOPIC_LABELS = {
    'physical-design': 'Physical Design & Routing',
    'ic-testing':      'IC Testing & Manufacturing',
    'hw-security':     'Hardware Security',
    'ai-security':     'AI Model Security',
    'medical-image':   'Medical Image Analysis',
    'biomed-data':     'Biomedical Data Analytics',
    'circuit-design':  'Arithmetic Circuit Design',
    'ai-reliability':  'Reliable AI Computing'
};

// ── L1 parent map (L2 key → L1 label) ──
const TOPIC_PARENT = {
    'physical-design': 'Electronic Design Automation (EDA)',
    'ic-testing':      'Electronic Design Automation (EDA)',
    'hw-security':     'Hardware & AI Security',
    'ai-security':     'Hardware & AI Security',
    'medical-image':   'Biomedical AI',
    'biomed-data':     'Biomedical AI',
    'circuit-design':  'AI Computing & Hardware Design',
    'ai-reliability':  'AI Computing & Hardware Design'
};

// ── Active filter state ──
let activePubFilter = 'all';

// ============================================================
// RENDER: Publications page
// ============================================================
function renderPublicationsPage() {
    const pubSection = document.getElementById('publications');
    if (!pubSection) return;

    const journals     = publications.filter(p => p.type === 'journal');
    const conferences  = publications.filter(p => p.type === 'conference');
    const posters      = publications.filter(p => p.type === 'poster');
    const totalJ = journals.length;
    const totalC = conferences.length;

    // Filter bar topics (only those actually used)
    const usedTopics = [...new Set(publications.flatMap(p => p.topics))];

    let filterHtml = `<div class="pub-filter-bar">
        <label>Filter:</label>
        <button class="pub-filter-btn active" data-filter="all" onclick="setPubFilter(this,'all')">All (${publications.length})</button>`;

    usedTopics.forEach(t => {
        const count = publications.filter(p => p.topics.includes(t)).length;
        filterHtml += `<button class="pub-filter-btn" data-filter="${t}" onclick="setPubFilter(this,'${t}')">${TOPIC_LABELS[t] || t} (${count})</button>`;
    });

    filterHtml += `</div>`;

    pubSection.innerHTML = '<h2>Publications</h2>' + filterHtml +
        `<div id="pub-journal-section">${renderPubGroup('Journal Articles', journals, totalJ)}</div>` +
        `<div id="pub-conference-section">${renderPubGroup('Conference Papers', conferences, totalC)}</div>` +
        (posters.length
            ? `<div id="pub-poster-section">${renderPubGroup('Posters & Non-Archival Presentations', posters, posters.length)}</div>`
            : '');
}

function setPubFilter(btn, topic) {
    activePubFilter = topic;

    // Update button states
    document.querySelectorAll('.pub-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Show/hide entries
    document.querySelectorAll('.publication-entry').forEach(entry => {
        const topics = entry.dataset.topics ? entry.dataset.topics.split(',') : [];
        const match = topic === 'all' || topics.includes(topic);
        entry.style.display = match ? '' : 'none';
    });

    // Show/hide year groups if all empty
    document.querySelectorAll('.publication-year-group').forEach(group => {
        const visible = [...group.querySelectorAll('.publication-entry')].some(e => e.style.display !== 'none');
        group.style.display = visible ? '' : 'none';
    });

    // Show/hide section headers if all empty
    ['pub-journal-section', 'pub-conference-section', 'pub-poster-section'].forEach(id => {
        const sec = document.getElementById(id);
        if (!sec) return;
        const visible = [...sec.querySelectorAll('.publication-entry')].some(e => e.style.display !== 'none');
        sec.style.display = visible ? '' : 'none';

        // Update badge count to reflect visible entries
        const badge = sec.querySelector('.pub-count-badge');
        if (badge) {
            const count = [...sec.querySelectorAll('.publication-entry')].filter(e => e.style.display !== 'none').length;
            badge.textContent = count;
        }
    });
}

function renderPubGroup(title, list, total) {
    const years = [...new Set(list.map(p => p.year))].sort((a, b) => b - a);
    let html = `<div class="publications-section">
        <h3>${title} <span class="pub-count-badge">${total}</span></h3>`;

    years.forEach(year => {
        html += `<div class="publication-year-group"><h4>${year}</h4>`;
        list.filter(p => p.year === year).forEach(p => { html += renderPubEntry(p); });
        html += `</div>`;
    });

    html += `</div>`;
    return html;
}

function renderPubEntry(p) {
    const url = p.doi || p.link;
    const doiHtml = url
        ? `<a href="${url}" target="_blank" rel="noopener" class="doi-link">🔗 ${url}</a>`
        : '';   // no DOI yet: show nothing rather than a "pending" note

    const topicsAttr = p.topics.join(',');

    // Optional presentation poster: opens in the shared poster viewer (see openPoster)
    const attr = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const posterHtml = (p.poster && p.poster.img)
        ? `<button class="pub-poster-btn" type="button" onclick="openPoster(this)"`
          + ` data-poster-img="${attr(p.poster.img)}"`
          + (p.poster.pdf ? ` data-poster-pdf="${attr(p.poster.pdf)}"` : '')
          + ` data-poster-title="${attr(p.title)}">View Poster</button>`
        : '';

    // Topic pills
    let pillsHtml = '';
    if (p.topics && p.topics.length) {
        pillsHtml = `<div class="pub-topic-tags">` +
            p.topics.map(t => `<span class="pub-topic-pill pill-${t}">${TOPIC_LABELS[t] || t}</span>`).join('') +
            `</div>`;
    }

    // Entries that mark co-first authors with † explain it right after the author list
    const eqNote = p.authors.includes('†')
        ? ` <span class="pub-eq-note">(† Equal contribution)</span>`
        : '';

    return `<div class="publication-entry" data-topics="${topicsAttr}">
        <div class="publication-authors">${p.authors}${eqNote}</div>
        <div class="publication-title">"${p.title},"</div>
        <div class="publication-venue">${p.venue}</div>
        ${pillsHtml}
        <div class="pub-links">${doiHtml}${posterHtml}</div>
    </div>`;
}

// ============================================================
// RENDER: Research page inline publications
// ============================================================
function renderResearchPubs() {
    document.querySelectorAll('[data-pub-topic]').forEach(container => {
        const topic = container.dataset.pubTopic;
        const limit = parseInt(container.dataset.pubLimit || '2');
        const topicPubs = archivalPubs()
            .filter(p => p.topics.includes(topic))
            .sort((a, b) => b.year - a.year);

        if (topicPubs.length === 0) { container.innerHTML = ''; return; }

        const shown  = topicPubs.slice(0, limit);
        const hidden = topicPubs.slice(limit);

        let html = '<h4>Related Publications</h4>';
        shown.forEach(p => {
            html += `<div class="publication-item">
                <span class="publication-year">${p.year}</span>
                <span>${p.authors}, "${p.title}," <em>${p.venue}</em></span>
            </div>`;
        });

        if (hidden.length > 0) {
            hidden.forEach(p => {
                html += `<div class="publication-item hidden-item">
                    <span class="publication-year">${p.year}</span>
                    <span>${p.authors}, "${p.title}," <em>${p.venue}</em></span>
                </div>`;
            });
            html += `<button class="show-more-btn" onclick="togglePublications(this)">Show More</button>`;
        }

        if (topicPubs.some(p => p.authors.includes('†'))) {
            html += `<p class="pub-footnote">† Equal contribution</p>`;
        }

        container.innerHTML = html;
    });
}

// ============================================================
// RENDER: Teaching / Courses page  (data-driven, like Publications)
// ============================================================
// ============================================================
// Courses Data  (edit here to update the Teaching page)
// ============================================================
// Non-dimmed (currently offered) courses are shown by default.
// Dimmed courses are hidden until "Show More Courses", inside their
// own semester group.
// tags: state is one of 'offered' | 'past' | 'planned'.
const teachingNote = 'Spring 2027 (1152 Spring Semester)';

const COURSE_LEVELS = ['Undergraduate', 'Graduate'];

const courses = [
    // ---- Undergraduate Courses ----
    {
        level: 'Undergraduate', group: 'Fall Semester',
        code: 'B57022TS', type: 'Elective',
        title: 'Programming with Python',
        time: 'Monday 13:10–16:00',
        location: 'INS 301',
        className: 'CSE Undergraduate 2A',
        description: 'This course introduces the fundamentals and applications of Python. Topics progress from basic syntax to data structures, object-oriented programming, file handling, and commonly used libraries.',
        dimmed: true, tags: [{sem: '1141', state: 'past'}, {sem: '1151', state: 'past'}]
    },
    {
        level: 'Undergraduate', group: 'Fall Semester',
        code: 'B5703660', type: 'Required',
        title: 'Operating Systems',
        time: 'Friday 09:20–12:05',
        location: 'ECG B107',
        className: 'CSE Undergraduate 3B',
        description: 'This course explores the fundamental concepts, design principles, and implementation of modern operating systems, including process management, CPU scheduling, synchronization, deadlock avoidance, memory management, and file systems.',
        dimmed: true, tags: [{sem: '1141', state: 'past'}, {sem: '1151', state: 'past'}, {sem: '1161', state: 'planned'}]
    },
    {
        level: 'Undergraduate', group: 'Fall Semester',
        code: 'B570332J', type: 'Elective',
        title: 'Systems and Network Administration',
        time: 'Monday 09:20–12:05',
        location: 'ECG 610',
        className: 'CSE Undergraduate 3A',
        description: 'This course develops students\' practical skills in managing modern Linux-based systems and network infrastructure, covering virtualization, enterprise network services, SSH security, system backup, and monitoring tools, with an emphasis on hands-on deployment and real-world system administration.',
        dimmed: true, tags: [{sem: '1151', state: 'past'}]
    },
    {
        level: 'Undergraduate', group: 'Fall Semester',
        code: 'B570264Z', type: 'Elective',
        title: 'Programming Competency Assessment',
        time: 'See course announcement',
        location: 'INS 203',
        className: 'CSE Undergraduate 2A',
        description: '',
        dimmed: true, tags: [{sem: '1151', state: 'past'}, {sem: '1161', state: 'planned'}]
    },
    {
        level: 'Undergraduate', group: 'Fall Semester',
        code: 'CSCS10032', type: 'Required',
        title: 'Basic Programming (NYCU)',
        time: 'See course announcement',
        location: 'EC315 / EC316 / EC324 (NYCU)',
        className: 'CSE Undergraduate (NYCU)',
        description: '',
        dimmed: true, tags: [{sem: '1151', state: 'past'}, {sem: '1161', state: 'planned'}]
    },
    {
        level: 'Undergraduate', group: 'Summer Session',
        code: 'CSCS10032', type: 'Required',
        title: 'Basic Programming (NYCU)',
        time: 'See course announcement',
        location: 'EC315 / EC316 / EC324 (NYCU)',
        className: 'CSE Undergraduate Summer Session',
        description: '',
        dimmed: true, tags: [{sem: '1143', state: 'past'}]
    },
    {
        level: 'Undergraduate', group: 'Spring Semester',
        code: 'B5701R9E', type: 'Required',
        title: 'Digital Logic',
        time: 'Wednesday 09:20–12:05',
        location: 'ECG B107',
        className: 'CSE Undergraduate 1A',
        description: 'This course covers the fundamental concepts of digital logic design, including Boolean algebra, logic gates, combinational and sequential circuits, techniques for circuit reduction, and introduction to digital systems.',
        dimmed: false, tags: [{sem: '1132', state: 'past'}, {sem: '1142', state: 'past'}, {sem: '1152', state: 'offered'}]
    },
    {
        level: 'Undergraduate', group: 'Spring Semester',
        code: 'B5701R9F', type: 'Required',
        title: 'Digital Logic Laboratory',
        time: 'Wednesday 13:10–16:00',
        location: 'ECG 610',
        className: 'CSE Undergraduate 1A',
        description: 'A hands-on laboratory course focuses on digital logic design using breadboards and CAD tools. The course emphasizes practical skills in digital logic design, including circuit construction, debugging, and design verification.',
        dimmed: false, tags: [{sem: '1132', state: 'past'}, {sem: '1142', state: 'past'}, {sem: '1152', state: 'offered'}]
    },
    {
        level: 'Undergraduate', group: 'Spring Semester',
        code: 'B570264Z', type: 'Elective',
        title: 'Programming Competency Assessment',
        time: 'Wednesday 17:30–20:15',
        location: 'INS 203',
        className: 'CSE Undergraduate 2A',
        description: '',
        dimmed: false, tags: [{sem: '1152', state: 'offered'}]
    },
    {
        level: 'Undergraduate', group: 'Spring Semester',
        code: 'CSCS10032', type: 'Required',
        title: 'Basic Programming (NYCU)',
        time: 'See course announcement',
        location: 'EC315 / EC316 / EC324 (NYCU)',
        className: 'CSE Undergraduate (NYCU)',
        description: '',
        dimmed: false, tags: [{sem: '1152', state: 'offered'}]
    },
    // ---- Graduate Courses ----
    {
        level: 'Graduate', group: 'Fall Semester',
        code: 'M57015RI', type: 'Elective',
        title: 'Introduction to Electronic Design Automation',
        time: 'Tuesday 13:10–16:00',
        location: 'ECG 711',
        className: 'CSE Master\'s Program 1A',
        description: 'This interdisciplinary course bridges computer science and electrical engineering, focusing on IC design processes and EDA. The course enhances understanding of chip technologies and algorithmic implementation skills.',
        dimmed: true, tags: [{sem: '1141', state: 'past'}, {sem: '1161', state: 'planned'}]
    },
    {
        level: 'Graduate', group: 'Fall Semester',
        code: 'M5701P9I', type: 'Elective',
        title: 'Evolutionary Computation',
        time: 'TBD',
        location: 'TBD',
        className: 'CSE Master\'s Program 1A',
        description: '',
        dimmed: true, tags: [{sem: '1171', state: 'planned'}]
    },
    {
        level: 'Graduate', group: 'Spring Semester',
        code: 'M57015WQ', type: 'Elective',
        title: 'Model Optimization for Deep Learning',
        time: 'Monday 13:10–16:00',
        location: 'ECG 610',
        className: 'CSE Master\'s Program 1A',
        description: 'This course covers deep learning fundamentals, model compression techniques (quantization, pruning, knowledge distillation, low-rank factorization, NAS), and hardware-accelerated deployment for real-world industry applications.',
        dimmed: false, tags: [{sem: '1142', state: 'past'}, {sem: '1152', state: 'offered'}]
    },
    {
        level: 'Graduate', group: 'Spring Semester',
        code: 'TBD', type: 'Elective',
        title: 'Hardware and Systems for Deep Learning',
        time: 'TBD',
        location: 'TBD',
        className: 'TBD',
        description: '',
        dimmed: true, tags: [{sem: '1162', state: 'planned'}]
    },
];
function buildCoursesHtml() {
    let html = '<h2>Teaching Courses</h2>';
    if (teachingNote) {
        html += `<div class="course-semester-note">Currently showing: <strong>${teachingNote}</strong></div>`;
    }
    // Non-dimmed (currently offered) courses are shown by default. Dimmed courses
    // stay inside their own semester group but are hidden until "Show More";
    // a group with no offered course is hidden as a whole.
    COURSE_LEVELS.forEach(level => {
        const levelCourses = courses.filter(c => c.level === level);
        if (!levelCourses.length) return;
        html += `<h3 class="course-section-title">${level} Courses</h3>`;
        const gid = level.toLowerCase().replace(/[^a-z]+/g, '-') + '-more';
        const order = [];
        levelCourses.forEach(c => { if (!order.includes(c.group)) order.push(c.group); });
        const groups = order.map(g => [g, levelCourses.filter(c => c.group === g)]);
        const hasVis = ([, gc]) => gc.some(c => !c.dimmed);
        [...groups.filter(hasVis), ...groups.filter(g => !hasVis(g))]
            .forEach(([g, gc]) => { html += renderCourseGroup(g, gc, gid); });
        if (levelCourses.some(c => c.dimmed)) {
            html += `<button class="show-more-btn" onclick="toggleCourseGroup('${gid}', this)">Show More Courses</button>`;
        }
    });
    return html;
}
function renderCourseGroup(label, groupCourses, gid) {
    const hidden = groupCourses.every(c => c.dimmed);
    const attr = hidden ? ` hidden-item" data-more="${gid}` : '';
    const cards = groupCourses.map(c => renderCourseCard(c, gid)).join('');
    return `<div class="course-semester-group${attr}"><div class="course-semester-label">${label}</div><div class="course-grid">${cards}</div></div>`;
}
function renderCourseCard(c, gid) {
    const inactive = c.dimmed ? ` course-inactive hidden-item" data-more="${gid}` : '';
    const typeCls = c.type === 'Required' ? 'tag-required' : 'tag-elective';
    const tags = (c.tags || []).map(t => `<span class="tag-${t.state}">${t.sem}</span>`).join('');
    // Info rows: render only the fields that have a value, so blank data degrades cleanly.
    const info = [['Time', c.time], ['Location', c.location], ['Class', c.className]]
        .filter(([, v]) => v)
        .map(([k, v]) => `<span><strong>${k}:</strong> ${v}</span>`)
        .join('');
    return `<div class="course-card${inactive}" onclick="toggleCourseCard(this)">`
        + `<div class="course-card-header"><div class="course-code">${c.code}</div>`
        + `<span class="course-type-tag ${typeCls}">${c.type}</span></div>`
        + `<div class="course-title">${c.title}</div>`
        + `<div class="course-info">${info}</div>`
        + (c.description ? `<div class="course-description"><p>${c.description}</p></div>` : '')
        + `<div class="course-offered-tags">${tags}</div></div>`;
}

function renderCourses() {
    const section = document.getElementById('teaching');
    if (!section) return;
    section.innerHTML = buildCoursesHtml();
}

// ============================================================
// Lab Works filter
// ============================================================
function setLwFilter(btn, type) {
    document.querySelectorAll('.lw-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.lw-card').forEach(card => {
        const match = type === 'all' || card.dataset.lwType === type;
        card.style.display = match ? '' : 'none';
    });
}

// ── Album lightbox ──
function openAlbumLightbox(item) {
    const img = item.querySelector('img');
    if (!img) return;
    const box = document.getElementById('album-lightbox');
    const boxImg = document.getElementById('album-lightbox-img');
    const cap = document.getElementById('album-lightbox-caption');
    if (!box || !boxImg) return;
    boxImg.src = img.src;
    boxImg.alt = img.alt || '';
    if (cap) cap.textContent = item.dataset.caption || img.alt || '';
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeAlbumLightbox(e) {
    // When clicking the enlarged image itself, keep the lightbox open
    if (e && e.target && e.target.id === 'album-lightbox-img') return;
    const box = document.getElementById('album-lightbox');
    if (box) box.classList.remove('open');
    document.body.style.overflow = '';
}

// ── Poster viewer ──
let _posterReturnFocus = null;

function openPoster(btn) {
    const modal = document.getElementById('poster-modal');
    const img   = document.getElementById('poster-modal-img');
    if (!modal || !img || !btn.dataset.posterImg) return;
    const title = btn.dataset.posterTitle || 'Poster';
    img.src = btn.dataset.posterImg;
    img.alt = title + ' (poster)';
    document.getElementById('poster-modal-title').textContent = title;
    const pdf = document.getElementById('poster-modal-pdf');
    if (pdf) {
        pdf.hidden = !btn.dataset.posterPdf;
        pdf.href = btn.dataset.posterPdf || '#';
    }
    modal.querySelector('.poster-modal-body').scrollTop = 0;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    _posterReturnFocus = btn;
    const closeBtn = modal.querySelector('.poster-modal-close');
    if (closeBtn) closeBtn.focus();
}

function closePoster(e) {
    const modal = document.getElementById('poster-modal');
    if (!modal || !modal.classList.contains('open')) return;
    // Clicks inside the dialog (poster image, title bar) keep it open;
    // only the dark backdrop and the close button close it.
    if (e && e.type === 'click' && e.target !== modal && !e.target.closest('.poster-modal-close')) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (_posterReturnFocus) { _posterReturnFocus.focus(); _posterReturnFocus = null; }
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAlbumLightbox(); closePoster(); return; }
    // Keep keyboard focus inside the poster viewer while it is open
    const modal = document.getElementById('poster-modal');
    if (e.key === 'Tab' && modal && modal.classList.contains('open')) {
        const items = [...modal.querySelectorAll('a[href], button')].filter(el => !el.hidden);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
});

// ── Debounced resize handler ──
let _resizeTimer;
window.addEventListener('resize', function () {
    clearTimeout(_resizeTimer);
    _resizeTimer = setTimeout(function () {
        const nav = document.querySelector('.nav');
        if (nav) document.documentElement.style.setProperty('--nav-height', nav.offsetHeight + 'px');
    }, 100);
}, { passive: true });
window.dispatchEvent(new Event('resize'));

// ── Animated counter for stats ──
function animateCounter(el, target, duration) {
    const start = performance.now();
    const startVal = 0;
    const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(startVal + (target - startVal) * eased);
        if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

function updateDynamicStats() {
    // Auto-count publications
    const pubStatEl = document.getElementById('stat-pubs');
    if (pubStatEl) {
        pubStatEl.textContent = archivalPubs().length;
    }

    // Auto-count research areas (L1 categories on the Research page)
    const areaStatEl = document.getElementById('stat-areas');
    if (areaStatEl) {
        const areaCount = document.querySelectorAll('#research .research-category').length;
        if (areaCount > 0) areaStatEl.textContent = areaCount;
    }

    // Auto-count lab members across ALL member structures:
    //   .member-card h4        → graduate / part-time students
    //   .alumni-member-chip    → undergraduate capstone students
    //   .undergrad-name        → undergraduate researchers
    // Names are deduplicated (a student may appear in multiple lists).
    // Excludes: alumni section, "Incoming" cohorts, and TBD placeholders.
    // Set to true if "Incoming" cohorts should count toward the member total
    const COUNT_INCOMING_MEMBERS = false;

    const names = new Set();
    const collectNames = (selector) => {
        document.querySelectorAll(selector).forEach(el => {
            if (el.closest('.alumni-section')) return;
            const cohortGroup = el.closest('.cohort-group');
            if (cohortGroup && !COUNT_INCOMING_MEMBERS) {
                const label = cohortGroup.querySelector('.cohort-label');
                if (label && label.textContent.includes('Incoming')) return;
            }
            const name = el.textContent.trim();
            if (name && name !== 'TBD') names.add(name);
        });
    };
    collectNames('#members .member-card .member-info h4');
    collectNames('#members .alumni-member-chip');
    collectNames('#members .undergrad-name');

    const memberStatEl = document.getElementById('stat-members');
    if (memberStatEl) {
        memberStatEl.textContent = names.size;
    }
}

function initStats() {
    updateDynamicStats();

    const statsBar = document.querySelector('.lab-stats-bar');
    if (!statsBar) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statsBar.querySelectorAll('.stat-number:not(.stat-static)').forEach(el => {
                    const val = parseInt(el.textContent, 10);
                    if (!isNaN(val)) animateCounter(el, val, 900);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    observer.observe(statsBar);
}

// ============================================================
// Page switching
// ============================================================
const PAGE_TITLES = {
    home:          'IDA Lab: Home',
    announcements: 'IDA Lab: Announcements',
    pi:            'IDA Lab: Principal Investigator',
    research:      'IDA Lab: Research',
    publications:  'IDA Lab: Publications',
    projects:      'IDA Lab: Projects',
    awards:        'IDA Lab: Awards',
    teaching:      'IDA Lab: Teaching',
    members:       'IDA Lab: Lab Members',
    labworks:      'IDA Lab: Lab Works',
    album:         'IDA Lab: Album',
};

function switchPage(pageId, pushState = true) {
    const activePage = document.getElementById(pageId);
    // Guard: ignore hashes that don't map to a page section (e.g. #main-content)
    if (!activePage || !activePage.classList.contains('page-section')) return;
    // Hidden pages (data-page-hidden) are not reachable, even by typing the hash
    if (activePage.hasAttribute('data-page-hidden')) {
        history.replaceState({ pageId: 'home' }, '', '#home');
        switchPage('home', false);
        return;
    }

    document.querySelectorAll('.page-section').forEach(page => page.classList.remove('active'));

    activePage.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Re-trigger scroll reveal for newly visible elements
    setTimeout(() => {
        activePage.querySelectorAll('.reveal:not(.visible)').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 45);
        });
    }, 50);

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
        if (link.getAttribute('href') === '#' + pageId) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    // Update browser tab title
    document.title = PAGE_TITLES[pageId] || 'IDA Lab';

    if (pushState) history.pushState({ pageId }, '', '#' + pageId);
}

// Hide nav items whose page section carries data-page-hidden
function syncHiddenPages() {
    document.querySelectorAll('.nav-links a').forEach(link => {
        const page = document.getElementById(link.getAttribute('href').substring(1));
        const li = link.closest('li');
        if (li) li.hidden = !!(page && page.hasAttribute('data-page-hidden'));
    });
}

// Awards page: show the empty-state note only while no award is listed
function syncAwardsEmptyState() {
    const note = document.querySelector('#awards .awards-empty');
    if (!note) return;
    note.style.display = document.querySelector('#awards .award-item') ? 'none' : '';
}

// Back/forward button support
window.addEventListener('popstate', function (e) {
    const pageId = (e.state && e.state.pageId)
        || window.location.hash.substring(1)
        || 'home';
    switchPage(pageId, false);
});

// ============================================================
// DOM Ready
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
    try { syncHiddenPages(); }        catch (e) { console.error('syncHiddenPages:', e); }
    try { syncAwardsEmptyState(); }   catch (e) { console.error('syncAwardsEmptyState:', e); }
    try { renderPublicationsPage(); } catch (e) { console.error('renderPublicationsPage:', e); }
    try { renderResearchPubs(); }     catch (e) { console.error('renderResearchPubs:', e); }
    try { renderCourses(); }         catch (e) { console.error('renderCourses:', e); }
    try { initStats(); }              catch (e) { console.error('initStats:', e); }

    // "Last Updated": the date the site content was last changed (edit SITE_LAST_UPDATED)
    const lastUpdateEl = document.querySelector('.last-update');
    if (lastUpdateEl) {
        const [y, m, d] = SITE_LAST_UPDATED.split('-').map(Number);
        const formatted = new Date(y, m - 1, d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        lastUpdateEl.textContent = 'Last Updated: ' + formatted;
    }

    // Nav link binding
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const pageId = this.getAttribute('href').substring(1);
            switchPage(pageId);
            if (window.innerWidth <= 768) {
                const navMenu = document.getElementById('nav-links');
                if (navMenu && navMenu.classList.contains('active')) {
                    document.getElementById('menu-toggle').click();
                }
            }
        });
    });

    // Initial page from hash — use replaceState so back button can return here
    const pageId = window.location.hash.substring(1) || 'home';
    history.replaceState({ pageId }, '', '#' + pageId);
    switchPage(pageId, false);

    // Scroll reveal via IntersectionObserver
    const REVEAL_SELECTOR =
        '.education-item, .experience-item, .publication-entry, ' +
        '.member-card, .course-card, .highlight-row, .research-category, ' +
        '.alumni-ms-card, .alumni-project-card, .project-entry, ' +
        '.announcement, .journal-item, .timeline-item, .service-role-item, ' +
        '.lab-stats-bar, .album-group, .album-item, .award-item';

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const delay = Math.min(i * 45, 300);
                setTimeout(() => entry.target.classList.add('visible'), delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

    function attachReveal() {
        document.querySelectorAll(REVEAL_SELECTOR).forEach(el => {
            if (!el.classList.contains('reveal')) {
                el.classList.add('reveal');
                revealObserver.observe(el);
            }
        });
    }

    attachReveal();

    // Re-observe after dynamic rendering
    setTimeout(attachReveal, 300);

    try { setupMobileMenu(); } catch (e) { console.error('setupMobileMenu:', e); }
    try { setupA11yEnhancements(); } catch (e) { console.error('setupA11yEnhancements:', e); }
    try { setupBackToTop(); } catch (e) { console.error('setupBackToTop:', e); }
    try { setupScrollProgress(); } catch (e) { console.error('setupScrollProgress:', e); }
    try { setupHeroParallax(); } catch (e) { console.error('setupHeroParallax:', e); }
});

// ============================================================
// Shared scroll dispatcher: one passive listener + one rAF
// feeds every scroll-driven feature (progress bar, back-to-top)
// ============================================================
const scrollSubscribers = [];
function onScroll(callback) {
    scrollSubscribers.push(callback);
    if (scrollSubscribers.length === 1) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const y = window.scrollY;
                scrollSubscribers.forEach(fn => fn(y));
                ticking = false;
            });
        }, { passive: true });
    }
    callback(window.scrollY); // run once for initial state
}

// ============================================================
// Reading progress bar (thin signal line under the nav)
// ============================================================
function setupScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    onScroll((y) => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(y / max, 1) : 0;
        bar.style.transform = `scaleX(${p})`;
    });
}

// ============================================================
// Hero circuit parallax (desktop pointers only, motion-safe)
// ============================================================
function setupHeroParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const hero = document.querySelector('.hero-section');
    const circuit = document.querySelector('.hero-circuit');
    if (!hero || !circuit) return;

    hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        circuit.style.transform = `translate(${(dx * -12).toFixed(1)}px, ${(dy * -8).toFixed(1)}px)`;
    }, { passive: true });
    hero.addEventListener('mouseleave', () => { circuit.style.transform = ''; });
}

// ============================================================
// Accessibility & UX enhancements
// ============================================================
function setupA11yEnhancements() {
    // Skip link: focus main content without polluting the page-routing hash
    const skipLink = document.getElementById('skip-link');
    const mainEl   = document.getElementById('main-content');
    if (skipLink && mainEl) {
        skipLink.addEventListener('click', function (e) {
            e.preventDefault();
            mainEl.focus({ preventScroll: false });
            mainEl.scrollIntoView();
        });
    }

    // Make click-only accordions keyboard operable
    const activate = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        }
    };
    document.querySelectorAll('.research-category-header').forEach(h => {
        h.setAttribute('role', 'button');
        h.setAttribute('tabindex', '0');
        h.setAttribute('aria-expanded', 'false');
        h.addEventListener('keydown', activate);
    });
    document.querySelectorAll('.course-card').forEach(c => {
        c.setAttribute('role', 'button');
        c.setAttribute('tabindex', '0');
        c.setAttribute('aria-expanded', 'false');
        c.addEventListener('keydown', activate);
    });

    // Expand/collapse buttons announce their state to screen readers
    document.querySelectorAll('.show-more-btn, .project-toggle-btn:not(.project-poster-btn)').forEach(b => {
        b.setAttribute('type', 'button');
        b.setAttribute('aria-expanded', 'false');
    });

    // Harden all external links (dynamic publications included)
    document.querySelectorAll('a[target="_blank"]').forEach(a => {
        a.setAttribute('rel', 'noopener noreferrer');
    });

    // Hide "Show More" buttons that currently have nothing to reveal
    const annBtn = document.querySelector('#announcements .show-more-btn');
    if (annBtn && !document.querySelector('#announcements .announcement.hidden-item')) {
        annBtn.style.display = 'none';
    }
}

// ============================================================
// Back to top
// ============================================================
function setupBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '↑';
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(btn);

    onScroll((y) => btn.classList.toggle('show', y > 600));
}

// ============================================================
// Toggle helpers
// ============================================================
function toggleEducation(button) {
    const items = button.closest('.education-block').querySelectorAll('.education-item.hidden-item');
    toggleItems(items, button);
}

function toggleExperience(button) {
    const items = button.closest('.work-experience-block').querySelectorAll('.experience-item.hidden-item');
    toggleItems(items, button);
}

function toggleAnnouncements(button) {
    const items = document.querySelectorAll('#announcements .announcement.hidden-item');
    toggleItems(items, button);
}

function togglePublications(button) {
    const items = button.parentElement.querySelectorAll('.publication-item.hidden-item');
    toggleItems(items, button);
}

function toggleCourseGroup(id, button) {
    const isShowing = button.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll(`[data-more="${id}"]`).forEach(el => el.classList.toggle('show', !isShowing));
    button.textContent = isShowing ? 'Show More Courses' : 'Show Less Courses';
    button.setAttribute('aria-expanded', String(!isShowing));
}

function showEl(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('show');
}

function toggleCourseCard(card) {
    card.classList.toggle('open');
    card.setAttribute('aria-expanded', String(card.classList.contains('open')));
}

function toggleAlumni(button) {
    const alumni = document.querySelectorAll('.alumni-section');
    toggleItems(alumni, button, 'Show Alumni', 'Hide Alumni');
}

function toggleItems(items, button, showText = 'Show More', hideText = 'Show Less') {
    if (!items.length) return;
    const isShowing = items[0].classList.contains('show');
    items.forEach(item => item.classList.toggle('show'));
    if (button) {
        button.textContent = isShowing ? showText : hideText;
        button.setAttribute('aria-expanded', String(!isShowing));
    }
}

// ============================================================
// Research category accordion
// ============================================================
function toggleResearchCategory(header) {
    const body   = header.nextElementSibling;
    const isOpen = header.classList.contains('open');
    header.classList.toggle('open', !isOpen);
    body.classList.toggle('open', !isOpen);
    header.setAttribute('aria-expanded', String(!isOpen));
}

// ============================================================
// Project details toggle
// ============================================================
function toggleProjectDetails(btn) {
    const details = btn.closest('.project-entry').querySelector('.project-details');
    const isOpen  = details.classList.contains('show');
    details.classList.toggle('show', !isOpen);
    btn.textContent = isOpen ? 'Show Details' : 'Hide Details';
    btn.setAttribute('aria-expanded', String(!isOpen));
}

// ============================================================
// Mobile hamburger menu
// ============================================================
function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks   = document.getElementById('nav-links');

    navLinks.style.display = window.innerWidth <= 768 ? 'none' : 'flex';

    function toggleMenu() {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        const open = navLinks.classList.contains('active');
        navLinks.style.display = open ? 'flex' : 'none';
        menuToggle.setAttribute('aria-expanded', String(open));
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active') && window.innerWidth <= 768) {
            toggleMenu();
            menuToggle.focus();
        }
    });

    menuToggle.addEventListener('click', toggleMenu);

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        } else if (!navLinks.classList.contains('active')) {
            navLinks.style.display = 'none';
        }
    }, { passive: true });
}