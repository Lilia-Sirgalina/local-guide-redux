import { matchPath, useLocation, useNavigate } from 'react-router';

const Tabs = ({ tabs, label }) => {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const activeTab = tabs.find(tab => matchPath(tab.path, pathname))?.id ?? tabs[0].id;

    const selectTab = (tab) => {
        if (tab.id !== activeTab) navigate(tab.path);
    };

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
        selectTab(tabs[nextIndex]);
        event.currentTarget.children[nextIndex].focus();
    };

    return (
        <div>
            <div className='header cityTabs' role='tablist' aria-label={label} onKeyDown={handleTabKeyDown}>
                {tabs.map(({ id, name }, index) => (
                    <button
                        key={id}
                        type='button'
                        className='cityTab'
                        role='tab'
                        id={`${id}-tab`}
                        aria-controls={`${id}-panel`}
                        aria-selected={activeTab === id}
                        tabIndex={activeTab === id ? 0 : -1}
                        onClick={() => selectTab(tabs[index])}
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
