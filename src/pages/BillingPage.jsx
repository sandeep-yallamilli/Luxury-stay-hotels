import React, { useState, useMemo } from 'react';
import { useHotel } from '../context/useHotel';
import { FiDollarSign, FiDownload, FiEye, FiX, FiPrinter } from 'react-icons/fi';

export default function BillingPage() {
    const { invoices } = useHotel();
    const [filter, setFilter] = useState('all');
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    const filteredInvoices = useMemo(() => {
        if (filter === 'all') return invoices;
        return invoices.filter(i => i.status === filter);
    }, [invoices, filter]);

    const totalRevenue = invoices.reduce((sum, i) => sum + i.total, 0);
    const paidAmount = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.total, 0);
    const pendingAmount = invoices.filter(i => i.status !== 'paid').reduce((sum, i) => sum + i.total, 0);

    const filters = [
        { value: 'all', label: 'All', count: invoices.length },
        { value: 'paid', label: 'Paid', count: invoices.filter(i => i.status === 'paid').length },
        { value: 'partial', label: 'Partial', count: invoices.filter(i => i.status === 'partial').length },
        { value: 'unpaid', label: 'Unpaid', count: invoices.filter(i => i.status === 'unpaid').length },
    ];

    const statusBadge = { paid: 'badge-success', partial: 'badge-warning', unpaid: 'badge-danger' };

    return (
        <div id="billing-page">
            <div className="page-header">
                <div className="page-header-left">
                    <h2>Billing & Invoices</h2>
                    <p>Manage invoices and track payments</p>
                </div>
            </div>

            {/* Revenue Stats */}
            <div className="stats-grid" style={{ marginBottom: 28 }}>
                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #10b981, #34d399)', '--stat-bg': 'rgba(16, 185, 129, 0.12)', '--stat-color': '#34d399' }}>
                    <div className="stat-icon"><FiDollarSign /></div>
                    <div className="stat-info">
                        <div className="stat-label">Total Revenue</div>
                        <div className="stat-value">${totalRevenue.toLocaleString()}</div>
                    </div>
                </div>
                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #3b82f6, #60a5fa)', '--stat-bg': 'rgba(59, 130, 246, 0.12)', '--stat-color': '#60a5fa' }}>
                    <div className="stat-icon"><FiDollarSign /></div>
                    <div className="stat-info">
                        <div className="stat-label">Collected</div>
                        <div className="stat-value">${paidAmount.toLocaleString()}</div>
                    </div>
                </div>
                <div className="stat-card" style={{ '--stat-gradient': 'linear-gradient(135deg, #f59e0b, #fbbf24)', '--stat-bg': 'rgba(245, 158, 11, 0.12)', '--stat-color': '#fbbf24' }}>
                    <div className="stat-icon"><FiDollarSign /></div>
                    <div className="stat-info">
                        <div className="stat-label">Pending</div>
                        <div className="stat-value">${pendingAmount.toLocaleString()}</div>
                    </div>
                </div>
            </div>

            <div className="filters-bar" id="billing-filters">
                {filters.map(f => (
                    <button key={f.value} className={`filter-chip ${filter === f.value ? 'active' : ''}`} onClick={() => setFilter(f.value)}>
                        {f.label} ({f.count})
                    </button>
                ))}
            </div>

            {/* Invoice List */}
            <div id="invoice-list">
                {filteredInvoices.map((invoice) => (
                    <div key={invoice.id} className="invoice-card" onClick={() => setSelectedInvoice(invoice)} style={{ cursor: 'pointer' }}>
                        <div className="invoice-header">
                            <div>
                                <div className="invoice-id">{invoice.id}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: 2 }}>
                                    Booking: {invoice.bookingId} | Room {invoice.roomNumber}
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <span className={`badge ${statusBadge[invoice.status]}`}>{invoice.status}</span>
                                <div className="invoice-amount">${invoice.total.toLocaleString()}</div>
                            </div>
                        </div>
                        <div className="invoice-details">
                            <span>👤 {invoice.guestName}</span>
                            <span>📅 {invoice.date}</span>
                            <span>⏰ Due: {invoice.dueDate}</span>
                            <span>📦 {invoice.items.length} items</span>
                        </div>
                    </div>
                ))}
            </div>

            {filteredInvoices.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon">💰</div>
                    <div className="empty-state-title">No invoices found</div>
                    <div className="empty-state-desc">No invoices match the selected filter.</div>
                </div>
            )}

            {/* Invoice Detail Modal */}
            {selectedInvoice && (
                <div className="modal-overlay" onClick={() => setSelectedInvoice(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()} id="invoice-detail-modal">
                        <div className="modal-header">
                            <h3 className="modal-title">Invoice {selectedInvoice.id}</h3>
                            <button className="modal-close" onClick={() => setSelectedInvoice(null)}><FiX /></button>
                        </div>
                        <div className="modal-body">
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                                <div>
                                    <p className="form-label">Guest</p>
                                    <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{selectedInvoice.guestName}</p>
                                </div>
                                <div>
                                    <p className="form-label">Room</p>
                                    <p style={{ color: 'var(--text-primary)' }}>{selectedInvoice.roomNumber}</p>
                                </div>
                                <div>
                                    <p className="form-label">Date</p>
                                    <p style={{ color: 'var(--text-secondary)' }}>{selectedInvoice.date}</p>
                                </div>
                                <div>
                                    <p className="form-label">Due Date</p>
                                    <p style={{ color: 'var(--text-secondary)' }}>{selectedInvoice.dueDate}</p>
                                </div>
                            </div>

                            <p className="form-label">Items</p>
                            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: 16 }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr>
                                            <th style={{ padding: '10px 14px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid var(--border-primary)' }}>Description</th>
                                            <th style={{ padding: '10px 14px', textAlign: 'right', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid var(--border-primary)' }}>Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedInvoice.items.map((item, idx) => (
                                            <tr key={idx}>
                                                <td style={{ padding: '10px 14px', fontSize: '0.9rem', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-primary)' }}>{item.desc}</td>
                                                <td style={{ padding: '10px 14px', textAlign: 'right', fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600, borderBottom: '1px solid var(--border-primary)' }}>${item.amount.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                        <tr>
                                            <td style={{ padding: '14px', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Total</td>
                                            <td style={{ padding: '14px', textAlign: 'right', fontSize: '1.1rem', fontWeight: 800, color: 'var(--emerald-400)' }}>${selectedInvoice.total.toLocaleString()}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span className="form-label" style={{ margin: 0 }}>Status:</span>
                                <span className={`badge ${statusBadge[selectedInvoice.status]}`}>{selectedInvoice.status}</span>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-ghost" onClick={() => setSelectedInvoice(null)}><FiPrinter size={14} /> Print</button>
                            <button className="btn btn-primary"><FiDownload size={14} /> Download PDF</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
