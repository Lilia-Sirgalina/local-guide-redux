import { Trans, useTranslation } from 'react-i18next';

const link = href => <a href={href} target='_blank' rel='noopener noreferrer' />;

const links = {
    cathedral: link('https://catedraldegirona.cat/es/'),
    houses: link('https://web2.girona.cat/turisme/esp/monuments_onyar.php'),
    bridge: link('https://www.google.com/maps/search/?api=1&query=Pont+de+les+Peixateries+Velles+Girona'),
    quarter: link('https://girona.cat/turisme/esp/monuments_call.php'),
    baths: link('https://www.banysarabs.cat/'),
    gardens: link('https://www.google.com/maps/search/?api=1&query=Jardins+dels+Alemanys+Girona'),
    monastery: link('https://visitmuseum.gencat.cat/es/museo/museu-d-arqueologia-de-catalunya-girona'),
    walls: link('https://web2.girona.cat/turisme/esp/monuments_muralla.php'),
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
