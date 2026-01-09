import './Tabs.css';

const Tabs = () => {
    const tabs = [
        "Development",
        "Interaction testing",
        "Visual testing",
        "Documentation"
    ];

    return (
        <div className="tabs-container">
            <div className="section-separator"></div>
            <div className="tabs-list">
                {tabs.map((tab, index) => (
                    <button key={index} className={`tab-item ${tab === 'Visual testing' ? 'active' : ''}`}>
                        {tab}
                    </button>
                ))}
            </div>
            <div className="tabs-underline">
                {/* The white bar under Visual Testing */}
                <div className="active-bar" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                {/* Simplified positioning for clone */}
            </div>
        </div>
    );
};

export default Tabs;
