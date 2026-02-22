/**
 * NPS Saathi - Dashboard JS
 * Health score, gauge chart, corpus growth chart
 */

(function () {
  'use strict';

  let corpusChart = null;

  // ─── DOM Elements ──────────────────────────────────────────────────
  const form = document.getElementById('dashboardForm');
  const ageSlider = document.getElementById('currentAge');
  const retireSlider = document.getElementById('retirementAge');
  const ageDisplay = document.getElementById('ageDisplay');
  const retireDisplay = document.getElementById('retireDisplay');
  const nameInput = document.getElementById('dashboardName');
  const returnInput = document.getElementById('expectedReturn');

  // Result elements
  const gaugeValue = document.getElementById('gaugeValue');
  const gaugeFill = document.getElementById('gaugeFill');
  const gaugeStatus = document.getElementById('gaugeStatus');
  const corpusEl = document.getElementById('projectedCorpus');
  const pensionEl = document.getElementById('monthlyPension');
  const healthLabelEl = document.getElementById('healthLabel');
  const adviceEl = document.getElementById('adviceText');
  const resultsSection = document.getElementById('resultsSection');

  // ─── Update Gauge ──────────────────────────────────────────────────
  function updateGauge(score) {
    if (!gaugeFill || !gaugeValue) return;

    const color = Utils.getScoreColor(score);
    const rotation = (score / 100) * 180 - 180; // -180 to 0 degrees

    gaugeFill.style.transform = `rotate(${rotation}deg)`;
    gaugeFill.style.borderColor = color;

    if (gaugeValue) {
      Utils.animateNumber(gaugeValue, score, 800);
      gaugeValue.style.color = color;
    }

    if (gaugeStatus) {
      const status = Utils.getScoreStatus(score);
      gaugeStatus.textContent = status;
      gaugeStatus.className = 'gauge-status';
      if (score >= 71) gaugeStatus.classList.add('strong');
      else if (score >= 41) gaugeStatus.classList.add('moderate');
      else gaugeStatus.classList.add('weak');
    }

    if (healthLabelEl) {
      healthLabelEl.textContent = Utils.getScoreStatus(score);
      healthLabelEl.style.color = color;
    }
  }

  // ─── Build Corpus Chart ────────────────────────────────────────────
  function buildCorpusChart(monthlyContrib, annualReturn, years) {
    const ctx = document.getElementById('corpusChart');
    if (!ctx) return;

    const data = Utils.buildGrowthData(monthlyContrib, annualReturn, years);
    const labels = data.map(d => `Year ${d.year}`);
    const values = data.map(d => Math.round(d.corpus / 100000)); // in Lakhs

    if (corpusChart) {
      corpusChart.destroy();
    }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
    const textColor = isDark ? '#94a3b8' : '#64748b';

    corpusChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Corpus (₹ Lakhs)',
          data: values,
          borderColor: '#0d9488',
          backgroundColor: 'rgba(13, 148, 136, 0.08)',
          borderWidth: 2.5,
          pointRadius: years > 20 ? 0 : 4,
          pointHoverRadius: 6,
          pointBackgroundColor: '#0d9488',
          fill: true,
          tension: 0.4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ₹${ctx.raw.toFixed(1)}L (₹${(ctx.raw * 100000 / 10000000).toFixed(2)} Cr)`
            }
          }
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: { color: textColor, maxTicksLimit: 10, font: { size: 11 } }
          },
          y: {
            grid: { color: gridColor },
            ticks: {
              color: textColor,
              font: { size: 11 },
              callback: v => `₹${v}L`
            }
          }
        }
      }
    });
  }

  // ─── Generate Advice ───────────────────────────────────────────────
  function generateAdvice(score, age, monthlyContrib, years) {
    if (score >= 71) {
      return `🎉 Excellent! You're on a strong path to retirement. Your projected corpus reflects disciplined saving habits. Consider increasing contributions by 5% annually to further strengthen your position.`;
    } else if (score >= 41) {
      const gap = Math.round(monthlyContrib * 0.3);
      return `⚡ You're making progress! Increasing your monthly contribution by ₹${Utils.formatCurrency(gap)} could significantly boost your retirement readiness. Also consider maximizing the ₹50,000 additional NPS tax deduction under 80CCD(1B).`;
    } else {
      const needed = Math.round(monthlyContrib * 0.6);
      return `⚠️ Your retirement corpus needs attention. Try to increase monthly contributions by ₹${Utils.formatCurrency(needed)} and avoid early withdrawals. Starting a step-up SIP (increasing by 10% each year) can dramatically improve your retirement outlook.`;
    }
  }

  // ─── Calculate & Display ───────────────────────────────────────────
  function calculate() {
    const age = parseInt(ageSlider ? ageSlider.value : 30);
    const retireAge = parseInt(retireSlider ? retireSlider.value : 60);
    const monthlyContrib = parseFloat(document.getElementById('monthlyContrib')?.value || 10000);
    const annualReturn = parseFloat(returnInput?.value || 10);

    if (!monthlyContrib || monthlyContrib < 500) {
      showToastMsg('Please enter a valid monthly contribution (min ₹500)');
      return;
    }

    const years = Math.max(1, retireAge - age);
    const corpus = Utils.calculateCorpus(monthlyContrib, annualReturn, years);
    const monthlyPension = Utils.calculateMonthlyPension(corpus);
    const score = Utils.calculateHealthScore(corpus, age, retireAge);

    // Save name
    const name = nameInput?.value?.trim();
    if (name) Utils.saveSession('userName', name);

    // Save session data for insights page
    Utils.saveSession('dashboardData', { age, retireAge, monthlyContrib, annualReturn, corpus, monthlyPension, score, years });

    // Show results
    if (resultsSection) {
      resultsSection.style.display = 'block';
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Animate values
    if (corpusEl) {
      Utils.animateNumber(corpusEl, corpus, 1000, (v) => Utils.formatLargeNumber(v));
    }

    if (pensionEl) {
      Utils.animateNumber(pensionEl, monthlyPension, 1000, (v) => Utils.formatCurrency(v) + '/mo');
    }

    updateGauge(score);

    if (adviceEl) {
      adviceEl.textContent = generateAdvice(score, age, monthlyContrib, years);
    }

    // Build chart
    setTimeout(() => buildCorpusChart(monthlyContrib, annualReturn, years), 100);

    // Update other stats
    const yearsEl = document.getElementById('yearsToRetire');
    if (yearsEl) yearsEl.textContent = years + ' years';

    const totalInvestedEl = document.getElementById('totalInvested');
    if (totalInvestedEl) {
      const totalInvested = monthlyContrib * 12 * years;
      totalInvestedEl.textContent = Utils.formatLargeNumber(totalInvested);
    }

    const wealthGainEl = document.getElementById('wealthGain');
    if (wealthGainEl) {
      const totalInvested = monthlyContrib * 12 * years;
      const gain = corpus - totalInvested;
      wealthGainEl.textContent = Utils.formatLargeNumber(gain);
    }
  }

  function showToastMsg(msg) {
    if (window.showToast) window.showToast(msg);
  }

  // ─── Slider Updates ────────────────────────────────────────────────
  function initSliders() {
    if (ageSlider && ageDisplay) {
      ageSlider.addEventListener('input', () => {
        ageDisplay.textContent = ageSlider.value;
        // Ensure retirement age is always > current age
        if (retireSlider && parseInt(retireSlider.value) <= parseInt(ageSlider.value)) {
          retireSlider.value = Math.min(75, parseInt(ageSlider.value) + 5);
          if (retireDisplay) retireDisplay.textContent = retireSlider.value;
        }
      });
    }

    if (retireSlider && retireDisplay) {
      retireSlider.addEventListener('input', () => {
        retireDisplay.textContent = retireSlider.value;
      });
    }
  }

  // ─── Load Saved Session ────────────────────────────────────────────
  function loadSavedSession() {
    const saved = Utils.loadSession('dashboardData');
    const savedName = Utils.loadSession('userName', '');

    if (savedName && nameInput) nameInput.value = savedName;

    if (saved) {
      if (ageSlider) { ageSlider.value = saved.age; if (ageDisplay) ageDisplay.textContent = saved.age; }
      if (retireSlider) { retireSlider.value = saved.retireAge; if (retireDisplay) retireDisplay.textContent = saved.retireAge; }
      const mc = document.getElementById('monthlyContrib');
      if (mc && saved.monthlyContrib) mc.value = saved.monthlyContrib;
      if (returnInput && saved.annualReturn) returnInput.value = saved.annualReturn;
    }
  }

  // ─── Init ──────────────────────────────────────────────────────────
  function init() {
    if (!document.getElementById('dashboardForm') && !document.getElementById('corpusChart')) return;

    initSliders();
    loadSavedSession();

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        calculate();
      });
    }

    // Auto-calculate on slider change
    [ageSlider, retireSlider].forEach(el => {
      if (el) el.addEventListener('change', () => {
        if (document.getElementById('monthlyContrib')?.value) calculate();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
