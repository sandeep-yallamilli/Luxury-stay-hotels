import React, { useState, useRef } from 'react';
import { useHotel } from '../context/useHotel';
import { FiSave, FiGlobe, FiBell, FiShield, FiUser, FiUpload, FiX } from 'react-icons/fi';

export default function SettingsPage() {
  const { user, updateUser } = useHotel();
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || '',
    avatar: user?.avatar || '',
  });
  const [avatarPreview, setAvatarPreview] = useState(profile.avatar || '');
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef(null);
  const [settings, setSettings] = useState({
    hotelName: 'LuxeStay Grand Hotel', email: 'admin@luxestay.com', phone: '+1-800-LUXE-STAY',
    address: '123 Luxury Ave, New York, NY 10001', currency: 'USD', timezone: 'EST',
    checkInTime: '14:00', checkOutTime: '11:00', taxRate: 12,
    emailNotif: true, smsNotif: false, bookingAlerts: true, paymentAlerts: true,
    twoFactor: false, sessionTimeout: 30, autoBackup: true,
  });

  const handleProfileSave = () => {
    updateUser(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const toggle = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }));

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setAvatarPreview(base64);
        setProfile(prev => ({ ...prev, avatar: base64 }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAvatar = () => {
    setAvatarPreview('');
    setProfile(prev => ({ ...prev, avatar: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div id="settings-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Settings</h2>
          <p>Configure your hotel management system</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={handleProfileSave}>
            <FiSave /> {saved ? '✓ Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Profile Section with Avatar */}
      <div className="settings-section" id="profile-section">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <FiUser style={{ color: 'var(--primary-400)' }} />
          <h3 className="settings-section-title">Profile Information</h3>
        </div>
        <p className="settings-section-desc">Update your personal details and profile picture</p>

        {/* Avatar Upload */}
        <div className="avatar-upload-section">
          <div className="avatar-preview">
            {avatarPreview ? (
              <img src={avatarPreview} alt="Avatar preview" className="avatar-preview-img" />
            ) : (
              <div className="avatar-placeholder">
                {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
              </div>
            )}
          </div>
          <div className="avatar-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <FiUpload /> Upload Photo
            </button>
            {avatarPreview && (
              <button
                type="button"
                className="btn btn-ghost btn-sm btn-icon"
                onClick={removeAvatar}
                title="Remove avatar"
              >
                <FiX />
              </button>
            )}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleAvatarChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              className="form-input"
              value={profile.name}
              onChange={e => setProfile({ ...profile, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              value={profile.email}
              onChange={e => setProfile({ ...profile, email: e.target.value })}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Role</label>
            <input
              className="form-input"
              value={profile.role}
              onChange={e => setProfile({ ...profile, role: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Hotel Info */}
      <div className="settings-section" id="hotel-info-section">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <FiGlobe style={{ color: 'var(--primary-400)' }} />
          <h3 className="settings-section-title">Hotel Information</h3>
        </div>
        <p className="settings-section-desc">Basic details about your hotel</p>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Hotel Name</label><input className="form-input" value={settings.hotelName} onChange={e => setSettings({ ...settings, hotelName: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Email</label><input className="form-input" value={settings.email} onChange={e => setSettings({ ...settings, email: e.target.value })} /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={settings.phone} onChange={e => setSettings({ ...settings, phone: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Address</label><input className="form-input" value={settings.address} onChange={e => setSettings({ ...settings, address: e.target.value })} /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Currency</label><select className="form-select" value={settings.currency} onChange={e => setSettings({ ...settings, currency: e.target.value })}><option>USD</option><option>EUR</option><option>GBP</option><option>INR</option></select></div>
          <div className="form-group"><label className="form-label">Tax Rate (%)</label><input type="number" className="form-input" value={settings.taxRate} onChange={e => setSettings({ ...settings, taxRate: parseFloat(e.target.value) })} /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Check-in Time</label><input type="time" className="form-input" value={settings.checkInTime} onChange={e => setSettings({ ...settings, checkInTime: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Check-out Time</label><input type="time" className="form-input" value={settings.checkOutTime} onChange={e => setSettings({ ...settings, checkOutTime: e.target.value })} /></div>
        </div>
      </div>

      {/* Notifications */}
      <div className="settings-section" id="notifications-section">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <FiBell style={{ color: 'var(--gold-400)' }} />
          <h3 className="settings-section-title">Notifications</h3>
        </div>
        <p className="settings-section-desc">Manage notification preferences</p>
        {[{ key: 'emailNotif', label: 'Email Notifications', desc: 'Receive notifications via email' },
        { key: 'smsNotif', label: 'SMS Notifications', desc: 'Receive SMS alerts' },
        { key: 'bookingAlerts', label: 'Booking Alerts', desc: 'Get notified for new bookings' },
        { key: 'paymentAlerts', label: 'Payment Alerts', desc: 'Get notified for payments' },
        ].map(item => (
          <div key={item.key} className="settings-row">
            <div><div className="settings-row-label">{item.label}</div><div className="settings-row-desc">{item.desc}</div></div>
            <label className="toggle"><input type="checkbox" checked={settings[item.key]} onChange={() => toggle(item.key)} /><span className="toggle-slider"></span></label>
          </div>
        ))}
      </div>

      {/* Security */}
      <div className="settings-section" id="security-section">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <FiShield style={{ color: 'var(--emerald-400)' }} />
          <h3 className="settings-section-title">Security</h3>
        </div>
        <p className="settings-section-desc">Security and access control settings</p>
        <div className="settings-row">
          <div><div className="settings-row-label">Two-Factor Authentication</div><div className="settings-row-desc">Add extra security layer</div></div>
          <label className="toggle"><input type="checkbox" checked={settings.twoFactor} onChange={() => toggle('twoFactor')} /><span className="toggle-slider"></span></label>
        </div>
        <div className="settings-row">
          <div><div className="settings-row-label">Auto Backup</div><div className="settings-row-desc">Automatically backup data daily</div></div>
          <label className="toggle"><input type="checkbox" checked={settings.autoBackup} onChange={() => toggle('autoBackup')} /><span className="toggle-slider"></span></label>
        </div>
        <div className="settings-row">
          <div><div className="settings-row-label">Session Timeout</div><div className="settings-row-desc">Minutes of inactivity before logout</div></div>
          <input type="number" className="form-input" style={{ width: 100 }} value={settings.sessionTimeout} onChange={e => setSettings({ ...settings, sessionTimeout: parseInt(e.target.value) })} />
        </div>
      </div>
    </div>
  );
}
