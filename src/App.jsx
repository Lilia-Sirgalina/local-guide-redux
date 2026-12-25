import { BrowserRouter as Router, Routes, Route } from "react-router";
import './App.css'
import Home from './Home';
import Beaches from './BeachesComponents/Beaches';
import Restaurants from './RestaurantsComponents/Restaurants';
import BarcelonaGirona from './CitiesComponents/BarcelonaGirona';
import ActiveAndNature from './ActiveAndNature/ActiveAndNature';
import Shopping from './shopping/Shopping';
import Layout from './Layout';



function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/beaches" element={<Beaches />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/barcelona" element={<BarcelonaGirona />} />
          <Route path="/girona" element={<BarcelonaGirona />} />
          <Route path="/activities" element={<ActiveAndNature />} />
          <Route path="/walks" element={<ActiveAndNature />} />
          <Route path="/shopping" element={<Shopping />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App
