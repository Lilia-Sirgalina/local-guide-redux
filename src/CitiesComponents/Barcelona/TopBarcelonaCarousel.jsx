import { useTranslation } from 'react-i18next';
import { barcelona } from '../../data/barcelona.jsx';
import useCarousel from '../../hooks/useCarousel.js';
import prevBtn from '../../assets/icons8-back-64.png';
import nextBtn from '../../assets/icons8-forward-64.png';
import BarcelonaCardContent from './BarcelonaCardContent';

const recommendedAttractions = barcelona.slice(0, 3);

const TopBarcelonaCarousel = () => {
    const { t } = useTranslation();
    const { currentItem, previous, next } = useCarousel(recommendedAttractions);

    return (
        <section className='barcelonaCard' aria-labelledby='barcelona-recommended'>
            <h2 className='recommendedHeader' id='barcelona-recommended'>{t('recommended')}</h2>

            <div className='barcelonaCarousel'>
                <button type='button' className='btn' onClick={previous} aria-label={t('previous attraction')}>
                    <img src={prevBtn} alt='' width='32' />
                </button>

                <div aria-live='polite'>
                    <BarcelonaCardContent attraction={currentItem} />
                </div>

                <button type='button' className='btn' onClick={next} aria-label={t('next attraction')}>
                    <img src={nextBtn} alt='' width='32' />
                </button>
            </div>
        </section>
    );
};

export default TopBarcelonaCarousel;
