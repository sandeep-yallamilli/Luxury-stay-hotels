import React, { createContext, useReducer, useCallback, useEffect } from 'react';
import { mockRooms, mockBookings, mockGuests, mockStaff, mockInvoices, mockActivities } from '../data/mockData';

// Export the context so the hook can import it
export const HotelContext = createContext();

// Load theme from localStorage
const getInitialTheme = () => {
    const saved = localStorage.getItem('theme');
    return saved === 'light' ? 'light' : 'dark';
};

// Load user from localStorage
const getInitialUser = () => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
};

const initialState = {
    isAuthenticated: false,
    user: getInitialUser(),
    rooms: mockRooms,
    bookings: mockBookings,
    guests: mockGuests,
    staff: mockStaff,
    invoices: mockInvoices,
    activities: mockActivities,
    notifications: [],
    sidebarCollapsed: false,
    searchQuery: '',
    theme: getInitialTheme(),
};

function hotelReducer(state, action) {
    switch (action.type) {
        case 'LOGIN':
            return {
                ...state,
                isAuthenticated: true,
                user: action.payload,
            };
        case 'LOGOUT':
            localStorage.removeItem('user');
            return {
                ...state,
                isAuthenticated: false,
                user: null,
            };
        case 'UPDATE_USER':
            return {
                ...state,
                user: { ...state.user, ...action.payload },
            };
        case 'TOGGLE_SIDEBAR':
            return {
                ...state,
                sidebarCollapsed: !state.sidebarCollapsed,
            };
        case 'SET_SEARCH':
            return {
                ...state,
                searchQuery: action.payload,
            };
        case 'TOGGLE_THEME':
            return {
                ...state,
                theme: state.theme === 'dark' ? 'light' : 'dark',
            };
        case 'ADD_ROOM':
            return {
                ...state,
                rooms: [...state.rooms, { ...action.payload, id: Date.now() }],
                notifications: [
                    { id: Date.now(), type: 'success', message: `Room ${action.payload.number} added successfully` },
                    ...state.notifications,
                ],
            };
        case 'UPDATE_ROOM':
            return {
                ...state,
                rooms: state.rooms.map(r => r.id === action.payload.id ? { ...r, ...action.payload } : r),
                notifications: [
                    { id: Date.now(), type: 'info', message: `Room ${action.payload.number} updated` },
                    ...state.notifications,
                ],
            };
        case 'DELETE_ROOM':
            return {
                ...state,
                rooms: state.rooms.filter(r => r.id !== action.payload),
                notifications: [
                    { id: Date.now(), type: 'warning', message: `Room deleted` },
                    ...state.notifications,
                ],
            };
        case 'ADD_BOOKING': {
            const newBooking = {
                ...action.payload,
                id: `BK${String(state.bookings.length + 1).padStart(3, '0')}`,
                status: 'confirmed',
                paymentStatus: 'unpaid',
                paidAmount: 0,
            };
            const updatedRooms = state.rooms.map(r =>
                r.number === action.payload.roomNumber
                    ? { ...r, status: 'reserved', guest: action.payload.guestName, checkIn: action.payload.checkIn, checkOut: action.payload.checkOut }
                    : r
            );
            return {
                ...state,
                bookings: [...state.bookings, newBooking],
                rooms: updatedRooms,
                activities: [
                    { id: Date.now(), type: 'booking', text: `New booking <strong>${newBooking.id}</strong> created for ${action.payload.guestName}`, time: 'Just now', icon: '📋' },
                    ...state.activities,
                ],
                notifications: [
                    { id: Date.now(), type: 'success', message: `Booking ${newBooking.id} created successfully` },
                    ...state.notifications,
                ],
            };
        }
        case 'UPDATE_BOOKING':
            return {
                ...state,
                bookings: state.bookings.map(b => b.id === action.payload.id ? { ...b, ...action.payload } : b),
            };
        case 'CHECK_IN': {
            const booking = state.bookings.find(b => b.id === action.payload);
            if (!booking) return state;
            return {
                ...state,
                bookings: state.bookings.map(b => b.id === action.payload ? { ...b, status: 'checked-in' } : b),
                rooms: state.rooms.map(r => r.number === booking.roomNumber ? { ...r, status: 'occupied' } : r),
                activities: [
                    { id: Date.now(), type: 'check-in', text: `<strong>${booking.guestName}</strong> checked in to Room ${booking.roomNumber}`, time: 'Just now', icon: '🔑' },
                    ...state.activities,
                ],
                notifications: [
                    { id: Date.now(), type: 'success', message: `${booking.guestName} checked in successfully` },
                    ...state.notifications,
                ],
            };
        }
        case 'CHECK_OUT': {
            const bookingOut = state.bookings.find(b => b.id === action.payload);
            if (!bookingOut) return state;
            return {
                ...state,
                bookings: state.bookings.map(b => b.id === action.payload ? { ...b, status: 'checked-out' } : b),
                rooms: state.rooms.map(r => r.number === bookingOut.roomNumber ? { ...r, status: 'available', guest: null, checkIn: null, checkOut: null } : r),
                activities: [
                    { id: Date.now(), type: 'check-out', text: `<strong>${bookingOut.guestName}</strong> checked out from Room ${bookingOut.roomNumber}`, time: 'Just now', icon: '🚪' },
                    ...state.activities,
                ],
                notifications: [
                    { id: Date.now(), type: 'success', message: `${bookingOut.guestName} checked out successfully` },
                    ...state.notifications,
                ],
            };
        }
        case 'CANCEL_BOOKING': {
            const cancelBooking = state.bookings.find(b => b.id === action.payload);
            if (!cancelBooking) return state;
            return {
                ...state,
                bookings: state.bookings.map(b => b.id === action.payload ? { ...b, status: 'cancelled' } : b),
                rooms: state.rooms.map(r =>
                    r.number === cancelBooking.roomNumber && (r.status === 'reserved')
                        ? { ...r, status: 'available', guest: null, checkIn: null, checkOut: null }
                        : r
                ),
                notifications: [
                    { id: Date.now(), type: 'warning', message: `Booking ${cancelBooking.id} cancelled` },
                    ...state.notifications,
                ],
            };
        }
        case 'ADD_GUEST':
            return {
                ...state,
                guests: [...state.guests, { ...action.payload, id: Date.now(), visits: 0, totalSpent: 0, vipStatus: false }],
                notifications: [
                    { id: Date.now(), type: 'success', message: `Guest ${action.payload.name} added` },
                    ...state.notifications,
                ],
            };
        case 'UPDATE_GUEST':
            return {
                ...state,
                guests: state.guests.map(g => g.id === action.payload.id ? { ...g, ...action.payload } : g),
            };
        case 'ADD_STAFF':
            return {
                ...state,
                staff: [...state.staff, { ...action.payload, id: Date.now(), tasksCompleted: 0, rating: 0 }],
                notifications: [
                    { id: Date.now(), type: 'success', message: `Staff member ${action.payload.name} added` },
                    ...state.notifications,
                ],
            };
        case 'UPDATE_STAFF':
            return {
                ...state,
                staff: state.staff.map(s => s.id === action.payload.id ? { ...s, ...action.payload } : s),
            };
        case 'ADD_INVOICE':
            return {
                ...state,
                invoices: [...state.invoices, { ...action.payload, id: `INV-2026-${String(state.invoices.length + 1).padStart(3, '0')}` }],
            };
        case 'UPDATE_INVOICE':
            return {
                ...state,
                invoices: state.invoices.map(i => i.id === action.payload.id ? { ...i, ...action.payload } : i),
            };
        case 'DISMISS_NOTIFICATION':
            return {
                ...state,
                notifications: state.notifications.filter(n => n.id !== action.payload),
            };
        default:
            return state;
    }
}

