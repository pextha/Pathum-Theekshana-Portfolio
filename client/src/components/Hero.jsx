import React from 'react';
import './Hero.css';
import heroImage from '../assets/IMG_7470.PNG';
import AnimatedSection from './AnimatedSection';

const Hero = () => {
    return (
        <section className="hero container">
            <AnimatedSection animation="fade-right" delay="delay-100" className="hero-sidebar">
                <span className="vertical-text">Software Engineer</span>
                <div className="hero-year">2026</div>
            </AnimatedSection>

            <div className="hero-content">
                <AnimatedSection animation="fade-up" delay="delay-200" className="hero-stats">
                    <div className="stat-item">
                        <span className="stat-number">99.9%</span>
                        <span className="stat-label">Service Uptime</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">Zero</span>
                        <span className="stat-label">Critical Downtime</span>
                    </div>
                </AnimatedSection>

                <AnimatedSection animation="blur-in" delay="delay-300" className="hero-text-block">
                    <h1 className="hero-title">Pathum</h1>
                    <h1 className="hero-title">Theekshana</h1>
                    <p className="hero-subtitle">BSc(Hons) in Software Engineering</p>
                </AnimatedSection>

                <AnimatedSection animation="fade-up" delay="delay-500" className="scroll-indicator-wrapper">
                    <div className="scroll-indicator">
                        Scroll down ↓
                    </div>
                </AnimatedSection>
            </div>

            <AnimatedSection animation="fade-left" duration="duration-slow" className="hero-image-wrapper">
                <img src={heroImage} alt="D. Nova" className="hero-image" />
            </AnimatedSection>
        </section>
    );
};

export default Hero;
