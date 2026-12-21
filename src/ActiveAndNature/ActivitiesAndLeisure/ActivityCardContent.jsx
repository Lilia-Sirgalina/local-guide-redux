import { useTranslation } from 'react-i18next';

const ActivityCardContent = ({ activity }) => {
    const { t, i18n } = useTranslation();
    const lang = i18n.language.split('-')[0];
    const { name, image, description, website, gps } = activity;

    return (
        <>
            <h3>{name}</h3>
            <img className='barcelonaCardImage' src={image} alt={name} width='280' height='150' />
            <p>{description[lang] || description.en}</p>
            <div className='barcelonaWebsiteLinks'>
                <a className='linkToGoogle colorRestaurantsLink googleLink'
                    href={website} target='_blank' rel='noopener noreferrer'>
                    {t('official website')}
                </a>
                <a className='linkToGoogle colorRestaurantsLink googleLink'
                    href={gps} target='_blank' rel='noopener noreferrer'>
                    {t('directions')}
                </a>
            </div>
        </>
    );
};

export default ActivityCardContent;
