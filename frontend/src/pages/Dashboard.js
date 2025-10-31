import { useEffect, useState } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

export default function Dashboard(){
  const [projects, setProjects] = useState([]);

  useEffect(()=> {
    axios.get('http://localhost:5000/api/projects').then(r => setProjects(r.data)).catch(e => console.error(e));
  }, []);

  return (
    <div className="container">
      <h2>Active Projects</h2>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
        <div>
          {projects.map(p => (
            <div key={p.id} style={{ border:'1px solid #eee', padding:8, marginBottom:8 }}>
              <strong>{p.name}</strong>
              <div>{p.category} • {p.location}</div>
              <div>Members: {p.members}</div>
            </div>
          ))}
        </div>
        <div style={{ height:400 }}>
          <MapContainer center={[20,77]} zoom={3} style={{ height:'100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {projects.map(p => (p.lat && p.lng) ? (
              <Marker key={p.id} position={[p.lat, p.lng]}>
                <Popup><strong>{p.name}</strong><br/>{p.location}</Popup>
              </Marker>
            ) : null)}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
