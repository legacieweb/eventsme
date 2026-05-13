/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import { EVENTS, SERVICES } from '../utils/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading] = useState(false);
  
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('bookings');
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const savedFavs = localStorage.getItem('favorites');
    return savedFavs ? JSON.parse(savedFavs) : [];
  });

  const [localEvents, setLocalEvents] = useState(() => {
    const savedEvents = localStorage.getItem('localEvents');
    return savedEvents ? JSON.parse(savedEvents) : EVENTS;
  });

  const [localServices, setLocalServices] = useState(() => {
    const savedServices = localStorage.getItem('localServices');
    return savedServices ? JSON.parse(savedServices) : SERVICES;
  });

  const [localUsers, setLocalUsers] = useState(() => {
    const savedUsers = localStorage.getItem('localUsers');
    return savedUsers ? JSON.parse(savedUsers) : [
      { id: '1', name: 'John Doe', email: 'john@example.com', role: 'user', joined: '2026-05-01' },
      { id: '2', name: 'Sarah Wilson', email: 'sarah@test.com', role: 'user', joined: '2026-04-15' },
      { id: '3', name: 'Admin User', email: 'admin@eventvibe.com', role: 'admin', joined: '2026-01-01' },
    ];
  });

  const login = (email, password) => {
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;

    if (email === adminEmail && password === adminPassword) {
      const adminUser = { email, role: 'admin', name: 'Administrator' };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return { success: true, role: 'admin' };
    }

    const foundUser = localUsers.find(u => u.email === email);
    const name = foundUser ? foundUser.name : email.split('@')[0];
    const role = foundUser ? foundUser.role : 'user';

    const regularUser = { email, role, name };
    setUser(regularUser);
    localStorage.setItem('user', JSON.stringify(regularUser));
    return { success: true, role };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const bookEvent = (event) => {
    if (!user) return { success: false, message: 'Please login to book' };
    
    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.email,
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventLocation: event.location,
      price: event.price,
      image: event.image,
      bookingDate: new Date().toLocaleDateString(),
      status: 'unpaid'
    };

    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    return { success: true };
  };

  const bookService = (service) => {
    if (!user) return { success: false, message: 'Please login to book' };
    
    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.email,
      serviceId: service.id,
      title: service.name,
      category: service.category,
      price: service.price,
      image: service.image,
      bookingDate: new Date().toLocaleDateString(),
      status: 'unpaid',
      type: 'service'
    };

    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    return { success: true };
  };

  const payBooking = (bookingId) => {
    const updated = bookings.map(b => b.id === bookingId ? { ...b, status: 'confirmed' } : b);
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
    return { success: true };
  };

  const toggleFavorite = (itemId, type = 'event') => {
    if (!user) return;
    const isFav = favorites.some(fav => 
      (typeof fav === 'object' ? fav.id === itemId && fav.type === type : fav === itemId && type === 'event')
    );
    
    let updatedFavs;
    if (isFav) {
      updatedFavs = favorites.filter(fav => 
        (typeof fav === 'object' ? !(fav.id === itemId && fav.type === type) : fav !== itemId)
      );
    } else {
      updatedFavs = [...favorites, { id: itemId, type }];
    }
    
    setFavorites(updatedFavs);
    localStorage.setItem('favorites', JSON.stringify(updatedFavs));
  };

  const updateEvent = (updatedEvent) => {
    const updated = localEvents.map(e => e.id === updatedEvent.id ? updatedEvent : e);
    setLocalEvents(updated);
    localStorage.setItem('localEvents', JSON.stringify(updated));
  };

  const deleteEvent = (id) => {
    const updated = localEvents.filter(e => e.id !== id);
    setLocalEvents(updated);
    localStorage.setItem('localEvents', JSON.stringify(updated));
  };

  const updateService = (updatedService) => {
    const updated = localServices.map(s => s.id === updatedService.id ? updatedService : s);
    setLocalServices(updated);
    localStorage.setItem('localServices', JSON.stringify(updated));
  };

  const deleteService = (id) => {
    const updated = localServices.filter(s => s.id !== id);
    setLocalServices(updated);
    localStorage.setItem('localServices', JSON.stringify(updated));
  };

  const deleteUser = (id) => {
    const updated = localUsers.filter(u => u.id !== id);
    setLocalUsers(updated);
    localStorage.setItem('localUsers', JSON.stringify(updated));
  };

  const updateUserRole = (id, role) => {
    const updated = localUsers.map(u => u.id === id ? { ...u, role } : u);
    setLocalUsers(updated);
    localStorage.setItem('localUsers', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ 
      user, login, logout, loading, 
      bookings, bookEvent, bookService, payBooking,
      favorites, toggleFavorite,
      localEvents, updateEvent, deleteEvent,
      localServices, updateService, deleteService,
      localUsers, deleteUser, updateUserRole
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
