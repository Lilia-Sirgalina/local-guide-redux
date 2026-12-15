import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { barcelonaFilters } from '../../data/filters.jsx';
import { filterCategory, getBarcelonaCategory } from '../../redux/barcelonaSlice.js';

const BarcelonaFilters = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const category = useSelector(getBarcelonaCategory);

    return (
        <div className='beachesButtons'>
            {barcelonaFilters.map(({ type, label }) => (
                <button
                    key={type}
                    type='button'
                    className='filteredBtn barcelonaBtn'
                    aria-pressed={category === type}
                    onClick={() => dispatch(filterCategory(type))}
                >
                    {t(label)}
                </button>
            ))}
        </div>
    );
};

export default BarcelonaFilters;
