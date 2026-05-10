import React from 'react';
import './Services.css';
import AnimatedSection from './AnimatedSection';

const services = [
    {
        id: 1,
        title: 'Web Design & Development',
        description: 'Creating stunning, user-centric designs and building robust, high-performance websites tailored to your business needs.',
        icon: '✶'
    },
    {
        id: 3,
        title: 'Mobile App Dev',
        description: 'Designing and developing seamless, high-quality mobile applications for both iOS and Android platforms.',
        icon: '✺'
    },
    {
        id: 4,
        title: 'Graphic Design',
        description: 'Crafting unique brand identities, logos, and marketing materials that communicate your message effectively.',
        icon: '●'
    },
    {
        id: 5,
        title: 'Tuition Classes',
        description: 'Providing expert guidance and tutoring in programming, web development and Ordinary level ICT for aspiring students.',
        icon: '❖'
    }
];

const Services = () => {
    return (
        <section id="services" className="services container">
            <AnimatedSection animation="fade-up" className="services-header">
                <span className="section-tag">• Services</span>
                <h2 className="section-title">What I Can Do <br /> For You</h2>
            </AnimatedSection>

            <div className="services-grid">
                {services.map((service, index) => (
                    <AnimatedSection
                        key={service.id}
                        animation="fade-up"
                        delay={`delay-${(index + 1) * 100}`}
                        className="service-card"
                    >
                        <div className="service-icon">{service.icon}</div>
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-desc">{service.description}</p>
                        <div className="service-link">Learn More ↗</div>
                    </AnimatedSection>
                ))}
            </div>
        </section>
    );
};

export default Services;
