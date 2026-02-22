/**
 * NPS Saathi - Chat Assistant JS
 * Keyword-based NLP simulation with full response map
 */

(function () {
  'use strict';

  // ─── Response Map ──────────────────────────────────────────────────
  const responseMap = [
    {
      id: 'greetings',
      keywords: ['hello', 'hi', 'hey', 'namaste', 'namaskar', 'good morning', 'good evening', 'good afternoon'],
      response: `🙏 **Namaste! Welcome to NPS Saathi!**

I'm your AI-powered National Pension System assistant. I can help you with:

• 📊 **Understanding NPS** — What it is and how it works
• 💰 **Contribution planning** — How much you should save
• 📈 **Pension calculation** — Estimating your retirement income
• 🛡️ **Risk management** — What happens during market downturns
• 💡 **Improving your retirement score**

What would you like to know today? You can type your question or click a suggested topic below.`,
      followUps: ['What is NPS?', 'How much should I contribute?', 'Calculate my pension'],
    },
    {
      id: 'nps_basics',
      keywords: ['what is nps', 'national pension', 'nps scheme', 'about nps', 'explain nps', 'tell me about nps', 'nps kya hai'],
      response: `🏛️ **What is NPS (National Pension System)?**

NPS is a **government-regulated, voluntary pension savings scheme** regulated by PFRDA (Pension Fund Regulatory and Development Authority of India).

**Key Features:**
• 📅 Open to citizens aged **18–70 years**
• 💼 Two account types: **Tier-I** (mandatory, tax benefits) and **Tier-II** (voluntary, flexible)
• 📊 Investments in **Equity (E), Corporate Bonds (C), Government Securities (G), and Alternatives (A)**
• 🔒 Minimum annual contribution: **₹1,000 for Tier-I**
• 🎯 Exit at **60 years** — 60% corpus tax-free, 40% used for annuity

**Tax Benefits:**
• Deduction up to **₹1.5 lakh** under Section 80C
• Additional **₹50,000** deduction under Section 80CCD(1B)
• Total possible deduction: **₹2 lakh per year**

NPS is one of India's most cost-effective long-term retirement savings instruments, with fund management charges as low as **0.01%**.`,
      followUps: ['How much should I contribute?', 'What are NPS fund types?', 'How is pension calculated?'],
    },
    {
      id: 'contribution',
      keywords: ['contribute', 'contribution', 'how much', 'monthly', 'invest', 'save', 'amount', 'deposit', 'kitna'],
      response: `💰 **How Much Should You Contribute to NPS?**

The right contribution depends on your **age, income, and retirement goals**. Here's a quick guide:

**Rule of Thumb:**
> Save at least **15–20% of your monthly income** for retirement.

**Age-based Recommendations:**
| Age Group | Monthly Contribution | Estimated Corpus at 60 |
|-----------|---------------------|------------------------|
| 25–30 | ₹5,000–10,000 | ₹1.5–3 Crore |
| 31–40 | ₹10,000–20,000 | ₹80L–2 Crore |
| 41–50 | ₹20,000–35,000 | ₹50L–1.2 Crore |
| 51–60 | ₹35,000–50,000 | ₹20L–50L |

**Quick Formula:**
> Monthly Contribution = **(Target Corpus × 12 × 0.04)** / **(1 + Rate)^Years**

💡 **Pro tip:** Use our **Contribution Optimizer** to get a personalized calculation based on your exact retirement goals!`,
      followUps: ['Open Contribution Optimizer', 'How is corpus calculated?', 'What return should I expect?'],
    },
    {
      id: 'calculation',
      keywords: ['calculat', 'pension calculat', 'how is pension', 'formula', 'estimate', 'project', 'forecast', 'corpus'],
      response: `📊 **How is Your NPS Pension Calculated?**

NPS uses **compound interest (SIP formula)** to calculate your retirement corpus:

**Corpus Formula:**
\`\`\`
Corpus = P × [((1+r)^n - 1) / r] × (1+r)
\`\`\`
Where: P = monthly contribution, r = monthly rate, n = total months

**Example Calculation:**
• Age: 30, Monthly Contribution: ₹10,000
• Expected Return: 10% p.a., Retirement Age: 60
• **Estimated Corpus: ₹2.27 Crore** 🎉

**Monthly Pension Estimation:**
Using the **4% Safe Withdrawal Rate**:
\`\`\`
Monthly Pension = (Corpus × 4%) / 12
\`\`\`
For ₹2.27 Cr corpus → **₹75,600/month** 💰

**NPS Annuity Rules:**
• At retirement, **40% of corpus** must be used to purchase an annuity
• Remaining **60% can be withdrawn tax-free**
• Annuity rate is typically **5–7% per annum**

📊 Visit our **Dashboard** for interactive calculations!`,
      followUps: ['What is compound interest?', 'How do I improve my corpus?', 'What is annuity?'],
    },
    {
      id: 'market_crash',
      keywords: ['crash', 'market', 'downturn', 'risk', 'fall', 'drop', 'volatile', 'loss', 'recession', 'bear', 'crisis'],
      response: `⚠️ **What Happens During a Market Crash?**

Market downturns are **normal and temporary**. Here's how NPS handles them:

**NPS Risk Management:**
• NPS offers a **lifecycle fund** that automatically reduces equity exposure as you age
• At age 50+, equity exposure caps at **50%** by default
• Government securities provide **stability during crashes**

**Historical Performance:**
• 2008 Global Crisis: Markets fell ~50%, but recovered fully by 2010
• 2020 COVID crash: Markets fell ~40%, recovered within 8 months
• 🔑 **Long-term investors recovered all losses + gains**

**Your Protection Strategy:**
1. **Don't panic sell** — Stay invested during downturns
2. **Auto Choice** in NPS gradually reduces risk near retirement
3. **Diversification** across E, C, G funds reduces volatility

**Simulated Impact:**
If markets fall 30% in year 1:
• Your corpus may temporarily reduce by **15–20%**
• But over 10+ years, expected corpus still grows positively

💡 Try our **Risk Simulation tool** to see exact impact scenarios!`,
      followUps: ['Open Risk Simulator', 'What is lifecycle fund?', 'Should I continue investing?'],
    },
    {
      id: 'retirement',
      keywords: ['retire', 'retirement age', 'exit', 'when to retire', 'at 60', 'withdraw at', 'superannuation'],
      response: `🎯 **NPS Retirement & Exit Rules**

**Normal Exit at Age 60:**
• Can withdraw **60% of corpus as lump sum** (tax-free!)
• Remaining **40% must be converted to annuity** for monthly pension
• You can defer withdrawal until age **75**

**Early Withdrawal (Before 60):**
• Allowed after **3 years** of NPS subscription
• Only **20% can be withdrawn** as lump sum
• Remaining **80% must go into annuity** (less favorable)
• Partial withdrawal allowed for: medical, education, home purchase

**At Age 60 — Your Options:**
1. **Full exit**: 60% lump sum + 40% annuity (mandatory if corpus > ₹5L)
2. **Defer**: Continue contributing till 75
3. **Partial exit**: Withdraw in tranches

**Annuity Options:**
• 🔄 Life annuity (you only)
• 👫 Joint life annuity (you + spouse)
• 🔁 Return of purchase price

🌟 **Best strategy:** Retire later for larger corpus. Every 5 extra years can double your pension!`,
      followUps: ['How to calculate retirement corpus?', 'What is annuity rate?', 'Tax on NPS withdrawal'],
    },
    {
      id: 'health_score',
      keywords: ['score', 'health', 'improve', 'retirement score', 'how am i doing', 'on track', 'status', 'progress'],
      response: `📊 **Your Retirement Health Score**

The Retirement Health Score is a **0–100 metric** that shows how well-prepared you are for retirement.

**Score Categories:**
| Score | Status | What it Means |
|-------|--------|---------------|
| 71–100 | 💚 Strong | On track for comfortable retirement |
| 41–70 | 🟡 Moderate | Good start, room to improve |
| 0–40 | 🔴 Weak | Need to increase contributions urgently |

**How Score is Calculated:**
```
Score = (Projected Corpus / Target Corpus) × 80
```
Target = 25× annual expenses, adjusted for years to retirement

**To Improve Your Score:**
1. **Increase monthly contribution** by even ₹500–1,000
2. **Start early** — 10 extra years = 3× the corpus
3. **Choose higher equity** exposure (for younger investors)
4. **Maximize tax benefits** — Save ₹2L in tax each year

💡 Go to **Dashboard** to calculate your real health score!`,
      followUps: ['Open Dashboard', 'How to increase my score?', 'What is target corpus?'],
    },
    {
      id: 'tax',
      keywords: ['tax', '80c', 'deduction', 'tax benefit', 'save tax', 'tax exempt', 'nps tax', 'section 80'],
      response: `💰 **NPS Tax Benefits — Save Up to ₹2 Lakh!**

NPS is one of the **best tax-saving instruments** in India:

**Section 80CCD(1) — Employee Contribution:**
• Deduction up to **₹1.5 lakh** under Section 80C limit
• Applicable for both salaried and self-employed

**Section 80CCD(1B) — Extra NPS Deduction:**
• Additional **₹50,000** deduction (over and above 80C limit!)
• This is **exclusive to NPS** — no other scheme offers this

**Section 80CCD(2) — Employer Contribution:**
• Employer contribution up to **10% of Basic + DA** is deductible
• Not included in ₹1.5L limit — it's **extra!**

**At Withdrawal (Tax Treatment):**
• 60% lump sum at retirement: **Tax-Free** 🎉
• 40% converted to annuity: Taxed as regular income

**Total Annual Tax Savings Example:**
• Tax bracket: 30%, Contribution: ₹2L/year
• **Tax saved: ~₹62,400/year** 💸

📊 NPS is more tax-efficient than PPF, FD, and most ELSS funds for long-term retirement!`,
      followUps: ['What is Section 80C?', 'Employer NPS benefits', 'NPS vs PPF'],
    },
    {
      id: 'withdrawal',
      keywords: ['withdraw', 'partial withdraw', 'premature', 'close account', 'money back', 'access money'],
      response: `🏧 **NPS Withdrawal Rules**

**1. Partial Withdrawal (Before 60):**
• Allowed after **3 years** of account opening
• Max: **25% of your own contributions** (not earnings)
• Permitted reasons:
  - 🏥 Medical treatment (critical illness)
  - 🎓 Children's higher education
  - 🏠 Home purchase or construction
  - 💼 Starting a business
• Maximum **3 partial withdrawals** allowed

**2. Premature Exit (Before 60):**
• Can exit after **10 years** of subscription
• **Only 20% can be taken as lump sum**
• 80% must go into annuity purchase
• Tax implications apply

**3. Normal Exit (At 60):**
• **60% tax-free lump sum** withdrawal
• 40% mandatory annuity purchase
• If corpus < ₹5 lakh, 100% lump sum allowed!

**4. Death of Subscriber:**
• **100% corpus paid to nominee** immediately
• No mandatory annuity requirement
• Nominee gets full amount tax-free

💡 Important: Tier-II account has **no withdrawal restrictions** — withdraw anytime!`,
      followUps: ['What is annuity?', 'NPS Tier-II vs Tier-I', 'Tax on withdrawal'],
    },
    {
      id: 'fund_types',
      keywords: ['fund type', 'equity', 'debt', 'government securities', 'asset class', 'allocation', 'e class', 'c class', 'g class'],
      response: `📈 **NPS Asset Classes & Fund Allocation**

NPS offers **4 asset classes**:

**E (Equity) — Up to 75% (under 50) / 50% (50+)**
• Invests in NSE/BSE listed companies
• Highest risk, highest return potential (12–15% historically)
• Ideal for: Young investors (18–40 years)

**C (Corporate Bonds) — Up to 100%**
• AA-rated corporate debt instruments
• Moderate risk, stable returns (8–10%)
• Ideal for: Mid-career investors (40–50 years)

**G (Government Securities) — Up to 100%**
• Central/State government bonds
• Lowest risk, guaranteed returns (7–8%)
• Ideal for: Pre-retirement (50–60 years)

**A (Alternative Assets) — Up to 5%**
• REITs, InvITs, AIFs
• Alternative investments for diversification

**Allocation Strategies:**

🔄 **Auto Choice (Lifecycle Fund):**
• Automatically rebalances as you age
• 3 options: Aggressive (E: 75%), Moderate (E: 50%), Conservative (E: 25%)

👤 **Active Choice:**
• You decide % allocation
• Full control over your investment mix

💡 **Recommendation:** Young investors (25–35) → 75% Equity for maximum growth!`,
      followUps: ['What allocation should I choose?', 'How to change fund allocation?', 'NPS fund managers'],
    },
    {
      id: 'annuity',
      keywords: ['annuity', 'pension', 'monthly income', 'annuity rate', 'monthly pension after retire'],
      response: `💼 **Understanding Annuity in NPS**

An annuity is a **guaranteed monthly income** you receive after retirement from the NPS corpus.

**How It Works:**
1. At age 60, 40% of your NPS corpus is used to buy an annuity
2. An **insurance company** (ASP - Annuity Service Provider) provides monthly income
3. You receive this pension for **life**

**Annuity Types Available:**
| Type | Description |
|------|-------------|
| Life Annuity | Monthly income for your lifetime |
| Joint Life | Income for you + spouse after your death |
| Life + Return | Corpus returned to nominee on death |
| With Premium Return | Monthly income + full premium back |

**Current Annuity Rates (2024):**
• Simple Life: ~**5.5–6.5% per annum**
• Joint Life: ~**5.0–6.0% per annum**

**Example:**
Corpus = ₹1 Crore → Annuity purchase = ₹40 lakh
At 6% rate → **₹20,000/month for life** 🏠

**Tips to Maximize Pension:**
1. Build a larger corpus (bigger annuity income)
2. Delay annuity purchase (rates may improve)
3. Choose **joint life** to secure spouse's income`,
      followUps: ['How to increase corpus?', 'Best annuity type?', 'NPS vs mutual funds'],
    },
    {
      id: 'nps_vs_others',
      keywords: ['nps vs ppf', 'nps vs epf', 'compare', 'better than', 'which is best', 'mutual fund', 'elss'],
      response: `⚖️ **NPS vs Other Investment Options**

| Feature | NPS | PPF | EPFO/EPF | Mutual Funds |
|---------|-----|-----|----------|--------------|
| Returns | 10–12% | 7.1% | 8.1% | 12–15% |
| Tax Deduction | ₹2L (80C+80CCD1B) | ₹1.5L (80C) | ₹1.5L (80C) | ₹1.5L (ELSS) |
| Liquidity | Low | Low | Medium | High |
| Risk | Low-Medium | None | None | High |
| Lock-in | Till 60 | 15 years | Till retirement | 3 yrs (ELSS) |
| Fund Mgmt Fee | 0.01% | N/A | N/A | 0.5–2.5% |

**When NPS is Best:**
✅ You want **2 lakh deduction** (extra ₹50K via 80CCD1B)
✅ You're self-employed and want pension security
✅ You want **government-backed** retirement plan
✅ Employer also contributes (additional tax benefit)

**When Mutual Funds Win:**
✅ You want **higher liquidity**
✅ No mandatory annuity requirement
✅ Can withdraw 100% at any time

💡 **Best Strategy:** **NPS + Mutual Funds** — Use NPS for tax efficiency, mutual funds for flexibility!`,
      followUps: ['Open Contribution Optimizer', 'How much for tax saving?', 'NPS equity performance'],
    },
    {
      id: 'frustrated',
      keywords: ['confused', 'don\'t understand', 'dont understand', 'not clear', 'complicated', 'difficult', 'help me', 'explain simply', 'samajh nahi'],
      response: `😊 No worries! Let me explain in simple terms.

**NPS in 3 Simple Points:**

1. 💸 **You save money every month** — like a piggy bank for retirement
2. 📈 **Your money grows** — invested in markets, earns 10–12% per year on average
3. 🏖️ **At age 60, you get a pension** — monthly income for the rest of your life

**Think of it like this:**
If you save ₹5,000/month starting at age 25:
• By age 60, you'd have **₹1.6 Crore** 💰
• That gives you **₹53,000/month pension** 🎉

It's that simple! The government (PFRDA) ensures your money is safe and growing.

**What would you like me to explain?**`,
      followUps: ['Start from basics', 'How much to save?', 'Show me examples'],
    },
    {
      id: 'on_track',
      keywords: ['am i on track', 'on track', 'am i doing good', 'how am i', 'my status', 'check progress'],
      response: `📊 **Are You On Track for Retirement?**

To check if you're on track, I need a few details. Here's a quick self-check:

**The "25× Rule":**
> You need **25× your annual expenses** in retirement corpus

Example: If you spend ₹50,000/month today:
→ Target corpus = 50,000 × 12 × 25 = **₹1.5 Crore**

**Quick Check Questions:**
1. What's your current age?
2. What's your monthly NPS contribution?
3. When do you plan to retire?

**General Benchmarks:**
| Age | Corpus Saved (Minimum) |
|-----|------------------------|
| 30 | 1× Annual Salary |
| 40 | 3× Annual Salary |
| 50 | 6× Annual Salary |
| 60 | 10× Annual Salary |

💡 **For a personalized assessment, visit the Dashboard!** It will show your exact health score with a visual gauge.`,
      followUps: ['Open Dashboard', 'What is my target corpus?', 'How to improve score?'],
    },
    {
      id: 'increase_contribution',
      keywords: ['increase contribution', 'increase my saving', 'invest more', 'top up', 'extra contribution', 'kaise badhayein'],
      response: `📈 **How to Increase Your NPS Contribution**

**Why Increasing Matters:**
Even a small increase of **₹1,000/month** can make a **huge difference!**

Example: Adding ₹1,000/month from age 30:
• Extra corpus by 60: **₹22 Lakhs** 🚀
• Extra monthly pension: **₹7,300/month**

**Ways to Increase Contribution:**

1. **Online via eNPS Portal:**
   → Visit npscra.nsdl.co.in
   → Login → Contribution → Additional Contribution
   → Pay via net banking/UPI

2. **Through Employer (Salary Increase):**
   → Request HR to increase voluntary NPS deduction
   → Gets extra 80CCD(2) tax benefit!

3. **Annual Bonus Strategy:**
   → Invest your annual bonus in NPS Tier-II (no lock-in!)
   → Get tax benefit + market returns

4. **Step-Up SIP Strategy:**
   → Increase contribution by 5–10% every year
   → Matches your salary increment

💡 **Rule of thumb:** Increase NPS contribution by at least 50% of each salary hike!`,
      followUps: ['Open Optimizer to calculate', 'NPS Tier-II benefits', 'Tax benefits of increasing'],
    },
    {
      id: 'default',
      keywords: [],
      response: `🤔 I understand you're asking about that. Let me help you better!

Here are the topics I know about:

📚 **NPS Basics:**
• What is NPS, How it works, Benefits

💰 **Contributions:**
• How much to save, Optimal contributions, Step-up strategy

📊 **Calculations:**
• Corpus estimation, Pension calculation, Tax savings

⚠️ **Risk & Market:**
• Market crash impact, Lifecycle fund, Risk management

🎯 **Tools:**
• Dashboard, Optimizer, Risk Simulator, Insights

Please try asking about one of these topics, or click a suggestion below!`,
      followUps: ['What is NPS?', 'How much should I contribute?', 'Calculate my pension'],
    }
  ];

  // ─── State ─────────────────────────────────────────────────────────
  let chatHistory = [];
  let isTyping = false;
  let userName = '';

  // ─── DOM Elements ──────────────────────────────────────────────────
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  const clearBtn = document.getElementById('clearChatBtn');
  const userNameInput = document.getElementById('chatUserName');
  const setNameBtn = document.getElementById('setNameBtn');
  const nameSection = document.getElementById('nameSection');

  // ─── NLP Engine ────────────────────────────────────────────────────
  function findResponse(userInput) {
    const input = userInput.toLowerCase().trim();

    // Find matching response
    for (const item of responseMap) {
      if (item.id === 'default') continue;
      if (item.keywords.some(kw => input.includes(kw.toLowerCase()))) {
        return item;
      }
    }

    // Fallback: check for partial matches
    for (const item of responseMap) {
      if (item.id === 'default') continue;
      if (item.keywords.some(kw => {
        const words = input.split(' ');
        return words.some(w => w.length > 3 && kw.includes(w));
      })) {
        return item;
      }
    }

    return responseMap.find(r => r.id === 'default');
  }

  // ─── Render Functions ──────────────────────────────────────────────
  function renderMessage(text, isUser, followUps = []) {
    if (!chatMessages) return;

    const msgEl = document.createElement('div');
    msgEl.className = `chat-message ${isUser ? 'user' : 'ai'}`;

    const avatar = document.createElement('div');
    avatar.className = `chat-avatar ${isUser ? 'user-avatar' : ''}`;
    avatar.textContent = isUser ? (userName ? userName[0].toUpperCase() : '👤') : '🤖';

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';

    // Convert markdown-like formatting
    const formatted = formatMessage(text);
    bubble.innerHTML = formatted;

    const timestamp = document.createElement('span');
    timestamp.className = 'chat-timestamp';
    timestamp.textContent = Utils.getTimestamp();
    bubble.appendChild(timestamp);

    // Follow-up chips (AI only)
    if (!isUser && followUps.length > 0) {
      const chipsEl = document.createElement('div');
      chipsEl.className = 'follow-up-chips';
      followUps.forEach(chip => {
        const chipEl = document.createElement('span');
        chipEl.className = 'chip';
        chipEl.textContent = chip;
        chipEl.addEventListener('click', () => handleUserMessage(chip));
        chipsEl.appendChild(chipEl);
      });
      msgEl.appendChild(avatar);
      msgEl.appendChild(document.createElement('div')).className = 'message-content';
      msgEl.children[1].appendChild(bubble);
      msgEl.children[1].appendChild(chipsEl);
    } else {
      msgEl.appendChild(avatar);
      msgEl.appendChild(bubble);
    }

    chatMessages.appendChild(msgEl);
    scrollToBottom();
  }

  function formatMessage(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code style="background:var(--bg-secondary);padding:0.1em 0.3em;border-radius:4px;font-size:0.85em">$1</code>')
      .replace(/\n/g, '<br>')
      .replace(/\|(.+)\|/g, (match) => {
        const cells = match.split('|').filter(c => c.trim());
        return '<div style="overflow-x:auto"><table style="margin:0.5rem 0;font-size:0.82rem">' +
          '<tr>' + cells.map(c => `<td style="padding:0.25rem 0.5rem;border:1px solid var(--border-color)">${c.trim()}</td>`).join('') + '</tr>' +
          '</table></div>';
      });
  }

  function showTypingIndicator() {
    if (!chatMessages) return;
    const typing = document.createElement('div');
    typing.className = 'chat-message ai';
    typing.id = 'typingIndicator';
    typing.innerHTML = `
      <div class="chat-avatar">🤖</div>
      <div class="chat-bubble">
        <div class="typing-dots">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>`;
    chatMessages.appendChild(typing);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
  }

  function scrollToBottom() {
    if (chatMessages) {
      setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 50);
    }
  }

  // ─── Handle User Message ───────────────────────────────────────────
  function handleUserMessage(text) {
    if (!text || !text.trim() || isTyping) return;

    const userText = text.trim();
    renderMessage(userText, true);

    // Save to history
    chatHistory.push({ role: 'user', text: userText, time: Date.now() });

    // Disable input
    isTyping = true;
    if (chatInput) chatInput.disabled = true;
    if (sendBtn) sendBtn.disabled = true;

    // Show typing indicator
    showTypingIndicator();

    // Find response and display after delay
    const responseItem = findResponse(userText);
    const delay = 600 + Math.random() * 400;

    setTimeout(() => {
      removeTypingIndicator();

      let responseText = responseItem.response;
      // Personalize with user name
      if (userName) {
        responseText = responseText.replace('Welcome to NPS Saathi!', `Welcome to NPS Saathi, ${userName}!`);
      }

      renderMessage(responseText, false, responseItem.followUps || []);

      chatHistory.push({ role: 'ai', text: responseText, time: Date.now() });
      saveChatHistory();

      isTyping = false;
      if (chatInput) {
        chatInput.disabled = false;
        chatInput.focus();
      }
      if (sendBtn) sendBtn.disabled = false;
    }, delay);
  }

  // ─── Quick Topics ──────────────────────────────────────────────────
  function initQuickTopics() {
    document.querySelectorAll('.quick-topic').forEach(btn => {
      btn.addEventListener('click', () => {
        if (chatInput) chatInput.value = btn.dataset.query || btn.textContent;
        handleUserMessage(btn.dataset.query || btn.textContent);
      });
    });
  }

  // ─── Chat History ──────────────────────────────────────────────────
  function saveChatHistory() {
    try {
      // Save last 50 messages
      const toSave = chatHistory.slice(-50);
      localStorage.setItem('nps_chatHistory', JSON.stringify(toSave));
    } catch (e) {}
  }

  function loadChatHistory() {
    try {
      const saved = localStorage.getItem('nps_chatHistory');
      if (saved) {
        chatHistory = JSON.parse(saved);
        // Restore messages (last 20)
        chatHistory.slice(-20).forEach(msg => {
          // Skip re-rendering to avoid duplicate — just restore state
        });
      }
    } catch (e) {}
  }

  function clearChat() {
    if (chatMessages) {
      chatMessages.innerHTML = '';
    }
    chatHistory = [];
    try { localStorage.removeItem('nps_chatHistory'); } catch (e) {}
    // Show welcome message again
    showWelcomeMessage();
  }

  // ─── Welcome Message ───────────────────────────────────────────────
  function showWelcomeMessage() {
    const greeting = responseMap.find(r => r.id === 'greetings');
    if (greeting) {
      setTimeout(() => {
        renderMessage(greeting.response, false, greeting.followUps);
      }, 300);
    }
  }

  // ─── User Name Setup ───────────────────────────────────────────────
  function initUserName() {
    userName = Utils.loadSession('userName', '');

    if (userName && nameSection) {
      nameSection.style.display = 'none';
    }

    if (setNameBtn && userNameInput) {
      setNameBtn.addEventListener('click', () => {
        const name = userNameInput.value.trim();
        if (name) {
          userName = name;
          Utils.saveSession('userName', name);
          if (nameSection) nameSection.style.display = 'none';
          showToastMsg('Welcome, ' + name + '! 👋');
        }
      });

      userNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') setNameBtn.click();
      });
    }
  }

  function showToastMsg(msg) {
    if (window.showToast) window.showToast(msg);
  }

  // ─── Init ──────────────────────────────────────────────────────────
  function init() {
    if (!chatMessages) return; // Not on chat page

    initUserName();
    loadChatHistory();
    showWelcomeMessage();
    initQuickTopics();

    // Send button
    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        if (chatInput && chatInput.value.trim()) {
          handleUserMessage(chatInput.value);
          chatInput.value = '';
        }
      });
    }

    // Enter key to send
    if (chatInput) {
      chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          if (chatInput.value.trim()) {
            handleUserMessage(chatInput.value);
            chatInput.value = '';
          }
        }
      });
    }

    // Clear button
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (confirm('Clear chat history?')) clearChat();
      });
    }

    // Mobile sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const chatSidebar = document.getElementById('chatSidebar');
    if (sidebarToggle && chatSidebar) {
      sidebarToggle.addEventListener('click', () => {
        chatSidebar.classList.toggle('open');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
