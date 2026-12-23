export function exportToCSV(transactions) {
  const headers = ['ID', 'Merchant', 'Category', 'Date', 'Status', 'Amount'];
  const rows = transactions.map((t) => [
    t.id,
    `"${String(t.merchant).replace(/"/g, '""')}"`,
    t.category,
    t.date,
    t.status,
    t.amount.toFixed(2),
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `spendflow-expenses-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  return lines
    .slice(1)
    .map((line) => {
      const cols = line.split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
      if (cols.length < 6) return null;
      const amount = parseFloat(cols[5]);
      if (isNaN(amount) || amount <= 0) return null;

      return {
        id: cols[0] || `TXN-${Math.floor(200 + Math.random() * 800)}`,
        merchant: cols[1] || 'Imported Expense',
        category: cols[2] || 'SaaS Tools',
        date: cols[3] || new Date().toISOString().slice(0, 10),
        status: cols[4] === 'Pending' ? 'Pending' : 'Paid',
        amount,
      };
    })
    .filter(Boolean);
}