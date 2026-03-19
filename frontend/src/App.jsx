import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Landing from './pages/Landing';
import Recommendations from './pages/Recommendations';
import ProductDetail from './pages/ProductDetail';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) return (
    <div className="app-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{color: 'var(--text-muted)'}}>Authenticating to Secure Connection...</div>
    </div>
  );

  return (
    <div className="app-container">
      <div className="grid-bg" />
      <Routes>
        <Route path="/" element={user ? <Navigate to="/recommendations" /> : <Landing />} />
        <Route path="/recommendations" element={user ? <Recommendations user={user} /> : <Navigate to="/" />} />
        <Route path="/product/:id" element={user ? <ProductDetail user={user} /> : <Navigate to="/" />} />
      </Routes>
    </div>
  );
}
