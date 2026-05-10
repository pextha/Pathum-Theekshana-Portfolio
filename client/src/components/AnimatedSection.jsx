import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * AnimatedSection — Wraps any content with scroll-triggered CSS animations.
 * Animations replay EVERY TIME the element enters/leaves viewport.
 * 
 * @param {string} animation - Animation class: 'fade-up', 'fade-left', 'fade-right', 'scale-up', 'blur-in', 'rotate-in', 'clip-up', 'glide-up'
 * @param {string} delay - Optional delay class: 'delay-100' to 'delay-600'
 * @param {string} duration - Optional duration: 'duration-fast' or 'duration-slow'
 * @param {string} className - Additional CSS classes
 * @param {string} as - HTML tag to render (default: 'div')
 * @param {number} threshold - Intersection threshold (0-1, default 0.15)
 * @param {object} style - Inline styles
 */
const AnimatedSection = ({
    children,
    animation = 'fade-up',
    delay = '',
    duration = '',
    className = '',
    as: Tag = 'div',
    threshold = 0.15,
    style = {},
    ...rest
}) => {
    const { ref, isVisible } = useScrollAnimation({ threshold });

    const classes = [
        'scroll-animate',
        animation,
        isVisible ? 'is-visible' : '',
        delay,
        duration,
        className
    ].filter(Boolean).join(' ');

    return (
        <Tag ref={ref} className={classes} style={style} {...rest}>
            {children}
        </Tag>
    );
};

export default AnimatedSection;
