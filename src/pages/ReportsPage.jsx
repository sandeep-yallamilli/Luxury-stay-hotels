import React, { useState, useMemo } from 'react';
import { useHotel } from '../context/useHotel';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { monthlyRevenueData } from '../data/mockData';
import { FiTrendingUp, FiDollarSign, FiUsers, FiCalendar } from 'react-icons/fi';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '12px 16px', boxShadow: 'var(--shadow-lg)' }}>
                <p style={{ fontWeight: 600, marginBottom: 4, color: 'var(--text-primary)' }}>{label}</p>
                {payload.map((entry, idx) => (
                    <p key={idx} style={{ fontSize: '0.8rem', color: entry.color }}>{entry.name}: ${(entry.value / 1000).toFixed(0)}k</p>
                ))}
            </div>
        );
    }
    return null;
};

export default function ReportsPage() {
    const { rooms, bookings, guests } = useHotel();
    const [period, setPeriod] = useState('monthly');

    const metrics = useMemo(() => {
        const totalRevenue = monthlyRevenueData.reduce((s, d) => s + d.revenue, 0);
        const totalExpenses = monthlyRevenueData.reduce((s, d) => s + d.expenses, 0);
        const totalProfit = monthlyRevenueData.reduce((s, d) => s + d.profit, 0);
        const avgOccupancy = Math.round(rooms.filter(r => r.status === 'occupied').length / rooms.length * 100);
        return { totalRevenue, totalExpenses, totalProfit, avgOccupancy };
    }, [rooms]);

    return (
        <div id="reports-page">
            <div className="page-header">
                <div className="page-header-left"><h2>Reports & Analytics</h2><p>Comprehensive performance insights</p></div>
                <div className="page-header-actions">
                    <div className="tabs">
                        {['weekly', 'monthly', 'yearly'].map(p => (
                            <button key={p} className={`tab ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>{p.charAt(0).toUpperCase() + p.slice(1)}</button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #10b981, #34d399)', '--stat-bg': 'rgba(16,185,129,0.12)', '--stat-color': '#34d399' }}>
                    <div className="stat-icon"><FiDollarSign /></div>
                    <div className="stat-info"><div className="stat-label">Total Revenue</div><div className="stat-value">${(metrics.totalRevenue / 1000).toFixed(0)}k</div><div className="stat-change positive"><FiTrendingUp size={12} /> +14.2%</div></div>
                </div>
                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #f43f5e, #fb7185)', '--stat-bg': 'rgba(244,63,94,0.12)', '--stat-color': '#fb7185' }}>
                    <div className="stat-icon"><FiDollarSign /></div>
                    <div className="stat-info"><div className="stat-label">Total Expenses</div><div className="stat-value">${(metrics.totalExpenses / 1000).toFixed(0)}k</div><div className="stat-change negative"><FiTrendingUp size={12} /> +3.1%</div></div>
                </div>
                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #3b82f6, #60a5fa)', '--stat-bg': 'rgba(59,130,246,0.12)', '--stat-color': '#60a5fa' }}>
                    <div className="stat-icon"><FiCalendar /></div>
                    <div className="stat-info"><div className="stat-label">Avg Occupancy</div><div className="stat-value">{metrics.avgOccupancy}%</div><div className="stat-change positive"><FiTrendingUp size={12} /> +5.8%</div></div>
                </div>
                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #e879f9, #d946ef)', '--stat-bg': 'rgba(217,70,239,0.12)', '--stat-color': '#e879f9' }}>
                    <div className="stat-icon"><FiUsers /></div>
                    <div className="stat-info"><div className="stat-label">Net Profit</div><div className="stat-value">${(metrics.totalProfit / 1000).toFixed(0)}k</div><div className="stat-change positive"><FiTrendingUp size={12} /> +22.5%</div></div>
                </div>
            </div>

            <div className="charts-grid">
                <div className="chart-card" id="revenue-expense-chart">
                    <div className="card-header"><div><h3 className="card-title">Revenue vs Expenses</h3><p className="card-subtitle">Monthly comparison</p></div></div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={monthlyRevenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                            <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                            <YAxis stroke="#6b7280" fontSize={12} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="expenses" name="Expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card" id="profit-trend-chart">
                    <div className="card-header"><div><h3 className="card-title">Profit Trend</h3><p className="card-subtitle">Monthly net profit</p></div></div>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={monthlyRevenueData}>
                            <defs>
                                <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                            <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                            <YAxis stroke="#6b7280" fontSize={12} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="profit" name="Profit" stroke="#10b981" fill="url(#profitGrad)" strokeWidth={2.5} dot={{ fill: '#10b981', r: 4 }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Quick Stats Table */}
            <div className="card" id="summary-table">
                <div className="card-header"><div><h3 className="card-title">Monthly Summary</h3><p className="card-subtitle">Detailed monthly breakdown</p></div></div>
                <div className="table-container">
                    <table className="data-table">
                        <thead><tr><th>Month</th><th>Revenue</th><th>Expenses</th><th>Profit</th><th>Margin</th></tr></thead>
                        <tbody>
                            {monthlyRevenueData.map(d => (
                                <tr key={d.name}>
                                    <td>{d.name}</td>
                                    <td style={{ color: 'var(--primary-400)', fontWeight: 600 }}>${d.revenue.toLocaleString()}</td>
                                    <td style={{ color: 'var(--rose-400)' }}>${d.expenses.toLocaleString()}</td>
                                    <td style={{ color: 'var(--emerald-400)', fontWeight: 700 }}>${d.profit.toLocaleString()}</td>
                                    <td><span className="badge badge-success">{Math.round(d.profit / d.revenue * 100)}%</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
