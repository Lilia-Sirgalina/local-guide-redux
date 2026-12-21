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
                <h2 className='filteredBtn exploreMore'>
                    {t('explore more')}
                    <svg aria-hidden='true' width='20' height='20' viewBox='0 0 24 24'
                        fill='none' stroke='currentColor' strokeWidth='2.5'
                        strokeLinecap='round' strokeLinejoin='round'>
                        <path d='M5 9l7 7 7-7' />
                    </svg>
                </h2>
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
