/* ==========================================
   FinFlow - Modern Spending Organiser JavaScript
   ========================================== */

// --- Category Data Model ---
const CATEGORIES = {
  expense: {
    food: { label: 'Food & Dining', icon: 'utensils', color: 'cat-food', hex: '#f97316' },
    shopping: { label: 'Shopping', icon: 'shopping-bag', color: 'cat-shopping', hex: '#ec4899' },
    housing: { label: 'Housing & Rent', icon: 'home', color: 'cat-housing', hex: '#3b82f6' },
    transport: { label: 'Transport & Fuel', icon: 'car', color: 'cat-transport', hex: '#06b6d4' },
    entertainment: { label: 'Entertainment', icon: 'film', color: 'cat-entertainment', hex: '#8b5cf6' },
    utilities: { label: 'Utilities & Bills', icon: 'zap', color: 'cat-utilities', hex: '#eab308' },
    health: { label: 'Health & Wellness', icon: 'heart', color: 'cat-health', hex: '#10b981' },
    other: { label: 'Other Expenses', icon: 'help-circle', color: 'cat-other', hex: '#64748b' }
  },
  income: {
    salary: { label: 'Salary & Wages', icon: 'briefcase', color: 'cat-salary', hex: '#22c55e' },
    investments: { label: 'Investments', icon: 'trending-up', color: 'cat-investments', hex: '#14b8a6' },
    other: { label: 'Other Income', icon: 'plus-circle', color: 'cat-other', hex: '#64748b' }
  }
};

// --- Mock / Seed Data ---
const DEFAULT_TRANSACTIONS = [
  // Current Month: June 2026
  { id: 'tx-1', title: 'Monthly Salary', type: 'income', amount: 5500.00, category: 'salary', date: '2026-06-01', description: 'Monthly company payroll payout' },
  { id: 'tx-2', title: 'Apartment Rent', type: 'expense', amount: 1600.00, category: 'housing', date: '2026-06-02', description: 'June rent payment' },
  { id: 'tx-3', title: 'Woolworths Supermarket', type: 'expense', amount: 142.50, category: 'food', date: '2026-06-03', description: 'Weekly groceries run' },
  { id: 'tx-4', title: 'Caltex Petrol Station', type: 'expense', amount: 68.00, category: 'transport', date: '2026-06-04', description: 'Filled fuel tank' },
  { id: 'tx-5', title: 'Gym Membership', type: 'expense', amount: 80.00, category: 'health', date: '2026-06-01', description: 'Monthly fitness pass' },
  { id: 'tx-6', title: 'Netflix Subscription', type: 'expense', amount: 18.99, category: 'entertainment', date: '2026-06-05', description: 'Premium streaming service' },
  { id: 'tx-7', title: 'Uniqlo Outerwear', type: 'expense', amount: 120.00, category: 'shopping', date: '2026-06-06', description: 'Winter jacket purchase' },
  { id: 'tx-8', title: 'Origin Energy', type: 'expense', amount: 210.00, category: 'utilities', date: '2026-06-02', description: 'Electricity bill Q2' },
  { id: 'tx-9', title: 'UberEats Dinner', type: 'expense', amount: 45.20, category: 'food', date: '2026-06-06', description: 'Weekend takeout meal' },
  { id: 'tx-10', title: 'CommSec Dividend Pay', type: 'income', amount: 350.00, category: 'investments', date: '2026-06-04', description: 'ETF quarterly distribution' },
  
  // Previous Month: May 2026
  { id: 'tx-11', title: 'Monthly Salary', type: 'income', amount: 5500.00, category: 'salary', date: '2026-05-01', description: 'May payroll' },
  { id: 'tx-12', title: 'Apartment Rent', type: 'expense', amount: 1600.00, category: 'housing', date: '2026-05-02', description: 'May rent' },
  { id: 'tx-13', title: 'Groceries Store', type: 'expense', amount: 155.00, category: 'food', date: '2026-05-10', description: 'Groceries' },
  { id: 'tx-14', title: 'Japanese Restaurant', type: 'expense', amount: 120.00, category: 'food', date: '2026-05-15', description: 'Dinner with friends' },
  { id: 'tx-15', title: 'Zara Clothing', type: 'expense', amount: 210.00, category: 'shopping', date: '2026-05-20', description: 'New clothes' },
  { id: 'tx-16', title: 'Water Bill', type: 'expense', amount: 185.00, category: 'utilities', date: '2026-05-25', description: 'Quarterly utilities' },
  { id: 'tx-17', title: 'Dividend Distribution', type: 'income', amount: 120.00, category: 'investments', date: '2026-05-18', description: 'ETF return' },
  
  // Previous Month: April 2026
  { id: 'tx-18', title: 'Monthly Salary', type: 'income', amount: 5500.00, category: 'salary', date: '2026-04-01', description: 'April payroll' },
  { id: 'tx-19', title: 'Apartment Rent', type: 'expense', amount: 1600.00, category: 'housing', date: '2026-04-02', description: 'April rent' },
  { id: 'tx-20', title: 'Dining Out', type: 'expense', amount: 95.00, category: 'food', date: '2026-04-08', description: 'Dinner' },
  { id: 'tx-21', title: 'Electronics Outlet', type: 'expense', amount: 350.00, category: 'shopping', date: '2026-04-14', description: 'Monitor upgrade' },
  { id: 'tx-22', title: 'Gas & Power Bill', type: 'expense', amount: 240.00, category: 'utilities', date: '2026-04-22', description: 'Energy utility' },
  { id: 'tx-23', title: 'Public Transport Card', type: 'expense', amount: 85.00, category: 'transport', date: '2026-04-28', description: 'Opal card reload' },
  
  // Previous Month: March 2026
  { id: 'tx-24', title: 'Monthly Salary', type: 'income', amount: 5500.00, category: 'salary', date: '2026-03-01', description: 'March payroll' },
  { id: 'tx-25', title: 'Apartment Rent', type: 'expense', amount: 1600.00, category: 'housing', date: '2026-03-02', description: 'March rent' },
  { id: 'tx-26', title: 'Weekly Groceries', type: 'expense', amount: 110.00, category: 'food', date: '2026-03-12', description: 'Food supplies' },
  { id: 'tx-27', title: 'Department Store', type: 'expense', amount: 180.00, category: 'shopping', date: '2026-03-19', description: 'Household items' },
  { id: 'tx-28', title: 'Internet Service Provider', type: 'expense', amount: 90.00, category: 'utilities', date: '2026-03-24', description: 'NBN contract' },
  { id: 'tx-29', title: 'Health Clinic Visit', type: 'expense', amount: 120.00, category: 'health', date: '2026-03-28', description: 'Check-up session' }
];

