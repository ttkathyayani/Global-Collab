export default function Home(){
  return (
    <div className="container" style={{ textAlign:'center' }}>
      <h1 style={{ fontSize: '28px' }}>Global Collaboration Hub 🌍</h1>
      <p style={{ maxWidth:760, margin:'12px auto' }}>
        Connect youth, NGOs, universities and community groups to co-create social, educational, and climate projects.
      </p>
      <div style={{ marginTop:12 }}>
        <a href="/dashboard" style={{ marginRight:12 }}><button>Explore Projects</button></a>
        <a href="/create"><button>Create Project</button></a>
      </div>
    </div>
  );
}
