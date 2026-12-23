import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpDown, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import useDebounce from '../hooks/useDebounce';

const CATEGORIES = ['All', 'Infrastructure', 'SaaS Tools', 'Marketing', 'Finance', 'Office'];
const PAGE_SIZE = 6;

export default function TransactionsTable({ transactions, onDelete }) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [sortBy, setSortBy] = useState({ key: 'date', dir: 'desc' });
    const [page, setPage] = useState(1);

    const debouncedSearch = useDebounce(search, 200);

    const filtered = useMemo(() => {
        const q = debouncedSearch.trim().toLowerCase();
        return transactions
            .filter((t) => (category === 'All' ? true : t.category === category))
            .filter(
                (t) =>
                    !q ||
                    t.merchant.toLowerCase().includes(q) ||
                    t.category.toLowerCase().includes(q) ||
                    t.id.toLowerCase().includes(q)
            )
            .sort((a, b) => {
                const mult = sortBy.dir === 'asc' ? 1 : -1;
                if (sortBy.key === 'amount') return (a.amount - b.amount) * mult;
                return a.date.localeCompare(b.date) * mult;
            });
    }, [transactions, debouncedSearch, category, sortBy]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    const toggleSort = (key) => {
        setSortBy((prev) =>
            prev.key === key
                ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
                : { key, dir: 'desc' }
        );
    };

    return (
        <SpotlightCard delay={0.42}>
            <div className="table-toolbar">
                <div>
                    <h3>Recent Transactions</h3>
                    <p className="card-sub">{filtered.length} matching records</p>
                </div>

                <div className="table-controls">
                    <div className="search-box">
                        <Search size={15} />
                        <input
                            type="text"
                            placeholder="Search merchant, category, ID..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                        />
                    </div>

                    <div className="filter-pills">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => {
                                    setCategory(cat);
                                    setPage(1);
                                }}
                                className={`pill-btn ${category === cat ? 'active' : ''}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="table-wrap">
                <table className="tx-table">
                    <thead>
                        <tr>
                            <th>Merchant</th>
                            <th>Category</th>
                            <th className="sortable" onClick={() => toggleSort('date')}>
                                Date <ArrowUpDown size={13} />
                            </th>
                            <th>Status</th>
                            <th className="sortable right" onClick={() => toggleSort('amount')}>
                                Amount <ArrowUpDown size={13} />
                            </th>
                            <th className="right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence mode="popLayout">
                            {paginated.map((t) => (
                                <motion.tr
                                    key={t.id}
                                    layout
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -16 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <td>
                                        <div className="merchant-name">{t.merchant}</div>
                                        <div className="merchant-id">{t.id}</div>
                                    </td>
                                    <td>
                                        <span className="cat-badge">{t.category}</span>
                                    </td>
                                    <td className="muted">{t.date}</td>
                                    <td>
                                        <span className={`status-badge ${t.status.toLowerCase()}`}>
                                            {t.status}
                                        </span>
                                    </td>
                                    <td className="right amount">-${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                                    <td className="right">
                                        <button
                                            className="icon-del"
                                            title="Delete transaction"
                                            onClick={() => onDelete(t.id)}
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            <div className="pagination">
                <span className="muted">
                    Page {safePage} of {totalPages}
                </span>
                <div className="page-btns">
                    <button disabled={safePage <= 1} onClick={() => setPage((p) => p - 1)}>
                        <ChevronLeft size={15} /> Prev
                    </button>
                    <button disabled={safePage >= totalPages} onClick={() => setPage((p) => p + 1)}>
                        Next <ChevronRight size={15} />
                    </button>
                </div>
            </div>
        </SpotlightCard>
    );
}