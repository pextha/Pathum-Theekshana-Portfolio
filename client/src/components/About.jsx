import React from 'react';
import './About.css';
import profileImg from '../assets/user-profile.jpg'; // Using the user's uploaded image
import aboutImage from '../assets/about-image.png';
import AnimatedSection from './AnimatedSection';

const About = () => {
    return (
        <section id="about" className="about container">
            {/* Column 1: Center Image (Swapped) */}
            <AnimatedSection animation="scale-up" className="about-col-card">
                <img src={aboutImage} alt="About Me Stat Card" className="about-center-img" />
            </AnimatedSection>

            {/* Column 2: Intro Text (Swapped) */}
            <AnimatedSection animation="fade-right" delay="delay-200" className="about-col-intro">
                <h2 className="section-title">About Me</h2>
                <p className="about-desc">
                    I'm a dedicated and enthusiastic Software Engineering professional and lifelong learner with strong interests in web development, mobile applications, and modern software practices. I thrive on turning ideas into functional, scalable applications whether in personal projects or collaborative team environments.

                    With hands-on experience in many languages and frameworks, and backend API development.

                </p>

            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay="delay-300" className="about-col-details">
                <div className="experience-points">
                    <AnimatedSection animation="fade-left" delay="delay-200" className="point-item">
                        <div className="point-icon">+</div>
                        <p>I enjoy solving problems, optimizing code, and building solutions that create real value. I'm always expanding my skill set through continuous learning, practice, and collaboration with other developers</p>
                    </AnimatedSection>
                    <AnimatedSection animation="fade-left" delay="delay-400" className="point-item">
                        <div className="point-icon">+</div>
                        <p>I'm passionate about technology innovation, quality code, and meaningful contributions, and I'm always open to connecting with like-minded professionals, exploring opportunities, and sharing insights. Let's connect!</p>
                    </AnimatedSection>
                </div>

                <AnimatedSection animation="glide-up" delay="delay-500" className="about-socials">
                    <a href="https://www.linkedin.com/in/pathum-theekshana-a24b27287/" target="_blank" rel="noopener noreferrer" className="social-link">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                    </a>
                    <a href="https://github.com/pextha" target="_blank" rel="noopener noreferrer" className="social-link">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                    </a>
                    {/* Facebook */}
                    <a href="#" target="_blank" rel="noopener noreferrer" className="social-link">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                        </svg>
                    </a>
                    {/* TikTok */}
                    <a href="#" target="_blank" rel="noopener noreferrer" className="social-link">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.14c0 1.39.04 2.79-.18 4.17-.42 2.72-2.63 4.88-5.32 5.37-3.04.54-6.24-.46-8.2-2.82-1.87-2.25-2.03-5.61-.43-8.07C4.1 10.27 7.29 8.5 10.3 9.47v4.13c-1.22-.32-2.39-.03-3.08.73-.77.85-.75 2.14.07 2.97.77.78 2.05.8 2.87.08.76-.67.96-1.74.96-2.91V.02h1.4z" />
                        </svg>
                    </a>

                </AnimatedSection>
            </AnimatedSection>
        </section>
    );
};

export default About;
