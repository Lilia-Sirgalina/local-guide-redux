import { useTranslation } from 'react-i18next';

const BeachCardContent = ({ beach }) => {
    const { t, i18n } = useTranslation();
    const { name, image, description, gps } = beach;
    const lang = i18n.language.split('-')[0];

    return (
        <>
            <h3>{name}</h3>
            <img className='beachPhoto' src={image} alt={name} width='280' height='150' />
            <p>{description[lang] || description.en}</p>
            <a className='linkToGoogle colorBeachesLink googleLinkBeach'
                href={gps} target='_blank' rel='noopener noreferrer'>
                {t('directions')}
            </a>
        </>
    );
};

export default BeachCardContent;
