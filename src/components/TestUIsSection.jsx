import React, { useState } from 'react';
import './TestUIsSection.css';

const TestUIsSection = () => {
    // State to manage active selection - strictly for visual state matching screenshot
    const [activeTest, setActiveTest] = useState('spot-test');

    const testTypes = [
        {
            id: 'spot-test',
            icon: '👁️', // Placeholder icon
            title: 'Spot test',
            description: 'Stories are tests you can debug in dev and QA.'
        },
        {
            id: 'visual-test',
            icon: '💠', // Placeholder icon
            title: 'Visual test appearance',
            description: 'Pinpoint UI changes down to the pixel.'
        },
        {
            id: 'interaction-test',
            icon: '👆', // Placeholder icon
            title: 'Interaction test behavior',
            description: 'Simulate user behavior and assert in the browser.'
        },
        {
            id: 'accessibility-test',
            icon: '♿', // Placeholder icon
            title: 'Accessibility tests',
            description: 'Check stories for WCAG and ARIA issues.'
        },
        {
            id: 'coverage-reports',
            icon: '📑', // Placeholder icon
            title: 'Coverage Reports',
            description: 'Track how much of your frontend code is tested.'
        },
        {
            id: 'snapshot-test',
            icon: '📸', // Placeholder icon
            title: 'Snapshot test markup',
            description: 'Detect regressions in DOM markup.'
        }
    ];

    return (
        <section className="test-uis-section">
            <div className="test-uis-header">
                <h2>Test UIs with less effort and no flake</h2>
                <p>
                    Stories capture the “known good” states of UI components. They’re a pragmatic, reproducible way to keep track of UI edge cases. Storybook uses them to power automated tests.
                </p>
            </div>

            <div className="test-uis-content">
                {/* Visual Preview Left Column */}
                <div className="test-uis-preview">
                    <img
                        src="/images/ui-tests-preview.png"
                        alt="UI Tests Preview"
                        className="preview-image"
                    />
                </div>

                {/* Feature List Right Column */}
                <div className="test-uis-list">
                    {testTypes.map((test) => (
                        <div
                            key={test.id}
                            className={`test-item ${activeTest === test.id ? 'active' : ''}`}
                            onClick={() => setActiveTest(test.id)}
                        >
                            <div className="test-icon-wrapper">
                                <span className="test-icon">{test.icon}</span>
                            </div>
                            <div className="test-info">
                                <h3>{test.title}</h3>
                                <p>{test.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestUIsSection;
