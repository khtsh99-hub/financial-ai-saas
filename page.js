'use client';

import { useState, useCallback, useRef } from 'react';
import { 
  ChartLine, Globe, Upload, FileSpreadsheet, CheckCircle, Play, 
  TrendingUp, Brain, DollarSign, FilePdf, RotateCcw, Bot,
  MessageCircle, Send, Table, ChevronDown, ChevronUp,
  MoneyBillWave, Wallet, Coins, Percentage, Tint, ShieldAlt, Fire, 
  PieChart, BarChart3, LineChart, Radar, AlertTriangle, Lightbulb,
  CheckCircle2, ClipboardList, ArrowUp, ArrowDown, Minus
} from 'lucide-react';
import { Chart as ChartJS, ArcElement, BarElement, LineElement, PointElement, 
  RadialLinearScale, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { Doughnut, Bar, Line, Radar as RadarChart } from 'react-chartjs-2';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

ChartJS.register(ArcElement, BarElement, LineElement, PointElement, 
  RadialLinearScale, CategoryScale, LinearScale, Tooltip, Legend);

export default function Home() {
  const [isArabic, setIsArabic] = useState(true);
  const [isDragOver, setIsDragOver] = useState(false);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const dashboardRef = useRef(null);

  const t = isArabic ? {
    home: 'الرئيسية', features: 'المميزات', about: 'عن التطبيق',
    title: 'محللك المالي الذكي', subtitle: 'ارفع ملف Excel المالي واحصل على تحليل عميق، رؤى ذكية، وتقييم مالي شامل في ثوانٍ معدودة',
    stat1: 'مؤشر مالي', stat2: 'تحليل ذكي', stat3: 'مجاني',
    dragText: 'اسحب الملف هنا أو انقر للاختيار', supportText: 'يدعم ملفات Excel (.xlsx, .xls) فقط',
    chooseBtn: 'اختر ملف Excel', sampleBtn: '▶ تجربة ببيانات تجريبية',
    loading: 'جاري تحليل البيانات المالية...', loadingSub: 'قد تستغرق العملية بضع ثوانٍ',
    step1: 'قراءة ملف Excel', step2: 'حساب المؤشرات المالية', step3: 'تحليل الذكاء الاصطناعي', step4: 'إنشاء لوحة التحكم',
    dashboard: 'لوحة التحكم المالية', exportPdf: 'تصدير PDF', newAnalysis: 'تحليل جديد', chatWithAi: 'الدردشة مع AI',
    scoreTitle: 'التقييم المالي الشامل', scoreExcellent: 'ممتاز', scoreGood: 'جيد', scoreWarning: 'يحتاج تحسين', scoreWeak: 'ضعيف',
    profitability: 'الربحية', liquidity: 'السيولة', stability: 'الاستقرار', efficiency: 'الكفاءة',
    totalRevenue: 'إجمالي الإيرادات', totalExpenses: 'إجمالي المصروفات', netProfit: 'صافي الربح',
    profitMargin: 'هامش الربح', currentRatio: 'نسبة السيولة', debtRatio: 'نسبة الديون',
    burnRate: 'معدل الحرق الشهري', roa: 'العائد على الأصول',
    pieChart: 'توزيع الإيرادات والمصروفات', barChart: 'المؤشرات المالية الرئيسية',
    lineChart: 'تدفق النقدية', radarChart: 'الأصول مقابل الالتزامات',
    aiInsights: 'الرؤى الذكية', aiAdvisor: 'المستشار المالي الذكي',
    chatPlaceholder: 'اسأل المستشار المالي...', chatWelcome: 'مرحباً! أنا مستشارك المالي الذكي. يمكنك سؤالي عن أي شيء يتعلق بتحليلك المالي.',
    dataTable: 'البيانات المالية المدخلة', showTable: 'عرض الجدول', hideTable: 'إخفاء الجدول',
    footer: 'تحليل مالي ذكي - مجاني ومفتوح للجميع',
    target: 'الهدف', months: 'أشهر بقاء', industryAvg: 'متوسط الصناعة'
  } : {
    home: 'Home', features: 'Features', about: 'About',
    title: 'Your Smart Financial Analyst', subtitle: 'Upload your Excel financial file and get deep analysis, smart insights, and comprehensive financial evaluation in seconds',
    stat1: 'Financial Ratios', stat2: 'Smart Analysis', stat3: 'Free',
    dragText: 'Drag file here or click to select', supportText: 'Supports Excel files (.xlsx, .xls) only',
    chooseBtn: 'Choose Excel File', sampleBtn: '▶ Try with sample data',
    loading: 'Analyzing financial data...', loadingSub: 'This may take a few seconds',
    step1: 'Reading Excel file', step2: 'Calculating financial ratios', step3: 'AI analysis', step4: 'Building dashboard',
    dashboard: 'Financial Dashboard', exportPdf: 'Export PDF', newAnalysis: 'New Analysis', chatWithAi: 'Chat with AI',
    scoreTitle: 'Comprehensive Financial Score', scoreExcellent: 'Excellent', scoreGood: 'Good', scoreWarning: 'Needs Improvement', scoreWeak: 'Weak',
    profitability: 'Profitability', liquidity: 'Liquidity', stability: 'Stability', efficiency: 'Efficiency',
    totalRevenue: 'Total Revenue', totalExpenses: 'Total Expenses', netProfit: 'Net Profit',
    profitMargin: 'Profit Margin', currentRatio: 'Current Ratio', debtRatio: 'Debt Ratio',
    burnRate: 'Monthly Burn Rate', roa: 'Return on Assets',
    pieChart: 'Revenue vs Expenses', barChart: 'Key Financial Ratios',
    lineChart: 'Cash Flow', radarChart: 'Assets vs Liabilities',
    aiInsights: 'AI Insights', aiAdvisor: 'Smart Financial Advisor',
    chatPlaceholder: 'Ask your financial advisor...', chatWelcome: 'Hello! I am your smart financial advisor. Feel free to ask me anything about your financial analysis.',
    dataTable: 'Input Financial Data', showTable: 'Show Table', hideTable: 'Hide Table',
    footer: 'Smart Financial Analysis - Free and Open to Everyone',
    target: 'Target', months: 'months runway', industryAvg: 'Industry avg'
  };

  const formatCurrency = (value) => {
    if (value >= 1000000) return (value / 1000000).toFixed(1) + 'M ' + (isArabic ? 'ريال' : 'SAR');
    if (value >= 1000) return (value / 1000).toFixed(1) + 'K ' + (isArabic ? 'ريال' : 'SAR');
    return value.toFixed(0) + ' ' + (isArabic ? 'ريال' : 'SAR');
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragOver(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragOver(false); };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files.length > 0) handleFile(e.dataTransfer.files[0]);
  };

  const handleFile = async (file) => {
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) return;
    setFileName(file.name);
    await processFile(file);
  };

  const processFile = async (file) => {
    setLoading(true);
    setLoadingStep(1);

    const formData = new FormData();
    formData.append('file', file);

    setTimeout(() => setLoadingStep(2), 800);
    setTimeout(() => setLoadingStep(3), 1600);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();

      if (data.success) {
        setLoadingStep(4);
        setTimeout(() => {
          setResult(data);
          setLoading(false);
          setChatMessages([{ role: 'assistant', content: t.chatWelcome, time: new Date().toLocaleTimeString() }]);
        }, 500);
      } else {
        alert(data.error || 'Error');
        setLoading(false);
      }
    } catch (err) {
      alert('Error: ' + err.message);
      setLoading(false);
    }
  };

  const loadSampleData = async () => {
    const sampleData = [
      { month: 'يناير', revenue: 150000, expenses: 120000, assets: 500000, liabilities: 200000, cash: 180000, inventory: 80000, equity: 300000 },
      { month: 'فبراير', revenue: 165000, expenses: 125000, assets: 520000, liabilities: 190000, cash: 200000, inventory: 85000, equity: 330000 },
      { month: 'مارس', revenue: 180000, expenses: 130000, assets: 550000, liabilities: 180000, cash: 220000, inventory: 90000, equity: 370000 },
      { month: 'أبريل', revenue: 175000, expenses: 135000, assets: 540000, liabilities: 175000, cash: 210000, inventory: 88000, equity: 365000 },
      { month: 'مايو', revenue: 190000, expenses: 140000, assets: 580000, liabilities: 170000, cash: 240000, inventory: 95000, equity: 410000 },
      { month: 'يونيو', revenue: 210000, expenses: 145000, assets: 620000, liabilities: 160000, cash: 280000, inventory: 100000, equity: 460000 },
      { month: 'يوليو', revenue: 200000, expenses: 150000, assets: 600000, liabilities: 155000, cash: 260000, inventory: 98000, equity: 445000 },
      { month: 'أغسطس', revenue: 220000, expenses: 155000, assets: 650000, liabilities: 150000, cash: 300000, inventory: 105000, equity: 500000 },
      { month: 'سبتمبر', revenue: 215000, expenses: 152000, assets: 640000, liabilities: 145000, cash: 290000, inventory: 102000, equity: 495000 },
      { month: 'أكتوبر', revenue: 230000, expenses: 158000, assets: 680000, liabilities: 140000, cash: 320000, inventory: 110000, equity: 540000 },
      { month: 'نوفمبر', revenue: 240000, expenses: 160000, assets: 700000, liabilities: 135000, cash: 340000, inventory: 115000, equity: 565000 },
      { month: 'ديسمبر', revenue: 250000, expenses: 165000, assets: 720000, liabilities: 130000, cash: 360000, inventory: 120000, equity: 590000 }
    ];

    // Convert to Excel and upload
    const XLSX = await import('xlsx');
    const ws = XLSX.utils.json_to_sheet(sampleData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Data');
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const file = new File([blob], 'sample_data.xlsx', { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

    setFileName('sample_data.xlsx (Demo)');
    await processFile(file);
  };

  const sendChat = async () => {
    if (!chatInput.trim() || !result) return;

    const userMsg = { role: 'user', content: chatInput, time: new Date().toLocaleTimeString() };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: chatInput,
          financials: result.financials,
          history: chatMessages.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();

      if (data.success) {
        setChatMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.reply, 
          time: new Date().toLocaleTimeString() 
        }]);
      }
    } catch (err) {
      console.error(err);
    }
    setIsChatLoading(false);
  };

  const exportPDF = async () => {
    if (!dashboardRef.current) return;
    const canvas = await html2canvas(dashboardRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save('financial-report.pdf');
  };

  const newAnalysis = () => {
    setResult(null);
    setFileName('');
    setChatMessages([]);
    setShowTable(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const f = result?.financials;
  const score = f ? Math.round(f.score) : 0;
  const scoreClass = score >= 80 ? 'excellent' : score >= 60 ? 'good' : score >= 40 ? 'warning' : 'danger';
  const scoreLabel = score >= 80 ? t.scoreExcellent : score >= 60 ? t.scoreGood : score >= 40 ? t.scoreWarning : t.scoreWeak;

  const pScore = f ? Math.min(f.netMargin * 2, 100) : 0;
  const lScore = f ? Math.min(f.currentRatio * 20, 100) : 0;
  const sScore = f ? Math.min((1 - f.debtRatio) * 100, 100) : 0;
  const eScore = f ? Math.min(f.assetTurnover * 30, 100) : 0;

  const metrics = f ? [
    { icon: MoneyBillWave, color: 'blue', label: t.totalRevenue, value: formatCurrency(f.totalRevenue), change: f.revenueGrowth.toFixed(1) + '%', changeType: f.revenueGrowth >= 0 ? 'positive' : 'negative' },
    { icon: Wallet, color: 'cyan', label: t.totalExpenses, value: formatCurrency(f.totalExpenses), change: f.expenseGrowth.toFixed(1) + '%', changeType: f.expenseGrowth >= 0 ? 'negative' : 'positive' },
    { icon: Coins, color: 'green', label: t.netProfit, value: formatCurrency(f.netProfit), change: f.netMargin.toFixed(1) + '%', changeType: f.netProfit >= 0 ? 'positive' : 'negative' },
    { icon: Percentage, color: 'orange', label: t.profitMargin, value: f.netMargin.toFixed(1) + '%', change: 'Target: 20%+', changeType: 'neutral' },
    { icon: Tint, color: 'blue', label: t.currentRatio, value: f.currentRatio.toFixed(2), change: 'Target: >1.5', changeType: f.currentRatio >= 1.5 ? 'positive' : 'warning' },
    { icon: ShieldAlt, color: 'green', label: t.debtRatio, value: (f.debtRatio * 100).toFixed(1) + '%', change: 'Target: <50%', changeType: f.debtRatio < 0.5 ? 'positive' : 'negative' },
    { icon: Fire, color: 'red', label: t.burnRate, value: formatCurrency(f.burnRate), change: f.cashRunway.toFixed(1) + ' ' + t.months, changeType: f.cashRunway > 6 ? 'positive' : 'negative' },
    { icon: TrendingUp, color: 'cyan', label: t.roa, value: f.roa.toFixed(1) + '%', change: t.industryAvg + ': 5-10%', changeType: 'neutral' }
  ] : [];

  const chartColors = {
    primary: '#6366f1',
    secondary: '#06b6d4',
    success: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b'
  };

  return (
    <div className="min-h-screen bg-bg-dark">
      {/* Background Animation */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="orb w-96 h-96 bg-primary -top-24 -right-24"></div>
        <div className="orb w-72 h-72 bg-secondary -bottom-12 -left-12" style={{animationDelay: '-5s'}}></div>
        <div className="orb w-60 h-60 bg-accent top-1/2 left-1/2" style={{animationDelay: '-10s'}}></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border backdrop-blur-lg bg-bg-dark/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <ChartLine className="w-8 h-8 text-primary" />
              <span className="text-2xl font-extrabold gradient-text">Financial AI Pro</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#upload" className="text-text-secondary hover:text-text-primary transition-colors">{t.home}</a>
              <a href="#features" className="text-text-secondary hover:text-text-primary transition-colors">{t.features}</a>
              <a href="#about" className="text-text-secondary hover:text-text-primary transition-colors">{t.about}</a>
              <button onClick={() => setIsArabic(!isArabic)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-card border border-border hover:border-primary transition-all">
                <Globe className="w-4 h-4" />
                <span>{isArabic ? 'English' : 'العربية'}</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-bg-dark/95 z-50 flex flex-col items-center justify-center backdrop-blur-lg">
          <div className="w-20 h-20 border-4 border-border border-t-primary rounded-full loading-spinner mb-8"></div>
          <div className="text-2xl font-bold mb-2">{t.loading}</div>
          <div className="text-text-secondary mb-8">{t.loadingSub}</div>
          <div className="flex flex-col gap-4 w-80">
            {[t.step1, t.step2, t.step3, t.step4].map((step, i) => (
              <div key={i} className={`flex items-center gap-4 transition-opacity ${i < loadingStep ? 'opacity-100' : i === loadingStep ? 'opacity-100' : 'opacity-30'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${i < loadingStep ? 'bg-success text-white' : 'bg-bg-card border-2 border-border'}`}>
                  {i < loadingStep ? '✓' : i + 1}
                </div>
                <span className="text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        {!result && (
          <section className="text-center py-16">
            <h1 className="text-4xl md:text-6xl font-black mb-6 gradient-text leading-tight">{t.title}</h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">{t.subtitle}</p>
            <div className="flex justify-center gap-8 md:gap-12 flex-wrap">
              <div className="text-center"><div className="text-3xl md:text-4xl font-extrabold gradient-text">15+</div><div className="text-text-secondary text-sm mt-1">{t.stat1}</div></div>
              <div className="text-center"><div className="text-3xl md:text-4xl font-extrabold gradient-text">AI</div><div className="text-text-secondary text-sm mt-1">{t.stat2}</div></div>
              <div className="text-center"><div className="text-3xl md:text-4xl font-extrabold gradient-text">100%</div><div className="text-text-secondary text-sm mt-1">{t.stat3}</div></div>
            </div>
          </section>
        )}

        {/* Upload Section */}
        {!result && (
          <section id="upload" className="max-w-4xl mx-auto mb-12">
            <div className="bg-bg-card rounded-3xl p-8 md:p-12 border border-border relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary"></div>
              <div 
                className={`upload-area rounded-2xl p-12 md:p-16 text-center cursor-pointer ${isDragOver ? 'dragover' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('fileInput').click()}
              >
                <Upload className="w-16 h-16 text-primary mx-auto mb-6" />
                <h3 className="text-xl md:text-2xl font-bold mb-3">{t.dragText}</h3>
                <p className="text-text-secondary mb-6">{t.supportText}</p>
                <button className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  {t.chooseBtn}
                </button>
                {fileName && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-success bg-success/10 px-4 py-2 rounded-lg">
                    <CheckCircle className="w-5 h-5" />
                    <span>{fileName}</span>
                  </div>
                )}
                <button 
                  onClick={(e) => { e.stopPropagation(); loadSampleData(); }}
                  className="mt-4 block mx-auto text-text-secondary border-2 border-dashed border-border hover:border-primary hover:text-primary px-6 py-2 rounded-lg transition-all"
                >
                  <Play className="w-4 h-4 inline mr-2" />
                  {t.sampleBtn}
                </button>
              </div>
              <input type="file" id="fileInput" accept=".xlsx,.xls" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
            </div>
          </section>
        )}

        {/* Dashboard */}
        {result && (
          <div ref={dashboardRef} className="animate-fadeIn">
            {/* Dashboard Header */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <h2 className="text-3xl font-extrabold">{t.dashboard}</h2>
              <div className="flex gap-3 flex-wrap">
                <button onClick={exportPDF} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bg-card border border-border hover:border-primary transition-all">
                  <FilePdf className="w-5 h-5" /> {t.exportPdf}
                </button>
                <button onClick={newAnalysis} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bg-card border border-border hover:border-primary transition-all">
                  <RotateCcw className="w-5 h-5" /> {t.newAnalysis}
                </button>
                <button onClick={() => document.getElementById('chat').scrollIntoView({ behavior: 'smooth' })} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all">
                  <Bot className="w-5 h-5" /> {t.chatWithAi}
                </button>
              </div>
            </div>

            {/* Score Section */}
            <div className="bg-bg-card rounded-3xl p-8 mb-8 border border-border relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary"></div>
              <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                <h3 className="text-xl font-bold">{t.scoreTitle}</h3>
                <span className={`px-5 py-2 rounded-full font-bold text-sm border ${
                  scoreClass === 'excellent' ? 'bg-success/20 text-success border-success' :
                  scoreClass === 'good' ? 'bg-secondary/20 text-secondary border-secondary' :
                  scoreClass === 'warning' ? 'bg-warning/20 text-warning border-warning' :
                  'bg-danger/20 text-danger border-danger'
                }`}>{scoreLabel}</span>
              </div>
              <div className="flex flex-wrap items-center gap-8">
                <div className="relative w-44 h-44 flex-shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="var(--bg-card-hover)" strokeWidth="8" />
                    <circle cx="50" cy="50" r="45" fill="none" stroke="url(#grad)" strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 45}
                      strokeDashoffset={2 * Math.PI * 45 * (1 - score / 100)}
                      className="score-circle-progress"
                    />
                    <defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6366f1"/><stop offset="100%" stopColor="#06b6d4"/></linearGradient></defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-5xl font-black">{score}</div>
                </div>
                <div className="flex-1 min-w-[250px] space-y-4">
                  {[
                    { label: t.profitability, score: pScore, color: 'bg-success' },
                    { label: t.liquidity, score: lScore, color: 'bg-secondary' },
                    { label: t.stability, score: sScore, color: 'bg-primary' },
                    { label: t.efficiency, score: eScore, color: 'bg-warning' }
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1 text-sm">
                        <span>{item.label}</span>
                        <span>{Math.round(item.score)}%</span>
                      </div>
                      <div className="h-2 bg-bg-card-hover rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${item.color} score-bar-fill`} style={{ width: `${item.score}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {metrics.map((m, i) => (
                <div key={i} className="bg-bg-card rounded-2xl p-6 border border-border card-hover">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    m.color === 'blue' ? 'bg-primary/20 text-primary' :
                    m.color === 'cyan' ? 'bg-secondary/20 text-secondary' :
                    m.color === 'green' ? 'bg-success/20 text-success' :
                    m.color === 'orange' ? 'bg-warning/20 text-warning' :
                    'bg-danger/20 text-danger'
                  }`}>
                    <m.icon className="w-6 h-6" />
                  </div>
                  <div className="text-text-secondary text-sm mb-1">{m.label}</div>
                  <div className="text-2xl font-extrabold mb-2">{m.value}</div>
                  <div className={`text-sm flex items-center gap-1 ${
                    m.changeType === 'positive' ? 'text-success' : m.changeType === 'negative' ? 'text-danger' : 'text-text-secondary'
                  }`}>
                    {m.changeType === 'positive' ? <ArrowUp className="w-4 h-4" /> : m.changeType === 'negative' ? <ArrowDown className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                    {m.change}
                  </div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
              <div className="bg-bg-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><PieChart className="w-5 h-5 text-primary" /> {t.pieChart}</h3>
                <div className="h-72">
                  <Doughnut data={{
                    labels: [isArabic ? 'الإيرادات' : 'Revenue', isArabic ? 'المصروفات' : 'Expenses', isArabic ? 'صافي الربح' : 'Net Profit'],
                    datasets: [{ data: [f.totalRevenue, f.totalExpenses, Math.max(f.netProfit, 0)], backgroundColor: [chartColors.primary, chartColors.danger, chartColors.success], borderWidth: 0 }]
                  }} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } } }} />
                </div>
              </div>
              <div className="bg-bg-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-primary" /> {t.barChart}</h3>
                <div className="h-72">
                  <Bar data={{
                    labels: [isArabic ? 'هامش الربح' : 'Net Margin', isArabic ? 'ROA' : 'ROA', isArabic ? 'ROE' : 'ROE', isArabic ? 'نمو الإيرادات' : 'Revenue Growth'],
                    datasets: [{ label: '%', data: [f.netMargin, f.roa, f.roe, f.revenueGrowth], backgroundColor: [chartColors.primary, chartColors.secondary, chartColors.success, chartColors.warning], borderRadius: 8 }]
                  }} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } }, x: { grid: { display: false }, ticks: { color: '#94a3b8' } } } }} />
                </div>
              </div>
              <div className="bg-bg-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><LineChart className="w-5 h-5 text-primary" /> {t.lineChart}</h3>
                <div className="h-72">
                  <Line data={{
                    labels: f.months,
                    datasets: [
                      { label: isArabic ? 'الإيرادات' : 'Revenue', data: f.monthlyRevenue, borderColor: chartColors.primary, backgroundColor: chartColors.primary + '20', fill: true, tension: 0.4 },
                      { label: isArabic ? 'المصروفات' : 'Expenses', data: f.monthlyExpenses, borderColor: chartColors.danger, backgroundColor: chartColors.danger + '20', fill: true, tension: 0.4 },
                      { label: isArabic ? 'النقد' : 'Cash', data: f.monthlyCash, borderColor: chartColors.success, backgroundColor: chartColors.success + '20', fill: true, tension: 0.4 }
                    ]
                  }} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } }, x: { grid: { display: false }, ticks: { color: '#94a3b8' } } } }} />
                </div>
              </div>
              <div className="bg-bg-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Radar className="w-5 h-5 text-primary" /> {t.radarChart}</h3>
                <div className="h-72">
                  <RadarChart data={{
                    labels: [isArabic ? 'الأصول' : 'Assets', isArabic ? 'الالتزامات' : 'Liabilities', isArabic ? 'حقوق الملكية' : 'Equity', isArabic ? 'النقد' : 'Cash', isArabic ? 'المخزون' : 'Inventory'],
                    datasets: [{ label: isArabic ? 'القيمة' : 'Value', data: [f.totalAssets/1000, f.totalLiabilities/1000, f.totalEquity/1000, f.totalCash/1000, f.totalInventory/1000], backgroundColor: chartColors.primary + '30', borderColor: chartColors.primary, pointBackgroundColor: chartColors.primary }]
                  }} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { r: { grid: { color: 'rgba(255,255,255,0.05)' }, pointLabels: { color: '#94a3b8' }, ticks: { color: '#94a3b8', backdropColor: 'transparent' } } } }} />
                </div>
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-bg-card rounded-3xl p-8 mb-8 border border-border relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-success to-secondary"></div>
              <div className="flex items-center gap-3 mb-6">
                <Brain className="w-8 h-8 text-success animate-pulse" />
                <h2 className="text-2xl font-bold">{t.aiInsights}</h2>
              </div>
              <div className="space-y-4">
                {result.insights?.map((insight, i) => (
                  <div key={i} className={`bg-bg-dark/50 rounded-xl p-5 border-r-4 transition-all hover:bg-bg-card-hover hover:translate-x-1 ${
                    insight.type === 'summary' ? 'border-r-primary' :
                    insight.type === 'risk' ? 'border-r-danger' :
                    insight.type === 'opportunity' ? 'border-r-success' :
                    'border-r-warning'
                  }`}>
                    <div className={`flex items-center gap-2 mb-2 font-bold text-sm ${
                      insight.type === 'summary' ? 'text-primary' :
                      insight.type === 'risk' ? 'text-danger' :
                      insight.type === 'opportunity' ? 'text-success' :
                      'text-warning'
                    }`}>
                      {insight.type === 'summary' && <ClipboardList className="w-4 h-4" />}
                      {insight.type === 'risk' && <AlertTriangle className="w-4 h-4" />}
                      {insight.type === 'opportunity' && <Lightbulb className="w-4 h-4" />}
                      {insight.type === 'recommendation' && <CheckCircle2 className="w-4 h-4" />}
                      {insight.title}
                    </div>
                    <div className="text-text-secondary leading-relaxed whitespace-pre-line">{insight.text}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Chat */}
            <div id="chat" className="bg-bg-card rounded-3xl p-6 mb-8 border border-border relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-warning to-danger"></div>
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="w-7 h-7 text-accent" />
                <h2 className="text-xl font-bold">{t.aiAdvisor}</h2>
              </div>
              <div className="bg-bg-dark rounded-2xl p-4 mb-4 h-80 overflow-y-auto space-y-3">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`chat-message ${msg.role === 'user' ? 'text-left' : 'text-right'}`}>
                    <div className={`inline-block px-4 py-3 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white rounded-bl-sm' 
                        : 'bg-bg-card-hover border border-border rounded-br-sm text-text-primary'
                    }`}>
                      {msg.content}
                    </div>
                    <div className="text-xs text-text-secondary mt-1">{msg.time}</div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="text-right">
                    <div className="inline-block px-4 py-3 rounded-2xl bg-bg-card-hover border border-border rounded-br-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChat()}
                  placeholder={t.chatPlaceholder}
                  className="flex-1 bg-bg-dark border border-border rounded-xl px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none transition-all"
                />
                <button onClick={sendChat} className="bg-gradient-to-r from-primary to-secondary text-white px-5 py-3 rounded-xl font-bold hover:shadow-lg transition-all hover:scale-105">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-bg-card rounded-3xl p-6 mb-8 border border-border">
              <button onClick={() => setShowTable(!showTable)} className="flex items-center gap-2 text-lg font-bold mb-4 hover:text-primary transition-colors">
                <Table className="w-5 h-5" />
                {t.dataTable}
                {showTable ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              {showTable && result.rawData && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-border">
                        {Object.keys(result.rawData[0]).map((h, i) => (
                          <th key={i} className="text-right py-3 px-4 font-bold bg-bg-card-hover">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {result.rawData.map((row, i) => (
                        <tr key={i} className="border-b border-border hover:bg-primary/5 transition-colors">
                          {Object.values(row).map((v, j) => (
                            <td key={j} className="py-3 px-4 text-text-secondary">{typeof v === 'number' ? v.toLocaleString() : v}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="text-center py-10 border-t border-border mt-12">
        <p>Financial AI Analyzer Pro <span className="text-danger animate-heartbeat inline-block">♥</span></p>
        <p className="text-text-secondary mt-2">{t.footer}</p>
      </footer>
    </div>
  );
}
