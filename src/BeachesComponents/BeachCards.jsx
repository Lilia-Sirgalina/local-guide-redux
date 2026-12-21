import { useSelector } from 'react-redux';
import { getFilteredBeaches } from '../redux/beachesSlice.js';
import BeachCardContent from './BeachCardContent';

const BeachCards = () => {
    const beaches = useSelector(getFilteredBeaches);

    return (
        <div className='beachCards'>
            {beaches.map(beach => (
                <article key={beach.id} className='beachesCard'>
                    <BeachCardContent beach={beach} />
                </article>
            ))}
        </div>
    );
};

export default BeachCards;
