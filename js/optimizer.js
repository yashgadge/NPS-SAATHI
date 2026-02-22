/**
 * NPS Saathi - Contribution Optimizer JS
 */

(function () {
  'use strict';

  let optimizerChart = null;

  // ─── Calculate ─────────────────────────────────────────────────────
  function calculate() {
    const targetPension = parseFloat(document.getElementById('targetPension')?.value || 50000);
    const currentAge = parseInt(document.getElementById('optAge')?.value || 30);
    const retirementAge = parseInt(document.getElementById('optRetireAge')?.value || 60);
    const currentContrib = parseFloat(document.getElementById('currentContrib')?.value || 10000);
    const annualReturn = parseFloat(document.getElementById('optReturn')?.value || 10);

    if (!targetPension || targetPension < 1000) {
      if (window.showToast) window.showToast('Please enter a valid target pension amount');
      return;
    }

    const years = Math.max(1, retirementAge - currentAge);

    // Target corpus = targetPension * 12 / 0.04 (4% withdrawal rate)
    const targetCorpus = (targetPension * 12) / 0.04;

    // Required monthly contribution
    const requiredContrib = Utils.reverseCalculateContrib(targetCorpus, annualReturn, years);

    // Current projected corpus
    const currentCorpus = Utils.calculateCorpus(currentContrib, annualReturn, years);

    // Gap calculations
    const gap = Math.max(0, requiredContrib - currentContrib);
    const gapPct = currentContrib > 0 ? ((gap / requiredContrib) * 100) : 100;

    // Current pension potential
    const currentPension = Utils.calculateMonthlyPension(currentCorpus);

    // Update DOM
    updateResults({
      targetCorpus, requiredContrib, currentContrib, gap, gapPct,
      targetPension, currentPension, currentCorpus, years, annualReturn
    });

    buildChart({ requiredContrib, currentContrib, targetCorpus, currentCorpus, years, annualReturn });
    buildIncrementalTable({ currentContrib, requiredContrib, annualReturn, years });

    // Show results
    const results = document.getElementById('optimizerResults');
    if (results) {
      results.style.display = 'block';
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Save to session
    Utils.saveSession('optimizerData', { targetPension, currentAge, retirementAge, currentContrib, annualReturn, requiredContrib, targetCorpus });
  }

  function updateResults(data) {
    const { targetCorpus, requiredContrib, currentContrib, gap, gapPct, targetPension, currentPension, years } = data;

    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

    setEl('requiredContrib', Utils.formatCurrency(requiredContrib) + '/mo');
    setEl('targetCorpus', Utils.formatLargeNumber(targetCorpus));
    setEl('currentProjectedCorpus', Utils.formatLargeNumber(data.currentCorpus));
    setEl('currentProjectedPension', Utils.formatCurrency(currentPension) + '/mo');
    setEl('gapAmount', gap > 0 ? Utils.formatCurrency(gap) + '/mo' : '₹0 (On track! ✅)');
    setEl('gapPercent', gap > 0 ? gapPct.toFixed(1) + '%' : '0%');
    setEl('optYears', years + ' years');

    const gapMsg = document.getElementById('gapMessage');
    if (gapMsg) {
      if (gap <= 0) {
        gapMsg.className = 'alert alert-success';
        gapMsg.innerHTML = `<span class="alert-icon">✅</span> <strong>Great news!</strong> Your current contribution of ${Utils.formatCurrency(currentContrib)}/mo exceeds the required amount! You're on track for your target pension.`;
      } else {
        gapMsg.className = 'alert alert-warning';
        gapMsg.innerHTML = `<span class="alert-icon">⚡</span> <strong>Action needed:</strong> Increase your monthly contribution by <strong>${Utils.formatCurrency(gap)}</strong> to reach your target pension of ${Utils.formatCurrency(targetPension)}/month at retirement.`;
      }
    }

    // Progress bar
    const progressFill = document.getElementById('progressFill');
    const progressLabel = document.getElementById('progressLabel');
    if (progressFill) {
      const pct = Math.min(100, (currentContrib / requiredContrib) * 100);
      progressFill.style.width = pct + '%';
      if (progressLabel) progressLabel.textContent = pct.toFixed(0) + '% funded';
    }
  }

  function buildChart(data) {
    const ctx = document.getElementById('optimizerChart');
    if (!ctx || typeof Chart === 'undefined') return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#94a3b8' : '#64748b';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';

    if (optimizerChart) optimizerChart.destroy();

    // Build year-by-year for current vs required
    const currentGrowth = Utils.buildGrowthData(data.currentContrib, data.annualReturn, data.years);
    const requiredGrowth = Utils.buildGrowthData(data.requiredContrib, data.annualReturn, data.years);
    const labels = currentGrowth.map(d => `Y${d.year}`);

    optimizerChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Current Plan (₹L)',
            data: currentGrowth.map(d => Math.round(d.corpus / 100000)),
            backgroundColor: 'rgba(59, 130, 246, 0.7)',
            borderColor: '#3b82f6',
            borderWidth: 1,
            borderRadius: 4,
          },
          {
            label: 'Required Plan (₹L)',
            data: requiredGrowth.map(d => Math.round(d.corpus / 100000)),
            backgroundColor: 'rgba(13, 148, 136, 0.7)',
            borderColor: '#0d9488',
            borderWidth: 1,
            borderRadius: 4,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: textColor, font: { size: 12 } }
          },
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

  function buildIncrementalTable(data) {
    const tbody = document.getElementById('incrementalTable');
    if (!tbody) return;

    const { currentContrib, requiredContrib, annualReturn, years } = data;
    const step = Math.max(500, Math.round((requiredContrib - currentContrib) / 5 / 500) * 500);

    tbody.innerHTML = '';

    for (let i = 0; i <= 5; i++) {
      const contrib = currentContrib + step * i;
      const corpus = Utils.calculateCorpus(contrib, annualReturn, years);
      const pension = Utils.calculateMonthlyPension(corpus);
      const pct = Math.min(100, Math.round((contrib / requiredContrib) * 100));

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${i === 0 ? 'Now' : `+${i} yr${i > 1 ? 's' : ''}`}</td>
        <td><strong>${Utils.formatCurrency(contrib)}/mo</strong></td>
        <td>${Utils.formatLargeNumber(corpus)}</td>
        <td>${Utils.formatCurrency(pension)}/mo</td>
        <td>
          <div style="display:flex;align-items:center;gap:0.5rem">
            <div class="progress-bar-container" style="flex:1">
              <div class="progress-bar-fill" style="width:${pct}%;background:${pct >= 100 ? '#22c55e' : pct >= 60 ? '#f97316' : '#ef4444'}"></div>
            </div>
            <span style="font-size:0.8rem;font-weight:700;color:${pct >= 100 ? '#22c55e' : pct >= 60 ? '#f97316' : '#ef4444'}">${pct}%</span>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    }
  }

  // ─── Init ──────────────────────────────────────────────────────────
  function init() {
    const form = document.getElementById('optimizerForm');
    if (!form) return;

    // Load saved data
    const saved = Utils.loadSession('optimizerData');
    if (saved) {
      ['targetPension', 'optAge', 'optRetireAge', 'currentContrib', 'optReturn'].forEach(id => {
        const el = document.getElementById(id);
        const key = id.replace('opt', '').replace(/([A-Z])/g, k => k.toLowerCase());
        if (el && saved[key.charAt(0).toLowerCase() + key.slice(1)]) {
          el.value = saved[key.charAt(0).toLowerCase() + key.slice(1)];
        }
      });
      // More reliable approach
      if (saved.targetPension && document.getElementById('targetPension'))
        document.getElementById('targetPension').value = saved.targetPension;
      if (saved.currentAge && document.getElementById('optAge'))
        document.getElementById('optAge').value = saved.currentAge;
      if (saved.retirementAge && document.getElementById('optRetireAge'))
        document.getElementById('optRetireAge').value = saved.retirementAge;
      if (saved.currentContrib && document.getElementById('currentContrib'))
        document.getElementById('currentContrib').value = saved.currentContrib;
      if (saved.annualReturn && document.getElementById('optReturn'))
        document.getElementById('optReturn').value = saved.annualReturn;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      calculate();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
