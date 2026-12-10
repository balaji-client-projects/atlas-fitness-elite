import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Sparkles, Wind, Droplets, Music, Wifi, Trophy, Activity, Car,
    Dumbbell, Target, Coffee, Salad, Cake, ChefHat, ShieldCheck
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Facilities = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const equipment = [
        {
            name: 'Free Weights & Dumbbells',
            image: '/New images/IMG_2636.JPG.jpeg',
            description: 'Complete range from 5 lbs to 100 lbs',
            benefits: [
                'Build muscle mass and strength',
                'Improve coordination and balance',
                'Increase bone density',
                'Burn calories efficiently',
                'Target specific muscle groups'
            ],
            uses: 'Perfect for bicep curls, shoulder presses, chest flies, lunges, and countless exercises for total body development.'
        },
        {
            name: 'Cardio Zone - Treadmills',
            image: '/New images/IMG_2627.JPG.jpeg',
            description: 'State-of-the-art running machines with digital tracking',
            benefits: [
                'Improve cardiovascular health',
                'Burn fat and calories',
                'Increase stamina and endurance',
                'Customizable speed and incline',
                'Low-impact joint-friendly option'
            ],
            uses: 'Ideal for running, walking, interval training (HIIT), warm-ups, and endurance building. Track distance, calories, heart rate in real-time.'
        },
        {
            name: 'Cable Machines & Functional Trainers',
            image: '/New images/IMG_2632.JPG.jpeg',
            description: 'Multi-functional pulley systems for versatile training',
            benefits: [
                'Constant tension on muscles',
                'Smooth, controlled movements',
                'Reduce injury risk',
                'Target muscles from multiple angles',
                'Perfect for rehabilitation'
            ],
            uses: 'Tricep pushdowns, cable flies, lat pulldowns, wood chops, face pulls, and over 100 exercise variations.'
        },
        {
            name: 'Power Racks & Squat Cages',
            image: '/New images/IMG_9954.JPG.jpeg',
            description: 'Heavy-duty strength training stations with safety features',
            benefits: [
                'Build maximum strength safely',
                'Train with heavy weights alone',
                'Develop functional power',
                'Increase testosterone naturally',
                'Full-body strength development'
            ],
            uses: 'Squats, bench press, deadlifts, overhead press, pull-ups, and Olympic lifting movements with safety bars.'
        },
        {
            name: 'Rowing Machines (Ergs)',
            image: '/New images/IMG_2629.JPG.jpeg',
            description: 'Full-body cardio and strength training equipment',
            benefits: [
                'Engage 85% of body muscles',
                'Low-impact full-body workout',
                'Improve posture and core strength',
                'Increase power and explosiveness',
                'Excellent calorie burner'
            ],
            uses: 'Cardiovascular conditioning, HIIT workouts, endurance training, warm-ups, and CrossFit WODs.'
        },
        {
            name: 'Leg Press & Lower Body Machines',
            image: '/New images/IMG_2634.JPG.jpeg',
            description: 'Specialized equipment for powerful leg development',
            benefits: [
                'Build strong, muscular legs',
                'Increase lower body power',
                'Improve athletic performance',
                'Support heavy loads safely',
                'Isolate specific leg muscles'
            ],
            uses: 'Leg press, calf raises, leg extensions, leg curls, hip abductions for complete lower body training.'
        },
        {
            name: 'Olympic Barbells & Plates',
            image: '/New images/IMG_2628.JPG.jpeg',
            description: 'Professional-grade barbells and bumper plates',
            benefits: [
                'Build explosive strength',
                'Develop full-body power',
                'Improve athletic performance',
                'Increase muscle mass',
                'Enhance coordination'
            ],
            uses: 'Olympic lifts (clean & jerk, snatch), deadlifts, squats, bench press, rows, and powerlifting movements.'
        },
        {
            name: 'Battle Ropes & Functional Equipment',
            image: '/New images/IMG_2635.JPG.jpeg',
            description: 'Dynamic training tools for functional fitness',
            benefits: [
                'High-intensity calorie burn',
                'Improve cardiovascular fitness',
                'Build core stability',
                'Increase grip strength',
                'Full-body conditioning'
            ],
            uses: 'HIIT workouts, circuit training, endurance building, and explosive power development.'
        },
        {
            name: 'Benches & Lifting Platforms',
            image: '/New images/IMG_2630.JPG.jpeg',
            description: 'Adjustable benches and rubber lifting platforms',
            benefits: [
                'Versatile exercise options',
                'Safe heavy lifting surface',
                'Adjustable angles for targeting',
                'Professional-grade stability',
                'Protect floors and equipment'
            ],
            uses: 'Bench press, incline/decline movements, Olympic lifts, and countless dumbbell exercises.'
        },
        {
            name: 'Resistance Bands & Mobility Tools',
            image: '/New images/IMG_2631.JPG.jpeg',
            description: 'Recovery and flexibility enhancement equipment',
            benefits: [
                'Improve flexibility and mobility',
                'Aid muscle recovery',
                'Prevent injuries',
                'Enhance performance',
                'Portable and versatile'
            ],
            uses: 'Stretching, mobility work, warm-ups, cool-downs, rehabilitation, and assisted strength training.'
        }
    ];

    const amenities = [
        {
            icon: <Sparkles size={28} strokeWidth={1.75} />,
            title: 'Premium Locker Rooms',
            description: 'Spacious changing facilities with secure lockers, hot showers, and grooming stations'
        },
        {
            icon: <Wind size={28} strokeWidth={1.75} />,
            title: 'Climate Controlled',
            description: 'Advanced HVAC system maintaining perfect temperature year-round for optimal training'
        },
        {
            icon: <Droplets size={28} strokeWidth={1.75} />,
            title: 'Hydration Stations',
            description: 'Filtered water fountains and refill stations throughout the facility'
        },
        {
            icon: <Music size={28} strokeWidth={1.75} />,
            title: 'Motivational Sound System',
            description: 'Premium audio setup with energizing playlists to fuel your workouts'
        },
        {
            icon: <Wifi size={28} strokeWidth={1.75} />,
            title: 'Wi-Fi & Charging',
            description: 'High-speed internet and charging stations for your convenience'
        },
        {
            icon: <Trophy size={28} strokeWidth={1.75} />,
            title: 'Achievement Wall',
            description: 'Celebrate member milestones and personal records with our community board'
        },
        {
            icon: <Activity size={28} strokeWidth={1.75} />,
            title: 'Recovery Zone',
            description: 'Designated area with foam rollers, massage guns, and stretching stations'
        },
        {
            icon: <Car size={28} strokeWidth={1.75} />,
            title: 'Valet Parking',
            description: 'Hassle-free complimentary valet service for all premium members'
        },
    ];

    return (
        <>
            <Navbar />

            {/* Page Header */}
            <section className="page-header">
                <div className="page-header-overlay"></div>
                <div className="container">
                    <div className="page-header-content">
                        <h1 className="page-title">World-Class Facilities</h1>
                        <p className="page-subtitle">
                            Step into a premium fitness environment equipped with state-of-the-art machines and equipment designed to help you achieve your goals faster and safer.
                        </p>
                    </div>
                </div>
            </section>

            {/* Equipment Showcase */}
            <section style={{ padding: '5rem 0', background: '#0a0a0a' }}>
                <style>{`
                    @media (max-width: 768px) {
                        .equipment-grid-item {
                            grid-template-columns: 1fr !important;
                            padding: 2rem 1.5rem !important;
                            gap: 2rem !important;
                        }
                        .equipment-grid-item > div {
                            order: 2 !important;
                        }
                        .equipment-grid-item img {
                            height: 250px !important;
                        }
                        .equipment-title {
                            font-size: 1.8rem !important;
                        }
                    }
                `}</style>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '3rem', fontWeight: '900', color: '#fff', marginBottom: '1rem' }}>
                            Premium Equipment & Their Benefits
                        </h2>
                        <p style={{ fontSize: '1.2rem', color: '#999', maxWidth: '800px', margin: '0 auto' }}>
                            Discover our comprehensive range of professional-grade equipment, each carefully selected to maximize your results
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '3rem' }}>
                        {equipment.map((item, index) => (
                            <div
                                key={index}
                                className="equipment-grid-item reveal"
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '3rem',
                                    alignItems: 'center',
                                    background: '#0d0d0d',
                                    padding: '3rem',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(255,255,255,0.14)'
                                }}
                            >
                                <div style={{ order: index % 2 === 0 ? 1 : 2 }}>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        style={{
                                            width: '100%',
                                            height: '400px',
                                            objectFit: 'cover',
                                            borderRadius: '15px',
                                            boxShadow: '0 10px 40px rgba(0,0,0,0.6)'
                                        }}
                                    />
                                </div>

                                <div style={{ order: index % 2 === 0 ? 2 : 1 }}>
                                    <h3 className="equipment-title" style={{
                                        fontSize: '2.2rem',
                                        fontWeight: '900',
                                        color: '#ffffff',
                                        marginBottom: '1rem'
                                    }}>
                                        {item.name}
                                    </h3>
                                    <p style={{
                                        fontSize: '1.1rem',
                                        color: '#999',
                                        marginBottom: '2rem',
                                        fontStyle: 'italic'
                                    }}>
                                        {item.description}
                                    </p>

                                    <div style={{ marginBottom: '2rem' }}>
                                        <h4 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Dumbbell size={20} strokeWidth={1.75} /> Benefits:
                                        </h4>
                                        <ul style={{ listStyle: 'none', padding: 0 }}>
                                            {item.benefits.map((benefit, i) => (
                                                <li
                                                    key={i}
                                                    style={{
                                                        color: '#ccc',
                                                        marginBottom: '0.8rem',
                                                        paddingLeft: '1.5rem',
                                                        position: 'relative'
                                                    }}
                                                >
                                                    <span style={{
                                                        position: 'absolute',
                                                        left: 0,
                                                        color: '#ffffff'
                                                    }}>✓</span>
                                                    {benefit}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Target size={20} strokeWidth={1.75} /> Perfect For:
                                        </h4>
                                        <p style={{ color: '#bdbdbd', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                            {item.uses}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Atlas Fuel Café Section */}
            <section style={{ padding: '5rem 0', background: '#050505', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <img
                                src="/cafe-machines.jpg"
                                alt="Atlas Fuel & Recovery Café"
                                style={{
                                    width: '100%',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
                                }}
                            />
                        </div>
                        <div>
                            <span style={{ color: '#888888', fontWeight: '600', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>
                                Videshi Standards, Desi Taste
                            </span>
                            <h2 style={{ fontSize: '2.8rem', fontWeight: '800', color: '#ffffff', marginBottom: '1.5rem', lineHeight: '1.1', letterSpacing: '-0.5px' }}>
                                Atlas Fuel Café
                            </h2>
                            <p style={{ fontSize: '1.05rem', color: '#9e9e9e', marginBottom: '2rem', lineHeight: '1.7' }}>
                                Experience the perfect blend of International nutrition and <strong style={{ color: '#ffffff' }}>Desi Swad</strong>.
                                Our UK-trained chefs know that deep down, we all crave that authentic taste.
                                We bring you <strong style={{ color: '#ffffff' }}>Ghar-style</strong> meals with a scientific twist zero insulin spikes, 100% taste.
                            </p>

                            <ul style={{ display: 'grid', gap: '1rem', listStyle: 'none', padding: 0 }}>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', color: '#cccccc', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}>
                                    <Coffee size={20} strokeWidth={1.75} style={{ color: '#ffffff', flexShrink: 0 }} />
                                    <span><strong style={{ color: '#ffffff' }}>Kadak Chai & Gourmet Coffee:</strong> The kick you need, without the sugar crash.</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', color: '#cccccc', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}>
                                    <Salad size={20} strokeWidth={1.75} style={{ color: '#ffffff', flexShrink: 0 }} />
                                    <span><strong style={{ color: '#ffffff' }}>Desi Power Bowls:</strong> High protein Paneer Tikka, Soya Chaap & Grilled Chicken.</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', color: '#cccccc', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}>
                                    <Cake size={20} strokeWidth={1.75} style={{ color: '#ffffff', flexShrink: 0 }} />
                                    <span><strong style={{ color: '#ffffff' }}>Guilt Free Mithai:</strong> Cakes & Indian Sweets made with Monk Fruit (Zero Sugar).</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', color: '#cccccc', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}>
                                    <ChefHat size={20} strokeWidth={1.75} style={{ color: '#ffffff', flexShrink: 0 }} />
                                    <span><strong style={{ color: '#ffffff' }}>Global Experience, Local Masala:</strong> Crafted by Expert UK Chefs.</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', color: '#cccccc' }}>
                                    <ShieldCheck size={20} strokeWidth={1.75} style={{ color: '#ffffff', flexShrink: 0 }} />
                                    <span><strong style={{ color: '#ffffff' }}>Shuddh & Safe:</strong> Medical Grade Purity & Hygiene Standards.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Facility Features */}
            <section style={{ padding: '5rem 0', background: '#000000' }}>
                <div className="container">
                    <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.8rem', fontWeight: '800', color: '#ffffff', marginBottom: '1rem', letterSpacing: '-0.5px' }}>
                            Additional Amenities
                        </h2>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        {amenities.map((amenity, index) => (
                            <div
                                key={index}
                                className="reveal"
                                style={{
                                    background: '#0b0b0b',
                                    padding: '2.25rem',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    textAlign: 'center',
                                    transition: 'transform 0.3s ease, border-color 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                                }}
                            >
                                <div className="facility-icon">{amenity.icon}</div>
                                <h3 style={{ fontSize: '1.35rem', fontWeight: '700', color: '#ffffff', marginBottom: '0.75rem' }}>
                                    {amenity.title}
                                </h3>
                                <p style={{ color: '#9e9e9e', lineHeight: '1.7', fontSize: '0.95rem' }}>
                                    {amenity.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">Experience Our Facilities First-Hand</h2>
                        <p className="cta-text">
                            Schedule a free facility tour and see why Atlas Fitness Elite is the premier choice for serious athletes and fitness enthusiasts.
                        </p>
                        <div className="cta-buttons">
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Book a Facility Tour
                            </Link>
                            <Link to="/membership" className="btn btn-secondary btn-large">
                                View Membership Plans
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Facilities;
