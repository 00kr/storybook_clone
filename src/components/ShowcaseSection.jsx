import React, { useRef, useEffect, useState } from 'react';
import './ShowcaseSection.css';

const ShowcaseSection = () => {
    const gridRef = useRef(null);
    const indicatorRef = useRef(null);
    const [scrollPercentage, setScrollPercentage] = useState(0);

    const INDICATOR_WIDTH = 30; // percentage 


    const brands = [
        { name: 'shopify Polaris', color: '#008060', logo: 's', image: '/images/shopify.png' },
        { name: 'BBC Psammead', color: '#b11d1e', logo: 'BBC', image: '/images/bbc.png' },
        { name: 'UI React', color: '#333333', logo: 'O', image: '/images/ui-react.png' },
        { name: 'Fluent UI Web Compnents', color: '#0078d4', logo: 'F', image: '/images/fluent.png' },
        { name: 'Gutenberg', color: '#21759b', logo: 'W', image: '/images/wordpress.png' },
        { name: 'NASA Explorer 1', color: '#105bd8', logo: 'NASA' },
        { name: 'React Spectrum', color: '#e1251b', logo: 'A' }
    ];

    const cards = [
        { id: 1, type: 'video', placeholder: 'Conference Group', image: '/images/showcase-conference.png' },
        { id: 2, type: 'video', placeholder: 'Speaker 1', image: '/images/showcase-speaker-1.png' },
        { id: 3, type: 'video', placeholder: 'Speaker 2', image: '/images/showcase-speaker-2.png' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (gridRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = gridRef.current;
                const maxScroll = scrollWidth - clientWidth;
                const percentage = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
                setScrollPercentage(percentage);
            }
        };

        const gridElement = gridRef.current;
        if (gridElement) {
            gridElement.addEventListener('scroll', handleScroll);
            handleScroll(); // Initial calculation
        }

        return () => {
            if (gridElement) {
                gridElement.removeEventListener('scroll', handleScroll);
            }
        };
    }, []);

    return (
        <section className="showcase-section">
            <div className="showcase-header">
                <h2>Made for your favorite tools</h2>
                <div className="showcase-top-nav">
                    <div className="showcase-indicator" ref={indicatorRef}>
                        <div
                            className="indicator-segment"
                            style={{
                                left: `${(scrollPercentage * (100 - INDICATOR_WIDTH)) / 100}%`
                            }}

                        ></div>
                    </div>
                </div>
            </div>

            <div className="showcase-grid-container">
                <div className="showcase-grid" ref={gridRef}>
                    {brands.map((brand, index) => (
                        <div
                            key={index}
                            className={`showcase-box ${brand.image ? 'has-image' : ''}`}
                            style={{ backgroundColor: brand.color }}
                        >
                            {brand.image ? (
                                <img src={brand.image} alt={brand.name} className="brand-image-full" />
                            ) : (
                                <div className="showcase-box-content">
                                    <span className="showcase-logo-icon">{brand.logo}</span>
                                    <span className="showcase-brand-name">{brand.name}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="showcase-slider-bar">
                <div className="slider-arrow prev">▲</div>
                <div className="slider-line"></div>
                <div className="slider-arrow next">▶</div>
            </div>

            <div className="showcase-cards">
                {cards.map((card) => (
                    <div key={card.id} className="showcase-card">
                        <div className="card-media-placeholder">
                            {card.image ? (
                                <img src={card.image} alt={card.placeholder} className="card-image" />
                            ) : (
                                <div className={`media-mockup mockup-${card.id}`}></div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ShowcaseSection;
