import { useTranslation } from 'react-i18next';

const attractionNotes = [
    ['advanceBooking', 'book in advance'],
    ['free', 'free admission'],
    ['kidsFriendly', 'family friendly'],
    ['architectureCulture', 'architecture and culture'],
    ['parksViewpoints', 'parks and viewpoints'],
];

const BarcelonaCardContent = ({ attraction }) => {
    const { i18n, t } = useTranslation();
    const lang = i18n.language.split('-')[0];
    const { name, image, description, websites = [] } = attraction;
    const notes = attractionNotes.filter(([flag]) => attraction[flag] === true);

    return (
        <>
            <h3>{name}</h3>
            {image && <img className='barcelonaCardImage' src={image} alt={name} width='280' height='150' />}
            <p>{description[lang] || description.en}</p>

            {notes.length > 0 && (
                <ul className='barcelonaNotes'>
                    {notes.map(([flag, label]) => <li key={flag}>{t(label)}</li>)}
                </ul>
            )}

            {websites.length > 0 && (
                <div className='barcelonaWebsiteLinks'>
                    {websites.map(({ name, url }) => (
                        <a
                            key={url}
                            className='linkToGoogle colorRestaurantsLink googleLink'
                            href={url}
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            {name}
                        </a>
                    ))}
                </div>
            )}
        </>
    );
};

export default BarcelonaCardContent;
