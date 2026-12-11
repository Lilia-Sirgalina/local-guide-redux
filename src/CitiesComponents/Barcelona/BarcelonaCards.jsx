import { barcelona } from '../../data/barcelona.jsx';
import BarcelonaCardContent from './BarcelonaCardContent';

const BarcelonaCards = () => (
    <div className='barcelonaCards'>
        {barcelona.map(attraction => (
            <article key={attraction.id} className='barcelonaCard'>
                <BarcelonaCardContent attraction={attraction} />
            </article>
        ))}
    </div>
);

export default BarcelonaCards;
