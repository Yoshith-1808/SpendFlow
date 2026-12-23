import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wallet,
  Target,
  TrendingUp,
  RefreshCw,
  Plus,
  Download,
  Upload,
  RotateCcw,
} from 'lucide-react';
import Sidebar from './components/Sidebar';
import SpotlightCard from './components/SpotlightCard';
import AnimatedNumber from './components/AnimatedNumber';
import SpendingChart from './components/SpendingChart';
import CategoryDonut from './components/CategoryDonut';
import TransactionsTable from './components/TransactionsTable';
import AddExpenseModal from './components/AddExpenseModal';
import Toast from './components/Toast';
import { INITIAL_TRANSACTIONS, MONTHLY_BUDGET, MONTHLY_TRENDS } from './data/mockData';
import { exportToCSV, parseCSV } from './data/csvUtils';

const STORAGE_KEY = 'spendflow_transactions_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [theme, setTheme] = useState(() => localStorage.getItem('spendflow_theme') || 'light');
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('spendflow_theme', theme);
  }, [theme]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const stats = useMemo(() => {
    const totalSpend = transactions.reduce((sum, t) => sum + t.amount, 0);
    const budgetUsedPct = Math.min((totalSpend / MONTHLY_BUDGET) * 100, 100);
    const savingsRate = Math.max(((MONTHLY_BUDGET - totalSpend) / MONTHLY_BUDGET) * 100, 0);
    const recurringCount = transactions.filter(
      (t) => t.category === 'SaaS Tools' || t.category === 'Infrastructure'
    ).length;
    return { totalSpend, budgetUsedPct, savingsRate, recurringCount };
  }, [transactions]);

  const handleAddExpense = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
    showToast(`Added ${newTx.merchant} ($${newTx.amount.toFixed(2)})`);
  };

  const handleDeleteExpense = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast('Transaction removed');
  };

  const handleExport = () => {
    exportToCSV(transactions);
    showToast(`Exported ${transactions.length} transactions to CSV`);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const imported = parseCSV(ev.target.result);
      if (imported.length) {
        setTransactions((prev) => [...imported, ...prev]);
        showToast(`Imported ${imported.length} transactions`);
      } else {
        showToast('No valid rows found in CSV');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetDemo = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    showToast('Reset to demo dataset');
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main className="main-content">
        <header className="top-header">
          <div>
            <h1>Expense &amp; Analytics</h1>
            <p>Real-time spend tracking and budget optimization</p>
          </div>
          <div className="header-actions">
            <button className="btn-secondary" onClick={handleExport}>
              <Download size={15} /> Export CSV
            </button>
            <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
              <Plus size={16} /> Add Expense
            </button>
          </div>
        </header>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          style={{ display: 'none' }}
          onChange={handleImport}
        />

        {(activeTab === 'overview' || activeTab === 'analytics') && (
          <section className="kpi-grid">
            <SpotlightCard delay={0.05}>
              <div className="kpi-top">
                <span>Total Spend</span>
                <Wallet size={16} />
              </div>
              <div className="kpi-value">
                <AnimatedNumber value={stats.totalSpend} prefix="$" decimals={2} />
              </div>
              <span className="kpi-badge">+12.4% vs last month</span>
            </SpotlightCard>

            <SpotlightCard delay={0.12}>
              <div className="kpi-top">
                <span>Monthly Budget</span>
                <Target size={16} />
              </div>
              <div className="kpi-value">
                <AnimatedNumber value={MONTHLY_BUDGET} prefix="$" decimals={0} />
              </div>
              <div className="progress-track">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.budgetUsedPct}%` }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </SpotlightCard>

            <SpotlightCard delay={0.19}>
              <div className="kpi-top">
                <span>Savings Rate</span>
                <TrendingUp size={16} />
              </div>
              <div className="kpi-value">
                <AnimatedNumber value={stats.savingsRate} suffix="%" decimals={1} />
              </div>
              <span className="kpi-badge">On track for Q4</span>
            </SpotlightCard>

            <SpotlightCard delay={0.26}>
              <div className="kpi-top">
                <span>Recurring Bills</span>
                <RefreshCw size={16} />
              </div>
              <div className="kpi-value">
                <AnimatedNumber value={stats.recurringCount} suffix=" Active" />
              </div>
              <span className="kpi-badge">Auto-tracked</span>
            </SpotlightCard>
          </section>
        )}

        {(activeTab === 'overview' || activeTab === 'analytics') && (
          <section className="charts-grid">
            <SpendingChart data={MONTHLY_TRENDS} />
            <CategoryDonut transactions={transactions} />
          </section>
        )}

        {activeTab === 'export' && (
          <SpotlightCard delay={0.05}>
            <div className="csv-panel">
              <div>
                <h3>CSV Data Management</h3>
                <p className="card-sub">
                  Export your ledger as a CSV, import a CSV file, or reset to demo data.
                </p>
              </div>
              <div className="header-actions">
                <button className="btn-secondary" onClick={() => fileInputRef.current?.click()}>
                  <Upload size={15} /> Import CSV
                </button>
                <button className="btn-primary" onClick={handleExport}>
                  <Download size={15} /> Export CSV
                </button>
                <button className="btn-secondary" onClick={handleResetDemo}>
                  <RotateCcw size={15} /> Reset Demo
                </button>
              </div>
            </div>
          </SpotlightCard>
        )}

        {(activeTab === 'overview' || activeTab === 'transactions') && (
          <TransactionsTable transactions={transactions} onDelete={handleDeleteExpense} />
        )}
      </main>

      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddExpense}
      />
      <Toast message={toast} />
    </div>
  );
}