import { useState } from 'react';
import { barcelona } from '../../data/barcelona.jsx';
import BarcelonaModal from './BarcelonaModal';
import { useTranslation } from 'react-i18next';
import { barcelonaExcursions } from '../../data/barcelonaExcursions.jsx';
import useCarousel from '../../hooks/useCarousel.js';
import prevBtn from '../../assets/icons8-back-64.png';
import nextBtn from '../../assets/icons8-forward-64.png';

const BarcelonaExcursionCard = () => {
    const { i18n, t } = useTranslation();
    const { currentItem: excursion, currentIndex, previous, next } = useCarousel(barcelonaExcursions);
    const { name, image, description, routes, itinerary, practicalInfo, warning, website, parking } = excursion;
    const language = i18n.language.split('-')[0];
    const lang = name[language] ? language : 'en';
    const [selected, setSelected] = useState(null);

    const renderPlace = part => {
        if (!part.name) return part[lang] ?? part;
        const label = part.name[lang] ?? part.name;
        const place = barcelona.find(item => item.id === part.attractionId);
        if (place) {
            return (
                <button key={label} type='button' className='attractionLink' aria-haspopup='dialog'
                    onClick={() => setSelected(place)}>{label}</button>
            );
        }
        return part.url ? (
            <a key={part.url} href={part.url} target='_blank' rel='noopener noreferrer'>{label}</a>
        ) : label;
    };

    return (
        <article className='barcelonaCard excursionCard'>
            <div className='barcelonaCarousel'>
                <button type='button' className='btn' onClick={previous} aria-label={t('previous excursion')}>
                    <img src={prevBtn} alt='' width='32' />
                </button>
                <h2 aria-live='polite' aria-atomic='true'>{t('excursion', { number: currentIndex + 1 })}</h2>
                <button type='button' className='btn' onClick={next} aria-label={t('next excursion')}>
                    <img src={nextBtn} alt='' width='32' />
                </button>
            </div>
            <h3>{name[lang]}</h3>
            {image && <img className='barcelonaCardImage' src={image} alt={name[lang]} width='280' height='150' />}
            {description?.[lang].split('\n\n').map(text => <p key={text}>{text}</p>)}
            {itinerary?.map(({ title, content, transfer }) => (
                <div key={title.en}>
                    <strong>{title[lang]}</strong>
                    <p>{content.map(renderPlace)}</p>
                    {transfer && <p>{transfer[lang]}</p>}
                </div>
            ))}
            {routes?.map(route => (
                <p key={route.url}>
                    <a href={route.url} target='_blank' rel='noopener noreferrer'>
                        <strong>{route.name[lang]}</strong>
                    </a>
                </p>
            ))}
            <h3>{t('practical information')}</h3>
            <ul className='barcelonaNotes'>
                {practicalInfo[lang].map(note => <li key={note}>{note}</li>)}
            </ul>
            {warning && <p><strong>{t('important')}</strong> {warning[lang]}</p>}
            {(website || parking) && (
                <div className='barcelonaWebsiteLinks'>
                    {website && (
                        <a className='linkToGoogle colorRestaurantsLink googleLink'
                            href={website.url} target='_blank' rel='noopener noreferrer'>
                            {website.name[lang]}
                        </a>
                    )}
                    {parking && (
                        <a className='linkToGoogle colorRestaurantsLink googleLink'
                            href={parking} target='_blank' rel='noopener noreferrer'>
                            {t('parking')}
                        </a>
                    )}
                </div>
            )}
            {selected && <BarcelonaModal attraction={selected} onClose={() => setSelected(null)} />}
        </article>
    );
};

export default BarcelonaExcursionCard;
