import { useSelector } from 'react-redux';
import { getFilteredAttractions, getShowExcursions } from '../../redux/barcelonaSlice.js';
import BarcelonaExcursionCard from './BarcelonaExcursionCard';
import BarcelonaCardContent from './BarcelonaCardContent';

const BarcelonaCards = () => {
    const attractions = useSelector(getFilteredAttractions);
    const showExcursions = useSelector(getShowExcursions);

    return (
        <div className='barcelonaCards'>
            {attractions.map(attraction => (
                <article key={attraction.id} className='barcelonaCard'>
                    <BarcelonaCardContent attraction={attraction} />
                </article>
            ))}
            {showExcursions && (
                <div className='excursionRow'>
                    <BarcelonaExcursionCard />
                </div>
            )}
        </div>
    );
};

export default BarcelonaCards;