const DEFAULT_BUDGETS = [
  { category: 'food', limit: 600.00 },
  { category: 'shopping', limit: 400.00 },
  { category: 'housing', limit: 1800.00 },
  { category: 'transport', limit: 300.00 },
  { category: 'entertainment', limit: 200.00 }
];

const DEFAULT_GOALS = [
  { id: 'goal-1', title: 'Trip to Tokyo', target: 6000.00, saved: 2800.00, date: '2026-12-15' },
  { id: 'goal-2', title: 'New Macbook Pro 16', target: 3500.00, saved: 1500.00, date: '2026-09-30' },
  { id: 'goal-3', title: 'Emergency Cushion', target: 12000.00, saved: 8000.00, date: '2027-06-01' }
];

// --- App State Configuration ---
let state = {
  transactions: [],
  budgets: [],
  goals: [],
  activeView: 'dashboard'
};

// Chart.js Instances Reference
let trendChartInstance = null;
let categoryChartInstance = null;

// --- Initialize App ---
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupEventListeners();
  navigateToView(state.activeView);
  lucide.createIcons();
});

// --- State and LocalStorage Management ---
function loadData() {
  const localTransactions = localStorage.getItem('finflow_transactions');
  const localBudgets = localStorage.getItem('finflow_budgets');
  const localGoals = localStorage.getItem('finflow_goals');
  
  if (localTransactions) {
    state.transactions = JSON.parse(localTransactions);
  } else {
    state.transactions = [...DEFAULT_TRANSACTIONS];
    saveToLocalStorage('transactions');
  }
  
  if (localBudgets) {
    state.budgets = JSON.parse(localBudgets);
  } else {
    state.budgets = [...DEFAULT_BUDGETS];
    saveToLocalStorage('budgets');
  }
  
  if (localGoals) {
    state.goals = JSON.parse(localGoals);
  } else {
    state.goals = [...DEFAULT_GOALS];
    saveToLocalStorage('goals');
  }
}

function saveToLocalStorage(key) {
  localStorage.setItem(`finflow_${key}`, JSON.stringify(state[key]));
}

// --- Navigation & View Manager ---
function setupEventListeners() {
  // Navigation tabs
  document.querySelectorAll('.nav-menu .nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const viewName = item.getAttribute('data-view');
      navigateToView(viewName);
      
      // Close mobile sidebar if open
      document.getElementById('sidebar').classList.remove('active');
    });
  });
  
  // Mobile Nav Toggle
  document.getElementById('mobileNavTrigger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('active');
  });
  
  // Click outside sidebar to close on mobile
  document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('sidebar');
    const trigger = document.getElementById('mobileNavTrigger');
    if (window.innerWidth <= 768 && 
        !sidebar.contains(e.target) && 
        !trigger.contains(e.target) && 
        sidebar.classList.contains('active')) {
      sidebar.classList.remove('active');
    }
  });

  // Modal open triggers
  document.getElementById('btnQuickAddTransaction').addEventListener('click', () => openTransactionModal());
  document.getElementById('btnAddNewBudget').addEventListener('click', () => openBudgetModal());
  document.getElementById('btnAddNewGoal').addEventListener('click', () => openGoalModal());
  
  // Quick dashboard cross-links
  document.getElementById('dashboardViewAllTransactions').addEventListener('click', () => navigateToView('transactions'));
  document.getElementById('dashboardViewAllGoals').addEventListener('click', () => navigateToView('goals'));
  
  // Modal close buttons
  document.getElementById('btnCloseTxModal').addEventListener('click', () => closeAllModals());
  document.getElementById('btnCancelTxModal').addEventListener('click', () => closeAllModals());
  document.getElementById('btnCloseBudgetModal').addEventListener('click', () => closeAllModals());
  document.getElementById('btnCancelBudgetModal').addEventListener('click', () => closeAllModals());
  document.getElementById('btnCloseGoalModal').addEventListener('click', () => closeAllModals());
  document.getElementById('btnCancelGoalModal').addEventListener('click', () => closeAllModals());
  document.getElementById('btnCloseSavingsModal').addEventListener('click', () => closeAllModals());
  document.getElementById('btnCancelSavingsModal').addEventListener('click', () => closeAllModals());

  // Input forms type toggle dependency (for category updates)
  document.querySelectorAll('input[name="txType"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      populateCategorySelect(e.target.value);
    });
  });

  // Filters Event Listeners (Live filtering)
  document.getElementById('txSearch').addEventListener('input', () => renderTransactions());
  document.getElementById('txFilterType').addEventListener('change', () => renderTransactions());
  document.getElementById('txFilterCategory').addEventListener('change', () => renderTransactions());
  document.getElementById('txFilterStartDate').addEventListener('change', () => renderTransactions());
  document.getElementById('txFilterEndDate').addEventListener('change', () => renderTransactions());
  document.getElementById('btnResetFilters').addEventListener('click', () => resetTransactionFilters());
  
  // Backup Management
  document.getElementById('btnExportData').addEventListener('click', exportData);
  document.getElementById('btnImportData').addEventListener('click', () => document.getElementById('importFileInput').click());
  document.getElementById('importFileInput').addEventListener('change', importData);
}

