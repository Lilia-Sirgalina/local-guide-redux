import { useTranslation } from 'react-i18next';
import TopActivitiesCarousel from './TopActivitiesCarousel';
import ActivityCardContent from './ActivityCardContent';
import { activities } from '../../data/activities.jsx';

const ActivitiesAndLeisure = () => {
    const { t } = useTranslation();

    return (
        <div className='ActivitiesAndLeisure image'>
            <div className='trashInfo'>
                <p>{t('info activities')}</p>
            </div>
            <div className='top3beaches'>
                <TopActivitiesCarousel />
            </div>
            <div className='header'>
                <h2 className='filteredBtn exploreMore'>{t('explore more')}</h2>
            </div>
            <div className='barcelonaCards'>
                {activities.map(activity => (
                    <article key={activity.id} className='barcelonaCard'>
                        <ActivityCardContent activity={activity} />
                    </article>
                ))}
            </div>
        </div>
    );
};

export default ActivitiesAndLeisure;
