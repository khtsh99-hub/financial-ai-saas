export function analyzeFinancials(rows) {
  let totalRevenue = 0;
  let totalExpenses = 0;
  let totalAssets = 0;
  let totalLiabilities = 0;
  let totalCash = 0;
  let totalInventory = 0;
  let totalEquity = 0;
  let monthlyRevenue = [];
  let monthlyExpenses = [];
  let monthlyCash = [];
  let months = [];

  rows.forEach((r, i) => {
    const rev = Number(r.revenue || r.Revenue || r.الإيرادات || r.ايرادات || r.income || r.Income || 0);
    const exp = Number(r.expenses || r.Expenses || r.المصروفات || r.مصروفات || r.costs || r.Costs || 0);
    const ast = Number(r.assets || r.Assets || r.الأصول || r.اصول || 0);
    const lia = Number(r.liabilities || r.Liabilities || r.الالتزامات || r.التزامات || r.debts || r.Debts || 0);
    const csh = Number(r.cash || r.Cash || r.النقد || r.نقد || r.cashBalance || r.CashBalance || 0);
    const inv = Number(r.inventory || r.Inventory || r.المخزون || r.مخزون || 0);
    const eqy = Number(r.equity || r.Equity || r.حقوق_الملكية || r.حقوق الملكية || r.capital || r.Capital || 0);

    totalRevenue += rev;
    totalExpenses += exp;
    totalAssets += ast;
    totalLiabilities += lia;
    totalCash += csh;
    totalInventory += inv;
    totalEquity += eqy;
    monthlyRevenue.push(rev);
    monthlyExpenses.push(exp);
    monthlyCash.push(csh);
    months.push(r.month || r.Month || r.الشهر || r.شهر || r.period || r.Period || `الشهر ${i+1}`);
  });

  const count = rows.length || 1;
  const netProfit = totalRevenue - totalExpenses;
  const netMargin = totalRevenue ? (netProfit / totalRevenue) * 100 : 0;
  const grossProfit = totalRevenue - totalExpenses;
  const grossMargin = totalRevenue ? (grossProfit / totalRevenue) * 100 : 0;
  const currentRatio = totalLiabilities ? totalAssets / totalLiabilities : 0;
  const quickRatio = totalLiabilities ? (totalCash + totalInventory) / totalLiabilities : 0;
  const debtRatio = totalAssets ? totalLiabilities / totalAssets : 0;
  const equityRatio = totalAssets ? totalEquity / totalAssets : 0;
  const debtToEquity = totalEquity ? totalLiabilities / totalEquity : 0;
  const burnRate = totalExpenses / 12;
  const cashRunway = burnRate ? totalCash / burnRate : 0;
  const roa = totalAssets ? (netProfit / totalAssets) * 100 : 0;
  const roe = totalEquity ? (netProfit / totalEquity) * 100 : 0;
  const assetTurnover = totalAssets ? totalRevenue / totalAssets : 0;
  const inventoryTurnover = totalInventory ? totalExpenses / totalInventory : 0;
  const revenueGrowth = monthlyRevenue.length > 1
    ? ((monthlyRevenue[monthlyRevenue.length-1] - monthlyRevenue[0]) / monthlyRevenue[0] * 100)
    : 0;
  const expenseGrowth = monthlyExpenses.length > 1
    ? ((monthlyExpenses[monthlyExpenses.length-1] - monthlyExpenses[0]) / monthlyExpenses[0] * 100)
    : 0;
  const avgMonthlyRevenue = totalRevenue / count;
  const avgMonthlyExpense = totalExpenses / count;

  let score = 0;
  score += Math.min(netMargin * 2, 25);
  score += Math.min(currentRatio * 10, 25);
  score += Math.min((1 - debtRatio) * 25, 25);
  score += Math.min(assetTurnover * 15, 25);
  score = Math.min(Math.max(score, 0), 100);

  return {
    totalRevenue, totalExpenses, totalAssets, totalLiabilities, totalCash, totalInventory, totalEquity,
    netProfit, netMargin, grossMargin, grossProfit, currentRatio, quickRatio, debtRatio, equityRatio, debtToEquity,
    burnRate, cashRunway, roa, roe, assetTurnover, inventoryTurnover,
    revenueGrowth, expenseGrowth, avgMonthlyRevenue, avgMonthlyExpense, score,
    monthlyRevenue, monthlyExpenses, monthlyCash, months, count
  };
}

export function formatCurrency(value, isArabic = true) {
  if (value >= 1000000) return (value / 1000000).toFixed(1) + 'M ' + (isArabic ? 'ريال' : 'SAR');
  if (value >= 1000) return (value / 1000).toFixed(1) + 'K ' + (isArabic ? 'ريال' : 'SAR');
  return value.toFixed(0) + ' ' + (isArabic ? 'ريال' : 'SAR');
}

export function formatNumber(value) {
  if (typeof value === 'number') return value.toLocaleString('en-US');
  return value;
}
