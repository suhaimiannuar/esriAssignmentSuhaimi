import { useSelector } from 'react-redux';
import Sidebar from './components/Sidebar';
import LeafletMap from './components/LeafletMap';
import ArcGISMap from './components/ArcGISMap';
import './index.css';

function App() {
  const { mapProvider } = useSelector(state => state.app);

  return (
    <div className="app">
      <Sidebar />
      <div className="map-container">
        {mapProvider === 'leaflet' ? <LeafletMap /> : <ArcGISMap />}
      </div>
    </div>
  );
}

export default App;
