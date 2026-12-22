import ActivityCardContent from './ActivitiesAndLeisure/ActivityCardContent';

const ActivityCards = ({ items }) => (
    <div className='barcelonaCards'>
        {items.map(item => (
            <article key={item.id} className='barcelonaCard'>
                <ActivityCardContent activity={item} />
            </article>
        ))}
    </div>
);

export default ActivityCards;
