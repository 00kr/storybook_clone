import './IntegrationsSection.css';

const IntegrationsSection = () => {
    // Defined logos for the first few items
    const definedLogos = [
        "/integrations/vite.png",
        "/integrations/testing-library.png",
        "/integrations/notion.png",
        "/integrations/octopus.png",
        "/integrations/avatar.png",
        "/integrations/tailwind.png",
        "/integrations/jest.png",
        "/integrations/nextjs.png",
        "/integrations/webpack.png",
        "/integrations/figma.png",
        "/integrations/nx.png",
        "/integrations/apollo.png",
        "/integrations/axe.png",
        "/integrations/redwoodjs.png",
        "/integrations/zeplin.png",
        "/integrations/graphql.png",
        "/integrations/gatsby.png",
        "/integrations/arrow_icon.png",
        "/integrations/sass.png",
        "/integrations/uxpin.png",
        "/integrations/ionic.png",
        "/integrations/sketch.png",
        "/integrations/abstract.png",
        "/integrations/cypress.png",
        "/integrations/netlify.png"
    ];

    // Generate grid items: defined logos first, then empty placeholders
    // Total 30 items to accommodate 5 rows of 6
    const gridItems = [
        ...definedLogos.map(img => ({ type: 'image', src: img })),
        ...Array.from({ length: Math.max(0, 30 - definedLogos.length) }).map(() => ({ type: 'placeholder' }))
    ];

    return (
        <section className="integrations-section">
            <div className="integrations-content">
                <div className="integrations-text">
                    <h1>Integrate with the tools you already use</h1>
                    <p>
                        Storybook is incrementally adoptable and integrates with industry-standard tools. That means your team doesn't have to change their workflow.
                    </p>
                    <a href="#" className="browse-integrations">Browse integrations ›</a>

                    <div className="integration-stats">
                        <div className="stat-item">
                            <span className="stat-value">400+</span>
                            <span className="stat-label">Integrations</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">35M</span>
                            <span className="stat-label">Downloads per week</span>
                        </div>
                    </div>
                </div>

                <div className="integrations-grid">
                    {gridItems.map((item, index) => (
                        <div key={index} className="integration-icon-placeholder">
                            {item.type === 'image' && (
                                <img src={item.src} alt="Integration" />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="quote-section">
                <p>
                    “Storybook is a powerful frontend workshop environment tool that allows teams to design, build, and organize UI components (and even full screens!) without getting tripped up over business logic and plumbing.”
                </p>
                <div className="testimonial-footer">
                    <div className="testimonial-avatar">
                        <img src="https://github.com/bradfrost.png" alt="Brad Frost" />
                    </div>
                    <div className="testimonial-info">
                        <div className="author-name">Brad Frost</div>
                        <div className="author-title">Author of Atomic Design</div>
                    </div>
                    <div className="testimonial-divider"></div>
                    <div className="testimonial-logo">
                        <div className="logo-circle"></div>
                    </div>
                </div>
            </div>
            <div className="section-line"></div>
        </section>
    );
};

export default IntegrationsSection;
