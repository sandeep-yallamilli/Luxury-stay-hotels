import React, { useState, useMemo } from 'react';
import { useHotel } from '../context/useHotel';
import {
  FiPlus, FiEdit2, FiTrash2, FiX,
  FiWifi, FiTv, FiWind, FiCoffee, FiSun,
  FiDroplet, FiHome, FiLayout, FiUser, FiCloud
} from 'react-icons/fi';

const statusBadge = {
  available: 'badge-available',
  occupied: 'badge-occupied',
  reserved: 'badge-reserved',
  maintenance: 'badge-maintenance',
};

// Icon mapping for amenities
const amenityIconMap = {
  WiFi: FiWifi,
  TV: FiTv,
  AC: FiWind,
  'Mini Bar': FiCoffee,
  Balcony: FiSun,
  Jacuzzi: FiDroplet,
  Kitchen: FiHome,
  'Living Room': FiLayout,
  'Butler Service': FiUser,
  Terrace: FiCloud,
};

export default function RoomsPage() {
  const { rooms, addRoom, updateRoom, deleteRoom } = useHotel();
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [formData, setFormData] = useState({
    number: '',
    floor: 1,
    type: 'Standard',
    price: 120,
    capacity: 2,
    amenities: ['WiFi', 'TV', 'AC'],
    image: '',
  });

  const filteredRooms = useMemo(() => {
    if (filter === 'all') return rooms;
    return rooms.filter(r => r.status === filter);
  }, [rooms, filter]);

  const filters = [
    { value: 'all', label: 'All Rooms', count: rooms.length },
    { value: 'available', label: 'Available', count: rooms.filter(r => r.status === 'available').length },
    { value: 'occupied', label: 'Occupied', count: rooms.filter(r => r.status === 'occupied').length },
    { value: 'reserved', label: 'Reserved', count: rooms.filter(r => r.status === 'reserved').length },
    { value: 'maintenance', label: 'Maintenance', count: rooms.filter(r => r.status === 'maintenance').length },
  ];

  const openAddModal = () => {
    setEditingRoom(null);
    setFormData({
      number: '',
      floor: 1,
      type: 'Standard',
      price: 120,
      capacity: 2,
      amenities: ['WiFi', 'TV', 'AC'],
      image: '',
    });
    setShowModal(true);
  };

  const openEditModal = (room) => {
    setEditingRoom(room);
    setFormData({
      number: room.number,
      floor: room.floor,
      type: room.type,
      price: room.price,
      capacity: room.capacity,
      amenities: room.amenities,
      image: room.image || '',
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingRoom) {
      updateRoom({ ...editingRoom, ...formData });
    } else {
      addRoom({ ...formData, status: 'available' });
    }
    setShowModal(false);
  };

  const handleAmenityToggle = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const allAmenities = ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi', 'Kitchen', 'Living Room', 'Butler Service', 'Terrace'];

  return (
    <div id="rooms-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Room Management</h2>
          <p>{rooms.length} total rooms · {rooms.filter(r => r.status === 'available').length} available</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={openAddModal} id="add-room-btn">
            <FiPlus /> Add Room
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar" id="room-filters">
        {filters.map(f => (
          <button
            key={f.value}
            className={`filter-chip ${filter === f.value ? 'active' : ''}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      {/* Room Grid */}
      <div className="room-grid" id="room-grid">
        {filteredRooms.map((room) => (
          <div key={room.id} className="room-card" id={`room-${room.number}`}>
            <div className="room-card-image">
              {room.image ? (
                <img
                  src={room.image}
                  alt={`Room ${room.number}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div className="room-card-image-placeholder">No Image</div>
              )}
              <span className={`room-card-badge badge badge-dot ${statusBadge[room.status]}`}>
                {room.status}
              </span>
              <span className="room-card-type">{room.type}</span>
            </div>
            <div className="room-card-body">
              <div className="room-card-number">Room {room.number}</div>
              <div className="room-card-floor">Floor {room.floor} · Capacity: {room.capacity} guests</div>
              {room.guest && (
                <div style={{ marginTop: 8, fontSize: '0.8rem', color: 'var(--primary-400)' }}>
                  {room.guest}
                </div>
              )}
              <div className="room-card-amenities">
                {room.amenities.slice(0, 4).map(a => {
                  const Icon = amenityIconMap[a];
                  return (
                    <span key={a} className="room-card-amenity">
                      {Icon && <Icon size={12} style={{ marginRight: 4 }} />}
                      {a}
                    </span>
                  );
                })}
                {room.amenities.length > 4 && (
                  <span className="room-card-amenity">+{room.amenities.length - 4} more</span>
                )}
              </div>
            </div>
            <div className="room-card-footer">
              <div className="room-card-price">
                ${room.price} <span>/night</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => openEditModal(room)} aria-label="Edit room">
                  <FiEdit2 size={14} />
                </button>
                <button
                  className="btn btn-ghost btn-sm btn-icon"
                  onClick={() => { if (window.confirm('Delete this room?')) deleteRoom(room.id); }}
                  aria-label="Delete room"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">{/* Icon will go here */}</div>
          <div className="empty-state-title">No rooms found</div>
          <div className="empty-state-desc">No rooms match the selected filter. Try changing filters or add a new room.</div>
        </div>
      )}

      {/* Add/Edit Room Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} id="room-modal">
            <div className="modal-header">
              <h3 className="modal-title">{editingRoom ? 'Edit Room' : 'Add New Room'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><FiX /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Room Number</label>
                    <input
                      className="form-input"
                      value={formData.number}
                      onChange={e => setFormData({ ...formData, number: e.target.value })}
                      placeholder="e.g. 501"
                      required
                      id="room-number-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Floor</label>
                    <input
                      type="number"
                      className="form-input"
                      value={formData.floor}
                      onChange={e => setFormData({ ...formData, floor: parseInt(e.target.value) })}
                      min={1}
                      required
                      id="room-floor-input"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Room Type</label>
                    <select
                      className="form-select"
                      value={formData.type}
                      onChange={e => setFormData({ ...formData, type: e.target.value })}
                      id="room-type-select"
                    >
                      <option>Standard</option>
                      <option>Deluxe</option>
                      <option>Suite</option>
                      <option>Presidential Suite</option>
                      <option>Penthouse</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Capacity</label>
                    <input
                      type="number"
                      className="form-input"
                      value={formData.capacity}
                      onChange={e => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                      min={1}
                      required
                      id="room-capacity-input"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Price per Night ($)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: parseInt(e.target.value) })}
                    min={1}
                    required
                    id="room-price-input"
                  />
                </div>

                {/* Image URL field – ready for your images */}
                <div className="form-group">
                  <label className="form-label">Image URL</label>
                  <input
                    type="url"
                    className="form-input"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://example.com/room.jpg"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Amenities</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {allAmenities.map(a => {
                      const Icon = amenityIconMap[a];
                      return (
                        <button
                          key={a}
                          type="button"
                          className={`filter-chip ${formData.amenities.includes(a) ? 'active' : ''}`}
                          onClick={() => handleAmenityToggle(a)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                        >
                          {Icon && <Icon size={14} />}
                          {a}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" id="room-save-btn">
                  {editingRoom ? 'Save Changes' : 'Add Room'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}