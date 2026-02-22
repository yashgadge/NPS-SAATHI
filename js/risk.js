/**
 * NPS Saathi - Risk Simulation JS
 */

(function () {
  'use strict';

  let riskChart = null;
  let currentScenarios = null;

  // ─── Stress Tests ──────────────────────────────────────────────────
  const stressTests = {
    marketDownturn: {
      name: 'Market Downturn',
      icon: '📉',
      description: 'Returns drop to -10% in year 1, 0% in year 2, then recover to 8%',
      apply: (monthlyContrib, years) => {
        let corpus = 0;
        const monthlyRate = (n) => {
          if (n <= 12) return -0.10 / 12;
          if (n <= 24) return 0;
          return 0.08 / 12;
        };
        for (let m = 1; m <= years * 12; m++) {
          corpus = (corpus + monthlyContrib) * (1 + monthlyRate(m));
        }
        return Math.max(0, corpus);
      }
    },
    highInflation: {
      name: 'High Inflation',
      icon: '📊',
      description: '8% inflation reduces real purchasing power; nominal return drops to 6%',
      apply: (monthlyContrib, years, annualReturn) => {
        const inflationAdjustedReturn = Math.max(1, annualReturn - 8);
        return Utils.calculateCorpus(monthlyContrib, inflationAdjustedReturn, years);
      }
    },
    contributionGap: {
      name: 'Contribution Gap',
      icon: '⏸️',
      description: 'Stop contributing for 3 years mid-career, then resume',
      apply: (monthlyContrib, years, annualReturn) => {
        if (years <= 3) return 0;
        const gapStart = Math.floor(years / 2);
        // Phase 1: Normal contribution
        const corpus1 = Utils.calculateCorpus(monthlyContrib, annualReturn, gapStart);
        // Phase 2: No contribution for 3 years (corpus grows on its own)
        const r = annualReturn / 100;
        const corpus2 = corpus1 * Math.pow(1 + r, 3);
        // Phase 3: Resume contribution
        const remainingYears = years - gapStart - 3;
        if (remainingYears <= 0) return corpus2;
        const corpus3 = Utils.calculateCorpus(monthlyContrib, annualReturn, remainingYears);
        return corpus2 + corpus3;
      }
    }
  };

  // ─── 2008-Style Crash ──────────────────────────────────────────────
  function simulate2008Crash(monthlyContrib, years, annualReturn) {
    let corpus = 0;
    for (let m = 1; m <= years * 12; m++) {
      const yr = Math.ceil(m / 12);
      let monthlyRate;
      if (yr === 1) monthlyRate = -0.30 / 12;
      else if (yr === 2) monthlyRate = -0.20 / 12;
      else if (yr === 3) monthlyRate = 0.15 / 12;
      else monthlyRate = annualReturn / 100 / 12;
      corpus = (corpus + monthlyContrib) * (1 + monthlyRate);
    }
    return Math.max(0, corpus);
  }

  // ─── Inflation Spike ───────────────────────────────────────────────
  function simulateInflationSpike(monthlyContrib, years, annualReturn) {
    let corpus = 0;
    for (let m = 1; m <= years * 12; m++) {
      const yr = Math.ceil(m / 12);
      const effectiveReturn = yr <= 3
        ? Math.max(0, annualReturn - 15)  // 15% inflation spike
        : annualReturn;
      corpus = (corpus + monthlyContrib) * (1 + effectiveReturn / 100 / 12);
    }
    return Math.max(0, corpus);
  }

  // ─── Run All Scenarios ─────────────────────────────────────────────
  function runScenarios() {
    const age = parseInt(document.getElementById('riskAge')?.value || 30);
    const retireAge = parseInt(document.getElementById('riskRetireAge')?.value || 60);
    const monthlyContrib = parseFloat(document.getElementById('riskContrib')?.value || 10000);
    const annualReturn = parseFloat(document.getElementById('riskReturn')?.value || 10);

    if (!monthlyContrib || monthlyContrib < 500) {
      if (window.showToast) window.showToast('Please enter valid inputs');
      return;
    }

    const years = Math.max(1, retireAge - age);
    const baseCorpus = Utils.calculateCorpus(monthlyContrib, annualReturn, years);

    const scenarios = {
      base: baseCorpus,
      marketDownturn: stressTests.marketDownturn.apply(monthlyContrib, years),
      highInflation: stressTests.highInflation.apply(monthlyContrib, years, annualReturn),
      contributionGap: stressTests.contributionGap.apply(monthlyContrib, years, annualReturn),
      crash2008: simulate2008Crash(monthlyContrib, years, annualReturn),
      inflationSpike: simulateInflationSpike(monthlyContrib, years, annualReturn),
    };

    currentScenarios = scenarios;

    // Update scenario cards
    updateScenarioCard('downturn', scenarios.base, scenarios.marketDownturn, stressTests.marketDownturn);
    updateScenarioCard('inflation', scenarios.base, scenarios.highInflation, stressTests.highInflation);
    updateScenarioCard('gap', scenarios.base, scenarios.contributionGap, stressTests.contributionGap);

    // Update special scenario cards
    updateSpecialCard('crash2008', scenarios.base, scenarios.crash2008);
    updateSpecialCard('inflationSpike', scenarios.base, scenarios.inflationSpike);

    // Update base info
    const baseEl = document.getElementById('baseCorpus');
    if (baseEl) baseEl.textContent = Utils.formatLargeNumber(scenarios.base);

    const basePensionEl = document.getElementById('basePension');
    if (basePensionEl) basePensionEl.textContent = Utils.formatCurrency(Utils.calculateMonthlyPension(scenarios.base)) + '/mo';

    // Build chart
    buildRiskChart(scenarios, years, monthlyContrib, annualReturn);

    // Show results
    const results = document.getElementById('riskResults');
    if (results) {
      results.style.display = 'block';
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function updateScenarioCard(id, baseCorpus, stressCorpus, test) {
    const diff = ((stressCorpus - baseCorpus) / baseCorpus) * 100;
    const isPct = diff < 0;
    const absDiff = Math.abs(diff);

    const corpusEl = document.getElementById(`${id}Corpus`);
    const diffEl = document.getElementById(`${id}Diff`);
    const lightEl = document.getElementById(`${id}Light`);

    if (corpusEl) corpusEl.textContent = Utils.formatLargeNumber(stressCorpus);
    if (diffEl) {
      diffEl.textContent = (isPct ? '-' : '+') + absDiff.toFixed(1) + '%';
      diffEl.style.color = isPct ? '#ef4444' : '#22c55e';
    }

    // Traffic light
    if (lightEl) {
      const lights = lightEl.querySelectorAll('.light');
      lights.forEach(l => l.classList.remove('active'));

      if (absDiff < 10) {
        lightEl.querySelector('.green')?.classList.add('active');
      } else if (absDiff < 25) {
        lightEl.querySelector('.yellow')?.classList.add('active');
      } else {
        lightEl.querySelector('.red')?.classList.add('active');
      }
    }
  }

  function updateSpecialCard(id, baseCorpus, stressCorpus) {
    const diff = ((stressCorpus - baseCorpus) / baseCorpus) * 100;
    const corpusEl = document.getElementById(`${id}Corpus`);
    const diffEl = document.getElementById(`${id}Diff`);

    if (corpusEl) corpusEl.textContent = Utils.formatLargeNumber(stressCorpus);
    if (diffEl) {
      diffEl.textContent = diff.toFixed(1) + '%';
      diffEl.style.color = diff < 0 ? '#ef4444' : '#22c55e';
    }
  }

  // ─── Risk Chart ────────────────────────────────────────────────────
  function buildRiskChart(scenarios, years, monthlyContrib, annualReturn) {
    const ctx = document.getElementById('riskChart');
    if (!ctx || typeof Chart === 'undefined') return;

    if (riskChart) riskChart.destroy();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#94a3b8' : '#64748b';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';

    // Build year-by-year for each scenario
    const labels = Array.from({ length: years }, (_, i) => `Y${i + 1}`);

    const baseData = Utils.buildGrowthData(monthlyContrib, annualReturn, years).map(d => Math.round(d.corpus / 100000));
    const downData = Utils.buildGrowthData(monthlyContrib, Math.max(1, annualReturn - 10), years).map(d => Math.round(d.corpus / 100000));
    const infData = Utils.buildGrowthData(monthlyContrib, Math.max(1, annualReturn - 8), years).map(d => Math.round(d.corpus / 100000));

    riskChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Normal Scenario',
            data: baseData,
            borderColor: '#22c55e',
            backgroundColor: 'rgba(34,197,94,0.05)',
            borderWidth: 2.5,
            pointRadius: 0,
            fill: true,
            tension: 0.4,
          },
          {
            label: 'Market Downturn',
            data: downData,
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239,68,68,0.05)',
            borderWidth: 2,
            pointRadius: 0,
            fill: true,
            tension: 0.4,
            borderDash: [6, 3],
          },
          {
            label: 'High Inflation',
            data: infData,
            borderColor: '#f97316',
            backgroundColor: 'rgba(249,115,22,0.05)',
            borderWidth: 2,
            pointRadius: 0,
            fill: true,
            tension: 0.4,
            borderDash: [3, 3],
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: textColor, font: { size: 12 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label}: ₹${ctx.raw}L`
            }
          }
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 10 }, maxTicksLimit: 12 }
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 11 }, callback: v => `₹${v}L` }
          }
        }
      }
    });
  }

  // ─── Init ──────────────────────────────────────────────────────────
  function init() {
    const form = document.getElementById('riskForm');
    if (!form) return;

    // Load saved data
    const saved = Utils.loadSession('dashboardData');
    if (saved) {
      const ageEl = document.getElementById('riskAge');
      const retireEl = document.getElementById('riskRetireAge');
      const contribEl = document.getElementById('riskContrib');
      const retEl = document.getElementById('riskReturn');

      if (ageEl && saved.age) ageEl.value = saved.age;
      if (retireEl && saved.retireAge) retireEl.value = saved.retireAge;
      if (contribEl && saved.monthlyContrib) contribEl.value = saved.monthlyContrib;
      if (retEl && saved.annualReturn) retEl.value = saved.annualReturn;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runScenarios();
    });

    // Special scenario buttons
    document.getElementById('btn2008')?.addEventListener('click', () => {
      if (!currentScenarios) {
        if (window.showToast) window.showToast('Please run simulation first');
        return;
      }
      // Already calculated, just scroll to it
      document.getElementById('specialScenarios')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('btnInflationSpike')?.addEventListener('click', () => {
      if (!currentScenarios) {
        if (window.showToast) window.showToast('Please run simulation first');
        return;
      }
      document.getElementById('specialScenarios')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
