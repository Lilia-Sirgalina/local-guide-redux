import { useTranslation } from 'react-i18next';
import ActivityCardContent from './ActivityCardContent';
import { activities } from '../../data/activities.jsx';
import useCarousel from '../../hooks/useCarousel.js';
import prevBtn from '../../assets/icons8-back-64.png';
import nextBtn from '../../assets/icons8-forward-64.png';

const recommendedActivities = activities.filter(activity => activity.recommended).slice(0, 3);

const TopActivitiesCarousel = () => {
    const { t } = useTranslation();
    const { currentItem, previous, next } = useCarousel(recommendedActivities);
    if (!currentItem) return null;

    return (
        <section className='barcelonaCard' aria-labelledby='activities-recommended'>
            <div className='recommendedCarouselHeader'>
                <button type='button' className='btn' onClick={previous} aria-label={t('previous attraction')}>
                    <img src={prevBtn} alt='' width='32' />
                </button>
                <h2 className='recommendedHeader' id='activities-recommended'>{t('recommended')}</h2>
                <button type='button' className='btn' onClick={next} aria-label={t('next attraction')}>
                    <img src={nextBtn} alt='' width='32' />
                </button>
            </div>
            <div aria-live='polite'>
                <ActivityCardContent activity={currentItem} />
            </div>
        </section>
    );
};

export default TopActivitiesCarousel;
