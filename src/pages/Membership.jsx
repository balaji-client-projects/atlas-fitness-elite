import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Membership = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const flexiblePlans = [
        {
            duration: '1 Month',
            price: '₹2,999',
            perMonth: 'About ₹2,999 per month',
            note: 'Sauna and red light therapy are included from 4-month plans.',
        },
        {
            duration: '2 Months',
            price: '₹5,499',
            perMonth: 'About ₹2,750 per month',
            note: 'Sauna and red light therapy are included from 4-month plans.',
        },
        {
            duration: '3 Months',
            price: '₹8,599',
            perMonth: 'About ₹2,866 per month',
            note: 'Sauna and red light therapy are included from 4-month plans.',
        },
    ];

    const committedPlans = [
        {
            duration: '4 Months',
            price: '₹9,999',
            perMonth: 'About ₹2,500 per month',
            features: [
                { title: '2 personal training sessions', sub: 'Booked with your coach, whenever you choose' },
                { title: '4 Japanese-style sauna sessions', sub: 'One free session for every month of your plan' },
                { title: 'Red light therapy, 2 sessions' },
                { title: 'Guest pass, 1 entry' },
            ],
        },
        {
            duration: '5 Months',
            price: '₹12,599',
            perMonth: 'About ₹2,520 per month',
            features: [
                { title: '3 personal training sessions', sub: 'Booked with your coach, whenever you choose' },
                { title: '5 Japanese-style sauna sessions', sub: 'One free session for every month of your plan' },
                { title: 'Red light therapy, 3 sessions' },
                { title: 'Guest passes, 2 entries' },
            ],
        },
        {
            duration: '6 Months',
            price: '₹14,999',
            perMonth: 'About ₹2,500 per month',
            popular: true,
            features: [
                { title: '4 personal training sessions', sub: 'Booked with your coach, whenever you choose' },
                { title: '6 Japanese-style sauna sessions', sub: 'One free session for every month of your plan' },
                { title: 'Red light therapy, 4 sessions' },
                { title: 'Photo session, 1' },
                { title: 'Event guest list' },
                { title: 'Guest passes, 3 entries' },
            ],
        },
        {
            duration: '8 Months',
            price: '₹21,000',
            perMonth: 'About ₹2,625 per month',
            features: [
                { title: '5 personal training sessions', sub: 'Booked with your coach, whenever you choose' },
                { title: '8 Japanese-style sauna sessions', sub: 'One free session for every month of your plan' },
                { title: 'Red light therapy, 6 sessions' },
                { title: 'Photo session, 1' },
                { title: 'Priority event guest list' },
                { title: 'Guest passes, 4 entries' },
                { title: 'Transfer / freeze option' },
            ],
        },
        {
            duration: '10 Months',
            price: '₹25,599',
            perMonth: 'About ₹2,560 per month',
            features: [
                { title: '6 personal training sessions', sub: 'Booked with your coach, whenever you choose' },
                { title: '10 Japanese-style sauna sessions', sub: 'One free session for every month of your plan' },
                { title: 'Red light therapy, 8 sessions' },
                { title: 'Photo sessions, 2' },
                { title: 'Priority event guest list' },
                { title: 'Guest passes, 5 entries' },
                { title: 'Free merchandise' },
                { title: 'Transfer / freeze option' },
            ],
        },
    ];

    const elitePlans = [
        {
            duration: '12 Months',
            price: '₹28,999',
            perMonth: 'About ₹2,417 per month',
            features: [
                { title: '8 personal training sessions', sub: 'Booked with your coach, whenever you choose' },
                { title: '12 Japanese-style sauna sessions', sub: 'One free session for every month of your plan' },
                { title: 'Red light therapy, 12 sessions' },
                { title: 'Photo sessions, 2' },
                { title: 'Priority event guest list' },
                { title: 'Guest passes, 6 entries' },
                { title: 'Free merchandise' },
                { title: 'Transfer / freeze, 1 month' },
                { title: 'Free diet chart booklet', sub: 'Your 6-month diet chart, designed for you' },
            ],
        },
        {
            duration: '24 Months',
            price: '₹55,999',
            perMonth: 'About ₹2,333 per month',
            features: [
                { title: '16 personal training sessions', sub: 'Booked with your coach, whenever you choose' },
                { title: '24 Japanese-style sauna sessions', sub: 'One free session for every month of your plan' },
                { title: 'Unlimited red light therapy' },
                { title: 'Photo sessions, 4' },
                { title: 'VIP event guest list, first access' },
                { title: 'Guest passes, 8 entries' },
                { title: 'Premium merchandise kit' },
                { title: 'Transfer / freeze, 3 months' },
                { title: 'Free diet chart booklet', sub: 'Your 6-month diet chart, designed for you' },
                { title: 'VIP member benefits' },
            ],
        },
    ];

    const renderPlanCard = (plan, index) => (
        <div
            key={index}
            className={`mem-card reveal ${plan.popular ? 'mem-card--popular' : ''}`}
        >
            {plan.popular && <span className="mem-badge">MOST POPULAR</span>}
            <div className="mem-card-duration">{plan.duration}</div>
            <div className="mem-card-price-row">
                <span className="mem-card-price">{plan.price}</span>
                <span className="mem-card-gst">+ GST</span>
            </div>
            <div className="mem-card-per-month">{plan.perMonth}</div>

            <div className="mem-card-divider" />

            {plan.note ? (
                <p className="mem-card-note">{plan.note}</p>
            ) : (
                <ul className="mem-card-features">
                    {plan.features.map((feat, i) => (
                        <li key={i} className="mem-feature-item">
                            <Check size={14} strokeWidth={2.5} className="mem-feature-check" />
                            <div>
                                <div className="mem-feature-title">{feat.title}</div>
                                {feat.sub && <div className="mem-feature-sub">{feat.sub}</div>}
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <div className="mem-card-cta-wrap">
                <Link
                    to="/contact"
                    className={`mem-card-btn ${plan.popular ? 'mem-card-btn--primary' : ''}`}
                >
                    Choose plan
                </Link>
            </div>
        </div>
    );

    return (
        <>
            <Navbar />

            {/* Editorial Membership Hero */}
            <section className="mem-hero">
                <div className="container">
                    <div className="mem-hero-inner">
                        <p className="mem-eyebrow">MEMBERSHIP</p>
                        <h1 className="mem-hero-title">
                            FIND A PLAN
                            <br />
                            THAT FITS YOUR LIFE
                        </h1>
                        <p className="mem-hero-sub">
                            From a single month to two years. The longer you commit, the more you
                            unlock: recovery, coaching, guest access and member-only experiences.
                        </p>
                        <a href="#plans" className="mem-hero-btn">
                            View plans
                        </a>
                    </div>

                    <div className="mem-highlights-strip">
                        <div className="mem-strip-item">
                            <div className="mem-strip-title">Signature ambience</div>
                            <div className="mem-strip-sub">Special lighting, every visit</div>
                        </div>
                        <div className="mem-strip-item">
                            <div className="mem-strip-title">Japanese-style sauna</div>
                            <div className="mem-strip-sub">1 free session a month, from 4 months</div>
                        </div>
                        <div className="mem-strip-item">
                            <div className="mem-strip-title">Red light therapy</div>
                            <div className="mem-strip-sub">Included from 4 months</div>
                        </div>
                        <div className="mem-strip-item">
                            <div className="mem-strip-title">Prices + GST</div>
                            <div className="mem-strip-sub">Simple, transparent</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tiered Plans Section */}
            <section className="mem-plans-section" id="plans">
                <div className="container">
                    <div className="mem-plans-header reveal">
                        <h2 className="mem-plans-title">Choose your plan</h2>
                        <p className="mem-plans-sub">
                            Every plan you step up adds more. From 4 months you earn one free
                            Japanese-style sauna session for every month of your membership.
                        </p>
                    </div>

                    {/* Flexible 1-3 Months */}
                    <div className="mem-tier-block">
                        <p className="mem-tier-label">FLEXIBLE, 1–3 MONTHS</p>
                        <div className="mem-grid mem-grid--3">
                            {flexiblePlans.map(renderPlanCard)}
                        </div>
                    </div>

                    {/* Committed 4-10 Months */}
                    <div className="mem-tier-block">
                        <p className="mem-tier-label">COMMITTED, 4–10 MONTHS</p>
                        <div className="mem-grid mem-grid--4">
                            {committedPlans.map(renderPlanCard)}
                        </div>
                    </div>

                    {/* Elite 12-24 Months */}
                    <div className="mem-tier-block">
                        <p className="mem-tier-label">ELITE, 12–24 MONTHS</p>
                        <div className="mem-grid mem-grid--3">
                            {elitePlans.map(renderPlanCard)}
                        </div>
                    </div>
                </div>
            </section>

            {/* Recovery Section */}
            <section className="mem-section">
                <div className="container">
                    <div className="mem-plans-header reveal">
                        <h2 className="mem-plans-title">Recovery</h2>
                        <p className="mem-plans-sub">
                            Train hard, recover harder. Sauna and red light therapy are part of
                            memberships from 4 months. Ice bath is a separate, pay-per-use experience.
                        </p>
                    </div>

                    <div className="mem-recovery-grid reveal">
                        <div className="mem-recovery-cell">
                            <span className="mem-pill-tag">INCLUDED FROM 4 MONTHS</span>
                            <h3 className="mem-cell-title">Japanese-style sauna</h3>
                            <p className="mem-cell-text">
                                One free session every month of your plan. A 4-month plan gives you
                                4 sessions, a 12-month plan gives you 12.
                            </p>
                        </div>

                        <div className="mem-recovery-cell">
                            <span className="mem-pill-tag">INCLUDED FROM 4 MONTHS</span>
                            <h3 className="mem-cell-title">Red light therapy</h3>
                            <p className="mem-cell-text">
                                Session allowance grows with your plan, and is unlimited on the
                                24-month membership.
                            </p>
                        </div>

                        <div className="mem-recovery-cell">
                            <span className="mem-pill-tag">SEPARATE PACKAGE</span>
                            <h3 className="mem-cell-title">Ice bath</h3>
                            <div className="mem-ice-price-row">
                                <span className="mem-ice-price">₹1,100</span>
                                <span className="mem-ice-unit">per session + GST</span>
                            </div>
                            <p className="mem-cell-text">
                                Available to every member and not included in any membership plan.
                                Book at reception.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Enhance Your Membership Section */}
            <section className="mem-section mem-section--border-top">
                <div className="container">
                    <div className="mem-plans-header reveal">
                        <h2 className="mem-plans-title">Enhance your membership</h2>
                        <p className="mem-plans-sub">
                            Optional extras to get more from your training.
                        </p>
                    </div>

                    <div className="mem-enhance-grid reveal">
                        <div className="mem-enhance-cell">
                            <h3 className="mem-cell-title">Personal Training 1-on-1</h3>
                            <p className="mem-cell-text">
                                Dedicated coaching sessions to fast-track your goals.
                            </p>
                        </div>

                        <div className="mem-enhance-cell">
                            <h3 className="mem-cell-title">Nutrition Consult</h3>
                            <p className="mem-cell-text">
                                Specialised nutritionist consultation with personalised meal plans and
                                dietary guidance. ₹3,999 per month.
                            </p>
                        </div>

                        <div className="mem-enhance-cell">
                            <h3 className="mem-cell-title">Transformation Challenge</h3>
                            <p className="mem-cell-text">
                                8-week intensive programme with coaching and tracking.
                            </p>
                        </div>

                        <div className="mem-enhance-cell">
                            <h3 className="mem-cell-title">Atlas Desi Fuel</h3>
                            <p className="mem-cell-text">
                                Ghar ka Khana, Videshi Macros. A subscription desi tiffin service with
                                protein-rich roti, dal and masala oats crafted by nutritionists.
                            </p>
                        </div>

                        <div className="mem-enhance-cell">
                            <h3 className="mem-cell-title">Specialized Classes</h3>
                            <p className="mem-cell-text">
                                Exclusive workshops, masterclasses and guest instructor sessions.
                            </p>
                        </div>

                        <div className="mem-enhance-cell">
                            <h3 className="mem-cell-title">Locker Rental</h3>
                            <p className="mem-cell-text">
                                A secure personal locker with 24/7 access.
                            </p>
                        </div>

                        <div className="mem-enhance-cell">
                            <h3 className="mem-cell-title">Guest Access</h3>
                            <p className="mem-cell-text">
                                Bring a friend or family member to train with you.
                            </p>
                        </div>

                        <div className="mem-enhance-cell">
                            <h3 className="mem-cell-title">Merchandise</h3>
                            <p className="mem-cell-text">
                                Branded apparel, shaker bottles and gym gear, available at reception.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="mem-cta-section">
                <div className="container">
                    <div className="mem-cta-inner reveal">
                        <h2 className="mem-cta-title">Ready to get started?</h2>
                        <p className="mem-cta-sub">
                            Join Atlas Fitness Elite today. Walk in, or write to us and we&apos;ll
                            set up your membership.
                        </p>
                        <div className="mem-cta-buttons">
                            <Link to="/contact" className="mem-cta-btn mem-cta-btn--primary">
                                Join now
                            </Link>
                            <Link to="/contact" className="mem-cta-btn">
                                Book free trial
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Membership;
