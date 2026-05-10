// Custom hook for scroll-triggered animations using Intersection Observer
// Animations trigger EVERY TIME an element enters the viewport (scroll up or down)
import { useRef, useEffect, useState } from 'react';

/**
 * useScrollAnimation - Returns a ref and isVisible state.
 * Attach the ref to any element, and it will set isVisible=true when in viewport,
 * and isVisible=false when out. This ensures animations replay on every scroll.
 * 
 * @param {Object} options
 * @param {number} options.threshold - How much of the element must be visible (0-1)
 * @param {string} options.rootMargin - Margin around root (e.g. "-50px")
 */
export function useScrollAnimation({ threshold = 0.15, rootMargin = '0px' } = {}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                // Set true when entering, false when leaving
                // This makes animations replay every time
                setIsVisible(entry.isIntersecting);
            },
            { threshold, rootMargin }
        );

        observer.observe(element);
        return () => observer.unobserve(element);
    }, [threshold, rootMargin]);

    return { ref, isVisible };
}
