import React, { useEffect, useState } from 'react';

export default function BackToTop() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        function onScroll() {
            setShow(window.scrollY > 300);
        }
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    return (
        <button
            type="button"
            id="backToTop"
            className={`back-to-top${show ? ' show' : ''}`}
            title="Back to top"
            aria-label="Back to top"
            onClick={scrollToTop}
        >
            &#8679;
        </button>
    );
}
