import { useTranslation } from 'react-i18next';

const RestaurantCardContent = ({ restaurant, cuisine }) => {
    const { t, i18n } = useTranslation();
    const lang = i18n.language.split('-')[0];
    const { name, image, description, rating, price, source } = restaurant;

    return (
        <>
            <h3>{name}</h3>
            <img className='restaurantPhoto' src={image} alt={name} width='280' height='150' />
            <p>{description[lang] || description.en}</p>
            <div className='restaurantDetails'>
                <p><span>{t('rating')}</span> {rating}</p>
                <p><span>{t('price')}</span> {price}</p>
                <p><span>{t('kitchen')}</span> {cuisine(restaurant)}</p>
            </div>
            <a className='linkToGoogle colorRestaurantsLink googleLink'
                href={source} target='_blank' rel='noopener noreferrer'>
                {t('google')}
            </a>
        </>
    );
};

export default RestaurantCardContent;
