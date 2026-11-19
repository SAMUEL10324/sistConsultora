import { useState, useEffect, useRef } from 'react';

export default function ScrollReveal({
    children,
    className = '',
    delay = 0,
    delayClass = '',
    threshold = 0.12,
}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            { threshold, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [threshold]);

    const style = typeof delay === 'number' && delay > 0
        ? { transitionDelay: `${delay}ms` }
        : undefined;

    return (
        <div
            ref={ref}
            style={style}
            className={`transition-all duration-700 ease-out ${delayClass} ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            } ${className}`}
        >
            {children}
        </div>
    );
}

