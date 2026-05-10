import React, { useRef, useEffect } from 'react';
import './Work.css';
import AnimatedSection from './AnimatedSection';

const projects = [
    {
        id: 1,
        title: 'Halo Digital Agency website',
        client: 'For Squeeze',
        category: 'Website',
        link: 'halodigital.xyz',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 2,
        title: 'Lumina Banking App',
        client: 'For Lumina',
        category: 'App',
        link: 'lumina.app',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 3,
        title: 'Nike E-commerce',
        client: 'For Nike',
        category: 'Website',
        link: 'nike.com',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
];

const Work = () => {
    const scrollRef = useRef(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);
    const isPaused = useRef(false);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let animationFrameId;

        const step = () => {
            if (!isPaused.current && !isDragging.current) {
                scrollContainer.scrollLeft += 1;
                // Seamless loop: reset when halfway through (assuming 2 identical sets lead to 4 total chunks, loop point is half)
                // Actually with 4 sets: [...projects, ...projects, ...projects, ...projects]
                // We want to reset after 2 sets.
                if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
                    scrollContainer.scrollLeft = 0;
                }
            }
            animationFrameId = requestAnimationFrame(step);
        };

        animationFrameId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    const handleMouseDown = (e) => {
        isDragging.current = true;
        isPaused.current = true;
        startX.current = e.pageX - scrollRef.current.offsetLeft;
        scrollLeft.current = scrollRef.current.scrollLeft;
        scrollRef.current.style.cursor = 'grabbing';
        // Disable smooth behavior during drag to prevent fighting
        scrollRef.current.style.scrollBehavior = 'auto';
    };

    const handleMouseEnter = () => {
        isPaused.current = true;
    };

    const handleMouseLeave = () => {
        isDragging.current = false;
        isPaused.current = false;
        if (scrollRef.current) {
            scrollRef.current.style.cursor = 'grab';
            scrollRef.current.style.scrollBehavior = 'auto'; // Keep auto for instant loop reset, smooth is not needed for marquee
        }
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        // Don't unpause immediately if still hovering, handleMouseEnter/Leave controls pause.
        // But if we mouse up *inside*, we are still hovering.
        // So we don't set paused=false here.
        if (scrollRef.current) {
            scrollRef.current.style.cursor = 'grab';
        }
    };

    const handleMouseMove = (e) => {
        if (!isDragging.current) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX.current) * 2;
        scrollRef.current.scrollLeft = scrollLeft.current - walk;
    };

    return (
        <section id="portfolio" className="work container">
            <AnimatedSection animation="fade-up" className="work-header">
                <div className="section-pill">● Portfolio</div>
                <h2 className="section-title">Latest Works</h2>
            </AnimatedSection>

            <AnimatedSection animation="scale-up" delay="delay-200" className="work-marquee">
                <div
                    className="work-track"
                    ref={scrollRef}
                    onMouseDown={handleMouseDown}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                >
                    {[...projects, ...projects, ...projects, ...projects].map((project, index) => (
                        <div key={`${project.id}-${index}`} className="work-card">
                            <div className="work-image-wrapper">
                                <img src={project.image} alt={project.title} className="work-img" />
                                <div className="work-overlay">
                                    <div className="overlay-btn">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="overlay-tag">{project.category}</span>
                                    <span className="overlay-link">{project.link}</span>
                                </div>
                            </div>
                            <div className="work-details">
                                <h3 className="work-title">{project.title}</h3>
                                <span className="work-client">{project.client}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay="delay-300" className="work-footer">
                <span className="check-more">Check out More</span>
                <a href="#all-works" className="view-more-link">View More →</a>
            </AnimatedSection>
        </section>
    );
};

export default Work;
