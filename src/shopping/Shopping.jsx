import { useTranslation } from 'react-i18next';
import ActivityCards from '../ActiveAndNature/ActivityCards';
import { shopping } from '../data/shopping.jsx';

const Shopping = () => {
    const { t } = useTranslation();

    return (
        <div className='Shopping image'>
            <div className='trashInfo'>
                <p>{t('info shopping')}</p>
            </div>
            <ActivityCards items={shopping} />
        </div>
    );
};

export default Shopping;
