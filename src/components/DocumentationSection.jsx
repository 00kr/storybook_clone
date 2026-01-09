import React, { useState } from 'react';
import './DocumentationSection.css';

const DocumentationSection = () => {
    const [activeFeature, setActiveFeature] = useState('find');

    const features = [
        {
            id: 'find',
            icon: '🔍',
            title: 'Find any component or page in your app',
            description: 'Storybook is a single source of truth for UI.'
        },
        {
            id: 'generate',
            icon: '📄',
            title: 'Generate UI docs automatically',
            description: 'Write Markdown and build custom docs.'
        },
        {
            id: 'reuse',
            icon: '📚',
            title: 'Reuse components across pages and apps',
            description: 'Every story is a use case that you can reuse.'
        },
        {
            id: 'track',
            icon: '🌿',
            title: 'Track component history and versions',
            description: 'QA unexpected bugs by going back in time.'
        }
    ];

    return (
        <section className="documentation-section">
            <div className="section-separator"></div>
            <div className="doc-header">
                <div className="doc-title-group">
                    <h2>Document UI for your team to reuse</h2>
                    <p className="doc-subtitle">
                        Storybook brings together UI, examples, and documentation in one place. That helps your team adopt existing UI patterns.
                    </p>
                </div>
            </div>

            <div className="doc-content">
                {/* Left Side: Feature List */}
                <div className="doc-features">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className={`doc-feature-item ${activeFeature === feature.id ? 'active' : ''}`}
                            onClick={() => setActiveFeature(feature.id)}
                        >
                            <div className="doc-feature-icon">{feature.icon}</div>
                            <div className="doc-feature-info">
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Side: Visual Preview */}
                <div className="doc-preview">
                    <div className="preview-container">
                        <div className="preview-header">
                            <span className="preview-badge">Learn about search ›</span>
                        </div>
                        <div className="chart-mockup">
                            <div className="chart-bars">
                                <div className="bar" style={{ height: '30%' }}></div>
                                <div className="bar" style={{ height: '50%' }}></div>
                                <div className="bar" style={{ height: '40%' }}></div>
                                <div className="bar" style={{ height: '70%' }}></div>
                                <div className="bar" style={{ height: '90%' }}></div>
                                <div className="bar" style={{ height: '60%' }}></div>
                            </div>
                            <div className="chart-labels">
                                <span>20ms</span>
                                <span>30ms</span>
                                <span>40ms</span>
                            </div>
                            <div className="chart-values">
                                <span>20k</span>
                                <span>15k</span>
                                <span>5k</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="doc-testimonial">
                <p className="testimonial-quote">
                    “Storybook has made developing components more streamlined by allowing us to easily include technical documentation within our design system.”
                </p>
                <div className="testimonial-author">
                    <div className="author-info">
                        <img src="/images/taurie-davis.png" alt="Taurie Davis" className="author-image" />
                        <div className="author-text">
                            <span className="author-name">Taurie Davis</span>
                            <span className="author-title">Author of Building Design Systems</span>
                        </div>
                    </div>
                    <div className="author-divider"></div>
                    <div className="author-brand">
                        <svg className="gitlab-logo" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.649 13.991l-1.044-3.213a.968.968 0 00-.033-.105l-2.687-8.27a.49.49 0 00-.919 0l-2.004 6.168H7.132l-2.004-6.168a.49.49 0 00-.919 0L1.522 10.673a.968.968 0 00-.033.105L.445 13.991a1.116 1.116 0 00.41 1.258l10.655 8.136a.826.826 0 00.98.005l10.75-8.141a1.116 1.116 0 00.409-1.258z" />
                        </svg>
                        <span className="brand-name">GitLab</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DocumentationSection;
