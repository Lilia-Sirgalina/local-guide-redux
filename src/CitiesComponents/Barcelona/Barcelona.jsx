import { useTranslation } from 'react-i18next';
import TopBarcelonaCarousel from './TopBarcelonaCarousel';
import BarcelonaCards from './BarcelonaCards';

const Barcelona = () => {
    const { t } = useTranslation();

    return (
        <div className='Barcelona image'>
            <div className='trashInfo'>
                <p>{t('info barcelona')}</p>
            </div>
            <div className='top3beaches'>
                <TopBarcelonaCarousel />
            </div>
            <BarcelonaCards />
        </div>
    );
};

export default Barcelona;
