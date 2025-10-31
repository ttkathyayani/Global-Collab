import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function CreateProject(){
  const [form, setForm] = useState({name:'', category:'', location:'', lat:'', lng:'', description:''});
  const navigate = useNavigate();

  const handle = e => setForm({...form, [e.target.name]: e.target.value});

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/projects', {
        ...form,
        lat: form.lat ? parseFloat(form.lat) : undefined,
        lng: form.lng ? parseFloat(form.lng) : undefined
      });
      alert('Project created');
      navigate('/dashboard');
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="container">
      <h2>Create Project</h2>
      <form onSubmit={submit} style={{ display:'grid', gap:8, maxWidth:600 }}>
        <input name="name" placeholder="Name" onChange={handle} required />
        <input name="category" placeholder="Category" onChange={handle} />
        <input name="location" placeholder="Location" onChange={handle} />
        <input name="lat" placeholder="Latitude" onChange={handle} />
        <input name="lng" placeholder="Longitude" onChange={handle} />
        <textarea name="description" placeholder="Description" onChange={handle} />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
