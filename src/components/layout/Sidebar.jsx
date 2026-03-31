import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useHotel } from '../../context/useHotel';
import {
    FiHome, FiGrid, FiCalendar, FiUsers, FiDollarSign,
    FiUserCheck, FiBarChart2, FiSettings, FiChevronLeft, FiChevronRight,
    FiStar
} from 'react-icons/fi';

const navItems = [
    {
        group: 'Main',
        items: [
            { path: '/', icon: <FiHome />, label: 'Dashboard' },
            { path: '/rooms', icon: <FiGrid />, label: 'Rooms' },
            { path: '/bookings', icon: <FiCalendar />, label: 'Bookings', badge: 3 },
            { path: '/guests', icon: <FiUsers />, label: 'Guests' },
        ],
    },
    {
        group: 'Management',
        items: [
            { path: '/billing', icon: <FiDollarSign />, label: 'Billing' },
            { path: '/staff', icon: <FiUserCheck />, label: 'Staff' },
            { path: '/reports', icon: <FiBarChart2 />, label: 'Reports' },
        ],
    },
    {
        group: 'System',
        items: [
            { path: '/settings', icon: <FiSettings />, label: 'Settings' },
        ],
    },
];

export default function Sidebar({ mobileOpen, closeMobile }) {
    const { sidebarCollapsed, toggleSidebar } = useHotel();
    const location = useLocation();

    return (
        <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`} id="main-sidebar">
            <div className="sidebar-logo">
                <div className="sidebar-logo-icon">
                    <FiStar />
                </div>
                <div className="sidebar-logo-text">
                    <h1>LuxeStay</h1>
                    <span>Hotel HMS</span>
                </div>
            </div>

            {/* Mobile close button */}
            <div className="sidebar-close-mobile" onClick={closeMobile} aria-label="Close menu">
                ×
            </div>

            <nav className="sidebar-nav">
                {navItems.map((group) => (
                    <div key={group.group} className="sidebar-nav-group">
                        <div className="sidebar-nav-group-title">{group.group}</div>
                        {group.items.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `sidebar-nav-item ${isActive ? 'active' : ''}`
                                }
                                end={item.path === '/'}
                                id={`nav-${item.label.toLowerCase()}`}
                                onClick={closeMobile} // Close mobile menu on link click
                            >
                                <span className="sidebar-nav-icon">{item.icon}</span>
                                <span className="sidebar-nav-label">{item.label}</span>
                                {item.badge && (
                                    <span className="sidebar-nav-badge">{item.badge}</span>
                                )}
                            </NavLink>
                        ))}
                    </div>
                ))}
            </nav>

            <div className="sidebar-toggle">
                <button
                    className="sidebar-toggle-btn"
                    onClick={toggleSidebar}
                    id="sidebar-toggle-btn"
                    aria-label="Toggle sidebar"
                >
                    {sidebarCollapsed ? <FiChevronLeft /> : <FiChevronRight />}
                </button>
            </div>
        </aside>
    );
}