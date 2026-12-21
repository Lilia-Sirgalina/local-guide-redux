import { useSelector } from 'react-redux';
import { getFilteredRestaurants } from '../redux/restaurantsSlice.js';
import RestaurantCardContent from './RestaurantCardContent';

const RestaurantCards = ({ cuisine }) => {
    const restaurants = useSelector(getFilteredRestaurants);

    return (
        <div className='restaurantCards'>
            {restaurants.map(restaurant => (
                <article key={restaurant.id} className='restaurantsCard'>
                    <RestaurantCardContent restaurant={restaurant} cuisine={cuisine} />
                </article>
            ))}
        </div>
    );
};

export default RestaurantCards;
