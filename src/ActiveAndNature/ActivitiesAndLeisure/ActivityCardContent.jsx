import { useTranslation } from 'react-i18next';

const ActivityCardContent = ({ activity }) => {
    const { t, i18n } = useTranslation();
    const lang = i18n.language.split('-')[0];
    const { name, image, description, website, gps, parking } = activity;
    const links = [
        ['official website', website],
        ['directions', gps],
        ['parking', parking],
    ];

    return (
        <>
            <h3>{name}</h3>
            <img className='barcelonaCardImage' src={image} alt={name} width='280' height='150' />
            <p>{description[lang] || description.en}</p>
            <div className='barcelonaWebsiteLinks'>
                {links.map(([label, url]) => url && (
                    <a key={label} className='linkToGoogle colorRestaurantsLink googleLink'
                        href={url} target='_blank' rel='noopener noreferrer'>
                        {t(label)}
                    </a>
                ))}
            </div>
        </>
    );
};

export default ActivityCardContent;
