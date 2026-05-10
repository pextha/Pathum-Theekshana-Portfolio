import React from 'react';
import './Advertisement.css';
import AnimatedSection from './AnimatedSection';

const Advertisement = () => {
    return (
        <section className="advertisement container">
            <AnimatedSection animation="blur-in" className="ad-card">
                <div className="ad-content">
                    <AnimatedSection animation="fade-up" delay="delay-100" as="span" className="ad-tag">(Open for New Projects)</AnimatedSection>
                    <AnimatedSection animation="clip-up" delay="delay-200" as="h2" className="ad-title">Ready to Bring Your <br /> Ideas to Life?</AnimatedSection>
                    <AnimatedSection animation="fade-up" delay="delay-300" as="p" className="ad-description">
                        Specializing in <strong>Web Design &amp; Development</strong>, <strong>Mobile Apps</strong>, and <strong>Graphic Design</strong>.
                        I also offer specialized <strong>Tuition Classes</strong> to help you master these skills.
                        Let's discuss how we can work together.
                    </AnimatedSection>
                    <AnimatedSection animation="glide-up" delay="delay-400" as="a" href="#contact" className="ad-link">
                        Get a Free Quote <span className="arrow">↗</span>
                    </AnimatedSection>
                </div>
                <div className="ad-image-overlay"></div>
            </AnimatedSection>
        </section>
    );
};

export default Advertisement;
