import { useTranslation } from 'react-i18next';
import { beaches } from '../data/beaches.jsx';
import useCarousel from '../hooks/useCarousel.js';
import prevBtn from '../assets/icons8-back-64.png';
import nextBtn from '../assets/icons8-forward-64.png';
import BeachCardContent from './BeachCardContent';

const top3Beaches = beaches.slice(0, 3);

const TopBeachesCarousel = () => {
    const { t } = useTranslation();
    const { currentItem, previous, next } = useCarousel(top3Beaches);

    return (
        <section className='beachesCard' aria-labelledby='beaches-recommended'>
            <div className='beachCarouselHeader'>
                <button type='button' className='btn' onClick={previous} aria-label={t('previous beach')}>
                    <img src={prevBtn} alt='' width='32' />
                </button>
                <h2 className='recommendedHeader' id='beaches-recommended'>{t('recommended')}</h2>
                <button type='button' className='btn' onClick={next} aria-label={t('next beach')}>
                    <img src={nextBtn} alt='' width='32' />
                </button>
            </div>
            <div className='beachSlide' aria-live='polite'>
                <BeachCardContent beach={currentItem} />
            </div>
        </section>
    );
};

export default TopBeachesCarousel;
