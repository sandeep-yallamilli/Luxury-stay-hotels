import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useHotel } from '../../context/useHotel';
import { FiSearch, FiBell, FiMoon, FiSun, FiLogOut, FiX } from 'react-icons/fi';

const pageTitles = {
    '/': { title: 'Dashboard', subtitle: 'Welcome back! Here\'s your hotel overview.' },
    '/rooms': { title: 'Room Management', subtitle: 'Manage all rooms and their availability.' },
    '/bookings': { title: 'Bookings', subtitle: 'View and manage all reservations.' },
    '/guests': { title: 'Guest Management', subtitle: 'View guest profiles and history.' },
    '/billing': { title: 'Billing & Invoices', subtitle: 'Manage payments and invoices.' },
    '/staff': { title: 'Staff Management', subtitle: 'Manage your team members.' },
    '/reports': { title: 'Reports & Analytics', subtitle: 'Insights and performance metrics.' },
    '/settings': { title: 'Settings', subtitle: 'Configure your hotel system.' },
};

export default function Header({ onMenuClick }) {
    const { sidebarCollapsed, user, logout, searchQuery, setSearch, theme, toggleTheme, notifications, dismissNotification } = useHotel();
    const location = useLocation();
    const page = pageTitles[location.pathname] || { title: 'LuxeStay HMS', subtitle: '' };

    const [showNotifications, setShowNotifications] = useState(false);
    const notificationRef = useRef();

    useEffect(() => {
        function handleClickOutside(event) {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className={`header ${sidebarCollapsed ? 'collapsed' : ''}`} id="main-header">
            <div className="header-left">
                {/* Hamburger button for mobile */}
                <button className="hamburger-btn" onClick={onMenuClick} aria-label="Menu">
                    ☰
                </button>
                <div>
                    <h2 className="header-title">{page.title}</h2>
                    <p className="header-subtitle">{page.subtitle}</p>
                </div>
            </div>

            <div className="header-search" id="header-search">
                <FiSearch className="header-search-icon" />
                <input
                    type="text"
                    placeholder="Search rooms, guests, bookings..."
                    value={searchQuery}
                    onChange={(e) => setSearch(e.target.value)}
                    id="search-input"
                />
            </div>

            <div className="header-right">
                {/* Notification Bell */}
                <div className="notification-wrapper" ref={notificationRef}>
                    <button
                        className="header-icon-btn"
                        id="notification-btn"
                        aria-label="Notifications"
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <FiBell />
                        {notifications.length > 0 && (
                            <span className="badge">{notifications.length}</span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className="notification-dropdown">
                            <div className="notification-header">
                                <h4>Notifications</h4>
                                <span>{notifications.length} new</span>
                            </div>
                            <div className="notification-list">
                                {notifications.length === 0 ? (
                                    <div className="notification-empty">No new notifications</div>
                                ) : (
                                    notifications.map((n) => (
                                        <div key={n.id} className={`notification-item ${n.type}`}>
                                            <div className="notification-content">
                                                <span className="notification-icon">
                                                    {n.type === 'success' && '✅'}
                                                    {n.type === 'info' && 'ℹ️'}
                                                    {n.type === 'warning' && '⚠️'}
                                                    {n.type === 'error' && '❌'}
                                                </span>
                                                <span className="notification-message">{n.message}</span>
                                            </div>
                                            <button
                                                className="notification-dismiss"
                                                onClick={() => dismissNotification(n.id)}
                                                aria-label="Dismiss"
                                            >
                                                <FiX size={14} />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Theme Toggle */}
                <button
                    className="header-icon-btn"
                    id="theme-toggle-btn"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                >
                    {theme === 'dark' ? <FiSun /> : <FiMoon />}
                </button>

                {/* User Menu with Avatar */}
                <div className="header-user" id="user-menu">
                    {user?.avatar ? (
                        <img
                            src={user.avatar}
                            alt={user.name}
                            className="header-user-avatar-img"
                            style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover' }}
                        />
                    ) : (
                        <div className="header-user-avatar">
                            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                        </div>
                    )}
                    <div className="header-user-info">
                        <span className="header-user-name">{user?.name || 'Admin User'}</span>
                        <span className="header-user-role">{user?.role || 'Administrator'}</span>
                    </div>
                </div>

                {/* Logout */}
                <button className="header-icon-btn" onClick={logout} id="logout-btn" aria-label="Logout" title="Logout">
                    <FiLogOut />
                </button>
            </div>
        </header>
    );
}