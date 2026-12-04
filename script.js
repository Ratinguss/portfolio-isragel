// ── Reel data ─────────────────────────────────────────
// Google Drive file IDs. To add a video: share it as "Anyone with the link",
// copy the ID from .../file/d/<ID>/view, and add a line here.
const REEL = [
    { id: '15jVvT0tz6-A4GevGyZx-TEHmxT9XL1yy', title: 'UGC ad — Batch 34 · 01', batch: 'Botanix Hair · Batch 34' },
    { id: '1elRAAb5s9YZiLbAd_bAmZUYLyJHAIm_O', title: 'UGC ad — Batch 34 · 02', batch: 'Botanix Hair · Batch 34' },
    { id: '1K1pTOQIp-jeuQTT55S5ksCHq93pqMdKo', title: 'UGC ad — Batch 34 · 03', batch: 'Botanix Hair · Batch 34' },
    { id: '18DQg7VSVpzoRK9yCFFT-8E5DpaVS8IHT', title: 'UGC ad — Batch 33 · 01', batch: 'Botanix Hair · Batch 33' },
    { id: '1JnjRh_sLrfsbuaKmu2xWIQL0ogGVoHTt', title: 'UGC ad — Batch 33 · 02', batch: 'Botanix Hair · Batch 33' },
    { id: '1j4T2SqQe4h3fXXFraGfXI_2tTpo1AKZK', title: 'UGC ad — Batch 33 · 03', batch: 'Botanix Hair · Batch 33' },
    { id: '1LMzTU3cvFmmJ6gaspQbCQsPvzypJLzZ8', title: 'Batana Oil — Cut 01', batch: 'Botanix Hair · Batch 32' },
    { id: '1j0H5Q1XuPjO9oYMVZolZkWoTmTsFrzrb', title: 'Batana Oil — Cut 02', batch: 'Botanix Hair · Batch 32' },
    { id: '1397BlToe-YXhU7fjT1-aRVd4J1ETi0Q5', title: 'Batana Oil — Cut 03', batch: 'Botanix Hair · Batch 32' },
    { id: '1a9I4JHVemW7imGIfmjCHYQ9CFzdaOuc7', title: 'UGC ad — Batch 01 · 01', batch: 'Botanix Hair · the first batch' },
    { id: '1pvcQjL6ou0waxaNLKj4oJZ29mF6c02i4', title: 'UGC ad — Batch 01 · 02', batch: 'Botanix Hair · the first batch' },
];

const previewUrl = id => `https://drive.google.com/file/d/${id}/preview`;
const viewUrl = id => `https://drive.google.com/file/d/${id}/view?usp=sharing`;

// Personal brand (Rico & Corvin) — embedded without any Drive links.
const BRAND = [
    { id: '1hzRFtHjX6i8NgiOYMPmpPZ7in7-ZWF2J', title: 'Charm Price' },
    { id: '1o9bT3TSVWiJxI77ZxIOavZlwUpIBfPAo', title: 'Sale Trap' },
    { id: '19valkvfLCxgaFlElB4pwIXu-y5nm5wpM', title: 'Hidden Fees' },
    { id: '1TKDlDEMZleG0XnSo7VGbZXdpW4jSz0uF', title: 'Free Sample Psychology' },
    { id: '1Z6y6qgl7uEyeQBBSoCas2qeaVmQSDoAb', title: 'Red Tag Psychology' },
    { id: '1XIDIOWX70hhnNVfFnJjtmsJaGeeBFtOe', title: 'Only 2 Left' },
    { id: '1Dm0dEtvuUctdQOWCAM15caHeTJkJuz9I', title: 'The Middle Option' },
    { id: '1zY9mBGEfDY7IM0RSLIeXYvQvJFqsY1eF', title: 'Supersize' },
    { id: '1n8dzIYIT9itwWpfuc1mKBqep4ao0CAvy', title: 'Large Popcorn' },
    { id: '1ms-8-kIz_GnNJMxRIgQWMDAdQr26jAOA', title: 'Free Trial and Forget' },
    { id: '1-9nNyBXB-wXpbfcWx8xfw842L5NOD0uf', title: 'Free Stamps' },
    { id: '1ODR4yad6y-cV_4ZHJxVoZTYfr6Ghq5GR', title: 'Low Fat' },
    { id: '1wMX-i6ZbY-xH0h5kf6dzTBv2C07PzFuG', title: 'Lightbulbs' },
    { id: '14W3Luj2ay28x7gbyZcUo1ptPPW3bjk4l', title: 'The Budget Episode' },
    { id: '1AwaBiE_c7OISOPJKLjCQGfAc6FO48QYn', title: 'The Learner Episode' },
    { id: '15PzAWrILjczY4I64_BPyjmLkqZtPXTWk', title: 'Raise Spend' },
    { id: '1-njOp019V_EBWhojsVKIAhy6J6vFoVxF', title: 'Debt' },
    { id: '1wgBPD0aZDmfbpcbMVaUfKMfI16lyu1OW', title: 'Rent is a Loss' },
    { id: '1z4rcir2sRE56U-bDT_MkbliaqXLakEQ0', title: 'Rent Receipts' },
    { id: '17WcRHTXDNpHjdr7MUyGlg2uaSM-4NpM0', title: 'The Ring' },
    { id: '1P-98z8XLFjDgVOgPwqQd8rz-xAdMdU34', title: 'Fresno Drop' },
    { id: '1YlRVzs87fJX4kTd_Bnxn3zA0AKdmDWJF', title: 'Tips' },
];

