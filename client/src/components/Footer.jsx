import React from 'react';
import './Footer.css';
import AnimatedSection from './AnimatedSection';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-content">
                    <AnimatedSection animation="blur-in" className="footer-main">
                        <h2 className="footer-cta">Got a Vision? Let's Bring It to Life!</h2>
                        <a href="mailto:hello@dhova.com" className="footer-email">hello@dhova.com</a>
                    </AnimatedSection>

                    <AnimatedSection animation="fade-up" delay="delay-300" className="footer-bottom">
                        <div className="footer-nav">
                            <a href="#">Home</a>
                            <a href="#">About Me</a>
                            <a href="#">Portfolio</a>
                            <a href="#">Services</a>
                        </div>
                        <p className="footer-copy">© 2024 Portfolio. All rights reserved.</p>
                    </AnimatedSection>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
