import { useContext } from 'react';
import { HotelContext } from './HotelContext';

export function useHotel() {
    const context = useContext(HotelContext);
    if (!context) {
        throw new Error('useHotel must be used within a HotelProvider');
    }
    return context;
}