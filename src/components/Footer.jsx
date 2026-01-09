import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Top Grid: Community Channels */}
                <div className="footer-channels">
                    <div className="channel-box">
                        <div className="channel-icon github">
                            <svg viewBox="0 0 24 24" width="32" height="32"><path fill="currentColor" d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2.01 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.7 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" /></svg>
                        </div>
                        <p>Join 2282 contributors building the future of UI development.</p>
                        <button className="footer-btn">Star on Github</button>
                        <div className="channel-stat">
                            <span className="stat-value">2282</span>
                            <span className="stat-label">Contributors</span>
                        </div>
                    </div>

                    <div className="channel-box">
                        <div className="channel-icon discord">
                            <svg viewBox="0 0 127.14 96.36" width="32" height="32"><path fill="currentColor" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.71,32.65-1.82,56.63.43,80.21a105.73,105.73,0,0,0,32.44,16.15c2.72-3.68,5.08-7.59,7.06-11.75a67.31,67.31,0,0,1-11.44-5.41c.96-.69,1.89-1.42,2.78-2.17a74.19,74.19,0,0,0,64.44,0c.89.75,1.82,1.48,2.78,2.17a66.94,66.94,0,0,1-11.44,5.41c1.98,4.16,4.34,8.07,7.06,11.75a105.47,105.47,0,0,0,32.44-16.15C129.58,50.67,125,27.05,107.7,8.07ZM42.45,65.69c-6.32,0-11.53-5.73-11.53-12.72s4.94-12.72,11.53-12.72,11.66,5.73,11.54,12.72S48.89,65.69,42.45,65.69Zm42.24,0c-6.32,0-11.53-5.73-11.53-12.72s4.94-12.72,11.53-12.72,11.66,5.73,11.54,12.72S91.13,65.69,84.69,65.69Z" /></svg>
                        </div>
                        <p>Chat with 19,747+ frontend developers.</p>
                        <button className="footer-btn">Join Discord server</button>
                        <div className="channel-stat">
                            <span className="stat-value">19,747+</span>
                            <span className="stat-label">Server members</span>
                        </div>
                    </div>

                    <div className="channel-box">
                        <div className="channel-icon youtube">
                            <svg viewBox="0 0 24 24" width="32" height="32"><path fill="currentColor" d="M23.5 6.2c-.3-1.1-1.1-1.9-2.2-2.2C19.3 3.5 12 3.5 12 3.5s-7.3 0-9.3.5c-1.1.3-1.9 1.1-2.2 2.2C0 8.2 0 12.3 0 12.3s0 4.1.5 6.1c.3 1.1 1.1 1.9 2.2 2.2 2 1.5 9.3 1.5 9.3 1.5s7.3 0 9.3-1.5c1.1-.3 1.9-1.1 2.2-2.2.5-2 0.5-6.1.5-6.1s0-4.1-.5-6.1zM9.5 15.6V9l6.5 3.3-6.5 3.3z" /></svg>
                        </div>
                        <p>Watch tutorials, feature previews, and interviews.</p>
                        <button className="footer-btn">Watch on YouTube</button>
                        <div className="channel-stat">
                            <span className="stat-value">8,320+</span>
                            <span className="stat-label">Subscribers</span>
                        </div>
                    </div>

                    <div className="channel-box">
                        <div className="channel-icon social">
                            <div className="social-icons-compact">
                                <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" /></svg>
                                <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                            </div>
                        </div>
                        <p>Get the latest news and updates from Storybook maintainers.</p>
                        <div className="social-cta-row">
                            <button className="footer-btn">Follow on BlueSky</button>
                            <button className="footer-btn">And X</button>
                        </div>
                        <div className="channel-stat">
                            <span className="stat-value">24,200+</span>
                            <span className="stat-label">Followers</span>
                        </div>
                    </div>
                </div>

                <div className="footer-separator"></div>

                {/* Newsletter & Social Row */}
                <div className="footer-cta-row">
                    <div className="newsletter-section">
                        <h4>Join the community</h4>
                        <div className="newsletter-form">
                            <input type="email" placeholder="you@domain.com" />
                            <button className="subscribe-btn">Subscribe</button>
                            <span className="subscriber-count">7,044 developers and counting</span>
                        </div>
                    </div>
                    <div className="footer-social-links">
                        <a href="#"><svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2.01 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.7 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" /></svg></a>
                        <a href="#"><svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" /></svg></a>
                        <a href="#"><svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a>
                        <a href="#"><svg viewBox="0 0 127.14 96.36" width="20" height="20"><path fill="currentColor" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.71,32.65-1.82,56.63.43,80.21a105.73,105.73,0,0,0,32.44,16.15c2.72-3.68,5.08-7.59,7.06-11.75a67.31,67.31,0,0,1-11.44-5.41c.96-.69,1.89-1.42,2.78-2.17a74.19,74.19,0,0,0,64.44,0c.89.75,1.82,1.48,2.78,2.17a66.94,66.94,0,0,1-11.44,5.41c1.98,4.16,4.34,8.07,7.06,11.75a105.47,105.47,0,0,0,32.44-16.15C129.58,50.67,125,27.05,107.7,8.07ZM42.45,65.69c-6.32,0-11.53-5.73-11.53-12.72s4.94-12.72,11.53-12.72,11.66,5.73,11.54,12.72S48.89,65.69,42.45,65.69Zm42.24,0c-6.32,0-11.53-5.73-11.53-12.72s4.94-12.72,11.53-12.72,11.66,5.73,11.54,12.72S91.13,65.69,84.69,65.69Z" /></svg></a>
                        <a href="#"><svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M23.5 6.2c-.3-1.1-1.1-1.9-2.2-2.2C19.3 3.5 12 3.5 12 3.5s-7.3 0-9.3.5c-1.1.3-1.9 1.1-2.2 2.2C0 8.2 0 12.3 0 12.3s0 4.1.5 6.1c.3 1.1 1.1 1.9 2.2 2.2 2 1.5 9.3 1.5 9.3 1.5s7.3 0 9.3-1.5c1.1-.3 1.9-1.1 2.2-2.2.5-2 0.5-6.1.5-6.1s0-4.1-.5-6.1zM9.5 15.6V9l6.5 3.3-6.5 3.3z" /></svg></a>
                    </div>
                </div>

                {/* Footer Links Matrix */}
                <div className="footer-links">
                    <div className="link-column">
                        <h5>Why</h5>
                        <a href="#">Why Storybook</a>
                        <a href="#">Component driven UI</a>
                    </div>
                    <div className="link-column">
                        <h5>Docs</h5>
                        <a href="#">Guides</a>
                        <a href="#">Tutorials</a>
                        <a href="#">Changelog</a>
                        <a href="#">Telemetry</a>
                    </div>
                    <div className="link-column">
                        <h5>Community</h5>
                        <a href="#">Addons</a>
                        <a href="#">Get involved</a>
                        <a href="#">Blog</a>
                    </div>
                    <div className="link-column">
                        <h5>Showcase</h5>
                        <a href="#">Explore</a>
                        <a href="#">About</a>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <div className="bottom-logos">
                        <div className="brand">
                            <span className="brand-icon pink">S</span>
                            <span className="brand-name">Storybook</span>
                        </div>
                        <div className="brand">
                            <span className="brand-icon yellow">◆</span>
                            <span className="brand-name">chromatic</span>
                        </div>
                    </div>
                    <div className="bottom-credit">
                        Special thanks to <a href="#" className="netlify-link">Netlify</a>.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
