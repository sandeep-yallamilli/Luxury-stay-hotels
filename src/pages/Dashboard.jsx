import React, { useMemo } from 'react';
import { useHotel } from '../context/useHotel';
import { FiHome, FiCalendar, FiUsers, FiDollarSign, FiTrendingUp, FiTrendingDown, FiArrowRight } from 'react-icons/fi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { revenueData, roomTypeDistribution } from '../data/mockData';
import { Link } from 'react-router-dom';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
                borderRadius: 'var(--radius-md)', padding: '12px 16px', boxShadow: 'var(--shadow-lg)',
            }}>
                <p style={{ fontWeight: 600, marginBottom: 4, color: 'var(--text-primary)' }}>{label}</p>
                {payload.map((entry, idx) => (
                    <p key={idx} style={{ fontSize: '0.8rem', color: entry.color }}>
                        {entry.name}: {typeof entry.value === 'number' && entry.name.toLowerCase().includes('revenue') ? `$${entry.value.toLocaleString()}` : entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function Dashboard() {
    const { rooms, bookings, guests, activities } = useHotel();

    const stats = useMemo(() => {
        const totalRooms = rooms.length;
        const available = rooms.filter(r => r.status === 'available').length;
        const occupied = rooms.filter(r => r.status === 'occupied').length;
        const occupancyRate = totalRooms > 0 ? Math.round((occupied / totalRooms) * 100) : 0;
        const activeBookings = bookings.filter(b => ['confirmed', 'checked-in'].includes(b.status)).length;
        const todayRevenue = bookings.filter(b => b.status === 'checked-in').reduce((sum, b) => sum + b.totalAmount, 0);
        const totalGuests = guests.length;

        return { totalRooms, available, occupied, occupancyRate, activeBookings, todayRevenue, totalGuests };
    }, [rooms, bookings, guests]);

    const recentBookings = bookings.filter(b => ['confirmed', 'checked-in'].includes(b.status)).slice(0, 5);

    return (
        <div id="dashboard-page">
            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #3b82f6, #60a5fa)', '--stat-bg': 'rgba(59, 130, 246, 0.12)', '--stat-color': '#60a5fa' }} id="stat-rooms">
                    <div className="stat-icon"><FiHome /></div>
                    <div className="stat-info">
                        <div className="stat-label">Total Rooms</div>
                        <div className="stat-value">{stats.totalRooms}</div>
                        <div className="stat-change positive"><FiTrendingUp size={12} /> {stats.available} available</div>
                    </div>
                </div>

                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #f59e0b, #fbbf24)', '--stat-bg': 'rgba(245, 158, 11, 0.12)', '--stat-color': '#fbbf24' }} id="stat-occupancy">
                    <div className="stat-icon"><FiCalendar /></div>
                    <div className="stat-info">
                        <div className="stat-label">Occupancy Rate</div>
                        <div className="stat-value">{stats.occupancyRate}%</div>
                        <div className="stat-change positive"><FiTrendingUp size={12} /> +5.2%</div>
                    </div>
                </div>

                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #10b981, #34d399)', '--stat-bg': 'rgba(16, 185, 129, 0.12)', '--stat-color': '#34d399' }} id="stat-revenue">
                    <div className="stat-icon"><FiDollarSign /></div>
                    <div className="stat-info">
                        <div className="stat-label">Active Revenue</div>
                        <div className="stat-value">${stats.todayRevenue.toLocaleString()}</div>
                        <div className="stat-change positive"><FiTrendingUp size={12} /> +12.3%</div>
                    </div>
                </div>

                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #e879f9, #d946ef)', '--stat-bg': 'rgba(217, 70, 239, 0.12)', '--stat-color': '#e879f9' }} id="stat-guests">
                    <div className="stat-icon"><FiUsers /></div>
                    <div className="stat-info">
                        <div className="stat-label">Total Guests</div>
                        <div className="stat-value">{stats.totalGuests}</div>
                        <div className="stat-change positive"><FiTrendingUp size={12} /> +8 this week</div>
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="charts-grid">
                <div className="chart-card" id="revenue-chart">
                    <div className="card-header">
                        <div>
                            <h3 className="card-title">Revenue Overview</h3>
                            <p className="card-subtitle">Weekly revenue performance</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={revenueData}>
                            <defs>
                                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                            <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                            <YAxis stroke="#6b7280" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#3b82f6" fill="url(#revenueGrad)" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card" id="room-distribution-chart">
                    <div className="card-header">
                        <div>
                            <h3 className="card-title">Room Distribution</h3>
                            <p className="card-subtitle">By room type</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                        <ResponsiveContainer width="55%" height={240}>
                            <PieChart>
                                <Pie
                                    data={roomTypeDistribution}
                                    cx="50%" cy="50%"
                                    innerRadius={60} outerRadius={95}
                                    paddingAngle={4}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {roomTypeDistribution.map((entry, idx) => (
                                        <Cell key={idx} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {roomTypeDistribution.map((item) => (
                                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: item.color }} />
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.name}</span>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginLeft: 4 }}>{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Grid */}
            <div className="charts-grid">
                {/* Recent Bookings */}
                <div className="card" id="recent-bookings-section">
                    <div className="card-header">
                        <div>
                            <h3 className="card-title">Recent Bookings</h3>
                            <p className="card-subtitle">{recentBookings.length} active reservations</p>
                        </div>
                        <Link to="/bookings" className="btn btn-ghost btn-sm">
                            View All <FiArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Guest</th>
                                    <th>Room</th>
                                    <th>Check-in</th>
                                    <th>Status</th>
                                    <th>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentBookings.map((booking) => (
                                    <tr key={booking.id}>
                                        <td>{booking.guestName}</td>
                                        <td>{booking.roomNumber}</td>
                                        <td>{booking.checkIn}</td>
                                        <td>
                                            <span className={`badge badge-dot ${booking.status === 'checked-in' ? 'badge-success' : 'badge-info'}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td style={{ fontWeight: 600, color: 'var(--emerald-400)' }}>${booking.totalAmount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="card" id="activity-feed-section">
                    <div className="card-header">
                        <div>
                            <h3 className="card-title">Activity Feed</h3>
                            <p className="card-subtitle">Real-time hotel updates</p>
                        </div>
                    </div>
                    <div>
                        {activities.slice(0, 6).map((activity) => (
                            <div key={activity.id} className="activity-item">
                                <div
                                    className="activity-icon"
                                    style={{
                                        background: activity.type === 'check-in' ? 'rgba(16,185,129,0.12)' :
                                            activity.type === 'payment' ? 'rgba(59,130,246,0.12)' :
                                                activity.type === 'maintenance' ? 'rgba(244,63,94,0.12)' :
                                                    activity.type === 'check-out' ? 'rgba(245,158,11,0.12)' :
                                                        'rgba(217,70,239,0.12)',
                                    }}
                                >
                                    {activity.icon}
                                </div>
                                <div className="activity-content">
                                    <div className="activity-text" dangerouslySetInnerHTML={{ __html: activity.text }} />
                                    <div className="activity-time">{activity.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