// Embedded Drive player: the video preview shows right on the page.
// loading="lazy" means each player only loads as it scrolls into view.
// locked = adds a shield over Drive's "open in new window" button.
function mountPlayer(el, id, title, locked = false) {
    el.innerHTML = `<div class="player-loading">loading…</div>
        <iframe src="${previewUrl(id)}" title="${title}" loading="lazy"
                allow="autoplay; fullscreen" allowfullscreen></iframe>
        ${locked ? '<span class="popout-shield" aria-hidden="true"></span>' : ''}`;
}

// Shelves of vertical (9:16) videos, embedded and ready to play
function buildShelf(shelfId, items, { locked = false, sub } = {}) {
    const shelf = document.getElementById(shelfId);
    if (!shelf) return;
    items.forEach((v, i) => {
        const card = document.createElement('article');
        card.className = 'reel-card';
        card.setAttribute('role', 'listitem');
        card.innerHTML = `<div class="player${locked ? ' locked' : ''}"></div>
            <div class="reel-cap">${locked ? '' : `<a href="${viewUrl(v.id)}" target="_blank" rel="noopener">Drive ↗</a>`}
            <strong><span class="reel-idx">${String(i + 1).padStart(2, '0')}</span> ${v.title}</strong><span>${sub ? sub(v) : v.batch}</span></div>`;
        mountPlayer(card.querySelector('.player'), v.id, v.title, locked);
        shelf.appendChild(card);
    });
}

buildShelf('reelShelf', REEL);
buildShelf('brandShelf', BRAND, { locked: true, sub: () => 'Rico & Corvin' });

document.querySelectorAll('.arrow[data-shelf]').forEach(btn => btn.addEventListener('click', () => {
    const shelf = document.getElementById(btn.dataset.shelf);
    const step = (shelf.querySelector('.reel-card')?.offsetWidth || 260) * 2;
    shelf.scrollBy({ left: step * +btn.dataset.dir, behavior: 'smooth' });
}));

// Stand-alone players (e.g. the workflow walkthrough)
document.querySelectorAll('.player[data-video]').forEach(el =>
    mountPlayer(el, el.dataset.video, el.dataset.title || 'Video'));

// ── Nav scroll state + progress bar ───────────────────
const nav = document.getElementById('nav');
const progress = document.getElementById('scrollProgress');
const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Mobile menu ───────────────────────────────────────
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', open);
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggle.classList.remove('open');
}));

