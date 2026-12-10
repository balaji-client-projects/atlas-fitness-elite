import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Dumbbell, Users, CheckCircle2, MapPin, Star, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
    useEffect(() => {
        // Scroll to top on mount
        window.scrollTo(0, 0);

        // Initialize animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px',
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        const animateElements = document.querySelectorAll('.motivation-card, .slider-item');
        animateElements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const [akhilHover, setAkhilHover] = useState(false);
    const akhilImages = [
        '/akhil-transformation-hover.webp',
        '/akhil-transformation-3.webp'
    ];

    const [manojHover, setManojHover] = useState(false);
    const manojImages = [
        '/manoj-transformation1.webp',
        '/manoj-transformation2.webp'
    ];

    const [rohanHover, setRohanHover] = useState(false);
    const rohanImages = [
        '/rohan-white.webp',
        '/rohan-blue.webp'
    ];

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-video-container">
                    <video
                        className="hero-video"
                        autoPlay
                        muted
                        loop
                        playsInline
                    >
                        <source
                            src="/Home_Hero.mp4"
                            type="video/mp4"
                        />
                    </video>
                </div>
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <div className="hero-text">
                        <p className="hero-eyebrow">Mallapur&apos;s Premier Fitness Club</p>
                        <h1 className="hero-title">
                            <span className="title-line">TRANSFORM YOUR</span>
                            <span className="title-line title-accent">BODY & MIND</span>
                        </h1>
                        <p className="hero-description">
                            Where strength meets community. Atlas Fitness Elite is more than a gym it's a movement
                            fueling champions through expert coaching, premium equipment, and unstoppable energy.
                        </p>
                        <div className="hero-cta">
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Join Now
                            </Link>
                            <Link to="/contact" className="btn btn-secondary btn-large">
                                Book Free Trial
                            </Link>
                            <Link to="/programs" className="btn btn-outline btn-large">
                                Explore Classes
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="scroll-indicator">
                    <div className="mouse">
                        <div className="wheel"></div>
                    </div>
                </div>
            </section>

            {/* News Ticker Section */}
            {new Date() < new Date('2026-03-15') && (
                <div style={{
                    background: '#111111',
                    color: '#fff',
                    padding: '1rem 0',
                    overflow: 'hidden',
                    borderTop: '1px solid rgba(255,255,255,0.15)',
                    borderBottom: '1px solid rgba(255,255,255,0.15)',
                    position: 'relative',
                    zIndex: 20,
                    display: 'flex'
                }}>
                    <style>{`
                        @keyframes ticker {
                            0% { transform: translateX(0); }
                            100% { transform: translateX(-50%); }
                        }
                    `}</style>
                    <div style={{
                        display: 'flex',
                        width: 'max-content',
                        animation: 'ticker 40s linear infinite',
                    }}>
                        {/* We duplicate the content set twice to ensure seamless looping from 0 to -50% */}
                        {[1, 2].map((set) => (
                            <div key={set} style={{ display: 'flex', alignItems: 'center' }}>
                                {/* Repeat content multiple times within each set to ensure it fills wide screens */}
                                {[1, 2].map((item) => (
                                    <div key={item} style={{ display: 'flex', alignItems: 'center' }}>
                                        <span style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '2px', margin: '0 50px', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                            <Zap size={16} /> OPENING SOON: MARCH 2026 — PRE-REGISTER NOW FOR EXCLUSIVE FOUNDER RATES
                                        </span>
                                        <span style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '2px', margin: '0 50px', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                            <Zap size={16} /> OPENING SOON: MARCH 2026 — JOIN THE REVOLUTION AT ATLAS FITNESS ELITE
                                        </span>
                                        <span style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '2px', margin: '0 50px', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                            <Zap size={16} /> OPENING SOON — PRE-REGISTER NOW
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Motivation Section */}
            <section className="motivation-section">
                <div className="container">
                    <div className="section-header reveal">
                        <h2 className="section-title">Why Choose Atlas Fitness Elite?</h2>
                        <p className="section-subtitle">World-Class Training Meets Unmatched Support</p>
                    </div>
                    <div className="motivation-grid">
                        <div className="motivation-card reveal reveal-delay-1">
                            <div className="motivation-icon"><Award size={28} strokeWidth={1.75} /></div>
                            <h3 className="motivation-title">Elite Coaching</h3>
                            <p className="motivation-text">
                                Work with trainers who truly care about your progress. We don't just hand you a plan; we teach you proper form and keep you on track to reach your goals.
                            </p>
                        </div>
                        <div className="motivation-card reveal reveal-delay-2">
                            <div className="motivation-icon"><Dumbbell size={28} strokeWidth={1.75} /></div>
                            <h3 className="motivation-title">Premium Equipment</h3>
                            <p className="motivation-text">
                                We've stocked the floor with everything you need heavy lifting rigs, smooth cardio machines, and plenty of space. No broken gear, no waiting around.
                            </p>
                        </div>
                        <div className="motivation-card reveal reveal-delay-3">
                            <div className="motivation-icon"><Users size={28} strokeWidth={1.75} /></div>
                            <h3 className="motivation-title">Community Spirit</h3>
                            <p className="motivation-text">
                                We're more than just a gym we're a team. You'll find a friendly, competitive vibe here where everyone is working hard and cheering each other on.
                            </p>
                        </div>
                        <div className="motivation-card reveal reveal-delay-4">
                            <div className="motivation-icon"><CheckCircle2 size={28} strokeWidth={1.75} /></div>
                            <h3 className="motivation-title">Proven Results</h3>
                            <p className="motivation-text">
                                Forget the temporary fixes. We focus on consistent training and sustainable habits to help you build a stronger, healthier body that lasts.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Image Gallery/Slider Section */}
            <section className="gallery-section">
                <div className="container">
                    <div className="section-header reveal">
                        <h2 className="section-title">Experience Our Facility</h2>
                        <p className="section-subtitle">Where world-class design meets performance excellence</p>
                    </div>
                </div>
                <div className="slider-container">
                    <div className="slider-track">
                        {/* Duplicate images for seamless loop */}
                        {[...Array(3)].map((_, setIndex) => (
                            <div key={setIndex} style={{ display: 'contents' }}>
                                <div className="slider-item">
                                    <img src="/New images/IMG_2623.webp" alt="Atlas Fitness Main Floor" loading="lazy" />
                                </div>
                                <div className="slider-item">
                                    <img src="/New images/IMG_2627.webp" alt="Cardio & Treadmill Zone" loading="lazy" />
                                </div>
                                <div className="slider-item">
                                    <img src="/New images/featured-1.jpg" alt="Atlas Fitness Member" loading="lazy" style={{ objectPosition: 'center 20%' }} />
                                </div>
                                <div className="slider-item">
                                    <img src="/New images/IMG_9954.webp" alt="Power Rack & Squat Station" loading="lazy" />
                                </div>
                                <div className="slider-item">
                                    <img src="/New images/featured-2.jpg" alt="Atlas Fitness Ceiling Logo" loading="lazy" />
                                </div>
                                <div className="slider-item">
                                    <img src="/New images/IMG_2635.webp" alt="Boxing & Conditioning Zone" loading="lazy" />
                                </div>
                                <div className="slider-item">
                                    <img src="/New images/featured-3.jpg" alt="Atlas Fitness Athlete" loading="lazy" style={{ objectPosition: 'center 20%' }} />
                                </div>
                                <div className="slider-item">
                                    <img src="/New images/IMG_2636.webp" alt="Free Weights & Dumbbell Rack" loading="lazy" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Highlights */}
            <section className="highlights-section">
                <div className="container">
                    <div className="highlights-grid">
                        <div className="highlight-item reveal reveal-delay-1">
                            <div className="highlight-number">4000+</div>
                            <div className="highlight-label">Sq. Ft. Space</div>
                        </div>
                        <div className="highlight-item reveal reveal-delay-2">
                            <div className="highlight-number">50+</div>
                            <div className="highlight-label">Weekly Classes</div>
                        </div>
                        <div className="highlight-item reveal reveal-delay-3">
                            <div className="highlight-number">15+</div>
                            <div className="highlight-label">Expert Trainers</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Instagram Members Showcase */}
            <style>{`
                .instagram-gallery-item {
                    border: 1px solid rgba(255,255,255,0.12);
                    box-shadow: none;
                    transition: all 0.35s ease;
                }
                .instagram-gallery-item:hover {
                    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                    border-color: rgba(255,255,255,0.45);
                }
            `}</style>
            <section className="instagram-section" style={{ padding: '5rem 0', background: '#050505', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div style={{ display: 'inline-flex', gap: '4px', color: '#ffffff', marginBottom: '0.75rem' }}>
                            {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="#ffffff" strokeWidth={1.5} />)}
                        </div>
                        <p style={{ color: '#888888', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '3px', marginBottom: '0.5rem' }}>ATLAS FITNESS ELITE</p>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '-0.5px' }}>
                            Authentic, Athletic<br />Members
                        </h2>
                        <a
                            href="https://www.instagram.com/atlas_fitness___?jplx=b245NmFqbDFhMHQ2&utm_source=qr"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '12px 28px',
                                border: '1.5px solid rgba(255,255,255,0.35)',
                                borderRadius: '9999px',
                                color: '#ffffff',
                                fontWeight: '600',
                                fontSize: '0.9rem',
                                textDecoration: 'none',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = '#ffffff';
                                e.currentTarget.style.color = '#000000';
                                e.currentTarget.style.borderColor = '#ffffff';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.color = '#ffffff';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)';
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                            atlasfitnesselite
                        </a>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '1rem',
                        maxWidth: '1200px',
                        margin: '0 auto'
                    }}>
                        <div
                            className="instagram-gallery-item"
                            style={{
                                aspectRatio: '1/1',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1.1)';
                                img.style.filter = 'brightness(0.8)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.35)';
                                e.currentTarget.style.borderColor = '#0a0a0a';
                            }}
                            onMouseLeave={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1)';
                                img.style.filter = 'brightness(1)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                                e.currentTarget.style.borderColor = 'transparent';
                            }}
                        >
                            <img src="/New images/IMG_9954.webp" alt="Power Rack Training" style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'all 0.4s ease'
                            }} />
                        </div>
                        <div
                            className="instagram-gallery-item"
                            style={{
                                aspectRatio: '1/1',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1.1)';
                                img.style.filter = 'brightness(0.8)';
                            }}
                            onMouseLeave={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1)';
                                img.style.filter = 'brightness(1)';
                            }}
                        >
                            <img src="/New images/IMG_2623.webp" alt="Gym Floor" style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'all 0.4s ease'
                            }} />
                        </div>
                        <div
                            className="instagram-gallery-item"
                            style={{
                                aspectRatio: '1/1',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1.1)';
                                img.style.filter = 'brightness(0.8)';
                            }}
                            onMouseLeave={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1)';
                                img.style.filter = 'brightness(1)';
                            }}
                        >
                            <img src="/New images/IMG_2624.webp" alt="Cardio Treadmills" style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'all 0.4s ease'
                            }} />
                        </div>
                        <div
                            className="instagram-gallery-item"
                            style={{
                                aspectRatio: '1/1',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1.1)';
                                img.style.filter = 'brightness(0.8)';
                            }}
                            onMouseLeave={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1)';
                                img.style.filter = 'brightness(1)';
                            }}
                        >
                            <img src="/New images/IMG_2629.webp" alt="Strength Machines" style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'all 0.4s ease'
                            }} />
                        </div>
                        <div
                            className="instagram-gallery-item"
                            style={{
                                aspectRatio: '1/1',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1.1)';
                                img.style.filter = 'brightness(0.8)';
                            }}
                            onMouseLeave={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1)';
                                img.style.filter = 'brightness(1)';
                            }}
                        >
                            <img src="/New images/featured-1.jpg" alt="Atlas Fitness Member" style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center 20%',
                                transition: 'all 0.4s ease'
                            }} />
                        </div>
                        <div
                            className="instagram-gallery-item"
                            style={{
                                aspectRatio: '1/1',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1.1)';
                                img.style.filter = 'brightness(0.8)';
                            }}
                            onMouseLeave={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1)';
                                img.style.filter = 'brightness(1)';
                            }}
                        >
                            <img src="/New images/featured-2.jpg" alt="Atlas Fitness Emblem" style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'all 0.4s ease'
                            }} />
                        </div>
                        <div
                            className="instagram-gallery-item"
                            style={{
                                aspectRatio: '1/1',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1.1)';
                                img.style.filter = 'brightness(0.8)';
                            }}
                            onMouseLeave={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1)';
                                img.style.filter = 'brightness(1)';
                            }}
                        >
                            <img src="/New images/featured-3.jpg" alt="Atlas Fitness Athlete" style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center 20%',
                                transition: 'all 0.4s ease'
                            }} />
                        </div>
                        <div
                            className="instagram-gallery-item"
                            style={{
                                aspectRatio: '1/1',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1.1)';
                                img.style.filter = 'brightness(0.8)';
                            }}
                            onMouseLeave={(e) => {
                                const img = e.currentTarget.querySelector('img');
                                img.style.transform = 'scale(1)';
                                img.style.filter = 'brightness(1)';
                            }}
                        >
                            <img src="/New images/IMG_2635.webp" alt="Boxing & Conditioning" style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'all 0.4s ease'
                            }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Success Stories / Transformations */}
            <section style={{ padding: '5rem 0', background: '#000000' }}>
                <style>{`
                    @media (max-width: 768px) {
                        .success-stories-grid {
                            grid-template-columns: 1fr !important;
                            padding: 0 1rem !important;
                            gap: 2rem !important;
                        }
                        .success-story-card {
                            padding: 1.5rem !important;
                        }
                        .success-story-img {
                            height: 250px !important;
                        }
                        .success-story-title {
                            font-size: 1.8rem !important;
                        }
                        .success-story-stats {
                            gap: 1rem !important;
                        }
                    }
                `}</style>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <p style={{ color: '#888888', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '3px', marginBottom: '0.5rem' }}>
                            REAL RESULTS
                        </p>
                        <h2 style={{ fontSize: '2.8rem', fontWeight: '800', color: '#ffffff', marginBottom: '1rem', letterSpacing: '-0.5px' }}>
                            Success Stories
                        </h2>
                        <p style={{ fontSize: '1.1rem', color: '#9e9e9e', maxWidth: '700px', margin: '0 auto' }}>
                            See the incredible transformations our members have achieved with dedication and our expert guidance
                        </p>
                    </div>

                    <div className="success-stories-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
                        {/* Transformation Story 1 */}

                        <div className="success-story-card" style={{
                            background: '#0b0b0b',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: 'none',
                            border: '1px solid rgba(255,255,255,0.12)',
                            transition: 'all 0.35s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.5)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
                                setAkhilHover(true);
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                                setAkhilHover(false);
                            }}
                        >
                            <div style={{ position: 'relative', width: '100%', height: '300px', overflow: 'hidden' }}>
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    backgroundImage: `url(${akhilHover ? akhilImages[1] : akhilImages[0]})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'top',
                                    filter: 'blur(25px) brightness(0.6)',
                                    transform: 'scale(1.2)',
                                    transition: 'background-image 0.5s ease-in-out'
                                }}></div>
                                <img
                                    src={akhilHover ? akhilImages[1] : akhilImages[0]}
                                    alt="Akhil Transformation"
                                    style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        objectPosition: 'top',
                                        zIndex: 1,
                                        transition: 'opacity 0.5s ease-in-out'
                                    }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'transparent',
                                    zIndex: 2
                                }}>
                                    {/* Overlay text removed as per request */}
                                </div>
                            </div>
                            <div className="success-story-card-details" style={{
                                padding: '2rem',
                                background: '#0b0b0b'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: (akhilHover || manojHover || rohanHover) ? '1rem' : '0', transition: 'margin 0.4s ease' }}>
                                    <div>
                                        <h3 className="success-story-title" style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '0.25rem' }}>
                                            Akhil
                                        </h3>
                                        <p style={{ color: '#9e9e9e', fontSize: '0.9rem', fontWeight: '600' }}>
                                            60kg to 70kg Transformation
                                        </p>
                                    </div>
                                </div>
                                <div style={{
                                    maxHeight: (akhilHover || manojHover || rohanHover) ? '300px' : '0',
                                    opacity: (akhilHover || manojHover || rohanHover) ? 1 : 0,
                                    overflow: 'hidden',
                                    transition: 'max-height 0.4s ease-out, opacity 0.4s ease-in'
                                }}>
                                    <p style={{ color: '#b0b0b0', lineHeight: '1.8', marginBottom: '1rem' }}>
                                        "Gained 10kg of pure muscle mass, transforming from 60kg to 70kg! The key was a great diet plan and consistent training that completely reshaped my physique."
                                    </p>
                                    <div className="success-story-stats" style={{ display: 'flex', gap: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>10kg</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Gained</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>Pure</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Muscle Mass</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>100%</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Diet Focus</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Transformation Story 2 - Manoj */}
                        <div style={{
                            background: '#0b0b0b',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: 'none',
                            border: '1px solid rgba(255,255,255,0.12)',
                            transition: 'all 0.35s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.5)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
                                setManojHover(true);
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                                setManojHover(false);
                            }}
                        >
                            <div style={{ position: 'relative', height: '300px', width: '100%', overflow: 'hidden' }}>
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    backgroundImage: `url(${manojHover ? manojImages[1] : manojImages[0]})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    filter: 'blur(25px) brightness(0.6)',
                                    transform: 'scale(1.2)',
                                    transition: 'background-image 0.5s ease-in-out'
                                }}></div>
                                <img
                                    src={manojHover ? manojImages[1] : manojImages[0]}
                                    alt="Manoj Transformation"
                                    style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain',
                                        transition: 'opacity 0.5s ease-in-out',
                                        zIndex: 1
                                    }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'transparent',
                                    zIndex: 2
                                }}>
                                    {/* Overlay text removed */}
                                </div>
                            </div>
                            <div style={{ padding: '2rem', background: '#0b0b0b' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: (akhilHover || manojHover || rohanHover) ? '1rem' : '0', transition: 'margin 0.4s ease' }}>
                                    <div>
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0a0a0a', marginBottom: '0.25rem' }}>
                                            Manoj
                                        </h3>
                                        <p style={{ color: '#9e9e9e', fontSize: '0.9rem', fontWeight: '600' }}>
                                            Diamond Physique Transformation
                                        </p>
                                    </div>
                                </div>
                                <div style={{
                                    maxHeight: (akhilHover || manojHover || rohanHover) ? '300px' : '0',
                                    opacity: (akhilHover || manojHover || rohanHover) ? 1 : 0,
                                    overflow: 'hidden',
                                    transition: 'max-height 0.4s ease-out, opacity 0.4s ease-in'
                                }}>
                                    <p style={{ color: '#b0b0b0', lineHeight: '1.8', marginBottom: '1rem' }}>
                                        "Turned my body into a diamond-like structure through pure dedication and hard work. It's been a very successful story of resilience and pushing limits every single day."
                                    </p>
                                    <div style={{ display: 'flex', gap: '2rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>100%</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Dedication</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>Elite</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Physique</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>Hard</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Work</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Transformation Story 3 - Rohan */}
                        <div style={{
                            background: '#0b0b0b',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: 'none',
                            border: '1px solid rgba(255,255,255,0.12)',
                            transition: 'all 0.35s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.5)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
                                setRohanHover(true);
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                                setRohanHover(false);
                            }}
                        >
                            <div style={{ position: 'relative', height: '300px', width: '100%', overflow: 'hidden' }}>
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    backgroundImage: `url(${rohanHover ? rohanImages[1] : rohanImages[0]})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    filter: 'blur(25px) brightness(0.6)',
                                    transform: 'scale(1.2)',
                                    transition: 'background-image 0.5s ease-in-out'
                                }}></div>
                                <img
                                    src={rohanHover ? rohanImages[1] : rohanImages[0]}
                                    alt="Rohan Transformation"
                                    style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        objectPosition: rohanHover ? '50% 20%' : 'top',
                                        transition: 'opacity 0.5s ease-in-out',
                                        zIndex: 1
                                    }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'transparent',
                                    zIndex: 2
                                }}>
                                    {/* Overlay text removed */}
                                </div>
                            </div>
                            <div style={{ padding: '2rem', background: '#0b0b0b' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: (akhilHover || manojHover || rohanHover) ? '1rem' : '0', transition: 'margin 0.4s ease' }}>
                                    <div>
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0a0a0a', marginBottom: '0.25rem' }}>
                                            Rohan
                                        </h3>
                                        <p style={{ color: '#9e9e9e', fontSize: '0.9rem', fontWeight: '600' }}>
                                            Years of Consistent Focus
                                        </p>
                                    </div>
                                </div>
                                <div style={{
                                    maxHeight: (akhilHover || manojHover || rohanHover) ? '300px' : '0',
                                    opacity: (akhilHover || manojHover || rohanHover) ? 1 : 0,
                                    overflow: 'hidden',
                                    transition: 'max-height 0.4s ease-out, opacity 0.4s ease-in'
                                }}>
                                    <p style={{ color: '#b0b0b0', lineHeight: '1.8', marginBottom: '1rem' }}>
                                        "Transformed my body through endless years of training. It was all about being consistent, focused, and completely dedicated to this lifestyle."
                                    </p>
                                    <div style={{ display: 'flex', gap: '2rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>Focus</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Mindset</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>Elite</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Dedication</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ffffff' }}>100%</div>
                                            <div style={{ fontSize: '0.85rem', color: '#999' }}>Consistent</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <p style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: '700', marginBottom: '1.25rem' }}>
                            Ready to Write Your Success Story?
                        </p>
                        <Link to="/contact" style={{
                            display: 'inline-block',
                            padding: '1rem 2.75rem',
                            background: '#ffffff',
                            color: '#000000',
                            textDecoration: 'none',
                            borderRadius: '9999px',
                            fontSize: '1rem',
                            fontWeight: '700',
                            boxShadow: '0 4px 20px rgba(255, 255, 255, 0.12)',
                            transition: 'all 0.3s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.background = '#e5e5e5';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.background = '#ffffff';
                            }}
                        >
                            Start Your Transformation Today
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content reveal">
                        <h2 className="cta-title">Ready to Transform Your Life?</h2>
                        <p className="cta-text">
                            Join the Atlas Fitness Elite community today. Get started with a free trial and
                            experience world-class fitness training that delivers real results.
                        </p>
                        <div className="cta-buttons">
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Get Started Now
                            </Link>
                            <Link to="/membership" className="btn btn-secondary btn-large">
                                View Membership Plans
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Google Maps Section */}
            <section style={{ padding: '0', background: '#0a0a0a' }}>
                <div style={{ textAlign: 'center', padding: '3rem 0 2rem', background: '#0a0a0a' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', marginBottom: '0.5rem' }}>
                        Find Us Here
                    </h2>
                    <p style={{ color: '#999', fontSize: '1.1rem' }}>
                        Visit our premium facility in Mallapur, Hyderabad
                    </p>
                </div>
                <div style={{ position: 'relative', width: '100%', height: '500px', overflow: 'hidden' }}>
                    <iframe
                        src="https://maps.google.com/maps?q=3-4-98/4/204,+New+Narasimha+Nagar,+Mallapur,+Hyderabad,+Telangana+500076&z=15&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Atlas Fitness Elite Location"
                    ></iframe>
                    {/* Overlay with gym branding */}
                    <div style={{
                        position: 'absolute',
                        top: '20px',
                        left: '20px',
                        background: 'rgba(10, 10, 10, 0.9)',
                        backdropFilter: 'blur(10px)',
                        padding: '1.5rem 2rem',
                        borderRadius: '12px',
                        border: '1.5px solid rgba(255, 255, 255, 0.35)',
                        maxWidth: '350px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                    }}>
                        <h3 style={{
                            color: '#fff',
                            fontSize: '1.5rem',
                            fontWeight: '900',
                            marginBottom: '0.5rem'
                        }}>
                            Atlas <span style={{ color: '#ff0033' }}>Fitness</span>
                        </h3>
                        <p style={{ color: '#ccc', fontSize: '0.95rem', lineHeight: '1.6', margin: 0, display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                            <MapPin size={16} style={{ marginTop: '3px', flexShrink: 0 }} />
                            <span>
                                3-4-98/4/204, New Narasimha Nagar, Mallapur<br />
                                Hyderabad, Telangana 500076
                            </span>
                        </p>
                        <a
                            href="https://maps.app.goo.gl/Hx3sMA2D937azJWPA"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-block',
                                marginTop: '1rem',
                                padding: '0.8rem 1.5rem',
                                background: '#ffffff',
                                color: '#000000',
                                textDecoration: 'none',
                                borderRadius: '9999px',
                                fontSize: '0.9rem',
                                fontWeight: '700',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#e0e0e0'}
                            onMouseLeave={(e) => e.currentTarget.style.background = '#ffffff'}
                        >
                            Get Directions →
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Home;
