import Tabs from '../Tabs';
import Barcelona from './Barcelona/Barcelona';
import Girona from './Girona/Girona';

const cities = [
    { id: 'barcelona', path: '/barcelona', name: 'Barcelona', content: <Barcelona /> },
    { id: 'girona', path: '/girona', name: 'Girona', content: <Girona /> },
];

const BarcelonaGirona = () => <Tabs tabs={cities} label='Barcelona/Girona' />;

export default BarcelonaGirona;