// ── Active section highlight ──────────────────────────
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');
const highlight = () => {
    const y = window.scrollY + 160;
    let current = null;
    sections.forEach(s => { if (y >= s.offsetTop) current = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
};
window.addEventListener('scroll', highlight, { passive: true });
highlight();

// ── Reveal on scroll + count-up numbers ───────────────
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function countUp(el) {
    const to = parseFloat(el.dataset.to), dec = +(el.dataset.decimals || 0), pre = el.dataset.prefix || '';
    const fmt = n => pre + n.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (reduced) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1600;
    const step = t => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(to * e);
        if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

if (reduced) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    document.querySelectorAll('.count').forEach(countUp);
} else {
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add('in');
            e.target.querySelectorAll('.count').forEach(countUp);
            io.unobserve(e.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// ── Cursor spotlight on cards + tilt on hero graph ────
if (!reduced && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.glow-card').forEach(card => {
        card.addEventListener('pointermove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - r.left}px`);
            card.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
    });

    const tilt = document.querySelector('.tilt');
    if (tilt) {
        tilt.addEventListener('pointermove', e => {
            const r = tilt.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
            tilt.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        });
        tilt.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
    }

    document.querySelectorAll('.magnetic').forEach(m => {
        m.addEventListener('pointermove', e => {
            const r = m.getBoundingClientRect();
            m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
        });
        m.addEventListener('pointerleave', () => { m.style.transform = ''; });
    });
}

// ── CSV Dashboard demo ────────────────────────────────
(function () {
    const drop = document.getElementById('demoDrop');
    const body = document.getElementById('demoBody');
    const kpiRow = document.getElementById('kpiRow');
    const table = document.getElementById('demoTable');
    const input = document.getElementById('csvInput');
    const sampleBtn = document.getElementById('loadSample');
    if (!drop) return;

    let trendChart = null, catChart = null, rows = [], cols = [];

    function sampleCSV() {
        const campaigns = ['UGC Hook A', 'UGC Hook B', 'Static Retarget', 'Broad Test', 'Lookalike 1%'];
        const out = ['Date,Campaign,Impressions,Clicks,Spend,Revenue'];
        let d = new Date('2026-08-01');
        for (let i = 0; i < 60; i++) {
            campaigns.forEach((c, ci) => {
                const imp = 4000 + Math.round(Math.random() * 9000) + ci * 500;
                const clicks = Math.round(imp * (0.008 + Math.random() * 0.02));
                const spend = +(clicks * (0.4 + Math.random() * 0.8)).toFixed(2);
                const rev = +(spend * (0.6 + Math.random() * 2.4)).toFixed(2);
                out.push([d.toISOString().slice(0, 10), c, imp, clicks, spend, rev].join(','));
            });
            d.setDate(d.getDate() + 1);
        }
        return out.join('\n');
    }

    const num = v => {
        const n = parseFloat(String(v).replace(/[^0-9.\-]/g, ''));
        return isNaN(n) ? null : n;
    };
    const fmt = n => n.toLocaleString(undefined, { maximumFractionDigits: 0 });
    const money = n => '$' + n.toLocaleString(undefined, { maximumFractionDigits: 0 });
    const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function detect(columns, data) {
        const lower = columns.map(c => c.toLowerCase());
        const find = re => columns[lower.findIndex(c => re.test(c))];
        const dateCol = find(/date|day|time/) || columns.find(c => data.slice(0, 20).every(r => !isNaN(Date.parse(r[c]))));
        const numCols = columns.filter(c =>
            c !== dateCol && !/date|day|time|^id$|_id$|uuid/i.test(c)
            && data.slice(0, 30).every(r => r[c] === '' || num(r[c]) !== null)
            && data.some(r => num(r[c]) !== null));
        const catCol = columns.find(c => c !== dateCol && !numCols.includes(c)
            && new Set(data.map(r => r[c])).size <= Math.max(12, data.length / 4));
        return { dateCol, numCols: numCols.slice(0, 4), catCol };
    }

    function renderKPIs(data, { numCols }) {
        kpiRow.innerHTML = numCols.map(c => {
            const total = data.reduce((s, r) => s + (num(r[c]) || 0), 0);
            const isMoney = /revenue|spend|cost|price|amount|sales/i.test(c);
            return `<div class="kpi"><div class="kpi-label">${esc(c)}</div><div class="kpi-value">${isMoney ? money(total) : fmt(total)}</div></div>`;
        }).join('');
    }

    const chartOpts = {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#a8a5ad', boxWidth: 10, font: { size: 10, family: 'Geist Mono' } } } },
        scales: {
            x: { ticks: { color: '#6f6c76', maxTicksLimit: 8, font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.06)' } },
            y: { ticks: { color: '#6f6c76', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.06)' } }
        }
    };
    const LIME = '#c8ff3d', VIOLET = '#9b7bff';

    function renderCharts(data, { dateCol, numCols, catCol }) {
        if (trendChart) trendChart.destroy();
        if (catChart) catChart.destroy();
        const metric = numCols[0];

        if (dateCol && metric) {
            const byDate = {};
            data.forEach(r => { const k = String(r[dateCol]).slice(0, 10); byDate[k] = (byDate[k] || 0) + (num(r[metric]) || 0); });
            const keys = Object.keys(byDate).sort();
            trendChart = new Chart(document.getElementById('trendChart'), {
                type: 'line',
                data: { labels: keys, datasets: [{ label: metric + ' over time', data: keys.map(k => byDate[k]), borderColor: LIME, backgroundColor: 'rgba(200,255,61,0.1)', fill: true, tension: 0.35, pointRadius: 0, borderWidth: 2 }] },
                options: chartOpts
            });
        } else {
            trendChart = new Chart(document.getElementById('trendChart'), {
                type: 'bar',
                data: { labels: numCols, datasets: [{ label: 'Totals', data: numCols.map(c => data.reduce((s, r) => s + (num(r[c]) || 0), 0)), backgroundColor: LIME, borderRadius: 6 }] },
                options: chartOpts
            });
        }

        if (catCol && metric) {
            const byCat = {};
            data.forEach(r => { byCat[r[catCol]] = (byCat[r[catCol]] || 0) + (num(r[metric]) || 0); });
            const top = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 8);
            catChart = new Chart(document.getElementById('catChart'), {
                type: 'bar',
                data: { labels: top.map(t => t[0]), datasets: [{ label: metric + ' by ' + catCol, data: top.map(t => t[1]), backgroundColor: VIOLET, borderRadius: 6 }] },
                options: { ...chartOpts, indexAxis: 'y' }
            });
        }
    }

    function renderTable(data, columns, numericCols) {
        const max = 50;
        table.innerHTML = '<thead><tr>' + columns.map(c =>
            `<th data-col="${esc(c)}" class="${numericCols.includes(c) ? 'num' : ''}">${esc(c)} ↕</th>`).join('') + '</tr></thead><tbody>' +
            data.slice(0, max).map(r => '<tr>' + columns.map(c =>
                `<td class="${numericCols.includes(c) ? 'num' : ''}">${esc(r[c])}</td>`).join('') + '</tr>').join('') + '</tbody>';
        table.querySelectorAll('th').forEach((th, i) => th.addEventListener('click', () => {
            const c = columns[i], isNum = numericCols.includes(c);
            const sorted = [...rows].sort((a, b) => isNum ? (num(a[c]) || 0) - (num(b[c]) || 0) : String(a[c]).localeCompare(String(b[c])));
            if (th.dataset.dir === 'asc') { sorted.reverse(); th.dataset.dir = 'desc'; } else th.dataset.dir = 'asc';
            renderTable(sorted, columns, numericCols);
        }));
    }

    function loadData(data) {
        if (!data.length) return;
        rows = data; cols = Object.keys(data[0]);
        const det = detect(cols, data);
        drop.hidden = true; body.hidden = false;
        renderKPIs(data, det);
        renderCharts(data, det);
        renderTable(data, cols, det.numCols);
    }

    function parse(text) {
        Papa.parse(text, { header: true, skipEmptyLines: true, complete: res => loadData(res.data) });
    }

    sampleBtn.addEventListener('click', () => parse(sampleCSV()));
    input.addEventListener('change', e => e.target.files[0]?.text().then(parse));

    ['dragover', 'dragenter'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('dragging'); }));
    ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('dragging'); }));
    drop.addEventListener('drop', e => {
        const f = e.dataTransfer.files[0];
        if (f) f.text().then(parse);
    });
})();
