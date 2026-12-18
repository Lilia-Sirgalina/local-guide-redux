import { useTranslation } from 'react-i18next';
import Tabs from '../Tabs';
import ActivitiesAndLeisure from './ActivitiesAndLeisure/ActivitiesAndLeisure';
import WalksAndParks from './WalksAndParks/WalksAndParks';

const ActiveAndNature = () => {
    const { t } = useTranslation();
    const tabs = [
        { id: 'activities', name: t('activities and leisure'), content: <ActivitiesAndLeisure /> },
        { id: 'walks', name: t('walks and parks'), content: <WalksAndParks /> },
    ];

    return <Tabs tabs={tabs} label={t('active-nature')} />;
};

export default ActiveAndNature;