export function HotelProvider({ children }) {
    const [state, dispatch] = useReducer(hotelReducer, initialState);

    useEffect(() => {
        localStorage.setItem('theme', state.theme);
        document.documentElement.setAttribute('data-theme', state.theme);
    }, [state.theme]);

    useEffect(() => {
        if (state.user) {
            localStorage.setItem('user', JSON.stringify(state.user));
        } else {
            localStorage.removeItem('user');
        }
    }, [state.user]);

    const login = useCallback((credentials) => {
        dispatch({
            type: 'LOGIN',
            payload: { name: 'Admin User', email: credentials.email, role: 'Administrator', avatar: 'AU' },
        });
    }, []);

    const register = useCallback((userData) => {
        const newUser = {
            name: userData.name,
            email: userData.email,
            role: 'Hotel Manager',
            avatar: userData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
        };
        dispatch({
            type: 'LOGIN',
            payload: newUser,
        });
    }, []);

    const logout = useCallback(() => dispatch({ type: 'LOGOUT' }), []);
    const toggleSidebar = useCallback(() => dispatch({ type: 'TOGGLE_SIDEBAR' }), []);
    const setSearch = useCallback((q) => dispatch({ type: 'SET_SEARCH', payload: q }), []);
    const toggleTheme = useCallback(() => dispatch({ type: 'TOGGLE_THEME' }), []);
    const updateUser = useCallback((userData) => dispatch({ type: 'UPDATE_USER', payload: userData }), []);

    const addRoom = useCallback((room) => dispatch({ type: 'ADD_ROOM', payload: room }), []);
    const updateRoom = useCallback((room) => dispatch({ type: 'UPDATE_ROOM', payload: room }), []);
    const deleteRoom = useCallback((id) => dispatch({ type: 'DELETE_ROOM', payload: id }), []);

    const addBooking = useCallback((booking) => dispatch({ type: 'ADD_BOOKING', payload: booking }), []);
    const updateBooking = useCallback((booking) => dispatch({ type: 'UPDATE_BOOKING', payload: booking }), []);
    const checkIn = useCallback((id) => dispatch({ type: 'CHECK_IN', payload: id }), []);
    const checkOut = useCallback((id) => dispatch({ type: 'CHECK_OUT', payload: id }), []);
    const cancelBooking = useCallback((id) => dispatch({ type: 'CANCEL_BOOKING', payload: id }), []);

    const addGuest = useCallback((guest) => dispatch({ type: 'ADD_GUEST', payload: guest }), []);
    const updateGuest = useCallback((guest) => dispatch({ type: 'UPDATE_GUEST', payload: guest }), []);

    const addStaff = useCallback((s) => dispatch({ type: 'ADD_STAFF', payload: s }), []);
    const updateStaff = useCallback((s) => dispatch({ type: 'UPDATE_STAFF', payload: s }), []);

    const addInvoice = useCallback((inv) => dispatch({ type: 'ADD_INVOICE', payload: inv }), []);
    const updateInvoice = useCallback((inv) => dispatch({ type: 'UPDATE_INVOICE', payload: inv }), []);

    const dismissNotification = useCallback((id) => dispatch({ type: 'DISMISS_NOTIFICATION', payload: id }), []);

    const value = {
        ...state,
        login, logout, register, toggleSidebar, setSearch, toggleTheme, updateUser,
        addRoom, updateRoom, deleteRoom,
        addBooking, updateBooking, checkIn, checkOut, cancelBooking,
        addGuest, updateGuest,
        addStaff, updateStaff,
        addInvoice, updateInvoice,
        dismissNotification,
    };

    return <HotelContext.Provider value={value}>{children}</HotelContext.Provider>;
}