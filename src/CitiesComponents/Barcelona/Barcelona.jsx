import { Trans, useTranslation } from 'react-i18next';
import TopBarcelonaCarousel from './TopBarcelonaCarousel';
import BarcelonaCards from './BarcelonaCards';
import BarcelonaFilters from './BarcelonaFilters';

const Barcelona = () => {
    const { t } = useTranslation();

    return (
        <div className='Barcelona image'>
            <div className='trashInfo'>
                <Trans
                    t={t}
                    i18nKey="info barcelona"
                    components={{
                        p: <p />,
                        strong: <strong />,
                        requirements: <a href="https://zberegistre.ambmobilitat.cat/es" target="_blank" rel="noopener noreferrer" />
                    }}
                />
            </div>
            <div className='top3beaches'>
                <TopBarcelonaCarousel />
            </div>
            <BarcelonaFilters />
            <BarcelonaCards />
        </div>
    );
};

export default Barcelona;
