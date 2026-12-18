import { useState } from 'react';

const Tabs = ({ tabs, label }) => {
    const [activeTab, setActiveTab] = useState(tabs[0].id);

    const handleTabKeyDown = (event) => {
        const otherTabIndex = activeTab === tabs[0].id ? 1 : 0;
        const nextIndexByKey = {
            ArrowLeft: otherTabIndex,
            ArrowRight: otherTabIndex,
            Home: 0,
            End: 1,
        };
        const nextIndex = nextIndexByKey[event.key];
        if (typeof nextIndex !== 'number') return;

        event.preventDefault();
        setActiveTab(tabs[nextIndex].id);
        event.currentTarget.children[nextIndex].focus();
    };

    return (
        <div>
            <div className='header cityTabs' role='tablist' aria-label={label} onKeyDown={handleTabKeyDown}>
                {tabs.map(({ id, name }) => (
                    <button
                        key={id}
                        type='button'
                        className='cityTab'
                        role='tab'
                        id={`${id}-tab`}
                        aria-controls={`${id}-panel`}
                        aria-selected={activeTab === id}
                        tabIndex={activeTab === id ? 0 : -1}
                        onClick={() => setActiveTab(id)}
                    >
                        {name}
                    </button>
                ))}
            </div>

            {tabs.map(({ id, content }) => (
                <div
                    key={id}
                    role='tabpanel'
                    id={`${id}-panel`}
                    aria-labelledby={`${id}-tab`}
                    hidden={activeTab !== id}
                    tabIndex={0}
                >
                    {activeTab === id && content}
                </div>
            ))}
        </div>
    );
};

export default Tabs;
