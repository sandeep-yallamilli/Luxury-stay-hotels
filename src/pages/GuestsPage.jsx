import React, { useState, useMemo } from 'react';
import { useHotel } from '../context/useHotel';
import { FiPlus, FiEdit2, FiMail, FiPhone, FiX, FiStar, FiSearch } from 'react-icons/fi';

const avatarColors = [
    'linear-gradient(135deg, #3b82f6, #60a5fa)',
    'linear-gradient(135deg, #10b981, #34d399)',
    'linear-gradient(135deg, #f59e0b, #fbbf24)',
    'linear-gradient(135deg, #e879f9, #d946ef)',
    'linear-gradient(135deg, #f43f5e, #fb7185)',
    'linear-gradient(135deg, #06b6d4, #22d3ee)',
];

export default function GuestsPage() {
    const { guests, addGuest, updateGuest, searchQuery } = useHotel();
    const [showModal, setShowModal] = useState(false);
    const [editingGuest, setEditingGuest] = useState(null);
    const [localSearch, setLocalSearch] = useState('');
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', nationality: '', idType: 'Passport', idNumber: '',
    });

    const filteredGuests = useMemo(() => {
        const query = (localSearch || searchQuery).toLowerCase();
        if (!query) return guests;
        return guests.filter(g =>
            g.name.toLowerCase().includes(query) ||
            g.email.toLowerCase().includes(query) ||
            g.nationality.toLowerCase().includes(query)
        );
    }, [guests, localSearch, searchQuery]);

    const openAddModal = () => {
        setEditingGuest(null);
        setFormData({ name: '', email: '', phone: '', nationality: '', idType: 'Passport', idNumber: '' });
        setShowModal(true);
    };

    const openEditModal = (guest) => {
        setEditingGuest(guest);
        setFormData({ name: guest.name, email: guest.email, phone: guest.phone, nationality: guest.nationality, idType: guest.idType, idNumber: guest.idNumber });
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingGuest) {
            updateGuest({ ...editingGuest, ...formData });
        } else {
            addGuest({ ...formData, lastVisit: new Date().toISOString().split('T')[0] });
        }
        setShowModal(false);
    };

    return (
        <div id="guests-page">
            <div className="page-header">
                <div className="page-header-left">
                    <h2>Guest Management</h2>
                    <p>{guests.length} registered guests · {guests.filter(g => g.vipStatus).length} VIP members</p>
                </div>
                <div className="page-header-actions">
                    <div style={{ position: 'relative' }}>
                        <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
                        <input
                            className="form-input"
                            style={{ paddingLeft: 36, width: 250 }}
                            placeholder="Search guests..."
                            value={localSearch}
                            onChange={e => setLocalSearch(e.target.value)}
                            id="guest-search"
                        />
                    </div>
                    <button className="btn btn-primary" onClick={openAddModal} id="add-guest-btn">
                        <FiPlus /> Add Guest
                    </button>
                </div>
            </div>

            <div className="card">
                <div className="table-container">
                    <table className="data-table" id="guests-table">
                        <thead>
                            <tr>
                                <th>Guest</th>
                                <th>Contact</th>
                                <th>Nationality</th>
                                <th>ID</th>
                                <th>Visits</th>
                                <th>Total Spent</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredGuests.map((guest, idx) => (
                                <tr key={guest.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <div className="guest-avatar" style={{ background: avatarColors[idx % avatarColors.length], width: 38, height: 38, minWidth: 38, fontSize: '0.8rem' }}>
                                                {guest.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{guest.name}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Last: {guest.lastVisit}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.8rem' }}><FiMail size={12} /> {guest.email}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.8rem' }}><FiPhone size={12} /> {guest.phone}</span>
                                        </div>
                                    </td>
                                    <td>{guest.nationality}</td>
                                    <td>
                                        <span style={{ fontSize: '0.8rem' }}>{guest.idType}</span><br />
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{guest.idNumber}</span>
                                    </td>
                                    <td style={{ fontWeight: 700 }}>{guest.visits}</td>
                                    <td style={{ fontWeight: 700, color: 'var(--emerald-400)' }}>${guest.totalSpent.toLocaleString()}</td>
                                    <td>
                                        {guest.vipStatus ? (
                                            <span className="badge badge-premium"><FiStar size={12} /> VIP</span>
                                        ) : (
                                            <span className="badge badge-info">Regular</span>
                                        )}
                                    </td>
                                    <td>
                                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => openEditModal(guest)} aria-label="Edit guest">
                                            <FiEdit2 size={14} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredGuests.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-state-icon">👥</div>
                        <div className="empty-state-title">No guests found</div>
                        <div className="empty-state-desc">Try a different search term or add a new guest.</div>
                    </div>
                )}
            </div>

            {/* Guest Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()} id="guest-modal">
                        <div className="modal-header">
                            <h3 className="modal-title">{editingGuest ? 'Edit Guest' : 'Add New Guest'}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}><FiX /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <input className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required id="guest-name-input" placeholder="Enter full name" />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input type="email" className="form-input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required id="guest-email-input" placeholder="Email address" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Phone</label>
                                        <input className="form-input" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} required id="guest-phone-input" placeholder="Phone number" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Nationality</label>
                                        <input className="form-input" value={formData.nationality} onChange={e => setFormData({ ...formData, nationality: e.target.value })} required id="guest-nationality-input" placeholder="Country" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">ID Type</label>
                                        <select className="form-select" value={formData.idType} onChange={e => setFormData({ ...formData, idType: e.target.value })} id="guest-id-type">
                                            <option>Passport</option>
                                            <option>Driver's License</option>
                                            <option>National ID</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">ID Number</label>
                                    <input className="form-input" value={formData.idNumber} onChange={e => setFormData({ ...formData, idNumber: e.target.value })} required id="guest-id-number" placeholder="ID number" />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" id="guest-save-btn">{editingGuest ? 'Save Changes' : 'Add Guest'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
