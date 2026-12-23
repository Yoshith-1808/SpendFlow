import { useMemo, useState } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import SpotlightCard from './SpotlightCard';

const COLORS = ['#c1121f', '#161412', '#780000', '#d95d39', '#a89f91'];

export default function CategoryDonut({ transactions }) {
    const [activeIndex, setActiveIndex] = useState(null);

    const { chartData, total } = useMemo(() => {
        const map = transactions.reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + t.amount;
            return acc;
        }, {});
        const totalSum = Object.values(map).reduce((a, b) => a + b, 0);
        const items = Object.entries(map)
            .map(([name, value]) => ({
                name,
                value: Number(value.toFixed(2)),
                pct: totalSum ? Math.round((value / totalSum) * 100) : 0,
            }))
            .sort((a, b) => b.value - a.value);
        return { chartData: items, total: totalSum };
    }, [transactions]);

    return (
        <SpotlightCard delay={0.36}>
            <div className="card-header">
                <div>
                    <h3>Category Breakdown</h3>
                    <p className="card-sub">Live spend share by department</p>
                </div>
            </div>

            <div className="donut-layout">
                <div className="donut-wrap">
                    <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={64}
                                outerRadius={88}
                                paddingAngle={4}
                                stroke="none"
                                animationDuration={1100}
                                onMouseEnter={(_, idx) => setActiveIndex(idx)}
                                onMouseLeave={() => setActiveIndex(null)}
                            >
                                {chartData.map((entry, idx) => (
                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[idx % COLORS.length]}
                                        opacity={activeIndex === null || activeIndex === idx ? 1 : 0.35}
                                        style={{ transition: 'opacity 0.2s ease', cursor: 'pointer' }}
                                    />
                                ))}
                            </Pie>
                            <Tooltip
                                content={({ active, payload }) =>
                                    active && payload?.length ? (
                                        <div className="glass-tooltip">
                                            <div className="tooltip-label">{payload[0].name}</div>
                                            <strong>${payload[0].value.toLocaleString()}</strong>
                                        </div>
                                    ) : null
                                }
                            />
                        </PieChart>
                    </ResponsiveContainer>

                    <div className="donut-center">
                        <span className="donut-total">${Math.round(total).toLocaleString()}</span>
                        <span className="donut-label">Total Spend</span>
                    </div>
                </div>

                <ul className="donut-legend">
                    {chartData.map((item, idx) => (
                        <li
                            key={item.name}
                            className={activeIndex === idx ? 'highlighted' : ''}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onMouseLeave={() => setActiveIndex(null)}
                        >
                            <span className="legend-left">
                                <i className="dot" style={{ background: COLORS[idx % COLORS.length] }} />
                                {item.name}
                            </span>
                            <span className="legend-pct">{item.pct}%</span>
                        </li>
                    ))}
                </ul>
            </div>
        </SpotlightCard>
    );
}