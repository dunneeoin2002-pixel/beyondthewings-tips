// ===== Tips Data =====
const tipsData = [
    {
        date: "20/03/2026",
        track: "Newbury",
        country: "UK",
        raceGrade: "Hunter Chase",
        raceType: "Chase",
        horse: "Jeffreys Cross",
        betType: "EW",
        stake: 1.00,
        ewUnit: 1.00,
        odds: 5.50,
        result: "Win",
        sp: 6.00,
        totalReturn: 7.40,
        netPL: 5.40,
        bookmaker: "B365"
    },
    {
        date: "21/03/2026",
        track: "Newbury",
        country: "UK",
        raceGrade: "Handicap",
        raceType: "Chase",
        horse: "Havaila",
        betType: "Win",
        stake: 2.00,
        ewUnit: 0,
        odds: 4.33,
        result: "Win",
        sp: 3.00,
        totalReturn: 8.67,
        netPL: 6.67,
        bookmaker: "WH"
    },
    {
        date: "21/03/2026",
        track: "Dundalk",
        country: "IRE",
        raceGrade: "Handicap",
        raceType: "Flat",
        horse: "Storm Eric",
        betType: "Win",
        stake: 0.50,
        ewUnit: 0,
        odds: 6.00,
        result: "Lose",
        sp: 6.00,
        totalReturn: 0,
        netPL: -0.50,
        bookmaker: "WH"
    }
];

// ===== Render Results Table =====
function renderResultsTable() {
    const tbody = document.getElementById('resultsBody');
    if (!tbody) return;

    let cumulativeStaked = 0;
    let cumulativePL = 0;

    tbody.innerHTML = '';

    tipsData.forEach(tip => {
        const totalStake = tip.betType === 'EW' ? tip.stake + tip.ewUnit : tip.stake;
        cumulativeStaked += totalStake;
        cumulativePL += tip.netPL;
        const runningROI = ((cumulativePL / cumulativeStaked) * 100).toFixed(1);

        const row = document.createElement('tr');

        const isWin = tip.result === 'Win';
        const isPlace = tip.result === 'Place';
        const isLose = tip.result === 'Lose';

        const resultClass = isWin || isPlace ? 'result-win' : 'result-lose';
        const plClass = tip.netPL >= 0 ? 'pl-positive' : 'pl-negative';
        const plPrefix = tip.netPL >= 0 ? '+' : '';

        const raceDisplay = `${tip.track} (${tip.country})`;
        const stakeDisplay = tip.betType === 'EW'
            ? `${totalStake.toFixed(2)}pts EW`
            : `${tip.stake.toFixed(2)}pts W`;

        row.innerHTML = `
            <td>${tip.date}</td>
            <td class="horse-name">${tip.horse}</td>
            <td>${raceDisplay}</td>
            <td>${stakeDisplay}</td>
            <td>${tip.odds.toFixed(2)}</td>
            <td class="${resultClass}">${tip.result}</td>
            <td class="${plClass}">${plPrefix}${tip.netPL.toFixed(2)}pts</td>
            <td class="roi-cell">${runningROI}%</td>
        `;

        tbody.appendChild(row);
    });

    // Update dashboard stats
    updateDashboard();
}

function updateDashboard() {
    let totalStaked = 0;
    let totalPL = 0;
    let winners = 0;
    let totalOdds = 0;

    tipsData.forEach(tip => {
        totalStaked += tip.betType === 'EW' ? tip.stake + tip.ewUnit : tip.stake;
        totalPL += tip.netPL;
        totalOdds += tip.odds;
        if (tip.result === 'Win') winners++;
    });

    const roi = ((totalPL / totalStaked) * 100).toFixed(1);
    const strike = ((winners / tipsData.length) * 100).toFixed(1);
    const avgOdds = (totalOdds / tipsData.length).toFixed(2);

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

    set('dashBets', tipsData.length);
    set('dashStaked', totalStaked.toFixed(2) + 'pts');
    set('dashPL', (totalPL >= 0 ? '+' : '') + totalPL.toFixed(2) + 'pts');
    set('dashROI', roi + '%');
    set('dashStrike', strike + '%');
    set('dashAvgOdds', avgOdds + 'x');

    // Color the P&L and ROI values
    const plEl = document.getElementById('dashPL');
    const roiEl = document.getElementById('dashROI');
    if (plEl) {
        plEl.classList.toggle('accent', totalPL >= 0);
        plEl.classList.toggle('negative', totalPL < 0);
    }
    if (roiEl) {
        roiEl.classList.toggle('accent', totalPL >= 0);
        roiEl.classList.toggle('negative', totalPL < 0);
    }
}

// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Mobile menu toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== FAQ accordion =====
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// ===== Scroll animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.result-card, .step-card, .feature-card, .price-card, .testimonial-card, .faq-item, .proof-item, .dash-stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Animate result bar fills =====
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target.querySelector('.result-bar-fill');
            if (fill) {
                const width = fill.style.width;
                fill.style.width = '0%';
                setTimeout(() => { fill.style.width = width; }, 100);
            }
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.result-card').forEach(card => {
    barObserver.observe(card);
});

// ===== Init =====
renderResultsTable();
