import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import fashionVideo from '../assets/luxury hotel.mp4';
import { useHotel } from '../context/useHotel';

import {
  FiStar, FiHome, FiCalendar, FiUsers, FiDollarSign,
  FiTrendingUp, FiSun, FiMoon, FiChevronRight, FiMessageCircle,
  FiMapPin, FiPhone, FiMail, FiCheckCircle, FiX,
  FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiLoader,
  FiAward, FiClock, FiWifi, FiCoffee, FiDroplet, FiAirplay,
  FiArrowRight, FiUser, FiHeart, FiMaximize2
} from 'react-icons/fi';

// Custom hook for scroll animations
function useInView(options = { threshold: 0.1, triggerOnce: true }) {
  const ref = useRef();
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (options.triggerOnce) observer.unobserve(entry.target);
      } else if (!options.triggerOnce) {
        setIsInView(false);
      }
    }, options);
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, options]);

  return [ref, isInView];
}

// Animated number counter
function AnimatedNumber({ value, duration = 1000 }) {
  const [displayValue, setDisplayValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const increment = end / (duration / 16);
    let timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);
  return <span>{displayValue}</span>;
}

// Helper component for global countdown
function LiveGlobalCountdown({ hours }) {
  const [timeLeft, setTimeLeft] = useState(hours * 3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const h = Math.floor(timeLeft / 3600);
  const m = Math.floor((timeLeft % 3600) / 60);
  const s = timeLeft % 60;

  return (
    <div className="global-countdown">
      <div className="countdown-block">
        <span className="countdown-number">{h.toString().padStart(2, '0')}</span>
        <span className="countdown-label">Hours</span>
      </div>
      <span className="countdown-sep">:</span>
      <div className="countdown-block">
        <span className="countdown-number">{m.toString().padStart(2, '0')}</span>
        <span className="countdown-label">Mins</span>
      </div>
      <span className="countdown-sep">:</span>
      <div className="countdown-block">
        <span className="countdown-number">{s.toString().padStart(2, '0')}</span>
        <span className="countdown-label">Secs</span>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const { theme, toggleTheme, rooms, bookings, guests } = useHotel();
  const [scrolled, setScrolled] = useState(false);
  const [showBookingWidget, setShowBookingWidget] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);

  // Real-time stats with derived values
  const totalRooms = rooms.length;
  const availableRooms = rooms.filter(r => r.status === 'available').length;
  const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
  const occupancyRate = totalRooms ? Math.round((occupiedRooms / totalRooms) * 100) : 0;
  const currentGuests = guests.length;
  const todayRevenue = useMemo(() => bookings
    .filter(b => b.status === 'checked-in')
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0), [bookings]);

  // Booking widget state
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(1);
  const [availableCount, setAvailableCount] = useState(availableRooms);

  // Update available rooms when filters change (simple simulation)
  useEffect(() => {
    if (checkIn && checkOut) {
      // In a real app you'd fetch availability for those dates
      setAvailableCount(availableRooms);
    } else {
      setAvailableCount(availableRooms);
    }
  }, [checkIn, checkOut, adults, availableRooms]);

  // Fallback images for rooms (using Unsplash with room category)
  const getRoomImage = (type, index) => {
    const images = {
      'Standard': 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'Deluxe': 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'Suite': 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'Executive': 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'Presidential': 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    };
    return images[type] || `https://source.unsplash.com/featured/800x600?hotel,room&sig=${index}`;
  };

  // Featured rooms with real images
  const featuredRooms = useMemo(() => rooms.slice(0, 6).map((room, idx) => ({
    ...room,
    image: room.image || getRoomImage(room.type, idx)
  })), [rooms]);

  // Special offers (dynamic based on occupancy)
  const dynamicOffers = useMemo(() => {
    const baseOffers = [
      { id: 1, title: 'Weekend Escape', discount: '20% off', code: 'WEEKEND20', condition: occupancyRate < 70 },
      { id: 2, title: 'Spa Package', discount: 'Free massage', code: 'SPA2026', condition: true },
      { id: 3, title: 'Extended Stay', discount: 'Stay 4 nights, pay 3', code: 'LONGSTAY', condition: availableRooms > 5 },
    ];
    return baseOffers.filter(o => o.condition).map(({ condition, ...offer }) => offer);
  }, [occupancyRate, availableRooms]);

  // Testimonials with avatars
  const testimonials = [
    { name: 'Emily Chen', role: 'Hotel Manager, Grand Hyatt', quote: 'LuxeStay transformed our operations. The real-time dashboard is a game-changer.', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { name: 'Michael Roberts', role: 'Owner, Seaside Resort', quote: 'Revenue increased by 30% since switching. Our staff loves the simplicity.', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Sophia Williams', role: 'Front Desk Lead, The Ritz', quote: 'Guests check-in faster, and we have full control. Highly recommended!', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  ];

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
      setShowBookingWidget(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Newsletter handler
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      setNewsletterStatus('error');
      setTimeout(() => setNewsletterStatus(null), 2000);
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
    setTimeout(() => setNewsletterStatus(null), 3000);
  };

  // Animation triggers
  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [aboutRef, aboutInView] = useInView();
  const [roomsRef, roomsInView] = useInView();
  const [offersRef, offersInView] = useInView();
  const [testimonialsRef, testimonialsInView] = useInView();
  const [featuresRef, featuresInView] = useInView();

  // Features data for modern section
  const featuresData = [
    { icon: <FiHome />, title: 'Luxury Rooms', desc: 'Spa-like bathrooms, premium bedding, and breathtaking views.' },
    { icon: <FiWifi />, title: 'High-Speed WiFi', desc: 'Stay connected with gigabit internet throughout the property.' },
    { icon: <FiCoffee />, title: '24/7 Concierge', desc: 'Always here to help, day or night, for any request.' },
    { icon: <FiCalendar />, title: 'Easy Booking', desc: 'Manage reservations in seconds with our intuitive platform.' },
    { icon: <FiDroplet />, title: 'Spa & Wellness', desc: 'Relax with our exclusive treatments and wellness programs.' },
    { icon: <FiAirplay />, title: 'Smart Rooms', desc: 'Control lighting, temperature, and entertainment from your phone.' },
  ];

  return (
    <div className="landing-page-modern">
      {/* Navbar */}
      <nav className={`navbar-modern ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <FiStar />
            <span>LuxeStay</span>
          </div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#rooms">Rooms</a>
            <a href="#features">Features</a>
            <a href="#offers">Offers</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
            <Link to="/login" className="btn btn-primary">Sign In</Link>
          </div>
        </div>
      </nav>

      {/* Floating Booking Widget */}
      <div className={`floating-booking ${showBookingWidget ? 'visible' : ''}`}>
        <div className="booking-card">
          <button className="close-btn" onClick={() => setShowBookingWidget(false)} aria-label="Close"><FiX /></button>
          <h4>Quick Book</h4>
          <input
            type="date"
            placeholder="Check-in"
            className="form-input"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
          />
          <input
            type="date"
            placeholder="Check-out"
            className="form-input"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn || new Date().toISOString().split('T')[0]}
          />
          <select className="form-select" value={adults} onChange={(e) => setAdults(parseInt(e.target.value))}>
            <option value={1}>1 Adult</option>
            <option value={2}>2 Adults</option>
            <option value={3}>3 Adults</option>
            <option value={4}>4 Adults</option>
          </select>
          <div className="availability-info">
            <span>{availableCount} rooms available</span>
          </div>
          <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>Search & Book</Link>
        </div>
      </div>

      {/* Hero Section with Video */}
      <section id="home" className="hero-video" ref={heroRef}>
        <div className="video-overlay"></div>
          <video autoPlay muted loop playsInline style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "translate(-50%, -50%)"
          }} className="bg-video">
            <source src={fashionVideo} type="video/mp4" />
          </video>
        
        <div className={`hero-content ${heroInView ? 'fade-up' : ''}`}>
          <h1>Experience <span className="gradient-text">Luxury</span> Redefined</h1>
          <p>Discover unparalleled comfort with LuxeStay – where every stay becomes a memory.</p>
          <div className="hero-actions">
            <Link to="/login" className="btn btn-primary btn-lg">Book Now</Link>
            <a href="#rooms" className="btn btn-ghost btn-lg">Explore Rooms</a>
          </div>
          <div className="hero-stats-geometric">
            <div className="stat-geometric">
              <div className="stat-icons"><FiHome /></div>
              <div className="stat-details">
                <span className="stat-labels">Total Rooms</span>
                <strong className="stat-number">
                  <AnimatedNumber value={totalRooms} />
                </strong>
              </div>
            </div>
            <div className="stat-geometric">
              <div className="stat-icons"><FiUsers /></div>
              <div className="stat-details">
                <span className="stat-labels">Current Guests</span>
                <strong className="stat-number">
                  <AnimatedNumber value={currentGuests} />
                </strong>
              </div>
            </div>
            <div className="stat-geometric">
              <div className="stat-icons"><FiDollarSign /></div>
              <div className="stat-details">
                <span className="stat-labels">Today's Revenue</span>
                <strong className="stat-number">${todayRevenue.toLocaleString()}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Split-panel stats bar */}
      <div className="stats-split">
        <div className="split-card">
          <div className="split-icon"><FiHome /></div>
          <div className="split-content">
            <span className="split-label">Available Rooms</span>
            <strong className="split-value">
              <AnimatedNumber value={availableRooms} />
            </strong>
          </div>
          <div className="split-trend positive">+12%</div>
        </div>
        <div className="split-card">
          <div className="split-icon"><FiTrendingUp /></div>
          <div className="split-content">
            <span className="split-label">Occupancy Rate</span>
            <strong className="split-value">
              <AnimatedNumber value={occupancyRate} />%
            </strong>
          </div>
          <div className="split-progress">
            <div className="split-progress-bar" style={{ width: `${occupancyRate}%` }}></div>
          </div>
        </div>
        <div className="split-card">
          <div className="split-icon"><FiUsers /></div>
          <div className="split-content">
            <span className="split-label">Checked‑in Guests</span>
            <strong className="split-value">
              <AnimatedNumber value={bookings.filter(b => b.status === 'checked-in').length} />
            </strong>
          </div>
          <div className="split-trend positive">+8%</div>
        </div>
        <div className="split-card">
          <div className="split-icon"><FiDollarSign /></div>
          <div className="split-content">
            <span className="split-label">Revenue Today</span>
            <strong className="split-value">${todayRevenue.toLocaleString()}</strong>
          </div>
          <div className="split-trend positive">▲ $2.3k</div>
        </div>
      </div>

      {/* Modern About Section */}
      <section id="about" className="about-modern-new" ref={aboutRef}>
        <div className="container">
          <div className={`about-new-grid ${aboutInView ? 'fade-up' : ''}`}>
            <div className="about-glass-card">
              <div className="about-badge">Since 2010</div>
              <h2>Where Elegance Meets <span className="gradient-text">Comfort</span></h2>
              <p className="about-lead">
                LuxeStay isn't just a hotel – it's an experience. We combine timeless luxury with
                cutting‑edge technology to create stays that feel like home, but better.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <FiStar className="feature-icon-small" />
                  <span>500+ 5‑star reviews</span>
                </div>
                <div className="about-feature">
                  <FiUsers className="feature-icon-small" />
                  <span>50,000+ happy guests</span>
                </div>
                <div className="about-feature">
                  <FiAward className="feature-icon-small" />
                  <span>#1 Hotel Tech Platform</span>
                </div>
              </div>
              <div className="about-stats-modern">
                <div className="about-stat-modern">
                  <div className="about-stat-number">
                    <AnimatedNumber value={15} />+
                  </div>
                  <div className="about-stat-label">Years of Excellence</div>
                </div>
                <div className="about-stat-modern">
                  <div className="about-stat-number">
                    <AnimatedNumber value={2000} />+
                  </div>
                  <div className="about-stat-label">Hotels Worldwide</div>
                </div>
                <div className="about-stat-modern">
                  <div className="about-stat-number">
                    <AnimatedNumber value={98} />%
                  </div>
                  <div className="about-stat-label">Client Satisfaction</div>
                </div>
              </div>
              <Link to="/login" className="btn btn-primary about-btn">Join LuxeStay →</Link>
            </div>
            <div className="about-image-modern">
              <div className="image-overlay-glow"></div>
              <img
                src="src/images/about image.jpg"
                alt="Luxury hotel lobby"
                loading="lazy"
              />
              <div className="floating-card">
                <div className="floating-icon">🏆</div>
                <div className="floating-text">Award-winning service</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Rooms Gallery */}
      <section id="rooms" className="rooms-modern-new" ref={roomsRef}>
        <div className="container">
          <div className="rooms-header">
            <span className="section-tag">Luxury Stays</span>
            <h2 className="section-title-new">Our Signature Suites</h2>
            <p className="section-subtitle-new">
              Experience unparalleled comfort in our hand‑picked selection of premium rooms
            </p>
          </div>
          <div className="rooms-grid-new">
            {featuredRooms.map((room, idx) => {
              const safeRoom = {
                id: room.id || idx,
                number: room.number || '?',
                type: room.type || 'Standard',
                price: room.price != null ? room.price : 'Contact us',
                capacity: room.capacity || 2,
                amenities: Array.isArray(room.amenities) ? room.amenities : [],
                image: room.image || getRoomImage(room.type, idx),
              };

              return (
                <div
                  key={safeRoom.id}
                  className={`room-card-new ${roomsInView ? 'fade-up' : ''}`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="room-image-new">
                    <img src={safeRoom.image} alt={safeRoom.type} loading="lazy" />
                    <div className="room-overlay-new">
                      <div className="room-price-badge">
                        {typeof safeRoom.price === 'number' ? `$${safeRoom.price}` : safeRoom.price}
                        <span>/night</span>
                      </div>
                      <Link to="/login" className="btn btn-primary btn-sm room-book-btn">
                        Book Now <FiArrowRight />
                      </Link>
                    </div>
                  </div>
                  <div className="room-info-new">
                    <div className="room-number-type">
                      <h3>Room {safeRoom.number}</h3>
                      <span className="room-type-badge">{safeRoom.type}</span>
                    </div>
                    <div className="room-capacity">
                      <FiUser size={14} /> {safeRoom.capacity} guests
                    </div>
                    <div className="room-amenities-new">
                      {safeRoom.amenities.slice(0, 4).map(amenity => {
                        const amenityName = typeof amenity === 'string' ? amenity : String(amenity);
                        return (
                          <span key={amenityName} className="amenity-chip">
                            {amenityName === 'WiFi' && <FiWifi size={12} />}
                            {amenityName === 'AC' && <FiAirplay size={12} />}
                            {amenityName === 'TV' && <FiMaximize2 size={12} />}
                            {amenityName === 'Mini Bar' && <FiCoffee size={12} />}
                            {!['WiFi', 'AC', 'TV', 'Mini Bar'].includes(amenityName) && amenityName}
                            {['WiFi', 'AC', 'TV', 'Mini Bar'].includes(amenityName) && amenityName}
                          </span>
                        );
                      })}
                      {safeRoom.amenities.length > 4 && (
                        <span className="amenity-chip">+{safeRoom.amenities.length - 4}</span>
                      )}
                    </div>
                    <div className="room-features">
                      {safeRoom.amenities.includes('Premium bedding') && (
                        <div className="feature-item">
                          <FiHeart className="feature-icon" />
                          <span>Premium bedding</span>
                        </div>
                      )}
                      {safeRoom.amenities.includes('Room service') && (
                        <div className="feature-item">
                          <FiCoffee className="feature-icon" />
                          <span>Room service</span>
                        </div>
                      )}
                      {(!safeRoom.amenities.includes('Premium bedding') && !safeRoom.amenities.includes('Room service')) && (
                        <>
                          <div className="feature-item">
                            <FiHeart className="feature-icon" />
                            <span>Comfortable beds</span>
                          </div>
                          <div className="feature-item">
                            <FiCoffee className="feature-icon" />
                            <span>On‑call support</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="rooms-cta">
            <Link to="/rooms" className="btn btn-ghost btn-lg">
              View All Rooms <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>


      {/* ========== FEATURES SECTION – GLASS GRID ========== */}
      <section id="features" className="features-glass" ref={featuresRef}>
        <div className="container">
          <div className={`features-glass-header ${featuresInView ? 'fade-up' : ''}`}>
            <span className="features-badge-glass">Why Choose Us</span>
            <h2>Exceptional Amenities & Services</h2>
            <p className="section-subtitle">
              Every detail designed to elevate your stay, from smart technology to personalized care.
            </p>
          </div>

          <div className="features-glass-grid">
            {featuresData.map((feature, idx) => (
              <div
                key={idx}
                className={`feature-glass-card ${featuresInView ? 'fade-up' : ''}`}
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="feature-glass-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <div className="feature-glass-link">
                  <span>Learn more</span>
                  <FiChevronRight />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers – Neon Edge Design */}
      <section id="offers" className="offers-neon" ref={offersRef}>
        <div className="flash-global-timer">
          <span>Sale ends in:</span>
          <LiveGlobalCountdown hours={24} />
        </div>
        <div className="container">
          <div className={`offers-neon-header ${offersInView ? 'fade-up' : ''}`}>
            <span className="offers-neon-badge">Limited Time</span>
            <h2>Exclusive Deals</h2>
            <p className="section-subtitle">
              {dynamicOffers.length
                ? 'Grab these offers before they disappear'
                : 'Check back soon for new offers!'}
            </p>
          </div>


          <div className="offers-neon-grid">
            {dynamicOffers.map((offer, i) => (
              <div
                key={offer.id}
                className={`offer-neon-card ${offersInView ? 'fade-up' : ''}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="offer-neon-badge">
                  {offer.discount}
                </div>
                <h3>{offer.title}</h3>
                <p className="offer-neon-description">
                  {offer.title === 'Weekend Escape' &&
                    'Book a weekend getaway and enjoy a 20% discount on your stay.'}
                  {offer.title === 'Spa Package' &&
                    'Relax with a complimentary 60‑minute spa massage for two.'}
                  {offer.title === 'Extended Stay' &&
                    'Stay 4 nights and pay only for 3 – perfect for longer trips.'}
                </p>
                <div className="offer-neon-code">
                  <span>Promo code:</span>
                  <div className="code-wrapper">
                    <code>{offer.code}</code>
                    <button
                      className="copy-code-neon"
                      data-code={offer.code}
                      onClick={(e) => {
                        navigator.clipboard.writeText(offer.code);
                        const btn = e.currentTarget;
                        btn.textContent = '✓';
                        setTimeout(() => (btn.textContent = 'Copy'), 1500);
                      }}
                    >
                      Copy
                    </button>
                  </div>
                </div>
                <Link to="/login" className="btn-neon-claim">
                  Claim Now <FiArrowRight />
                </Link>
              </div>
            ))}
          </div>

          {dynamicOffers.length === 0 && (
            <div className="offers-neon-placeholder">
              ✨ New offers are on the way. Stay tuned!
            </div>
          )}
        </div>
      </section>

      {/* ========== MODERN TESTIMONIALS SECTION ========== */}
      <section className="testimonials-modern-new" ref={testimonialsRef}>
        <div className="testimonials-header">
          <span className="section-tag">Guest Love</span>
          <h2 className="section-title-new">What Our Guests Say</h2>
          <p className="section-subtitle-new">
            Real experiences from real people – read why they keep coming back
          </p>
        </div>
        <div className="testimonials-grid-new">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`testimonial-card-new ${testimonialsInView ? 'fade-up' : ''}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="testimonial-rating">
                {[...Array(5)].map((_, j) => (
                  <FiStar key={j} className="star-filled" />
                ))}
              </div>
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  <img src={t.avatar} alt={t.name} />
                </div>
                <div className="testimonial-info">
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonials-footer">
          <Link to="/reviews" className="btn btn-outline">
            View all reviews <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* ========== MODERN CONTACT SECTION ========== */}
      <section id="contact" className="contact-modern-new">
        <div className="container">
          <div className="contact-header">
            <span className="section-tag">Get in Touch</span>
            <h2 className="section-title-new">We'd Love to Hear From You</h2>
            <p className="section-subtitle-new">
              Have a question or need assistance? Our team is here to help.
            </p>
          </div>

          <div className="contact-grid-new">
            {/* Contact Information */}
            <div className="contact-info-new">
              <div className="contact-info-card">
                <h3>Contact Information</h3>
                <div className="contact-details">
                  <div className="contact-detail-item">
                    <div className="contact-icon"><FiMapPin /></div>
                    <div>
                      <strong>Address</strong>
                      <p>123 Luxury Avenue, New York, NY 10001, USA</p>
                    </div>
                  </div>
                  <div className="contact-detail-item">
                    <div className="contact-icon"><FiPhone /></div>
                    <div>
                      <strong>Phone</strong>
                      <p>+1 (800) 555-1234</p>
                      <p className="small">24/7 support</p>
                    </div>
                  </div>
                  <div className="contact-detail-item">
                    <div className="contact-icon"><FiMail /></div>
                    <div>
                      <strong>Email</strong>
                      <p>reservations@luxestay.com</p>
                      <p className="small">sales@luxestay.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contact-map-preview">
                <div className="map-placeholder">
                  <FiMapPin className="map-icon" />
                  <span>View on Google Maps</span>
                </div>
              </div>

              <div className="contact-social">
                <h4>Follow Us</h4>
                <div className="social-links-new">
                  <a href="#" aria-label="Facebook"><FiFacebook /></a>
                  <a href="#" aria-label="Twitter"><FiTwitter /></a>
                  <a href="#" aria-label="Instagram"><FiInstagram /></a>
                  <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-new">
              <div className="form-card">
                <h3>Send us a message</h3>
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="wave-input-group">
                    <div className="wave-input-wrapper">
                      <FiUser className="wave-input-icon" />
                      <input type="text" id="contact-name" placeholder=" " required />
                      <label htmlFor="contact-name">Full Name</label>
                    </div>
                  </div>
                  <div className="wave-input-group">
                    <div className="wave-input-wrapper">
                      <FiMail className="wave-input-icon" />
                      <input type="email" id="contact-email" placeholder=" " required />
                      <label htmlFor="contact-email">Email Address</label>
                    </div>
                  </div>
                  <div className="wave-input-group">
                    <div className="wave-input-wrapper">
                      <FiPhone className="wave-input-icon" />
                      <input type="tel" id="contact-phone" placeholder=" " />
                      <label htmlFor="contact-phone">Phone Number (optional)</label>
                    </div>
                  </div>
                  <div className="wave-input-group">
                    <div className="wave-input-wrapper">
                      <FiMessageCircle className="wave-input-icon" />
                      <textarea id="contact-message" rows="4" placeholder=" " required></textarea>
                      <label htmlFor="contact-message">Your Message</label>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary contact-submit-btn">
                    Send Message <FiArrowRight />
                  </button>
                </form>
                <p className="form-note">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern CTA Section - Redesigned */}
      <section className="cta-modern-new-v2">
        <div className="cta-background-particles"></div>
        <div className="cta-container-modern">
          <div className="cta-glass-card">
            <div className="cta-badge-modern">
              <FiStar className="badge-icon" />
              <span>Limited Offer</span>
            </div>
            <h2 className="cta-heading-modern">
              Ready to experience <span className="gradient-text">LuxeStay</span>?
            </h2>
            <p className="cta-description-modern">
              Join thousands of satisfied guests and hoteliers who have transformed their stay.
              Sign up today and unlock exclusive benefits, including early check-in, room upgrades, and 24/7 concierge.
            </p>
            <div className="cta-stats-modern">
              <div className="stat-item">
                <div className="stat-icon"><FiUsers /></div>
                <div className="stat-content">
                  <span className="stat-number"><AnimatedNumber value={15000} />+</span>
                  <span className="stat-label">Happy Guests</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon"><FiAward /></div>
                <div className="stat-content">
                  <span className="stat-number"><AnimatedNumber value={98} />%</span>
                  <span className="stat-label">Satisfaction Rate</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon"><FiTrendingUp /></div>
                <div className="stat-content">
                  <span className="stat-number"><AnimatedNumber value={200} />+</span>
                  <span className="stat-label">Premium Partners</span>
                </div>
              </div>
            </div>
            <div className="cta-buttons-modern">
              <Link to="/login" className="btn-primary-modern">
                Get Started <FiArrowRight className="btn-icon" />
              </Link>
              <Link to="/rooms" className="btn-outline-modern">
                Explore Rooms
              </Link>
            </div>
            <div className="cta-guarantee">
              <FiCheckCircle /> No credit card required • Free cancellation
            </div>
          </div>
        </div>
      </section>

      {/* ========== MODERN FOOTER ========== */}
      <footer className="footer-modern-new">
        <div className="footer-container">
          <div className="footer-main-new">
            {/* Brand Column */}
            <div className="footer-brand-new">
              <div className="footer-logo-new">
                <FiStar />
                <span>LuxeStay</span>
              </div>
              <p>
                Experience luxury redefined with our premium hotel management platform.
                Seamless bookings, real-time updates, and exceptional service.
              </p>
              <div className="footer-social-new">
                <a href="#" aria-label="Facebook"><FiFacebook /></a>
                <a href="#" aria-label="Twitter"><FiTwitter /></a>
                <a href="#" aria-label="Instagram"><FiInstagram /></a>
                <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-links-new">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#rooms">Rooms</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="/careers">Careers</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-contact-new">
              <h4>Contact</h4>
              <ul>
                <li><FiMapPin /> 123 Luxury Ave, New York, NY 10001</li>
                <li><FiPhone /> +1 (800) 555-1234</li>
                <li><FiMail /> info@luxestay.com</li>
              </ul>
            </div>

            {/* Live Stats & Newsletter */}
            <div className="footer-stats-newsletter-new">
              <h4>Live Hotel Stats</h4>
              <div className="live-stats-new">
                <div className="stat-item-new">
                  <span>Available Rooms</span>
                  <strong><AnimatedNumber value={availableRooms} /></strong>
                </div>
                <div className="stat-item-new">
                  <span>Current Guests</span>
                  <strong><AnimatedNumber value={currentGuests} /></strong>
                </div>
                <div className="stat-item-new">
                  <span>Occupancy</span>
                  <strong><AnimatedNumber value={occupancyRate} />%</strong>
                </div>
              </div>
              <div className="newsletter-new">
                <h4>Stay Updated</h4>
                <form className="newsletter-form-new" onSubmit={handleNewsletterSubmit}>
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="newsletter-input-new"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="newsletter-btn-new">
                    Subscribe <FiArrowRight />
                  </button>
                </form>
                {newsletterStatus === 'success' && (
                  <div className="newsletter-success-new">✓ Subscribed! Check your inbox.</div>
                )}
                {newsletterStatus === 'error' && (
                  <div className="newsletter-error-new">✗ Please enter a valid email.</div>
                )}
              </div>
            </div>
          </div>

          <div className="footer-bottom-new">
            <p>&copy; {new Date().getFullYear()} LuxeStay HMS. All rights reserved By SandeepYallamilli.</p>
            <div className="footer-bottom-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/cookies">Cookie Policy</a>
            </div>
            <button
              className="back-to-top-latest"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
            >
              ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}