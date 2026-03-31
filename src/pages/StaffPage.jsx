import React, { useState } from 'react';
import { useHotel } from '../context/useHotel';
import { FiPlus, FiMail, FiPhone, FiX } from 'react-icons/fi';

const avatarColors = [
    'linear-gradient(135deg, #3b82f6, #1d4ed8)', 'linear-gradient(135deg, #10b981, #059669)',
    'linear-gradient(135deg, #f59e0b, #d97706)', 'linear-gradient(135deg, #e879f9, #a21caf)',
    'linear-gradient(135deg, #f43f5e, #e11d48)', 'linear-gradient(135deg, #06b6d4, #0891b2)',
    'linear-gradient(135deg, #8b5cf6, #6d28d9)', 'linear-gradient(135deg, #ec4899, #db2777)',
];

const deptBadge = {
    Management: 'badge-premium', 'Front Office': 'badge-info', Kitchen: 'badge-warning',
    Housekeeping: 'badge-success', Finance: 'badge-info', Maintenance: 'badge-danger',
};

export default function StaffPage() {
    const { staff, addStaff } = useHotel();
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '', role: '', department: 'Front Office', email: '', phone: '',
        shift: 'Day', salary: 3000, status: 'online', joinDate: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addStaff(formData);
        setShowModal(false);
    };

    return (
        <div id="staff-page">
            <div className="page-header">
                <div className="page-header-left">
                    <h2>Staff Management</h2>
                    <p>{staff.length} team members · {staff.filter(s => s.status === 'online').length} active</p>
                </div>
                <div className="page-header-actions">
                    <button className="btn btn-primary" onClick={() => setShowModal(true)} id="add-staff-btn"><FiPlus /> Add Staff</button>
                </div>
            </div>

            <div className="staff-grid" id="staff-grid">
                {staff.map((m, i) => (
                    <div key={m.id} className="staff-card">
                        <div className={`staff-avatar ${m.status}`} style={{ background: avatarColors[i % avatarColors.length] }}>
                            {m.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="staff-name">{m.name}</div>
                        <div className="staff-role">{m.role}</div>
                        <div style={{ marginTop: 8 }}><span className={`badge ${deptBadge[m.department] || 'badge-info'}`}>{m.department}</span></div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 12, fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}><FiMail size={12} /> {m.email}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}><FiPhone size={12} /> {m.phone}</span>
                        </div>
                        <div className="staff-stats">
                            <div className="staff-stat"><div className="staff-stat-value">{m.tasksCompleted}</div><div className="staff-stat-label">Tasks</div></div>
                            <div className="staff-stat"><div className="staff-stat-value" style={{ color: 'var(--gold-400)' }}>⭐ {m.rating}</div><div className="staff-stat-label">Rating</div></div>
                            <div className="staff-stat"><div className="staff-stat-value">{m.shift}</div><div className="staff-stat-label">Shift</div></div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()} id="staff-modal">
                        <div className="modal-header">
                            <h3 className="modal-title">Add Staff Member</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}><FiX /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="form-row">
                                    <div className="form-group"><label className="form-label">Name</label><input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required placeholder="Full name" /></div>
                                    <div className="form-group"><label className="form-label">Role</label><input className="form-input" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} required placeholder="Job title" /></div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group"><label className="form-label">Department</label><select className="form-select" value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })}><option>Management</option><option>Front Office</option><option>Kitchen</option><option>Housekeeping</option><option>Finance</option><option>Maintenance</option></select></div>
                                    <div className="form-group"><label className="form-label">Shift</label><select className="form-select" value={formData.shift} onChange={e => setFormData({ ...formData, shift: e.target.value })}><option>Day</option><option>Night</option><option>Rotating</option></select></div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required /></div>
                                    <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} required /></div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group"><label className="form-label">Salary ($)</label><input type="number" className="form-input" value={formData.salary} onChange={e => setFormData({ ...formData, salary: parseInt(e.target.value) })} required /></div>
                                    <div className="form-group"><label className="form-label">Join Date</label><input type="date" className="form-input" value={formData.joinDate} onChange={e => setFormData({ ...formData, joinDate: e.target.value })} required /></div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Add Staff</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
