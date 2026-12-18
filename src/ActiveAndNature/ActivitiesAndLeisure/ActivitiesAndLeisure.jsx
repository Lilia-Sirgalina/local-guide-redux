import { useTranslation } from 'react-i18next';

const ActivitiesAndLeisure = () => {
    const { t } = useTranslation();

    return (
        <div className='ActivitiesAndLeisure image'>
            <div className='trashInfo'>
                <p>{t('info activities')}</p>
            </div>
        </div>
    );
};

export default ActivitiesAndLeisure;
