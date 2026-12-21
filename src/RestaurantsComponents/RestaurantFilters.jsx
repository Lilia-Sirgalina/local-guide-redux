import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { restaurantFilters } from '../data/filters.jsx';
import { filterCategory, getActiveRestaurantFilter } from '../redux/restaurantsSlice.js';

const filters = [...restaurantFilters, { type: null, value: 'ALL', label: 'show all' }];

const RestaurantFilters = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const active = useSelector(getActiveRestaurantFilter);

    return (
        <div className='beachesButtons'>
            {filters.map(({ type, value, label }) => (
                <button
                    key={label}
                    type='button'
                    className='filteredBtn restaurantBtn'
                    aria-pressed={active.key === type && active.value === value}
                    onClick={() => dispatch(filterCategory({ key: type, value }))}
                >
                    {t(label)}
                </button>
            ))}
        </div>
    );
};

export default RestaurantFilters;
