import { useState } from 'react';
import Barcelona from './Barcelona/Barcelona';
import Girona from './Girona/Girona';

const cities = [
    { id: 'barcelona', name: 'Barcelona', content: <Barcelona /> },
    { id: 'girona', name: 'Girona', content: <Girona /> },
];

const BarcelonaGirona = () => {
    const [activeCity, setActiveCity] = useState(cities[0].id);

    const handleTabKeyDown = (event) => {
        const otherCityIndex = activeCity === cities[0].id ? 1 : 0;
        const nextIndexByKey = {
            ArrowLeft: otherCityIndex,
            ArrowRight: otherCityIndex,
            Home: 0,
            End: 1,
        };
        const nextIndex = nextIndexByKey[event.key];
        if (typeof nextIndex !== 'number') return;

        event.preventDefault();
        setActiveCity(cities[nextIndex].id);
        event.currentTarget.children[nextIndex].focus();
    };

    return (
        <div>
            <div className='header cityTabs' role='tablist' aria-label='Barcelona/Girona' onKeyDown={handleTabKeyDown}>
                {cities.map(({ id, name }) => (
                    <button
                        key={id}
                        type='button'
                        className='cityTab'
                        role='tab'
                        id={`${id}-tab`}
                        aria-controls={`${id}-panel`}
                        aria-selected={activeCity === id}
                        tabIndex={activeCity === id ? 0 : -1}
                        onClick={() => setActiveCity(id)}
                    >
                        {name}
                    </button>
                ))}
            </div>

            {cities.map(({ id, content }) => (
                <div
                    key={id}
                    role='tabpanel'
                    id={`${id}-panel`}
                    aria-labelledby={`${id}-tab`}
                    hidden={activeCity !== id}
                    tabIndex={0}
                >
                    {activeCity === id && content}
                </div>
            ))}
        </div>
    );
};

export default BarcelonaGirona;
