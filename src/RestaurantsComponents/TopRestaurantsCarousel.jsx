import { useTranslation } from 'react-i18next';
import { restaurants } from '../data/restaurants.jsx';
import useCarousel from '../hooks/useCarousel.js';
import prevBtn from '../assets/icons8-back-64.png';
import nextBtn from '../assets/icons8-forward-64.png';
import RestaurantCardContent from './RestaurantCardContent';

const top3Restaurants = restaurants.slice(0, 3);

const TopRestaurantsCarousel = ({ cuisine }) => {
    const { t } = useTranslation();
    const { currentItem, previous, next } = useCarousel(top3Restaurants);

    return (
        <section className='restaurantsCard' aria-labelledby='restaurants-recommended'>
            <div className='restaurantCarouselHeader'>
                <button type='button' className='btn' onClick={previous} aria-label={t('previous restaurant')}>
                    <img src={prevBtn} alt='' width='32' />
                </button>
                <h2 className='recommendedHeader' id='restaurants-recommended'>{t('recommended')}</h2>
                <button type='button' className='btn' onClick={next} aria-label={t('next restaurant')}>
                    <img src={nextBtn} alt='' width='32' />
                </button>
            </div>
            <div className='restaurantSlide' aria-live='polite'>
                <RestaurantCardContent restaurant={currentItem} cuisine={cuisine} />
            </div>
        </section>
    );
};

export default TopRestaurantsCarousel;
