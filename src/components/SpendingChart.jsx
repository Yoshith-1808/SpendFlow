import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts';
import SpotlightCard from './SpotlightCard';

function GlassTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="glass-tooltip">
            <div className="tooltip-label">{label} 2026</div>
            {payload.map((entry) => (
                <div key={entry.dataKey} className="tooltip-row">
                    <span className="tooltip-dot" style={{ background: entry.color }} />
                    <span className="tooltip-name">{entry.name}:</span>
                    <strong>${entry.value.toLocaleString()}</strong>
                </div>
            ))}
        </div>
    );
}

export default function SpendingChart({ data }) {
    return (
        <SpotlightCard delay={0.3}>
            <div className="card-header">
                <div>
                    <h3>Monthly Spending Trends</h3>
                    <p className="card-sub">Current period vs. previous period</p>
                </div>
                <div className="chart-legend-inline">
                    <span><i className="dot" style={{ background: '#c1121f' }} /> Current</span>
                    <span><i className="dot" style={{ background: '#a89f91' }} /> Previous</span>
                </div>
            </div>

            <div style={{ width: '100%', height: 270 }}>
                <ResponsiveContainer>
                    <AreaChart data={data} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                        <defs>
                            <linearGradient id="crimsonFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#c1121f" stopOpacity={0.35} />
                                <stop offset="100%" stopColor="#c1121f" stopOpacity={0} />
                            </linearGradient>
                            <filter id="crimsonGlow" height="200%">
                                <feGaussianBlur stdDeviation="3" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        <CartesianGrid stroke="rgba(168,159,145,0.2)" strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" stroke="#8a8175" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis
                            stroke="#8a8175"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(v) => `$${v / 1000}k`}
                        />
                        <Tooltip content={<GlassTooltip />} cursor={{ stroke: 'rgba(193,18,31,0.35)', strokeDasharray: '4 4' }} />

                        <Area
                            type="monotone"
                            dataKey="previous"
                            name="Previous"
                            stroke="#a89f91"
                            strokeWidth={1.8}
                            strokeDasharray="5 5"
                            fill="none"
                            animationDuration={1000}
                        />
                        <Area
                            type="monotone"
                            dataKey="current"
                            name="Current"
                            stroke="#c1121f"
                            strokeWidth={3}
                            fill="url(#crimsonFill)"
                            filter="url(#crimsonGlow)"
                            activeDot={{ r: 6, fill: '#c1121f', stroke: '#faf8f5', strokeWidth: 2 }}
                            animationDuration={1300}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </SpotlightCard>
    );
}