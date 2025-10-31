import { Link } from 'react-router-dom';
export default function Navbar(){
  return (
    <nav>
      <Link to="/" style={{ fontWeight:700, marginRight: 16 }}>GlobalCollab</Link>
      <Link to="/dashboard" style={{ marginRight: 12 }}>Projects</Link>
      <Link to="/create">Create</Link>
      <div style={{ marginLeft: 'auto' }}>
        <button style={{ marginRight:8 }}>Login</button>
        <button>Sign up</button>
      </div>
    </nav>
  );
}
