import './FeatureSection.css';

const FeatureSection = () => {
    // Placeholder data for brands - in a real app these would be SVGs/images
    const brands = [

        { name: "EU", image: "/brands/eu.png" },
        { name: "GitHub", image: "/brands/github.png" },
        { name: "Airbnb", image: "/brands/airbnb.png" },
        { name: "Mozilla", image: "/brands/mozilla.png" },
        { name: "Monday.com", image: "/brands/monday.png" },
        { name: "BBC", image: "/brands/bbc.png" }
    ];

    return (
        <section className="feature-section">
            <div className="brands-container">
                {brands.map((brand, index) => (
                    <div key={index} className="brand-item">
                        {brand.image ? (
                            <img src={brand.image} alt={brand.name} />
                        ) : (
                            <span className="brand-text">{brand.name}</span>
                        )}
                    </div>
                ))}
            </div>

            <div className="feature-divider"></div>

            <div className="feature-content">
                <div className="feature-heading">
                    <h2>Develop durable user interfaces</h2>
                </div>
                <div className="feature-description">
                    <p>
                        Storybook provides a workshop to build UIs in isolation. It helps you develop hard-to-reach states and edge cases without needing to run the whole app.
                    </p>

                    <div className="made-for-section">
                        <span className="made-for-label">MADE FOR</span>
                        <div className="framework-icons">
                            <div className="framework-icon react">
                                <img src="/frameworks/react.png" alt="React" />
                            </div>
                            <div className="framework-icon vue">
                                <img src="/frameworks/vue.png" alt="Vue" />
                            </div>
                            <div className="framework-icon angular">
                                <img src="/frameworks/angular.png" alt="Angular" />
                            </div>
                            <div className="framework-icon web">
                                <img src="/frameworks/html.png" alt="Web" />
                            </div>
                            <div className="framework-icon svelte">Sv</div>
                            <div className="framework-counter">+ 7</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;
