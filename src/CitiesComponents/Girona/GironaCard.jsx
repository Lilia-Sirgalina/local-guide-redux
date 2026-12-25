import { Trans, useTranslation } from 'react-i18next';

const link = href => <a href={href} target='_blank' rel='noopener noreferrer' />;

const links = {
    cathedral: link('https://share.google/nInEaIIoxD8nn3oHC'),
    houses: link('https://maps.app.goo.gl/8X4BKmERDwf7XfKZ8'),
    bridge: link('https://www.google.com/maps/search/?api=1&query=Pont+de+les+Peixateries+Velles+Girona'),
    quarter: link('https://share.google/YO7RI37I074Tot41B'),
    baths: link('https://share.google/NtZ52aRLHHsAM69l1'),
    gardens: link('https://maps.app.goo.gl/BcHhD6Ym7yzo9mnv9'),
    monastery: link('https://share.google/ByvQjj4uLCcLziToh'),
    walls: link('https://maps.app.goo.gl/a1tt1cDKp1Xoj2Ri8'),
    square: link('https://maps.app.goo.gl/htjxKQ42suzRsvDH8'),
};

const GironaCard = () => {
    const { t } = useTranslation();
    const { title, intro, sights, tips } = t('medievalGirona', { returnObjects: true });

    return (
        <article className='barcelonaCard excursionCard'>
            <h2>{title}</h2>
            <p>{intro}</p>
            <ul className='barcelonaNotes'>
                {sights.map((sight, index) => (
                    <li key={sight}>
                        <Trans i18nKey={`medievalGirona.sights.${index}`} components={links} />
                    </li>
                ))}
            </ul>
            <p><Trans i18nKey='medievalGirona.walls' components={links} /></p>
            <p><Trans i18nKey='medievalGirona.lunch' components={links} /></p>
            <h3>{t('practical information')}</h3>
            <ul className='barcelonaNotes'>
                {tips.map(tip => <li key={tip}>{tip}</li>)}
            </ul>
        </article>
    );
};

export default GironaCard;
