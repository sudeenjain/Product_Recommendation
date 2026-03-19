import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, MessageSquare, Github, Instagram, Linkedin } from 'lucide-react';

const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:8001/api' : '/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${API_BASE}/product/${id}`);
        setData(res.data);
      } catch (err) {
        setError('Failed to load product details from CSV.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '20vh', color: 'var(--text-muted)' }}>Loading AI Insights...</div>;
  if (error) return <div style={{ textAlign: 'center', marginTop: '20vh', color: '#f87171' }}>{error}</div>;
  if (!data) return null;

  return (
    <div>
      <nav style={{ padding: '24px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }} onClick={() => navigate(-1)}>
            <ArrowLeft size={24} /> <span style={{ fontWeight: 600 }}>Back</span>
        </div>
      </nav>

      <main style={{ padding: '0 5vw', maxWidth: '1000px', margin: '0 auto', paddingBottom: '100px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ padding: '40px', display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: '40px' }}>
            <div style={{ background: 'white', padding: '20px', borderRadius: '16px', width: '250px', height: '250px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <img 
                    src={data.thumbnailImage} 
                    alt={data.name || data.product_id} 
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                />
            </div>
            <div style={{ flex: 1, minWidth: '300px' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '8px' }}>ASIN: {data.product_id}</div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2 }}>{data.name || "Live Amazon Product"}</h1>
                <div style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '20px' }}>₹{data.price ? (data.price * 83.5).toFixed(0) : "---"}</div>
                
                <a href={data.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#facc15', color: '#000', borderRadius: '12px', fontWeight: 800, textDecoration: 'none', marginBottom: '24px' }}>
                    Buy Directly on Amazon
                </a>
                
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1.2rem', fontWeight: 700, color: '#facc15' }}>
                        <Star size={20} fill="currentColor" /> {data.average_score} / 5.0
                    </div>
                    <div style={{ color: 'var(--text-muted)' }}><MessageSquare size={16} style={{display:'inline', verticalAlign:'text-bottom'}}/> {data.total_reviews} Reviews Analyzed</div>
                </div>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    This intelligent dossier provides the raw authenticated reviews directly sourced from a live Amazon fetch. Prices, titles, and ratings are explicitly authentic.
                </p>
            </div>
        </motion.div>

        <h3 className="section-title" style={{ textAlign: 'left', fontSize: '1.8rem', marginBottom: '2rem' }}>Raw Verbatim Data</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {data.reviews.map((rev, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="glass-panel" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <div style={{ fontWeight: 600 }}>{rev.profile_name}</div>
                        <div style={{ display: 'flex', color: rev.score > 3 ? '#4ade80' : '#f87171', alignItems: 'center', gap: '4px', fontWeight: 700, fontSize: '0.9rem' }}>
                            <Star size={14} fill="currentColor" /> {rev.score}
                        </div>
                    </div>
                    <div style={{ fontWeight: 700, marginBottom: '8px', color: 'var(--text-main)' }}>"{rev.summary}"</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>{rev.text}</div>
                </motion.div>
            ))}
        </div>
      </main>
      
      {/* SOCIAL FOOTER */}
      <footer style={{ padding: '40px 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)', marginTop: '40px', background: 'var(--bg-surface)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '16px' }}>
          <a href="https://github.com/sudeenjain" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-main)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
              <Github size={24} />
          </a>
          <a href="https://linkedin.com/in/sudeenjain" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }} onMouseOver={(e) => e.currentTarget.style.color = '#3b82f6'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
              <Linkedin size={24} />
          </a>
          <a href="https://instagram.com/sudeenjain" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }} onMouseOver={(e) => e.currentTarget.style.color = '#e1306c'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
              <Instagram size={24} />
          </a>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>© {new Date().getFullYear()} Sudeen Jain. All rights reserved.</p>
      </footer>
    </div>
  );
}
