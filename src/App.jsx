import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useHotel } from './context/useHotel';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import Dashboard from './pages/Dashboard';
import RoomsPage from './pages/RoomsPage';
import BookingsPage from './pages/BookingsPage';
import GuestsPage from './pages/GuestsPage';
import BillingPage from './pages/BillingPage';
import StaffPage from './pages/StaffPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';

function NotificationToast() {
    const { notifications, dismissNotification } = useHotel();
    const [visible, setVisible] = useState([]);

    useEffect(() => {
        if (notifications.length > 0) {
            const latest = notifications[0];
            if (!visible.find(v => v.id === latest.id)) {
                setVisible(prev => [...prev, latest]);
                setTimeout(() => {
                    setVisible(prev => prev.filter(v => v.id !== latest.id));
                    dismissNotification(latest.id);
                }, 3000);
            }
        }
    }, [notifications, dismissNotification, visible]);

    const typeIcon = { success: '✅', info: 'ℹ️', warning: '⚠️', error: '❌' };
    const typeBorder = {
        success: 'var(--emerald-500)', info: 'var(--primary-500)',
        warning: 'var(--gold-500)', error: 'var(--rose-500)',
    };

    return (
        <>
            {visible.map((n, i) => (
                <div key={n.id} className="notification-toast" style={{ bottom: 24 + i * 70, borderLeft: `3px solid ${typeBorder[n.type]}` }}>
                    <span style={{ fontSize: '1.2rem' }}>{typeIcon[n.type]}</span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{n.message}</span>
                </div>
            ))}
        </>
    );
}

function ProtectedLayout() {
    const { sidebarCollapsed } = useHotel();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <div className="app-layout">
            <Sidebar mobileOpen={mobileMenuOpen} closeMobile={closeMobileMenu} />
            <div className={`main-content ${sidebarCollapsed ? 'collapsed' : ''}`}>
                <Header onMenuClick={() => setMobileMenuOpen(true)} />
                <div className="page-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/rooms" element={<RoomsPage />} />
                        <Route path="/bookings" element={<BookingsPage />} />
                        <Route path="/guests" element={<GuestsPage />} />
                        <Route path="/billing" element={<BillingPage />} />
                        <Route path="/staff" element={<StaffPage />} />
                        <Route path="/reports" element={<ReportsPage />} />
                        <Route path="/settings" element={<SettingsPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>
            </div>
            {mobileMenuOpen && <div className="mobile-sidebar-overlay active" onClick={closeMobileMenu} />}
            <NotificationToast />
        </div>
    );
}

export default function App() {
    const { isAuthenticated } = useHotel();

    if (!isAuthenticated) {
        return (
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        );
    }

    return <ProtectedLayout />;
}