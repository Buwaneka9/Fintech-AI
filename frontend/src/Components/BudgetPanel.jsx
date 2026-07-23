import React, { useEffect, useState } from 'react';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from 'recharts';

const COLORS = ['#4ADE80', '#60A5FA', '#FBBF24', '#F87171', '#C084FC', '#34D399'];

const data = [
    { name: 'Software Subscriptions', value: 650 },
    { name: 'Hardware and Equipment', value: 420 },
    { name: 'Cloud Services', value: 320 },
    { name: 'IT Support and Maintenance', value: 260 },
    { name: 'Internet and Connectivity', value: 180 },
    { name: 'Cybersecurity', value: 210 },
];

const totalBudget = 5000;
const totalSpent = data.reduce((s, d) => s + d.value, 0);

function useCountUp(target, duration = 900) {
    const [value, setValue] = useState(0);
    useEffect(() => {
        let start = null;
        let rafId;
        const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            setValue(Math.round(progress * target));
            if (progress < 1) rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, [target, duration]);
    return value;
}

const BudgetPanel = () => {
    const animatedTotal = useCountUp(totalBudget);
    const animatedSpent = useCountUp(totalSpent);
    const remaining = Math.max(totalBudget - animatedSpent, 0);
    const spentPct = Math.round((animatedSpent / totalBudget) * 100);

    return (
        <aside className="w-full max-w-sm">
            <div className="space-y-4">
                {/* Monthly Budget Summary */}
                <div className="bg-[#142040] border" style={{ borderColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderStyle: 'solid' }}>
                    <div className="px-4 py-4">
                        <h3 className="text-white font-semibold text-lg mb-3">Monthly Budget Summary</h3>
                        <div className="flex items-center gap-4">
                            <div style={{ width: 140, height: 140 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={data}
                                            innerRadius={40}
                                            outerRadius={60}
                                            dataKey="value"
                                            startAngle={90}
                                            endAngle={-270}
                                        >
                                            {data.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <div className="text-white/80">
                                        <div className="text-sm">Total Budget</div>
                                        <div className="text-xl font-semibold">${animatedTotal.toLocaleString()}</div>
                                    </div>

                                    <div className="text-right">
                                        <div className="text-sm text-red-400">Spent</div>
                                        <div className="text-xl font-semibold text-red-300">${animatedSpent.toLocaleString()}</div>
                                    </div>
                                </div>

                                <div className="mt-3">
                                    <div className="flex items-center justify-between text-white/80 text-sm mb-1">
                                        <span>Remaining</span>
                                        <span className="text-green-300 font-semibold">${remaining.toLocaleString()}</span>
                                    </div>

                                    <div className="w-full bg-white/6 rounded-full h-3 overflow-hidden">
                                        <div
                                            className="h-3 rounded-full"
                                            style={{
                                                width: `${Math.min(spentPct, 100)}%`,
                                                background: 'linear-gradient(90deg,#4ADE80,#60A5FA)',
                                                transition: 'width 800ms ease',
                                            }}
                                        />
                                    </div>

                                    <div className="text-xs text-white/60 mt-2">{spentPct}% used</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Spending by Category */}
                <div className="bg-[#142040] border" style={{ borderColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderStyle: 'solid' }}>
                    <div className="px-4 py-4">
                        <h3 className="text-white font-semibold text-lg mb-3">Spending by Category</h3>
                        <div className="space-y-3">
                            {data.map((cat, i) => {
                                const budget = Math.round((cat.value / totalSpent) * totalBudget);
                                const pct = Math.round((cat.value / budget) * 100) || 0;
                                const warn = pct >= 85 && pct <= 100;
                                const over = pct > 100;
                                return (
                                    <div key={cat.name} className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span style={{ width: 10, height: 10, background: COLORS[i % COLORS.length], borderRadius: 4, display: 'inline-block' }} />
                                            <div className="text-white/90">{cat.name}</div>
                                        </div>

                                        <div className="flex-1 ml-4">
                                            <div className="flex items-center justify-between text-xs text-white/70 mb-1">
                                                <div>{`$${cat.value}/${budget}`}</div>
                                                <div className="flex items-center gap-2">
                                                    {warn && (
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M12 2L2 22h20L12 2z" fill="#FBBF24" />
                                                            <path d="M11 10h2v5h-2zM11 16h2v2h-2z" fill="#1F2937" />
                                                        </svg>
                                                    )}
                                                    {over && (
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <circle cx="12" cy="12" r="10" fill="#F87171" />
                                                            <path d="M15 9L9 15M9 9l6 6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="w-full bg-white/6 rounded-full h-2 overflow-hidden">
                                                <div
                                                    style={{
                                                        width: `${Math.min(pct, 100)}%`,
                                                        height: '100%',
                                                        background: over ? '#F87171' : warn ? '#FBBF24' : '#4ADE80',
                                                        transition: 'width 700ms ease',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* AI Tip Card */}
                <div className="bg-[#0f253f] border" style={{ borderColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderStyle: 'solid' }}>
                    <div className="px-4 py-4 flex items-start gap-3">
                        <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D1FAE5] to-[#34D399] flex items-center justify-center font-semibold text-[#062018]">AI</div>
                        </div>
                        <div>
                            <div className="text-white/80 text-sm"><span className="text-green-400 font-semibold">Tip:</span> Try reducing dining out by 20% this month to increase your savings.</div>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default BudgetPanel;
