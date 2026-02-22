/**
 * NPS Saathi - Insights JS
 * AI-generated personalized recommendations based on session data
 */

(function () {
  'use strict';

  // ─── Insight Templates ─────────────────────────────────────────────
  function generateInsights(data) {
    const { score, age, retireAge, monthlyContrib, corpus, monthlyPension, annualReturn, years } = data;
    const insights = [];

    // Insight 1: Score-based primary recommendation
    if (score < 40) {
      insights.push({
        icon: '🚨',
        type: 'danger',
        title: 'Critical: Retirement Gap Detected',
        body: `Your retirement health score of ${score}/100 indicates a significant gap. At your current contribution of ${Utils.formatCurrency(monthlyContrib)}/month, your projected corpus is only ${Utils.formatLargeNumber(corpus)}. You need to increase contributions urgently.`,
        action: 'Open Optimizer',
        actionHref: 'optimizer.html'
      });
    } else if (score < 70) {
      insights.push({
        icon: '⚡',
        type: 'warning',
        title: 'Moderate Progress — Room to Improve',
        body: `Your score of ${score}/100 shows you're on a reasonable path, but there's meaningful room to improve. Consider increasing monthly contributions by 15-20% to significantly boost your retirement readiness.`,
        action: 'Calculate Required Increase',
        actionHref: 'optimizer.html'
      });
    } else {
      insights.push({
        icon: '🎉',
        type: 'success',
        title: 'Strong Retirement Foundation!',
        body: `Excellent! Your score of ${score}/100 shows you're well-prepared for retirement. Your projected corpus of ${Utils.formatLargeNumber(corpus)} could provide a monthly pension of approximately ${Utils.formatCurrency(monthlyPension)}.`,
        action: 'View Growth Projection',
        actionHref: 'dashboard.html'
      });
    }

    // Insight 2: Age-based
    if (age < 30) {
      insights.push({
        icon: '⏰',
        type: 'info',
        title: 'Compound Interest Is Your Superpower',
        body: `At age ${age}, you have ${years} years until retirement. Starting early means your money has decades to compound. Even ₹1,000 extra per month today could add ₹${Utils.formatLargeNumber(Utils.calculateCorpus(1000, annualReturn, years))} to your corpus by retirement!`,
        action: 'See How Compounding Works',
        actionHref: 'dashboard.html'
      });
    } else if (age > 45) {
      insights.push({
        icon: '🏃',
        type: 'warning',
        title: 'Accelerate Your Contributions Now',
        body: `With ${years} years remaining, every rupee counts more now. Consider making lump-sum contributions using annual bonuses or tax refunds. The Tier-II NPS account allows unlimited flexible contributions.`,
        action: 'View Contribution Options',
        actionHref: 'optimizer.html'
      });
    } else {
      insights.push({
        icon: '📈',
        type: 'info',
        title: 'Mid-Career Optimization Window',
        body: `You're in your peak earning years. This is the best time to maximize NPS contributions and claim the full ₹2 lakh annual tax deduction. Consider increasing your equity allocation to capture higher long-term returns.`,
        action: 'Optimize Contributions',
        actionHref: 'optimizer.html'
      });
    }

    // Insight 3: Tax optimization
    const annualContrib = monthlyContrib * 12;
    if (annualContrib < 150000) {
      const gap = 150000 - annualContrib;
      insights.push({
        icon: '💰',
        type: 'info',
        title: `Tax Opportunity: Save ₹${Utils.formatCurrency(gap * 0.3)} More in Tax`,
        body: `You're not utilizing the full ₹1.5 lakh Section 80C limit. Increasing your annual NPS contribution by ₹${Utils.formatCurrency(gap)} would save you approximately ₹${Utils.formatCurrency(gap * 0.3)} in income tax (at 30% bracket) while boosting your retirement corpus.`,
        action: 'Maximize Tax Benefits',
        actionHref: 'chat.html'
      });
    } else {
      insights.push({
        icon: '🏆',
        type: 'success',
        title: 'Claim the Extra ₹50,000 NPS Deduction',
        body: `You're utilizing Section 80C well! Don't forget the additional ₹50,000 deduction available exclusively under Section 80CCD(1B) for NPS contributions. This is over and above the ₹1.5L limit — saving you ₹15,600 extra in tax annually.`,
        action: 'Learn About Tax Benefits',
        actionHref: 'chat.html'
      });
    }

    // Insight 4: Risk-based
    if (age < 40) {
      insights.push({
        icon: '📊',
        type: 'info',
        title: 'Consider Higher Equity Allocation',
        body: `For someone aged ${age}, allocating 75% to equity (Class E) under NPS Active Choice could potentially increase your corpus by 20-30% compared to a conservative allocation. Historical equity returns average 12-15% vs 8% for debt.`,
        action: 'Simulate Risk Scenarios',
        actionHref: 'risk.html'
      });
    } else {
      insights.push({
        icon: '🛡️',
        type: 'info',
        title: 'Shift to Conservative Allocation',
        body: `As you approach retirement at ${retireAge}, consider gradually shifting from equity to government securities (Class G). The NPS Auto-Choice lifecycle fund does this automatically — protecting your corpus from market volatility.`,
        action: 'Run Risk Simulation',
        actionHref: 'risk.html'
      });
    }

    // Insight 5: Pension gap warning
    if (monthlyPension < 30000) {
      const shortfall = 30000 - monthlyPension;
      insights.push({
        icon: '⚠️',
        type: 'warning',
        title: `Monthly Pension Shortfall: ${Utils.formatCurrency(shortfall)}/mo`,
        body: `Your projected monthly pension of ${Utils.formatCurrency(monthlyPension)} may not cover a comfortable retirement lifestyle. Consider supplementing with other instruments like mutual funds, PPF, or real estate to bridge the gap of ${Utils.formatCurrency(shortfall)}/month.`,
        action: 'Explore Improvement Plan',
        actionHref: 'optimizer.html'
      });
    }

    return insights.slice(0, 5);
  }

  // ─── 3-Step Plan (for weak scores) ────────────────────────────────
  function generateImprovementPlan(data) {
    const { score, monthlyContrib, years, annualReturn } = data;
    if (score >= 50) return null;

    const step1Contrib = Math.round(monthlyContrib * 1.25 / 500) * 500;
    const step2Contrib = Math.round(monthlyContrib * 1.5 / 500) * 500;
    const step3Contrib = Math.round(monthlyContrib * 2.0 / 500) * 500;

    const step1Corpus = Utils.calculateCorpus(step1Contrib, annualReturn, years);
    const step2Corpus = Utils.calculateCorpus(step2Contrib, annualReturn, years);
    const step3Corpus = Utils.calculateCorpus(step3Contrib, annualReturn, years);

    return [
      {
        step: 1,
        title: 'Immediate Action',
        desc: `Increase monthly contribution to ${Utils.formatCurrency(step1Contrib)} (25% increase). Projected corpus: ${Utils.formatLargeNumber(step1Corpus)}`,
        timeline: 'Within 1 month'
      },
      {
        step: 2,
        title: 'Medium-term Goal',
        desc: `Target ${Utils.formatCurrency(step2Contrib)}/month (50% increase). Maximize Section 80CCD(1B) deduction. Projected corpus: ${Utils.formatLargeNumber(step2Corpus)}`,
        timeline: 'Within 6 months'
      },
      {
        step: 3,
        title: 'Long-term Target',
        desc: `Reach ${Utils.formatCurrency(step3Contrib)}/month (100% increase). Request employer NPS matching. Projected corpus: ${Utils.formatLargeNumber(step3Corpus)}`,
        timeline: 'Within 2 years'
      }
    ];
  }

  // ─── Render Functions ──────────────────────────────────────────────
  function renderInsights(insights) {
    const container = document.getElementById('insightsContainer');
    if (!container) return;

    container.innerHTML = '';
    insights.forEach((insight, i) => {
      const card = document.createElement('div');
      card.className = 'insight-card observe-animate';
      card.style.animationDelay = (i * 0.1) + 's';

      const typeColors = {
        danger: '#ef4444',
        warning: '#f97316',
        success: '#22c55e',
        info: '#3b82f6'
      };

      card.style.borderLeft = `4px solid ${typeColors[insight.type] || '#3b82f6'}`;

      card.innerHTML = `
        <div class="insight-icon">${insight.icon}</div>
        <div class="insight-body">
          <div class="insight-title">${insight.title}</div>
          <p style="font-size:0.9rem;margin-bottom:0.75rem">${insight.body}</p>
          <a href="${insight.actionHref}" class="btn btn-sm btn-outline" style="font-size:0.8rem">
            ${insight.action} →
          </a>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function renderImprovementPlan(plan) {
    const container = document.getElementById('improvementPlan');
    if (!container || !plan) return;

    container.innerHTML = plan.map(item => `
      <div class="step-item" style="margin-bottom:1.5rem">
        <div class="step-number">${item.step}</div>
        <div class="step-content">
          <h4 style="margin-bottom:0.25rem">${item.title}</h4>
          <p style="margin-bottom:0.25rem;font-size:0.9rem">${item.desc}</p>
          <span class="badge badge-blue">${item.timeline}</span>
        </div>
      </div>
    `).join('');

    const planSection = document.getElementById('planSection');
    if (planSection) planSection.style.display = 'block';
  }

  function renderMicroMotivation(score) {
    const el = document.getElementById('microMotivation');
    if (!el) return;

    const messages = {
      high: [
        '🌟 You\'re in the top 20% of NPS subscribers your age!',
        '🎯 Keep it up! You\'re 3 years ahead of average retirement readiness.',
        '💪 Your discipline today is building your dream retirement!'
      ],
      medium: [
        '⚡ You\'re halfway there! A small push now makes a huge difference.',
        '📈 Every ₹500 extra per month adds ₹15L+ to your retirement corpus.',
        '🎯 You\'re on the right track — just need to accelerate slightly!'
      ],
      low: [
        '🌱 It\'s never too late to start improving. Even small steps matter!',
        '💡 Did you know? Starting today is 100× better than waiting 1 year.',
        '🔥 Your future self will thank you for every extra rupee you save now!'
      ]
    };

    const category = score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low';
    const msgs = messages[category];
    el.textContent = msgs[Math.floor(Math.random() * msgs.length)];
  }

  // ─── Main Load ─────────────────────────────────────────────────────
  function loadInsightsPage() {
    const container = document.getElementById('insightsContainer');
    if (!container) return;

    const data = Utils.loadSession('dashboardData');
    const userName = Utils.loadSession('userName', '');

    // Personalized greeting
    const greetingEl = document.getElementById('insightGreeting');
    if (greetingEl && userName) {
      greetingEl.textContent = `Here are your personalized insights, ${userName}!`;
    }

    if (!data) {
      // No session data
      container.innerHTML = `
        <div class="card text-center" style="padding:3rem;grid-column:1/-1">
          <div style="font-size:3rem;margin-bottom:1rem">📊</div>
          <h3>No Data Yet</h3>
          <p>Visit the Dashboard first to calculate your retirement health score, then come back here for personalized insights.</p>
          <a href="dashboard.html" class="btn btn-primary" style="margin-top:1rem">Go to Dashboard →</a>
        </div>
      `;
      return;
    }

    // Display score summary
    const scoreEl = document.getElementById('insightScore');
    const scoreStatusEl = document.getElementById('insightScoreStatus');
    if (scoreEl) {
      scoreEl.textContent = data.score;
      scoreEl.style.color = Utils.getScoreColor(data.score);
    }
    if (scoreStatusEl) {
      scoreStatusEl.textContent = Utils.getScoreStatus(data.score);
      scoreStatusEl.style.color = Utils.getScoreColor(data.score);
    }

    const corpusEl = document.getElementById('insightCorpus');
    if (corpusEl) corpusEl.textContent = Utils.formatLargeNumber(data.corpus);

    const pensionEl = document.getElementById('insightPension');
    if (pensionEl) pensionEl.textContent = Utils.formatCurrency(data.monthlyPension) + '/mo';

    // Shortfall warning
    if (data.score < 70) {
      const shortfallEl = document.getElementById('shortfallWarning');
      if (shortfallEl) {
        const shortfallPct = Math.round(100 - data.score);
        shortfallEl.textContent = `⚠️ Your retirement corpus may be ${shortfallPct}% short of the recommended amount.`;
        shortfallEl.style.display = 'block';
      }
    }

    // Generate and render insights
    const insights = generateInsights(data);
    renderInsights(insights);

    // Improvement plan
    const plan = generateImprovementPlan(data);
    renderImprovementPlan(plan);

    // Micro-motivation
    renderMicroMotivation(data.score);

    // Risk alerts
    renderRiskAlerts(data);
  }

  function renderRiskAlerts(data) {
    const container = document.getElementById('riskAlerts');
    if (!container) return;

    const alerts = [];

    if (data.age > 50 && data.score < 70) {
      alerts.push({ type: 'danger', msg: `⏰ Less than ${data.retireAge - data.age} years to retirement — urgent action needed!` });
    }

    if (data.monthlyContrib < 5000) {
      alerts.push({ type: 'warning', msg: '💡 Your contribution is below the recommended minimum of ₹5,000/month.' });
    }

    if (data.annualReturn > 15) {
      alerts.push({ type: 'info', msg: '📊 Returns above 15% are optimistic — consider stress-testing with 10% return for safety.' });
    }

    if (alerts.length === 0) {
      alerts.push({ type: 'success', msg: '✅ No critical risk alerts at this time. Keep up the good work!' });
    }

    container.innerHTML = alerts.map(a => `
      <div class="alert alert-${a.type}">
        <span class="alert-icon">${a.type === 'danger' ? '🚨' : a.type === 'warning' ? '⚠️' : a.type === 'success' ? '✅' : 'ℹ️'}</span>
        <span>${a.msg}</span>
      </div>
    `).join('');
  }

  // ─── Init ──────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadInsightsPage);
  } else {
    loadInsightsPage();
  }
})();