function navigateToView(viewName) {
  state.activeView = viewName;
  
  // Update view elements visibility
  document.querySelectorAll('.app-view').forEach(view => {
    view.classList.remove('active');
  });
  document.getElementById(`view-${viewName}`).classList.add('active');
  
  // Update active navigation class
  document.querySelectorAll('.nav-menu .nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-view') === viewName) {
      item.classList.add('active');
    }
  });
  
  // Update header text based on active view
  const title = document.getElementById('viewTitle');
  const subtitle = document.getElementById('viewSubtitle');
  
  if (viewName === 'dashboard') {
    title.textContent = 'Dashboard';
    subtitle.textContent = 'Welcome back! Here is a summary of your financial status.';
    renderDashboard();
  } else if (viewName === 'transactions') {
    title.textContent = 'Transaction Log';
    subtitle.textContent = 'Track and filter individual income and spending logs.';
    populateCategoryFilterDropdown();
    renderTransactions();
  } else if (viewName === 'budgets') {
    title.textContent = 'Monthly Budgets';
    subtitle.textContent = 'Manage set spend limits to keep expenditures in check.';
    renderBudgets();
  } else if (viewName === 'goals') {
    title.textContent = 'Savings Targets';
    subtitle.textContent = 'Setup, fund, and track financial objectives.';
    renderGoals();
  }
  
  // Refresh icons
  lucide.createIcons();
}

