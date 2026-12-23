import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const CATEGORIES = ['Infrastructure', 'SaaS Tools', 'Marketing', 'Finance', 'Office'];

export default function AddExpenseModal({ isOpen, onClose, onAdd }) {
    const [merchant, setMerchant] = useState('');
    const [category, setCategory] = useState('SaaS Tools');
    const [amount, setAmount] = useState('');
    const [status, setStatus] = useState('Paid');

    const handleSubmit = (e) => {
        e.preventDefault();
        const numericAmount = parseFloat(amount);
        if (!merchant.trim() || isNaN(numericAmount) || numericAmount <= 0) return;

        onAdd({
            id: `TXN-${Math.floor(200 + Math.random() * 800)}`,
            merchant: merchant.trim(),
            category,
            date: new Date().toISOString().slice(0, 10),
            status,
            amount: numericAmount,
        });

        setMerchant('');
        setAmount('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="modal-glass"
                        initial={{ opacity: 0, scale: 0.92, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 16 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <h3>Add New Expense</h3>
                            <button className="icon-del" onClick={onClose}>
                                <X size={18} />
                            </button>
                        </div>

                        <form className="modal-form" onSubmit={handleSubmit}>
                            <label>
                                Merchant
                                <input
                                    type="text"
                                    placeholder="e.g., OpenAI API"
                                    value={merchant}
                                    onChange={(e) => setMerchant(e.target.value)}
                                    required
                                />
                            </label>

                            <div className="form-row">
                                <label>
                                    Amount ($)
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        placeholder="450.00"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        required
                                    />
                                </label>

                                <label>
                                    Category
                                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                        {CATEGORIES.map((c) => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <label>
                                Status
                                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                                    <option value="Paid">Paid</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </label>

                            <div className="modal-actions">
                                <button type="button" className="btn-ghost" onClick={onClose}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Save Expense
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}