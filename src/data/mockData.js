// Mock data for the Hotel Management System

export const mockRooms = [
    { id: 1, number: '101', floor: 1, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'], image: 'src/images/Room 101.jpg' },
    { id: 2, number: '102', floor: 1, type: 'Standard', status: 'occupied', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], guest: 'John Smith', checkIn: '2026-02-17', checkOut: '2026-02-20', image: 'src/images/Room 102.jpg' },
    { id: 3, number: '103', floor: 1, type: 'Deluxe', status: 'occupied', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], guest: 'Emma Wilson', checkIn: '2026-02-16', checkOut: '2026-02-22', image: 'src/images/Room 103.jpg' },
    { id: 4, number: '104', floor: 1, type: 'Suite', status: 'reserved', price: 350, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi'], guest: 'David Johnson', checkIn: '2026-02-19', checkOut: '2026-02-24', image: 'src/images/Room 104.jpg' },
    { id: 5, number: '105', floor: 2, type: 'Standard', status: 'maintenance', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 105.jpg' },
    { id: 6, number: '201', floor: 2, type: 'Suite', status: 'reserved', price: 350, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi'], guest: 'Robert Johnson', checkIn: '2026-02-20', checkOut: '2026-02-25', image: 'src/images/Room 201.jpg' },
    { id: 7, number: '202', floor: 2, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 202.jpg'},
    { id: 8, number: '203', floor: 2, type: 'Standard', status: 'maintenance', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 203.jpg' },
    { id: 9, number: '204', floor: 2, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 204.jpg' },
    { id: 10, number: '205', floor: 3, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 205.jpg' },
    { id: 11, number: '301', floor: 3, type: 'Presidential Suite', status: 'available', price: 600, capacity: 6, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi', 'Kitchen', 'Living Room'], image: 'src/images/Room 301.jpg' },
    { id: 12, number: '302', floor: 3, type: 'Suite', status: 'occupied', price: 350, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi'], guest: 'Sarah Davis', checkIn: '2026-02-18', checkOut: '2026-02-21', image: 'src/images/Room 302.jpg' },
    { id: 13, number: '303', floor: 3, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 303.jpg' },
    { id: 14, number: '304', floor: 3, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 304.jpg' },
    { id: 15, number: '305', floor: 4, type: 'ultra Deluxe', status: 'available', price: 900, capacity: 8, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Terrace', 'Jacuzzi', 'Kitchen', 'Living Room', 'Butler Service'], image: 'src/images/Room 305.jpg' },
    { id: 16, number: '401', floor: 3, type: 'Standard', status: 'occupied', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], guest: 'Michael Brown', checkIn: '2026-02-19', checkOut: '2026-02-23', image: 'src/images/Room 401.jpg' },
    { id: 17, number: '402', floor: 4, type: 'ultra Deluxe', status: 'available', price: 900, capacity: 8, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Terrace', 'Jacuzzi', 'Kitchen', 'Living Room', 'Butler Service'], image: 'src/images/Room 402.jpg' },
    { id: 18, number: '403', floor: 4, type: 'Suite', status: 'reserved', price: 350, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi'], guest: 'Lisa Anderson', checkIn: '2026-02-21', checkOut: '2026-02-26', image: 'src/images/Room 403.jpg' },
    { id: 19, number: '404', floor: 4, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 404.jpg' },
    { id: 20, number: '405', floor: 4, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 405.jpg' },
    { id: 21, number: '501', floor: 5, type: 'Presidential Suite', status: 'available', price: 600, capacity: 6, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi', 'Kitchen', 'Living Room'], image: 'src/images/Room 501.jpg' },
    { id: 22, number: '502', floor: 5, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 502.jpg' },
    { id: 23, number: '503', floor: 5, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 503.jpg' },
    { id: 24, number: '504', floor: 5, type: 'ultra luxury', status: 'available', price: 520, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 504.jpg' },
    { id: 25, number: '505', floor: 5, type: 'Suite', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 505.jpg' },
    { id: 26, number: '601', floor: 6, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 601.jpg' },
    { id: 27, number: '602', floor: 6, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 602.jpg' },
    { id: 28, number: '603', floor: 6, type: 'Ultra suite', status: 'available', price: 420, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 603.jpg' },
    { id: 29, number: '604', floor: 6, type: 'Suite', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 604.jpg' },
    { id: 30, number: '605', floor: 6, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 605.jpg' },
    { id: 31, number: '701', floor: 7, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 701.jpg' },
    { id: 32, number: '702', floor: 7, type: 'ultra luxury', status: 'available', price: 520, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 702.jpg' },
    { id: 33, number: '703', floor: 7, type: 'Suite', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 703.jpg' },
    { id: 34, number: '704', floor: 7, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 704.jpg' },
    { id: 35, number: '705', floor: 7, type: 'presidential suite', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi', 'Kitchen', 'Living Room'], image: 'src/images/Room 705.jpg' },
    { id: 36, number: '801', floor: 8, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 801.jpg' },
    { id: 37, number: '802', floor: 8, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 802.jpg' },
    { id: 38, number: '803', floor: 8, type: 'ultra luxury', status: 'available', price: 520, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 803.jpg' },
    { id: 39, number: '804', floor: 8, type: 'Suite', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 804.jpg' },
    { id: 40, number: '805', floor: 8, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 805.jpg' },
    { id: 41, number: '901', floor: 9, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 901.jpg' },
    { id: 42, number: '902', floor: 9, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 902.jpg' },
    { id: 43, number: '903', floor: 9, type: 'Suite', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 903.jpg' },
    { id: 44, number: '904', floor: 9, type: 'ultra luxury', status: 'available', price: 520, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 904.jpg' },
    { id: 45, number: '905', floor: 9, type: 'presidential suite', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony', 'Jacuzzi', 'Kitchen', 'Living Room'], image: 'src/images/Room 905.jpg' },
    { id: 46, number: '1001', floor: 10, type: 'Standard', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 1001.jpg' },
    { id: 47, number: '1002', floor: 10, type: 'Deluxe', status: 'available', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 1002.jpg' },
    { id: 48, number: '1003', floor: 10, type: 'ultra luxury', status: 'available', price: 520, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 1003.jpg' },
    { id: 49, number: '1004', floor: 10, type: 'Suite', status: 'available', price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'src/images/Room 1004.jpg' },
    { id: 50, number: '1005', floor: 10, type: 'ultra luxury', status: 'available', price: 520, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'src/images/Room 1005.jpg' },

];

export const mockBookings = [
    { id: 'BK001', guestName: 'John Smith', guestEmail: 'john@email.com', guestPhone: '+1-234-567-8901', roomNumber: '102', roomType: 'Standard', checkIn: '2026-02-17', checkOut: '2026-02-20', status: 'checked-in', totalAmount: 360, paidAmount: 360, paymentStatus: 'paid', adults: 2, children: 0, specialRequests: 'Late check-out requested' },
    { id: 'BK002', guestName: 'Emma Wilson', guestEmail: 'emma@email.com', guestPhone: '+1-234-567-8902', roomNumber: '103', roomType: 'Deluxe', checkIn: '2026-02-16', checkOut: '2026-02-22', status: 'checked-in', totalAmount: 1200, paidAmount: 600, paymentStatus: 'partial', adults: 2, children: 1, specialRequests: 'Extra pillows, baby crib' },
    { id: 'BK003', guestName: 'Robert Johnson', guestEmail: 'robert@email.com', guestPhone: '+1-234-567-8903', roomNumber: '201', roomType: 'Suite', checkIn: '2026-02-20', checkOut: '2026-02-25', status: 'confirmed', totalAmount: 1750, paidAmount: 500, paymentStatus: 'partial', adults: 2, children: 2, specialRequests: 'Airport pickup' },
    { id: 'BK004', guestName: 'Sarah Davis', guestEmail: 'sarah@email.com', guestPhone: '+1-234-567-8904', roomNumber: '302', roomType: 'Suite', checkIn: '2026-02-18', checkOut: '2026-02-21', status: 'checked-in', totalAmount: 1050, paidAmount: 1050, paymentStatus: 'paid', adults: 1, children: 0, specialRequests: '' },
    { id: 'BK005', guestName: 'Michael Brown', guestEmail: 'michael@email.com', guestPhone: '+1-234-567-8905', roomNumber: '304', roomType: 'Standard', checkIn: '2026-02-19', checkOut: '2026-02-23', status: 'checked-in', totalAmount: 480, paidAmount: 480, paymentStatus: 'paid', adults: 2, children: 0, specialRequests: 'Non-smoking room' },
    { id: 'BK006', guestName: 'Lisa Anderson', guestEmail: 'lisa@email.com', guestPhone: '+1-234-567-8906', roomNumber: '402', roomType: 'Suite', checkIn: '2026-02-21', checkOut: '2026-02-26', status: 'confirmed', totalAmount: 1750, paidAmount: 0, paymentStatus: 'unpaid', adults: 3, children: 1, specialRequests: 'Vegetarian meals' },
    { id: 'BK007', guestName: 'David Martinez', guestEmail: 'david@email.com', guestPhone: '+1-234-567-8907', roomNumber: '101', roomType: 'Standard', checkIn: '2026-02-10', checkOut: '2026-02-15', status: 'checked-out', totalAmount: 600, paidAmount: 600, paymentStatus: 'paid', adults: 1, children: 0, specialRequests: '' },
    { id: 'BK008', guestName: 'Jennifer White', guestEmail: 'jennifer@email.com', guestPhone: '+1-234-567-8908', roomNumber: '202', roomType: 'Deluxe', checkIn: '2026-02-22', checkOut: '2026-02-28', status: 'confirmed', totalAmount: 1200, paidAmount: 400, paymentStatus: 'partial', adults: 2, children: 0, specialRequests: 'Anniversary celebration, champagne' },
];

export const mockGuests = [
    { id: 1, name: 'John Smith', email: 'john@email.com', phone: '+1-234-567-8901', nationality: 'USA', idType: 'Passport', idNumber: 'US23456789', visits: 3, totalSpent: 2340, vipStatus: false, lastVisit: '2026-02-17' },
    { id: 2, name: 'Emma Wilson', email: 'emma@email.com', phone: '+1-234-567-8902', nationality: 'UK', idType: 'Passport', idNumber: 'UK34567890', visits: 7, totalSpent: 12450, vipStatus: true, lastVisit: '2026-02-16' },
    { id: 3, name: 'Robert Johnson', email: 'robert@email.com', phone: '+1-234-567-8903', nationality: 'Canada', idType: 'Passport', idNumber: 'CA45678901', visits: 1, totalSpent: 1750, vipStatus: false, lastVisit: '2026-02-20' },
    { id: 4, name: 'Sarah Davis', email: 'sarah@email.com', phone: '+1-234-567-8904', nationality: 'Australia', idType: 'Passport', idNumber: 'AU56789012', visits: 5, totalSpent: 8900, vipStatus: true, lastVisit: '2026-02-18' },
    { id: 5, name: 'Michael Brown', email: 'michael@email.com', phone: '+1-234-567-8905', nationality: 'USA', idType: "Driver's License", idNumber: 'DL67890123', visits: 2, totalSpent: 1560, vipStatus: false, lastVisit: '2026-02-19' },
    { id: 6, name: 'Lisa Anderson', email: 'lisa@email.com', phone: '+1-234-567-8906', nationality: 'Germany', idType: 'Passport', idNumber: 'DE78901234', visits: 4, totalSpent: 6700, vipStatus: true, lastVisit: '2026-02-21' },
    { id: 7, name: 'David Martinez', email: 'david@email.com', phone: '+1-234-567-8907', nationality: 'Spain', idType: 'Passport', idNumber: 'ES89012345', visits: 1, totalSpent: 600, vipStatus: false, lastVisit: '2026-02-10' },
    { id: 8, name: 'Jennifer White', email: 'jennifer@email.com', phone: '+1-234-567-8908', nationality: 'France', idType: 'Passport', idNumber: 'FR90123456', visits: 2, totalSpent: 3200, vipStatus: false, lastVisit: '2026-02-22' },
];

export const mockStaff = [
    { id: 1, name: 'James Williams', role: 'General Manager', department: 'Management', email: 'james@luxestay.com', phone: '+1-234-567-0001', status: 'online', shift: 'Day', salary: 8500, joinDate: '2022-03-15', tasksCompleted: 156, rating: 4.9 },
    { id: 2, name: 'Patricia Garcia', role: 'Front Desk Manager', department: 'Front Office', email: 'patricia@luxestay.com', phone: '+1-234-567-0002', status: 'online', shift: 'Day', salary: 4200, joinDate: '2023-01-10', tasksCompleted: 342, rating: 4.8 },
    { id: 3, name: 'Christopher Lee', role: 'Head Chef', department: 'Kitchen', email: 'chris@luxestay.com', phone: '+1-234-567-0003', status: 'online', shift: 'Day', salary: 5500, joinDate: '2022-08-20', tasksCompleted: 892, rating: 4.9 },
    { id: 4, name: 'Maria Rodriguez', role: 'Housekeeping Supervisor', department: 'Housekeeping', email: 'maria@luxestay.com', phone: '+1-234-567-0004', status: 'online', shift: 'Day', salary: 3800, joinDate: '2023-05-01', tasksCompleted: 567, rating: 4.7 },
    { id: 5, name: 'Daniel Kim', role: 'Concierge', department: 'Front Office', email: 'daniel@luxestay.com', phone: '+1-234-567-0005', status: 'offline', shift: 'Night', salary: 3200, joinDate: '2024-02-14', tasksCompleted: 234, rating: 4.6 },
    { id: 6, name: 'Amanda Thompson', role: 'Revenue Manager', department: 'Finance', email: 'amanda@luxestay.com', phone: '+1-234-567-0006', status: 'online', shift: 'Day', salary: 5000, joinDate: '2023-09-01', tasksCompleted: 189, rating: 4.8 },
    { id: 7, name: 'Kevin Patel', role: 'Maintenance Engineer', department: 'Maintenance', email: 'kevin@luxestay.com', phone: '+1-234-567-0007', status: 'online', shift: 'Day', salary: 3500, joinDate: '2024-01-15', tasksCompleted: 412, rating: 4.5 },
    { id: 8, name: 'Sophie Chen', role: 'Receptionist', department: 'Front Office', email: 'sophie@luxestay.com', phone: '+1-234-567-0008', status: 'offline', shift: 'Night', salary: 2800, joinDate: '2024-06-01', tasksCompleted: 176, rating: 4.7 },
];

export const mockInvoices = [
    { id: 'INV-2026-001', bookingId: 'BK001', guestName: 'John Smith', roomNumber: '102', date: '2026-02-17', dueDate: '2026-02-20', items: [{ desc: 'Room Charges (3 nights)', amount: 360 }, { desc: 'Room Service', amount: 85 }, { desc: 'Laundry', amount: 35 }], total: 480, status: 'paid' },
    { id: 'INV-2026-002', bookingId: 'BK002', guestName: 'Emma Wilson', roomNumber: '103', date: '2026-02-16', dueDate: '2026-02-22', items: [{ desc: 'Room Charges (6 nights)', amount: 1200 }, { desc: 'Spa Service', amount: 250 }, { desc: 'Restaurant', amount: 180 }], total: 1630, status: 'partial' },
    { id: 'INV-2026-003', bookingId: 'BK003', guestName: 'Robert Johnson', roomNumber: '201', date: '2026-02-20', dueDate: '2026-02-25', items: [{ desc: 'Room Charges (5 nights)', amount: 1750 }, { desc: 'Airport Transfer', amount: 100 }], total: 1850, status: 'unpaid' },
    { id: 'INV-2026-004', bookingId: 'BK004', guestName: 'Sarah Davis', roomNumber: '302', date: '2026-02-18', dueDate: '2026-02-21', items: [{ desc: 'Room Charges (3 nights)', amount: 1050 }, { desc: 'Mini Bar', amount: 65 }, { desc: 'Room Service', amount: 120 }], total: 1235, status: 'paid' },
    { id: 'INV-2026-005', bookingId: 'BK005', guestName: 'Michael Brown', roomNumber: '304', date: '2026-02-19', dueDate: '2026-02-23', items: [{ desc: 'Room Charges (4 nights)', amount: 480 }], total: 480, status: 'paid' },
    { id: 'INV-2026-006', bookingId: 'BK006', guestName: 'Lisa Anderson', roomNumber: '402', date: '2026-02-21', dueDate: '2026-02-26', items: [{ desc: 'Room Charges (5 nights)', amount: 1750 }, { desc: 'Meal Plan', amount: 500 }], total: 2250, status: 'unpaid' },
];

export const mockActivities = [
    { id: 1, type: 'check-in', text: '<strong>John Smith</strong> checked in to Room 102', time: '2 hours ago', icon: '🔑' },
    { id: 2, type: 'booking', text: 'New booking <strong>BK008</strong> created for Jennifer White', time: '3 hours ago', icon: '📋' },
    { id: 3, type: 'payment', text: 'Payment of <strong>$1,050</strong> received from Sarah Davis', time: '4 hours ago', icon: '💳' },
    { id: 4, type: 'maintenance', text: 'Room 203 marked for <strong>maintenance</strong>', time: '5 hours ago', icon: '🔧' },
    { id: 5, type: 'check-out', text: '<strong>David Martinez</strong> checked out from Room 101', time: '6 hours ago', icon: '🚪' },
    { id: 6, type: 'review', text: 'New 5-star review from <strong>Emma Wilson</strong>', time: '8 hours ago', icon: '⭐' },
    { id: 7, type: 'housekeeping', text: 'Room 205 <strong>cleaned and prepared</strong>', time: '9 hours ago', icon: '🧹' },
    { id: 8, type: 'reservation', text: '<strong>Lisa Anderson</strong> reserved Room 402', time: '10 hours ago', icon: '📅' },
];

export const revenueData = [
    { name: 'Mon', revenue: 4200, bookings: 12, occupancy: 72 },
    { name: 'Tue', revenue: 3800, bookings: 10, occupancy: 68 },
    { name: 'Wed', revenue: 5100, bookings: 15, occupancy: 82 },
    { name: 'Thu', revenue: 4700, bookings: 14, occupancy: 78 },
    { name: 'Fri', revenue: 6200, bookings: 18, occupancy: 91 },
    { name: 'Sat', revenue: 7100, bookings: 22, occupancy: 96 },
    { name: 'Sun', revenue: 5800, bookings: 17, occupancy: 85 },
];

export const monthlyRevenueData = [
    { name: 'Jan', revenue: 125000, expenses: 78000, profit: 47000 },
    { name: 'Feb', revenue: 142000, expenses: 82000, profit: 60000 },
    { name: 'Mar', revenue: 158000, expenses: 85000, profit: 73000 },
    { name: 'Apr', revenue: 136000, expenses: 79000, profit: 57000 },
    { name: 'May', revenue: 164000, expenses: 88000, profit: 76000 },
    { name: 'Jun', revenue: 178000, expenses: 92000, profit: 86000 },
    { name: 'Jul', revenue: 195000, expenses: 95000, profit: 100000 },
    { name: 'Aug', revenue: 201000, expenses: 98000, profit: 103000 },
    { name: 'Sep', revenue: 172000, expenses: 90000, profit: 82000 },
    { name: 'Oct', revenue: 155000, expenses: 86000, profit: 69000 },
    { name: 'Nov', revenue: 140000, expenses: 81000, profit: 59000 },
    { name: 'Dec', revenue: 168000, expenses: 89000, profit: 79000 },
];

export const roomTypeDistribution = [
    { name: 'Standard', value: 4, color: '#60a5fa' },
    { name: 'Deluxe', value: 3, color: '#34d399' },
    { name: 'Suite', value: 3, color: '#fbbf24' },
    { name: 'Presidential', value: 1, color: '#e879f9' },
    { name: 'Penthouse', value: 1, color: '#f43f5e' },
];

image: 'https://your-image-url.com/room.jpg'
