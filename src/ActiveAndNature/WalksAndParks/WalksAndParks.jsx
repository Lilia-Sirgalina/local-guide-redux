import { useTranslation } from 'react-i18next';
import { walks } from '../../data/walks.jsx';
import ActivityCards from '../ActivityCards';

const WalksAndParks = () => {
    const { t } = useTranslation();

    return (
        <div className='WalksAndParks image'>
            <div className='trashInfo'>
                <p>{t('info walks')}</p>
            </div>
            <ActivityCards items={walks} />
        </div>
    );
};

export default WalksAndParks;
