/**
 * NPS Saathi - Utility Functions
 * Financial calculations, formatting, localStorage helpers
 */

const Utils = {
  /**
   * Calculate future corpus using compound interest (SIP formula)
   * @param {number} monthlyContrib - Monthly contribution in ₹
   * @param {number} annualReturn - Annual return percentage (e.g. 10 for 10%)
   * @param {number} years - Number of years
   * @returns {number} Future corpus value
   */
  calculateCorpus(monthlyContrib, annualReturn, years) {
    if (!monthlyContrib || !annualReturn || !years || years <= 0) return 0;
    const r = annualReturn / 100 / 12; // monthly rate
    const n = years * 12; // total months
    if (r === 0) return monthlyContrib * n;
    // FV of SIP: P * [((1+r)^n - 1) / r] * (1+r)
    return monthlyContrib * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
  },

  /**
   * Reverse calculate required monthly contribution for a target corpus
   * @param {number} targetCorpus - Target corpus in ₹
   * @param {number} annualReturn - Annual return percentage
   * @param {number} years - Number of years
   * @returns {number} Required monthly contribution
   */
  reverseCalculateContrib(targetCorpus, annualReturn, years) {
    if (!targetCorpus || !annualReturn || !years || years <= 0) return 0;
    const r = annualReturn / 100 / 12;
    const n = years * 12;
    if (r === 0) return targetCorpus / n;
    return targetCorpus / ((((Math.pow(1 + r, n) - 1) / r) * (1 + r)));
  },

  /**
   * Calculate retirement health score 0-100
   * @param {number} projectedCorpus - Projected corpus at retirement
   * @param {number} age - Current age
   * @param {number} retirementAge - Planned retirement age
   * @returns {number} Health score 0-100
   */
  calculateHealthScore(projectedCorpus, age, retirementAge) {
    const yearsToRetire = retirementAge - age;
    if (yearsToRetire <= 0) return 0;
    // Target: 25x annual expenses. Assume ₹50,000/month expense = ₹6L/yr
    const annualExpense = 600000;
    const targetCorpus = annualExpense * 25 * (yearsToRetire / 30);
    const clampedTarget = Math.max(targetCorpus, 2000000);
    const ratio = projectedCorpus / clampedTarget;
    const score = Math.min(100, Math.round(ratio * 80));
    return Math.max(0, score);
  },

  /**
   * Format number in Indian currency format (₹X,XX,XXX)
   * @param {number} amount
   * @returns {string}
   */
  formatCurrency(amount) {
    if (isNaN(amount) || amount === null) return '₹0';
    const num = Math.round(amount);
    const numStr = num.toString();
    if (numStr.length <= 3) return '₹' + numStr;
    let result = numStr.slice(-3);
    let remaining = numStr.slice(0, -3);
    while (remaining.length > 2) {
      result = remaining.slice(-2) + ',' + result;
      remaining = remaining.slice(0, -2);
    }
    if (remaining.length > 0) result = remaining + ',' + result;
    return '₹' + result;
  },

  /**
   * Format large numbers with Indian abbreviations
   * @param {number} amount
   * @returns {string}
   */
  formatLargeNumber(amount) {
    if (isNaN(amount)) return '₹0';
    if (amount >= 10000000) {
      return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
    } else if (amount >= 100000) {
      return '₹' + (amount / 100000).toFixed(2) + ' L';
    } else if (amount >= 1000) {
      return '₹' + (amount / 1000).toFixed(1) + 'K';
    }
    return '₹' + Math.round(amount).toLocaleString('en-IN');
  },

  /**
   * Save data to localStorage
   * @param {string} key
   * @param {*} value
   */
  saveSession(key, value) {
    try {
      localStorage.setItem('nps_' + key, JSON.stringify(value));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
  },

  /**
   * Load data from localStorage
   * @param {string} key
   * @param {*} defaultValue
   * @returns {*}
   */
  loadSession(key, defaultValue = null) {
    try {
      const item = localStorage.getItem('nps_' + key);
      return item !== null ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn('Could not load from localStorage:', e);
      return defaultValue;
    }
  },

  /**
   * Remove a session key
   * @param {string} key
   */
  removeSession(key) {
    try {
      localStorage.removeItem('nps_' + key);
    } catch (e) {}
  },

  /**
   * Clear all NPS session data
   */
  clearAllSession() {
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith('nps_'));
      keys.forEach(k => localStorage.removeItem(k));
    } catch (e) {}
  },

  /**
   * Build corpus growth year-by-year array for charting
   * @param {number} monthlyContrib
   * @param {number} annualReturn
   * @param {number} years
   * @returns {Array<{year, corpus}>}
   */
  buildGrowthData(monthlyContrib, annualReturn, years) {
    const data = [];
    for (let y = 1; y <= years; y++) {
      data.push({
        year: y,
        corpus: this.calculateCorpus(monthlyContrib, annualReturn, y)
      });
    }
    return data;
  },

  /**
   * Calculate monthly pension from corpus using 4% safe withdrawal rate
   * @param {number} corpus
   * @returns {number} Monthly pension
   */
  calculateMonthlyPension(corpus) {
    return (corpus * 0.04) / 12;
  },

  /**
   * Get health score status label
   * @param {number} score
   * @returns {string}
   */
  getScoreStatus(score) {
    if (score >= 71) return 'Strong 💪';
    if (score >= 41) return 'Moderate ⚡';
    return 'Weak ⚠️';
  },

  /**
   * Get health score color
   * @param {number} score
   * @returns {string} CSS color
   */
  getScoreColor(score) {
    if (score >= 71) return '#22c55e';
    if (score >= 41) return '#f97316';
    return '#ef4444';
  },

  /**
   * Animate a number from 0 to target value
   * @param {HTMLElement} el - Element to update
   * @param {number} target - Target number
   * @param {number} duration - Duration in ms
   * @param {Function} formatter - Optional formatter function
   */
  animateNumber(el, target, duration = 800, formatter = null) {
    if (!el) return;
    const start = 0;
    const startTime = performance.now();
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(start + (target - start) * eased);
      el.textContent = formatter ? formatter(current) : current.toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  },

  /**
   * Debounce function
   */
  debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  },

  /**
   * Get current timestamp as readable string
   */
  getTimestamp() {
    const now = new Date();
    return now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  },

  /**
   * Validate age input
   */
  validateAge(age) {
    return age >= 18 && age <= 70;
  },

  /**
   * Validate contribution input
   */
  validateContribution(amount) {
    return amount >= 500 && amount <= 10000000;
  }
};

// Make globally available
window.Utils = Utils;