// --- Helper Date functions ---
function getCurrentMonthString() {
  // Returns 'YYYY-MM' format for the current active date context
  // Seed uses June 2026. If current real system date is different, we adjust logic.
  // To keep demo data functional, let's hardcode active month to '2026-06'
  // but allow users to add new ones.
  return '2026-06';
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

// --- 1. Dashboard Logic ---
function renderDashboard() {
  const transactions = state.transactions;
  const currentMonth = getCurrentMonthString();
  
  // Calculate Totals
  const totalIncomeAllTime = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenseAllTime = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const totalAllocatedSavings = state.goals.reduce((sum, g) => sum + g.saved, 0);
  
  // Liquid Balance = Incomes - Expenses - Savings Goal allocations
  const liquidBalance = totalIncomeAllTime - totalExpenseAllTime - totalAllocatedSavings;
  
  // Monthly calculations
  const monthlyTransactions = transactions.filter(t => t.date.startsWith(currentMonth));
  const monthlyIncome = monthlyTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const monthlyExpense = monthlyTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  
  // Savings Rate = ((Income - Expenses) / Income) * 100
  let savingsRate = 0;
  if (monthlyIncome > 0) {
    savingsRate = Math.max(0, Math.round(((monthlyIncome - monthlyExpense) / monthlyIncome) * 100));
  }
  
  // Update DOM KPI Values
  document.getElementById('kpiBalanceValue').textContent = formatCurrency(liquidBalance);
  document.getElementById('kpiIncomeValue').textContent = formatCurrency(monthlyIncome);
  document.getElementById('kpiExpensesValue').textContent = formatCurrency(monthlyExpense);
  document.getElementById('kpiSavingsValue').textContent = `${savingsRate}%`;
  
  // Highlight balance warning if negative
  const balanceCard = document.querySelector('.kpi-balance');
  if (liquidBalance < 0) {
    balanceCard.style.borderLeftColor = 'var(--color-danger)';
    document.getElementById('kpiBalanceMeta').textContent = 'Deficit: Budget depleted';
    document.getElementById('kpiBalanceMeta').className = 'kpi-meta down';
  } else {
    balanceCard.style.borderLeftColor = 'var(--color-primary)';
    document.getElementById('kpiBalanceMeta').textContent = 'Net liquid worth';
    document.getElementById('kpiBalanceMeta').className = 'kpi-meta neutral';
  }

  // Monthly Income Comparison Meta Text
  const prevMonth = '2026-05';
  const prevMonthlyIncome = transactions.filter(t => t.date.startsWith(prevMonth) && t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const incomeMetaSpan = document.getElementById('kpiIncomeMeta');
  if (prevMonthlyIncome > 0) {
    const pctDiff = Math.round(((monthlyIncome - prevMonthlyIncome) / prevMonthlyIncome) * 100);
    if (pctDiff >= 0) {
      incomeMetaSpan.className = 'kpi-meta up';
      incomeMetaSpan.innerHTML = `<i data-lucide="trending-up"></i> <span>+${pctDiff}% from last month</span>`;
    } else {
      incomeMetaSpan.className = 'kpi-meta down';
      incomeMetaSpan.innerHTML = `<i data-lucide="trending-down"></i> <span>${pctDiff}% from last month</span>`;
    }
  } else {
    incomeMetaSpan.className = 'kpi-meta neutral';
    incomeMetaSpan.textContent = 'First month of logging';
  }
  
  // Monthly Expense Budget Comparison Meta Text
  const totalBudgetLimit = state.budgets.reduce((sum, b) => sum + b.limit, 0);
  const expenseMetaSpan = document.getElementById('kpiExpensesMeta');
  if (totalBudgetLimit > 0) {
    const budgetUsagePct = Math.round((monthlyExpense / totalBudgetLimit) * 100);
    if (budgetUsagePct < 75) {
      expenseMetaSpan.className = 'kpi-meta up';
      expenseMetaSpan.innerHTML = `<i data-lucide="shield-check"></i> <span>${budgetUsagePct}% of monthly budget</span>`;
    } else if (budgetUsagePct < 100) {
      expenseMetaSpan.className = 'kpi-meta neutral';
      expenseMetaSpan.innerHTML = `<i data-lucide="alert-triangle"></i> <span>${budgetUsagePct}% of budget limit</span>`;
    } else {
      expenseMetaSpan.className = 'kpi-meta down';
      expenseMetaSpan.innerHTML = `<i data-lucide="alert-octagon"></i> <span>Exceeded budget by ${budgetUsagePct - 100}%</span>`;
    }
  } else {
    expenseMetaSpan.className = 'kpi-meta neutral';
    expenseMetaSpan.textContent = 'No budget limits configured';
  }

  // Savings rate explanation meta text
  const savingsMetaSpan = document.getElementById('kpiSavingsMeta');
  if (savingsRate > 50) {
    savingsMetaSpan.textContent = 'Highly aggressive saver!';
  } else if (savingsRate > 20) {
    savingsMetaSpan.textContent = 'Healthy savings habits';
  } else if (savingsRate > 0) {
    savingsMetaSpan.textContent = 'Saving targets active';
  } else {
    savingsMetaSpan.textContent = 'Overspent monthly earnings';
  }

  // Render recent transactions table
  renderDashboardRecentTransactions();
  
  // Render Savings Goals Mini widget
  renderDashboardGoalsProgress();
  
  // Draw / Update Chart Analytics
  drawDashboardCharts();
  
  // Redraw icons
  lucide.createIcons();
}

function renderDashboardRecentTransactions() {
  const tbody = document.getElementById('dashboardRecentTransactionsBody');
  tbody.innerHTML = '';
  
  // Sort transactions by date descending, take top 5
  const recent = [...state.transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);
    
  if (recent.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No transactions logged yet.</td></tr>`;
    return;
  }
  
  recent.forEach(tx => {
    const isExpense = tx.type === 'expense';
    const catDetails = CATEGORIES[tx.type][tx.category] || CATEGORIES.expense.other;
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div style="font-weight: 600;">${escapeHTML(tx.title)}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${escapeHTML(tx.description || '')}</div>
      </td>
      <td>
        <div class="category-cell">
          <div class="category-icon ${catDetails.color}">
            <i data-lucide="${catDetails.icon}"></i>
          </div>
          <span>${catDetails.label}</span>
        </div>
      </td>
      <td style="color: var(--text-secondary);">${tx.date}</td>
      <td class="${isExpense ? 'amount-expense' : 'amount-income'}">
        ${isExpense ? '-' : '+'}${formatCurrency(tx.amount)}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function renderDashboardGoalsProgress() {
  const container = document.getElementById('dashboardGoalsProgressGrid');
  container.innerHTML = '';
  
  // Take top 3 goals
  const activeGoals = state.goals.slice(0, 3);
  if (activeGoals.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 1rem 0;">No active savings targets.</div>`;
    return;
  }
  
  activeGoals.forEach(g => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const isCompleted = g.saved >= g.target;
    
    const div = document.createElement('div');
    div.className = `goal-mini-progress ${isCompleted ? 'completed' : ''}`;
    div.style.cssText = 'padding: 0.75rem; border: 1px solid var(--border-color); border-radius: 12px; display: flex; flex-direction: column; gap: 0.5rem;';
    
    div.innerHTML = `
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
        <span style="font-weight: 600; color: ${isCompleted ? 'var(--color-success)' : 'var(--text-primary)'};">${escapeHTML(g.title)}</span>
        <span style="font-weight: 700; color: var(--color-secondary);">${pct}%</span>
      </div>
      <div class="progress-bar-wrapper" style="height: 6px; margin-bottom: 0;">
        <div class="progress-bar-fill progress-safe" style="width: ${pct}%; background: linear-gradient(to right, var(--color-primary), var(--color-secondary));"></div>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted);">
        <span>${formatCurrency(g.saved)} saved</span>
        <span>Target: ${formatCurrency(g.target)}</span>
      </div>
    `;
    container.appendChild(div);
  });
}

// --- 2. Chart Rendering using Chart.js ---
function drawDashboardCharts() {
  const transactions = state.transactions;
  const currentMonth = getCurrentMonthString();
  
  // Chart typography settings
  const chartFontSettings = {
    family: "'Plus Jakarta Sans', sans-serif",
    size: 11
  };
  
  // 1. Spending breakdown (Doughnut Chart)
  // Gather active month expense categories
  const monthlyExpenses = transactions.filter(t => t.date.startsWith(currentMonth) && t.type === 'expense');
  const catExpensesMap = {};
  
  // Initialize map
  Object.keys(CATEGORIES.expense).forEach(k => {
    catExpensesMap[k] = 0;
  });
  
  // Accumulate
  monthlyExpenses.forEach(t => {
    if (catExpensesMap[t.category] !== undefined) {
      catExpensesMap[t.category] += t.amount;
    } else {
      catExpensesMap['other'] += t.amount;
    }
  });
  
  // Convert to chart arrays (filter out empty ones to keep doughnut clean)
  const labels = [];
  const data = [];
  const colors = [];
  
  Object.entries(catExpensesMap).forEach(([key, val]) => {
    if (val > 0) {
      labels.push(CATEGORIES.expense[key].label);
      data.push(val);
      colors.push(CATEGORIES.expense[key].hex);
    }
  });

  const ctxCategory = document.getElementById('categoryBreakdownChart').getContext('2d');
  
  if (categoryChartInstance) {
    categoryChartInstance.destroy();
  }
  
  if (data.length === 0) {
    // Render placeholder text instead of empty chart
    categoryChartInstance = new Chart(ctxCategory, {
      type: 'doughnut',
      data: {
        labels: ['No Expenses logged this month'],
        datasets: [{
          data: [1],
          backgroundColor: ['rgba(255, 255, 255, 0.05)'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false }
        }
      }
    });
  } else {
    categoryChartInstance = new Chart(ctxCategory, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: colors,
          borderColor: '#0f1626',
          borderWidth: 2,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: '#94a3b8',
              font: chartFontSettings,
              boxWidth: 10,
              padding: 10
            }
          },
          tooltip: {
            backgroundColor: '#0f1626',
            titleFont: { family: "'Plus Jakarta Sans', sans-serif", weight: 'bold' },
            bodyFont: { family: "'Plus Jakarta Sans', sans-serif" },
            borderColor: 'rgba(255, 255, 255, 0.08)',
            borderWidth: 1,
            padding: 10,
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed || 0;
                return ` ${label}: ${formatCurrency(value)}`;
              }
            }
          }
        }
      }
    });
  }
  
  // 2. Cash Flow Trend Chart (Bar/Line Chart)
  // Retrieve statistics for last 4 calendar months (March, April, May, June 2026)
  const monthKeys = ['2026-03', '2026-04', '2026-05', '2026-06'];
  const displayMonths = ['March', 'April', 'May', 'June'];
  
  const incomeTrend = [];
  const expenseTrend = [];
  
  monthKeys.forEach(mKey => {
    const mTransactions = transactions.filter(t => t.date.startsWith(mKey));
    const inc = mTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const exp = mTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    incomeTrend.push(inc);
    expenseTrend.push(exp);
  });
  
  const ctxTrend = document.getElementById('cashflowTrendChart').getContext('2d');
  
  if (trendChartInstance) {
    trendChartInstance.destroy();
  }
  
  trendChartInstance = new Chart(ctxTrend, {
    type: 'bar',
    data: {
      labels: displayMonths,
      datasets: [
        {
          label: 'Total Earnings',
          data: incomeTrend,
          backgroundColor: 'rgba(16, 185, 129, 0.75)', // Emerald
          borderRadius: 6,
          barPercentage: 0.6,
          categoryPercentage: 0.6
        },
        {
          label: 'Total Spent',
          data: expenseTrend,
          backgroundColor: 'rgba(239, 68, 68, 0.75)', // Rose
          borderRadius: 6,
          barPercentage: 0.6,
          categoryPercentage: 0.6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#64748b', font: chartFontSettings }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.03)' },
          ticks: {
            color: '#64748b',
            font: chartFontSettings,
            callback: function(value) {
              return '$' + value;
            }
          }
        }
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'end',
          labels: {
            color: '#94a3b8',
            font: chartFontSettings,
            boxWidth: 8,
            boxHeight: 8,
            padding: 10
          }
        },
        tooltip: {
          backgroundColor: '#0f1626',
          titleFont: { family: "'Plus Jakarta Sans', sans-serif", weight: 'bold' },
          bodyFont: { family: "'Plus Jakarta Sans', sans-serif" },
          borderColor: 'rgba(255, 255, 255, 0.08)',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: function(context) {
              return ` ${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
            }
          }
        }
      }
    });
  }
}

// --- 3. Transactions Log Logic ---
function populateCategoryFilterDropdown() {
  const select = document.getElementById('txFilterCategory');
  
  // Preserve default options
  select.innerHTML = '<option value="all">All Categories</option>';
  
  // Combine all categories
  const categoriesList = [];
  Object.values(CATEGORIES.income).forEach(cat => categoriesList.push(cat));
  Object.values(CATEGORIES.expense).forEach(cat => categoriesList.push(cat));
  
  // Remove duplicates by label for dropdown view
  const uniqueLabels = new Set();
  categoriesList.forEach(cat => {
    if (!uniqueLabels.has(cat.label)) {
      uniqueLabels.add(cat.label);
      const opt = document.createElement('option');
      opt.value = cat.label;
      opt.textContent = cat.label;
      select.appendChild(opt);
    }
  });
}

function renderTransactions() {
  const tbody = document.getElementById('transactionsTableBody');
  const emptyState = document.getElementById('txEmptyState');
  tbody.innerHTML = '';
  
  // Fetch values from filters
  const searchQuery = document.getElementById('txSearch').value.toLowerCase().trim();
  const filterType = document.getElementById('txFilterType').value;
  const filterCategory = document.getElementById('txFilterCategory').value;
  const startDate = document.getElementById('txFilterStartDate').value;
  const endDate = document.getElementById('txFilterEndDate').value;
  
  // Apply logic filtering
  let filtered = state.transactions.filter(t => {
    // Search filter
    const matchesSearch = t.title.toLowerCase().includes(searchQuery) || 
                          (t.description && t.description.toLowerCase().includes(searchQuery));
                          
    // Type filter
    const matchesType = filterType === 'all' || t.type === filterType;
    
    // Category filter
    const catDetails = CATEGORIES[t.type][t.category];
    const matchesCategory = filterCategory === 'all' || (catDetails && catDetails.label === filterCategory);
    
    // Date filter
    let matchesDate = true;
    if (startDate) {
      matchesDate = matchesDate && t.date >= startDate;
    }
    if (endDate) {
      matchesDate = matchesDate && t.date <= endDate;
    }
    
    return matchesSearch && matchesType && matchesCategory && matchesDate;
  });
  
  // Sort descending by date
  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  if (filtered.length === 0) {
    emptyState.style.display = 'flex';
    return;
  }
  emptyState.style.display = 'none';
  
  filtered.forEach(tx => {
    const isExpense = tx.type === 'expense';
    const catDetails = CATEGORIES[tx.type][tx.category] || CATEGORIES.expense.other;
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <span class="badge ${isExpense ? 'badge-expense' : 'badge-income'}">
          <i data-lucide="${isExpense ? 'arrow-up-right' : 'arrow-down-left'}"></i>
          ${tx.type}
        </span>
      </td>
      <td>
        <div style="font-weight: 700;">${escapeHTML(tx.title)}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${escapeHTML(tx.description || '')}</div>
      </td>
      <td>
        <div class="category-cell">
          <div class="category-icon ${catDetails.color}">
            <i data-lucide="${catDetails.icon}"></i>
          </div>
          <span>${catDetails.label}</span>
        </div>
      </td>
      <td style="color: var(--text-secondary);">${tx.date}</td>
      <td class="${isExpense ? 'amount-expense' : 'amount-income'}">
        ${isExpense ? '-' : '+'}${formatCurrency(tx.amount)}
      </td>
      <td>
        <div class="action-buttons">
          <button class="btn-table-action" onclick="openTransactionModal('${tx.id}')" title="Edit entry">
            <i data-lucide="edit-3"></i>
          </button>
          <button class="btn-table-action delete" onclick="deleteTransaction('${tx.id}')" title="Delete entry">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
  
  lucide.createIcons();
}

function resetTransactionFilters() {
  document.getElementById('txSearch').value = '';
  document.getElementById('txFilterType').value = 'all';
  document.getElementById('txFilterCategory').value = 'all';
  document.getElementById('txFilterStartDate').value = '';
  document.getElementById('txFilterEndDate').value = '';
  renderTransactions();
}

function deleteTransaction(id) {
  if (confirm('Are you sure you want to remove this transaction?')) {
    state.transactions = state.transactions.filter(t => t.id !== id);
    saveToLocalStorage('transactions');
    
    // Refresh views dynamically
    if (state.activeView === 'dashboard') renderDashboard();
    else if (state.activeView === 'transactions') renderTransactions();
  }
}

// --- 4. Budget Logic ---
function renderBudgets() {
  const container = document.getElementById('budgetGridContainer');
  const emptyState = document.getElementById('budgetEmptyState');
  container.innerHTML = '';
  
  if (state.budgets.length === 0) {
    emptyState.style.display = 'flex';
    return;
  }
  emptyState.style.display = 'none';
  
  const currentMonth = getCurrentMonthString();
  
  state.budgets.forEach(budget => {
    // Calculate spent amount in this category for this month
    const totalSpent = state.transactions
      .filter(t => t.type === 'expense' && t.category === budget.category && t.date.startsWith(currentMonth))
      .reduce((sum, t) => sum + t.amount, 0);
      
    const catDetails = CATEGORIES.expense[budget.category] || CATEGORIES.expense.other;
    const pct = Math.round((totalSpent / budget.limit) * 100);
    const isOver = totalSpent >= budget.limit;
    
    let progressColorClass = 'progress-safe';
    let statusText = 'On Track';
    let statusClass = 'safe';
    
    if (pct >= 100) {
      progressColorClass = 'progress-danger';
      statusText = 'Over Budget';
      statusClass = 'danger';
    } else if (pct >= 75) {
      progressColorClass = 'progress-warning';
      statusText = 'Warning';
      statusClass = 'warning';
    }
    
    const remaining = budget.limit - totalSpent;
    
    const card = document.createElement('div');
    card.className = 'budget-card';
    card.innerHTML = `
      <div class="budget-header">
        <div class="budget-cat-info">
          <div class="category-icon ${catDetails.color}">
            <i data-lucide="${catDetails.icon}"></i>
          </div>
          <span class="budget-cat-title">${catDetails.label}</span>
        </div>
        <div class="action-buttons">
          <button class="btn-table-action" onclick="openBudgetModal('${budget.category}')" title="Edit Budget">
            <i data-lucide="settings"></i>
          </button>
          <button class="btn-table-action delete" onclick="deleteBudget('${budget.category}')" title="Delete Budget">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
      
      <div class="budget-limits">
        <div>
          <span class="budget-spent">${formatCurrency(totalSpent)}</span>
          <span class="budget-total">of ${formatCurrency(budget.limit)}</span>
        </div>
        <span class="goal-progress-percent" style="color: var(--color-${statusClass === 'safe' ? 'success' : statusClass});">${pct}%</span>
      </div>
      
      <div class="progress-bar-wrapper">
        <div class="progress-bar-fill ${progressColorClass}" style="width: ${Math.min(100, pct)}%"></div>
      </div>
      
      <div class="budget-footer">
        <span class="budget-status-text ${statusClass}">${statusText}</span>
        <span style="font-weight: 500;">
          ${isOver ? `Exceeded by ${formatCurrency(Math.abs(remaining))}` : `${formatCurrency(remaining)} remaining`}
        </span>
      </div>
    `;
    
    container.appendChild(card);
  });
  
  lucide.createIcons();
}

function deleteBudget(category) {
  if (confirm('Delete budget limit for this category?')) {
    state.budgets = state.budgets.filter(b => b.category !== category);
    saveToLocalStorage('budgets');
    renderBudgets();
  }
}

// --- 5. Savings Goals Logic ---
function renderGoals() {
  const container = document.getElementById('goalsGridContainer');
  const emptyState = document.getElementById('goalsEmptyState');
  container.innerHTML = '';
  
  if (state.goals.length === 0) {
    emptyState.style.display = 'flex';
    return;
  }
  emptyState.style.display = 'none';
  
  state.goals.forEach(goal => {
    const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
    const isCompleted = goal.saved >= goal.target;
    
    const card = document.createElement('div');
    card.className = `goal-card ${isCompleted ? 'completed' : ''}`;
    card.innerHTML = `
      <div class="goal-header">
        <div class="goal-title-area">
          <span class="goal-title">${escapeHTML(goal.title)}</span>
          <span class="goal-date">
            <i data-lucide="calendar" style="width: 12px; height: 12px;"></i>
            Target: ${goal.date}
          </span>
        </div>
        <div class="action-buttons">
          <button class="btn-table-action" onclick="openGoalModal('${goal.id}')" title="Edit goal">
            <i data-lucide="edit-3"></i>
          </button>
          <button class="btn-table-action delete" onclick="deleteGoal('${goal.id}')" title="Delete goal">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
      
      <div class="goal-target-details">
        <div>
          <span class="goal-current-amount">${formatCurrency(goal.saved)}</span>
          <span class="goal-target-amount">of ${formatCurrency(goal.target)}</span>
        </div>
        <span class="goal-progress-percent">${pct}%</span>
      </div>
      
      <div class="progress-bar-wrapper">
        <div class="progress-bar-fill progress-safe" style="width: ${pct}%; background: linear-gradient(to right, var(--color-primary), var(--color-secondary));"></div>
      </div>
      
      <div class="goal-footer">
        <button class="btn btn-secondary" onclick="openSavingsAllocationModal('${goal.id}', 'withdraw')" ${goal.saved <= 0 ? 'disabled' : ''}>
          <i data-lucide="arrow-down-left"></i> Withdraw
        </button>
        <button class="btn btn-primary" onclick="openSavingsAllocationModal('${goal.id}', 'deposit')" ${isCompleted ? 'disabled' : ''}>
          <i data-lucide="arrow-up-right"></i> Deposit
        </button>
      </div>
    `;
    container.appendChild(card);
  });
  
  lucide.createIcons();
}

function deleteGoal(id) {
  if (confirm('Remove this savings target? Any accumulated funds will return to your liquid balance.')) {
    state.goals = state.goals.filter(g => g.id !== id);
    saveToLocalStorage('goals');
    renderGoals();
  }
}

// --- 6. Form Handling & Modal Controllers ---
function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.remove('active');
  });
}

// Transaction Modal Controllers
function openTransactionModal(id = null) {
  const modal = document.getElementById('transactionModal');
  const title = document.getElementById('transactionModalTitle');
  const form = document.getElementById('transactionForm');
  
  form.reset();
  
  // Set default current date
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('txDate').value = today;
  
  if (id) {
    title.textContent = 'Edit Transaction';
    const tx = state.transactions.find(t => t.id === id);
    if (tx) {
      document.getElementById('txId').value = tx.id;
      document.getElementById('txTitle').value = tx.title;
      document.getElementById('txAmount').value = tx.amount;
      document.getElementById('txDate').value = tx.date;
      document.getElementById('txDescription').value = tx.description || '';
      
      if (tx.type === 'income') {
        document.getElementById('typeIncome').checked = true;
      } else {
        document.getElementById('typeExpense').checked = true;
      }
      
      // Update categories dropdown based on type selection
      populateCategorySelect(tx.type);
      document.getElementById('txCategory').value = tx.category;
    }
  } else {
    title.textContent = 'Add New Transaction';
    document.getElementById('txId').value = '';
    document.getElementById('typeExpense').checked = true;
    populateCategorySelect('expense');
  }
  
  modal.classList.add('active');
  lucide.createIcons();
}

function populateCategorySelect(type) {
  const select = document.getElementById('txCategory');
  select.innerHTML = '';
  
  Object.entries(CATEGORIES[type]).forEach(([key, details]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = details.label;
    select.appendChild(opt);
  });
}

function handleTransactionSubmit() {
  const id = document.getElementById('txId').value;
  const type = document.querySelector('input[name="txType"]:checked').value;
  const title = document.getElementById('txTitle').value.trim();
  const amount = parseFloat(document.getElementById('txAmount').value);
  const category = document.getElementById('txCategory').value;
  const date = document.getElementById('txDate').value;
  const description = document.getElementById('txDescription').value.trim();
  
  if (!title || isNaN(amount) || amount <= 0 || !category || !date) {
    alert('Please fill out all required fields with valid values.');
    return;
  }
  
  if (id) {
    // Edit existing entry
    const index = state.transactions.findIndex(t => t.id === id);
    if (index !== -1) {
      state.transactions[index] = { id, type, title, amount, category, date, description };
    }
  } else {
    // Generate new unique ID
    const newId = 'tx-' + Date.now();
    state.transactions.push({ id: newId, type, title, amount, category, date, description });
  }
  
  saveToLocalStorage('transactions');
  closeAllModals();
  
  // Refresh views
  if (state.activeView === 'dashboard') renderDashboard();
  else if (state.activeView === 'transactions') renderTransactions();
}

// Budget Modal Controllers
function openBudgetModal(category = null) {
  const modal = document.getElementById('budgetModal');
  const title = document.getElementById('budgetModalTitle');
  const form = document.getElementById('budgetForm');
  const select = document.getElementById('budgetCategory');
  
  form.reset();
  
  // Populate categories list in dropdown (Only expense categories)
  select.innerHTML = '';
  Object.entries(CATEGORIES.expense).forEach(([key, details]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = details.label;
    select.appendChild(opt);
  });
  
  if (category) {
    title.textContent = 'Edit Category Budget';
    select.value = category;
    select.disabled = true; // Cannot modify category once created
    const b = state.budgets.find(b => b.category === category);
    if (b) {
      document.getElementById('budgetLimit').value = b.limit;
    }
  } else {
    title.textContent = 'Set Category Budget';
    select.disabled = false;
  }
  
  modal.classList.add('active');
  lucide.createIcons();
}

function handleBudgetSubmit() {
  const select = document.getElementById('budgetCategory');
  const category = select.value;
  const limit = parseFloat(document.getElementById('budgetLimit').value);
  
  if (!category || isNaN(limit) || limit <= 0) {
    alert('Provide a valid category and budget limit.');
    return;
  }
  
  const existingIndex = state.budgets.findIndex(b => b.category === category);
  if (existingIndex !== -1) {
    state.budgets[existingIndex].limit = limit;
  } else {
    state.budgets.push({ category, limit });
  }
  
  saveToLocalStorage('budgets');
  closeAllModals();
  
  if (state.activeView === 'budgets') renderBudgets();
  else if (state.activeView === 'dashboard') renderDashboard();
}

// Savings Goal Modal Controllers
function openGoalModal(id = null) {
  const modal = document.getElementById('goalModal');
  const title = document.getElementById('goalModalTitle');
  const form = document.getElementById('goalForm');
  
  form.reset();
  
  if (id) {
    title.textContent = 'Edit Savings Goal';
    const g = state.goals.find(goal => goal.id === id);
    if (g) {
      document.getElementById('goalId').value = g.id;
      document.getElementById('goalTitle').value = g.title;
      document.getElementById('goalTarget').value = g.target;
      document.getElementById('goalInitial').value = g.saved;
      document.getElementById('goalInitial').disabled = true; // Lock starting balance on edit
      document.getElementById('goalDate').value = g.date;
    }
  } else {
    title.textContent = 'Define Savings Goal';
    document.getElementById('goalId').value = '';
    document.getElementById('goalInitial').disabled = false;
  }
  
  modal.classList.add('active');
  lucide.createIcons();
}

function handleGoalSubmit() {
  const id = document.getElementById('goalId').value;
  const title = document.getElementById('goalTitle').value.trim();
  const target = parseFloat(document.getElementById('goalTarget').value);
  const date = document.getElementById('goalDate').value;
  
  if (!title || isNaN(target) || target <= 0 || !date) {
    alert('Please fill out all required goal parameters.');
    return;
  }
  
  if (id) {
    const idx = state.goals.findIndex(g => g.id === id);
    if (idx !== -1) {
      state.goals[idx].title = title;
      state.goals[idx].target = target;
      state.goals[idx].date = date;
    }
  } else {
    const initial = parseFloat(document.getElementById('goalInitial').value) || 0;
    if (initial < 0 || initial > target) {
      alert('Initial deposit cannot be negative or greater than the target budget.');
      return;
    }
    const newId = 'goal-' + Date.now();
    state.goals.push({ id: newId, title, target, saved: initial, date });
  }
  
  saveToLocalStorage('goals');
  closeAllModals();
  
  if (state.activeView === 'goals') renderGoals();
  else if (state.activeView === 'dashboard') renderDashboard();
}

// Savings Allocation (Deposit/Withdraw) Modal Controller
function openSavingsAllocationModal(id, actionType) {
  const modal = document.getElementById('savingsFundModal');
  const goal = state.goals.find(g => g.id === id);
  if (!goal) return;
  
  document.getElementById('savingsGoalId').value = id;
  document.getElementById('savingsActionType').value = actionType;
  
  document.getElementById('savingsFundGoalName').textContent = `Goal: ${goal.title}`;
  document.getElementById('savingsFundGoalDetails').textContent = `Currently saved: ${formatCurrency(goal.saved)} of ${formatCurrency(goal.target)}`;
  
  document.getElementById('savingsFundAmount').value = '';
  
  const title = document.getElementById('savingsFundModalTitle');
  const label = document.getElementById('savingsFundAmountLabel');
  const helpText = document.getElementById('savingsFundHelpText');
  
  // Calculate remaining liquid balance
  const totalIncomeAllTime = state.transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenseAllTime = state.transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const totalAllocatedSavings = state.goals.reduce((sum, g) => sum + g.saved, 0);
  const currentLiquidBalance = totalIncomeAllTime - totalExpenseAllTime - totalAllocatedSavings;
  
  if (actionType === 'deposit') {
    title.textContent = 'Deposit Funds';
    label.textContent = 'Amount to Save ($)';
    const remainingToSave = goal.target - goal.saved;
    helpText.textContent = `Available liquid cash: ${formatCurrency(currentLiquidBalance)}. Max deposit remaining: ${formatCurrency(remainingToSave)}.`;
    document.getElementById('btnSaveSavingsFund').className = 'btn btn-primary';
  } else {
    title.textContent = 'Withdraw Funds';
    label.textContent = 'Amount to Return to Balance ($)';
    helpText.textContent = `You can withdraw up to: ${formatCurrency(goal.saved)}. This returns the money to your liquid cash flow.`;
    document.getElementById('btnSaveSavingsFund').className = 'btn btn-danger';
  }
  
  modal.classList.add('active');
  lucide.createIcons();
}

function handleSavingsFundSubmit() {
  const id = document.getElementById('savingsGoalId').value;
  const actionType = document.getElementById('savingsActionType').value;
  const amount = parseFloat(document.getElementById('savingsFundAmount').value);
  
  const goal = state.goals.find(g => g.id === id);
  if (!goal || isNaN(amount) || amount <= 0) {
    alert('Please enter a valid allocation amount.');
    return;
  }
  
  if (actionType === 'deposit') {
    // Validate liquid cash availability
    const totalIncomeAllTime = state.transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpenseAllTime = state.transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const totalAllocatedSavings = state.goals.reduce((sum, g) => sum + g.saved, 0);
    const currentLiquidBalance = totalIncomeAllTime - totalExpenseAllTime - totalAllocatedSavings;
    
    if (amount > currentLiquidBalance) {
      if (!confirm(`Warning: This deposit exceeds your current liquid balance by ${formatCurrency(amount - currentLiquidBalance)}. Continue anyway?`)) {
        return;
      }
    }
    
    const remainingToSave = goal.target - goal.saved;
    if (amount > remainingToSave) {
      alert(`Cannot deposit more than required to complete the target goal (${formatCurrency(remainingToSave)}).`);
      return;
    }
    
    goal.saved += amount;
  } else {
    // Withdrawal
    if (amount > goal.saved) {
      alert(`Cannot withdraw more than what is currently allocated (${formatCurrency(goal.saved)}).`);
      return;
    }
    goal.saved -= amount;
  }
  
  saveToLocalStorage('goals');
  closeAllModals();
  
  if (state.activeView === 'goals') renderGoals();
  else if (state.activeView === 'dashboard') renderDashboard();
}

// --- 7. Export / Import Utilities ---
function exportData() {
  const dataStr = JSON.stringify(state, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const dateStr = new Date().toISOString().split('T')[0];
  const a = document.createElement('a');
  a.href = url;
  a.download = `finflow_backup_${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const importedState = JSON.parse(evt.target.result);
      
      // Standard schema verification
      if (Array.isArray(importedState.transactions) && 
          Array.isArray(importedState.budgets) && 
          Array.isArray(importedState.goals)) {
        
        state.transactions = importedState.transactions;
        state.budgets = importedState.budgets;
        state.goals = importedState.goals;
        
        saveToLocalStorage('transactions');
        saveToLocalStorage('budgets');
        saveToLocalStorage('goals');
        
        alert('Data successfully restored from file backup!');
        navigateToView(state.activeView);
      } else {
        alert('Invalid backup file schema: properties mismatch.');
      }
    } catch(err) {
      alert('Error parsing JSON backup file: ' + err.message);
    }
  };
  reader.readAsText(file);
  // Reset file input value
  e.target.value = '';
}

// --- 8. HTML Escape Helper ---
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
