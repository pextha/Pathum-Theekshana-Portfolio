import React from 'react';
import './Clients.css';
import AnimatedSection from './AnimatedSection';

const clients = [
    { id: 1, name: 'Google', category: 'Tech' },
    { id: 2, name: 'Nike', category: 'Retail' },
    { id: 3, name: 'Lumina', category: 'Finance' },
    { id: 4, name: 'Halo', category: 'Agency' },
    { id: 5, name: 'Squeeze', category: 'Beverage' },
    { id: 6, name: 'Spotify', category: 'Music' },
    { id: 7, name: 'Airbnb', category: 'Hospitality' },
    { id: 8, name: 'Stripe', category: 'Finance' }
];

const Clients = () => {
    return (
        <section className="clients container">
            <AnimatedSection animation="fade-up" className="section-header-row">
                <span className="section-tag">• Valued Clients</span>
                <h2 className="section-title">Trusted by Leading <br /> Global Brands</h2>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay="delay-200" className="clients-wrapper">
                <div className="logos-scroll-container">
                    <div className="logos-track">
                        {/* Duplicate list multiple times for seamless looping */}
                        {[...clients, ...clients, ...clients, ...clients].map((client, index) => (
                            <div key={`${client.id}-${index}`} className="logo-item">
                                <span className="logo-text">{client.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
        </section>
    );
};

export default Clients;
