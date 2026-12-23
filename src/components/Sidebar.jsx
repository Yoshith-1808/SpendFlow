import { motion } from 'framer-motion';
import { LayoutDashboard, Receipt, PieChart, Upload, Sun, Moon } from 'lucide-react';

const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'analytics', label: 'Analytics', icon: PieChart },
    { id: 'export', label: 'Import / Export', icon: Upload },
];

export default function Sidebar({ activeTab, setActiveTab, theme, onToggleTheme }) {
    return (
        <aside className="sidebar">
            <div>
                <div className="brand">
                    <div className="brand-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M5 15.5C5 12.5 7.5 10.5 11 10.5H13C16.5 10.5 19 8.5 19 5.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                            <path d="M5 18.5C5 15.5 7.5 13.5 11 13.5H13C16.5 13.5 19 11.5 19 8.5" stroke="#c1121f" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span>SpendFlow</span>
                </div>

                <nav className="nav-list" style={{ marginTop: 28 }}>
                    {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                        const isActive = activeTab === id;
                        return (
                            <button
                                key={id}
                                onClick={() => setActiveTab(id)}
                                className={`nav-btn ${isActive ? 'active' : ''}`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="active-nav"
                                        className="nav-pill"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                                <Icon size={18} className="nav-icon" />
                                <span className="nav-label">{label}</span>
                            </button>
                        );
                    })}
                </nav>
            </div>

            <button className="theme-toggle" onClick={onToggleTheme}>
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
        </aside>
    );
}