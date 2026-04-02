import { useState, useEffect } from "react";
import Login from "./pages/Login.jsx";
import Feed from "./pages/feed.jsx";
import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (token && savedUser) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
  };

  return (
    <>
      <header style={{ padding: '10px 20px', background: 'white', display: 'flex', justifyContent: 'flex-end', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
        {user && <button onClick={handleLogout} style={{ padding: '8px 16px', background: '#e2264d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>}
      </header>
      {user ? <Feed user={user} /> : <Login setUser={setUser} />}
    </>
  );
}

export default App;

