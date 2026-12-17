import { useTranslation } from 'react-i18next';
import GironaCard from './GironaCard';

const Girona = () => {
    const { t } = useTranslation();

    return (
        <div className='Girona image'>
            <div className='trashInfo'>
                <p>{t('info girona')}</p>
            </div>
            <div className='barcelonaCards'>
                <GironaCard />
            </div>
        </div>
    );
};

export default Girona;
