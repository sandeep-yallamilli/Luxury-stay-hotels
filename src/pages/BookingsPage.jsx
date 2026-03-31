import React, { useState, useMemo } from 'react';
import { useHotel } from '../context/useHotel';
import { FiPlus, FiLogIn, FiLogOut, FiXCircle, FiX, FiEye } from 'react-icons/fi';

export default function BookingsPage() {
    const { bookings, rooms, addBooking, checkIn, checkOut, cancelBooking } = useHotel();
    const [filter, setFilter] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [showDetail, setShowDetail] = useState(null);
    const [formData, setFormData] = useState({
        guestName: '', guestEmail: '', guestPhone: '', roomNumber: '',
        roomType: '', checkIn: '', checkOut: '', adults: 1, children: 0,
        totalAmount: 0, specialRequests: '',
    });

    const filteredBookings = useMemo(() => {
        if (filter === 'all') return bookings;
        return bookings.filter(b => b.status === filter);
    }, [bookings, filter]);

    const availableRooms = rooms.filter(r => r.status === 'available');

    const filters = [
        { value: 'all', label: 'All', count: bookings.length },
        { value: 'confirmed', label: 'Confirmed', count: bookings.filter(b => b.status === 'confirmed').length },
        { value: 'checked-in', label: 'Checked In', count: bookings.filter(b => b.status === 'checked-in').length },
        { value: 'checked-out', label: 'Checked Out', count: bookings.filter(b => b.status === 'checked-out').length },
        { value: 'cancelled', label: 'Cancelled', count: bookings.filter(b => b.status === 'cancelled').length },
    ];

    const handleRoomSelect = (roomNum) => {
        const room = rooms.find(r => r.number === roomNum);
        if (room) {
            setFormData(prev => ({ ...prev, roomNumber: roomNum, roomType: room.type, totalAmount: room.price }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const checkInDate = new Date(formData.checkIn);
        const checkOutDate = new Date(formData.checkOut);
        const nights = Math.max(1, Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)));
        const room = rooms.find(r => r.number === formData.roomNumber);
        const total = room ? room.price * nights : formData.totalAmount;
        addBooking({ ...formData, totalAmount: total });
        setShowModal(false);
        setFormData({
            guestName: '', guestEmail: '', guestPhone: '', roomNumber: '',
            roomType: '', checkIn: '', checkOut: '', adults: 1, children: 0,
            totalAmount: 0, specialRequests: '',
        });
    };

    const statusBadge = {
        'confirmed': 'badge-info',
        'checked-in': 'badge-success',
        'checked-out': 'badge-warning',
        'cancelled': 'badge-danger',
    };

    const paymentBadge = {
        'paid': 'badge-success',
        'partial': 'badge-warning',
        'unpaid': 'badge-danger',
    };

    return (
        <div id="bookings-page">
            <div className="page-header">
                <div className="page-header-left">
                    <h2>Booking Management</h2>
                    <p>{bookings.length} total bookings · {bookings.filter(b => b.status === 'checked-in').length} currently checked in</p>
                </div>
                <div className="page-header-actions">
                    <button className="btn btn-primary" onClick={() => setShowModal(true)} id="add-booking-btn">
                        <FiPlus /> New Booking
                    </button>
                </div>
            </div>

            <div className="filters-bar" id="booking-filters">
                {filters.map(f => (
                    <button key={f.value} className={`filter-chip ${filter === f.value ? 'active' : ''}`} onClick={() => setFilter(f.value)}>
                        {f.label} ({f.count})
                    </button>
                ))}
            </div>

            <div className="card">
                <div className="table-container">
                    <table className="data-table" id="bookings-table">
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Guest</th>
                                <th>Room</th>
                                <th>Check-in</th>
                                <th>Check-out</th>
                                <th>Status</th>
                                <th>Payment</th>
                                <th>Amount</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBookings.map((booking) => (
                                <tr key={booking.id}>
                                    <td style={{ fontWeight: 700, color: 'var(--primary-400)' }}>{booking.id}</td>
                                    <td>{booking.guestName}</td>
                                    <td>{booking.roomNumber} <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>({booking.roomType})</span></td>
                                    <td>{booking.checkIn}</td>
                                    <td>{booking.checkOut}</td>
                                    <td><span className={`badge badge-dot ${statusBadge[booking.status]}`}>{booking.status}</span></td>
                                    <td><span className={`badge ${paymentBadge[booking.paymentStatus]}`}>{booking.paymentStatus}</span></td>
                                    <td style={{ fontWeight: 700, color: 'var(--emerald-400)' }}>${booking.totalAmount.toLocaleString()}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 4 }}>
                                            <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setShowDetail(booking)} title="View details">
                                                <FiEye size={14} />
                                            </button>
                                            {booking.status === 'confirmed' && (
                                                <button className="btn btn-success btn-sm" onClick={() => checkIn(booking.id)} title="Check In">
                                                    <FiLogIn size={14} /> In
                                                </button>
                                            )}
                                            {booking.status === 'checked-in' && (
                                                <button className="btn btn-accent btn-sm" onClick={() => checkOut(booking.id)} title="Check Out">
                                                    <FiLogOut size={14} /> Out
                                                </button>
                                            )}
                                            {['confirmed', 'checked-in'].includes(booking.status) && (
                                                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => { if (window.confirm('Cancel this booking?')) cancelBooking(booking.id); }} title="Cancel">
                                                    <FiXCircle size={14} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredBookings.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-state-icon">📋</div>
                        <div className="empty-state-title">No bookings found</div>
                        <div className="empty-state-desc">No bookings match the selected filter.</div>
                    </div>
                )}
            </div>

            {/* Booking Detail Modal */}
            {showDetail && (
                <div className="modal-overlay" onClick={() => setShowDetail(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()} id="booking-detail-modal">
                        <div className="modal-header">
                            <h3 className="modal-title">Booking {showDetail.id}</h3>
                            <button className="modal-close" onClick={() => setShowDetail(null)}><FiX /></button>
                        </div>
                        <div className="modal-body">
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                <div>
                                    <p className="form-label">Guest Name</p>
                                    <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{showDetail.guestName}</p>
                                </div>
                                <div>
                                    <p className="form-label">Email</p>
                                    <p style={{ color: 'var(--text-secondary)' }}>{showDetail.guestEmail}</p>
                                </div>
                                <div>
                                    <p className="form-label">Phone</p>
                                    <p style={{ color: 'var(--text-secondary)' }}>{showDetail.guestPhone}</p>
                                </div>
                                <div>
                                    <p className="form-label">Room</p>
                                    <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{showDetail.roomNumber} ({showDetail.roomType})</p>
                                </div>
                                <div>
                                    <p className="form-label">Check-in</p>
                                    <p style={{ color: 'var(--text-secondary)' }}>{showDetail.checkIn}</p>
                                </div>
                                <div>
                                    <p className="form-label">Check-out</p>
                                    <p style={{ color: 'var(--text-secondary)' }}>{showDetail.checkOut}</p>
                                </div>
                                <div>
                                    <p className="form-label">Guests</p>
                                    <p style={{ color: 'var(--text-secondary)' }}>{showDetail.adults} adults, {showDetail.children} children</p>
                                </div>
                                <div>
                                    <p className="form-label">Total Amount</p>
                                    <p style={{ color: 'var(--emerald-400)', fontWeight: 800, fontSize: '1.25rem' }}>${showDetail.totalAmount.toLocaleString()}</p>
                                </div>
                            </div>
                            {showDetail.specialRequests && (
                                <div style={{ marginTop: 20 }}>
                                    <p className="form-label">Special Requests</p>
                                    <p style={{ color: 'var(--text-secondary)', background: 'var(--bg-tertiary)', padding: 12, borderRadius: 'var(--radius-md)' }}>{showDetail.specialRequests}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* New Booking Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()} id="booking-modal">
                        <div className="modal-header">
                            <h3 className="modal-title">New Booking</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}><FiX /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Guest Name</label>
                                        <input className="form-input" value={formData.guestName} onChange={e => setFormData({ ...formData, guestName: e.target.value })} placeholder="Full name" required id="booking-guest-name" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input type="email" className="form-input" value={formData.guestEmail} onChange={e => setFormData({ ...formData, guestEmail: e.target.value })} placeholder="Email address" required id="booking-guest-email" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Phone</label>
                                        <input className="form-input" value={formData.guestPhone} onChange={e => setFormData({ ...formData, guestPhone: e.target.value })} placeholder="Phone number" required id="booking-guest-phone" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Room</label>
                                        <select className="form-select" value={formData.roomNumber} onChange={e => handleRoomSelect(e.target.value)} required id="booking-room-select">
                                            <option value="">Select a room</option>
                                            {availableRooms.map(r => (
                                                <option key={r.id} value={r.number}>Room {r.number} - {r.type} (${r.price}/night)</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Check-in Date</label>
                                        <input type="date" className="form-input" value={formData.checkIn} onChange={e => setFormData({ ...formData, checkIn: e.target.value })} required id="booking-checkin" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Check-out Date</label>
                                        <input type="date" className="form-input" value={formData.checkOut} onChange={e => setFormData({ ...formData, checkOut: e.target.value })} required id="booking-checkout" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Adults</label>
                                        <input type="number" className="form-input" value={formData.adults} onChange={e => setFormData({ ...formData, adults: parseInt(e.target.value) })} min={1} required id="booking-adults" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Children</label>
                                        <input type="number" className="form-input" value={formData.children} onChange={e => setFormData({ ...formData, children: parseInt(e.target.value) })} min={0} required id="booking-children" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Special Requests</label>
                                    <textarea className="form-textarea" value={formData.specialRequests} onChange={e => setFormData({ ...formData, specialRequests: e.target.value })} placeholder="Any special requirements..." id="booking-requests" />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" id="booking-save-btn">Create Booking</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}