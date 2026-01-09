import './InterfaceDemo.css';

const InterfaceDemo = () => {
    return (
        <div className="interface-demo-container">
            <div className="browser-window">
                {/* Browser Toolbar */}
                <div className="browser-toolbar">
                    <div className="window-controls">
                        <span className="dot red"></span>
                        <span className="dot yellow"></span>
                        <span className="dot green"></span>
                    </div>
                    <div className="browser-nav">
                        <div className="nav-arrow disabled">←</div>
                        <div className="nav-arrow disabled">→</div>
                        <div className="nav-refresh">↻</div>
                    </div>
                    <div className="address-bar">localhost:6006</div>
                </div>

                {/* Storybook UI */}
                <div className="sb-layout">
                    {/* Sidebar */}
                    <div className="sb-sidebar">
                        <div className="sb-logo-small">
                            <span className="sb-icon">S</span> Storybook
                            <div className="sb-sidebar-actions">
                                <span>▶</span>
                                <span>⚙</span>
                            </div>
                        </div>

                        <div className="sb-search">
                            🔍 Find components
                            <span className="plus-icon">+</span>
                        </div>

                        <div className="sb-tree">
                            <div className="tree-item folder closed">Introduction</div>
                            <div className="tree-item folder open">
                                <span className="arrow-down">⌄</span> APPLICATION
                            </div>
                            <div className="tree-child folder open">
                                <span className="arrow-down">⌄</span> ProductCard
                            </div>
                            <div className="tree-child-item doc">📄 Documentation</div>
                            <div className="tree-child-item story">⚡ Default</div>
                            <div className="tree-child-item story">⚡ Expanded</div>
                            <div className="tree-child-item story active">⚡ Added to cart</div>

                            <div className="tree-item folder closed">Dashboard</div>
                            <div className="tree-item folder closed">Homepage</div>
                            <div className="tree-item folder closed">User Profile</div>
                            <div className="tree-item folder closed">Sign In</div>

                            <div className="tree-separator"></div>
                            <div className="tree-group-label" style={{ marginTop: '16px' }}>DESIGN SYSTEM</div>
                            <div className="tree-item folder closed">ActivityList</div>
                            <div className="tree-item folder closed">Form</div>
                            <div className="tree-item folder closed">Avatar</div>
                            <div className="tree-item folder closed">Button</div>
                            <div className="tree-item folder closed">Footer</div>
                            <div className="tree-item folder closed">Header</div>
                            <div className="tree-item folder closed">Pagination</div>
                        </div>
                    </div>

                    {/* Main Canvas & Panel */}
                    <div className="sb-main">
                        {/* Canvas Toolbar */}
                        <div className="canvas-toolbar">
                            <div className="cw-left">
                                <span title="Refresh">↻</span>
                                <span title="Zoom">🔍</span>
                                <span title="Zoom In">➕</span>
                                <span title="Zoom Out">➖</span>
                                <span title="Reset">⟲</span>
                                <span title="Grid">#</span>
                                <span title="Measure">📏</span>
                            </div>
                            <div className="cw-right">
                                <span title="Open new window">↗</span>
                            </div>
                        </div>

                        {/* Canvas Content */}
                        <div className="canvas-content">
                            <div className="product-card">
                                <div className="pc-image">
                                    <img src="/product-image.png" alt="Space Helmet" />
                                </div>
                                <div className="pc-details">
                                    <h2>Space Helmet X24</h2>
                                    <span className="pc-status in-stock">In stock</span>
                                    <div className="pc-colors">
                                        <span className="color-dot white selected"></span>
                                        <span className="color-dot black"></span>
                                        <span className="color-dot yellow"></span>
                                    </div>
                                </div>
                                <div className="pc-footer">
                                    <span className="pc-price">$120.00</span>
                                    <div className="pc-actions">
                                        <button className="btn-heart">♡</button>
                                        <button className="btn-add added">
                                            <span>✓</span> Added
                                        </button>
                                    </div>
                                </div>
                                <div className="pc-desc">
                                    <h3>Description <span className="tab-label">Materials</span></h3>
                                    <p>Introducing the Space Helmet X24: a sleek, durable motorcycle helmet with advanced ventilation, anti-fog visor, and stylish graphics. Experience ultimate protection and comfort for your rides.</p>
                                </div>
                            </div>
                        </div>

                        {/* Addons Panel */}
                        <div className="addons-panel">
                            <div className="panel-header">
                                <div className="tabs-bar">
                                    <div className="tab">Controls</div>
                                    <div className="tab active">Interactions</div>
                                    <div className="tab">Addons</div>
                                </div>
                                <div className="panel-actions">
                                    <span>❐</span>
                                    <span>✖</span>
                                </div>
                            </div>

                            <div className="interactions-content">
                                <div className="interactions-toolbar">
                                    <span className="badge-runs">RUNS</span>
                                    <button className="btn-scroll">Scroll to end</button>
                                    <div className="playback-controls">
                                        <span>⏮</span>
                                        <span>◀</span>
                                        <span>▶</span>
                                        <span>⏭</span>
                                        <span>↻</span>
                                    </div>
                                </div>

                                <div className="interaction-list">
                                    <div className="interaction-step passed">
                                        <span className="check">✓</span>
                                        <span className="code">within(<span className="highlight">&lt;div#main&gt;</span>).findByRole(<span className="string">"button"</span>, &#123;name: <span className="string">"Add to cart"</span> &#125;)</span>
                                    </div>

                                    <div className="interaction-step passed">
                                        <span className="check">✓</span>
                                        <span className="code">userEvent.click(<span className="highlight">&lt;button.add-to-cart&gt;</span>)</span>
                                    </div>

                                    <div className="interaction-step passed">
                                        <span className="check">✓</span>
                                        <span className="code">within(<span className="highlight">&lt;button.add-to-cart&gt;</span>).findByRole(<span className="string">"image"</span>, &#123;name: <span className="string">"checkmark"</span> &#125;)</span>
                                    </div>

                                    <div className="interaction-step passed">
                                        <span className="check">✓</span>
                                        <span className="code">expect(SVGSVGElement).toBeInTheDocument()</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterfaceDemo;
