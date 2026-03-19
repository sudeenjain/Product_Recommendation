import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Star, Zap, Activity, TrendingUp, LogOut, Github, Instagram, Linkedin } from 'lucide-react';
import { logout } from '../firebase';

const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:8001/api' : '/api';

export default function Recommendations({ user }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState({ items: [], insights: null, suggested_searches: [] });
  const [allNames, setAllNames] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [sortBy, setSortBy] = useState('relevant');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRecommendations('');
  }, []);

  const fetchRecommendations = async (searchQuery) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API_BASE}/recommend`, {
        params: { query: searchQuery }
      });
      setData(res.data);
      if (searchQuery === '' && res.data.items) {
        // Cache all product names exactly as they are in the dataset for fast autocomplete
        const names = res.data.items.map(item => item.name);
        setAllNames(names);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch recommendations. Ensure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecommendations(query);
  };

  return (
    <div>
      {/* NAV */}
      <nav style={{ padding: '24px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.05em', cursor: 'pointer' }} onClick={() => fetchRecommendations('')}>NeuralCart</div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>{user?.displayName || "User"}</span>
          <button onClick={() => logout()} style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'white', padding: '6px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </nav>

      <main style={{ padding: '0 5vw', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '16px' }}>
          <h2 className="section-title" style={{ textAlign: 'left', margin: 0 }}>Recommended for you</h2>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ background: 'var(--glass-bg)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', outline: 'none' }}
            >
              <option value="relevant" style={{ color: 'black' }}>Sort by: Relevance</option>
              <option value="price-low" style={{ color: 'black' }}>Price: Low to High</option>
              <option value="price-high" style={{ color: 'black' }}>Price: High to Low</option>
              <option value="rating" style={{ color: 'black' }}>Highest Rated</option>
              <option value="reviews" style={{ color: 'black' }}>Most Reviews</option>
            </select>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
              Displaying {data.items.length} products direct from dataset
            </div>
          </div>
        </div>

        <section style={{ textAlign: 'center', margin: '4rem 0' }}>
          <form onSubmit={handleSearch} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '600px' }}>
              <Search style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark)' }} />
              <input
                type="text"
                className="search-input"
                placeholder="Search precise product category..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                style={{ paddingLeft: '60px', textAlign: 'left', marginBottom: '16px', position: 'relative', zIndex: 11 }}
              />

              {showDropdown && (
                <div style={{ position: 'absolute', top: '80%', left: 0, right: 0, background: 'var(--bg-surface)', border: '1px solid var(--glass-border)', borderRadius: '0 0 12px 12px', overflowY: 'auto', maxHeight: '300px', zIndex: 10, backdropFilter: 'blur(20px)', boxShadow: 'var(--shadow-lg)', textAlign: 'left' }}>
                  {query.length === 0 ? (
                    <>
                      <div style={{ padding: '12px 24px', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Explore Native Categories</div>
                      {data.suggested_searches && data.suggested_searches.slice(0, 20).map((cat, idx) => (
                        <div
                          key={`cat-${idx}`}
                          style={{ padding: '12px 24px', cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.02)', color: 'var(--text-main)', fontSize: '0.9rem', transition: 'background 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}
                          onMouseDown={() => { setQuery(cat); fetchRecommendations(cat); setShowDropdown(false); }}
                          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <Search size={14} style={{ color: 'var(--text-muted)' }} /> {cat}
                        </div>
                      ))}
                    </>
                  ) : (
                    <>
                      <div style={{ padding: '12px 24px', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Product Matches</div>
                      {allNames.filter(name => name.toLowerCase().includes(query.toLowerCase())).slice(0, 10).map((name, idx) => (
                        <div
                          key={`name-${idx}`}
                          style={{ padding: '14px 24px', cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-main)', fontSize: '0.9rem', transition: 'background 0.2s' }}
                          onMouseDown={() => { setQuery(name); fetchRecommendations(name); setShowDropdown(false); }}
                          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          {name}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          </form>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', opacity: 0.8 }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>Suggested:</span>
            {(data.suggested_searches && data.suggested_searches.length > 0 ? data.suggested_searches : ['Gaming', 'Accessories', 'Tech']).slice(0, 5).map(tag => (
              <span
                key={tag}
                onClick={() => {
                  setQuery(tag);
                  fetchRecommendations(tag);
                }}
                style={{
                  padding: '4px 14px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '99px',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  color: 'var(--text-main)'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* AI REVIEW ANALYSIS PANEL */}
        {data.insights && (
          <motion.section
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            style={{ marginBottom: '4rem' }}
          >
            <div className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
              <div style={{ textAlign: 'center' }}>
                <Activity size={24} color="var(--accent)" style={{ margin: '0 auto 8px' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{data.insights.total_analyzed.toLocaleString()}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Reviews Analyzed</p>
              </div>
              <div style={{ width: '1px', height: '40px', background: 'var(--glass-border)' }} />
              <div style={{ textAlign: 'center' }}>
                <Zap size={24} color="#a855f7" style={{ margin: '0 auto 8px' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{data.insights.confidence_score}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>AI Confidence</p>
              </div>
              <div style={{ width: '1px', height: '40px', background: 'var(--glass-border)' }} />
              <div style={{ textAlign: 'center' }}>
                <TrendingUp size={24} color="#10b981" style={{ margin: '0 auto 8px' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginTop: '8px' }}>{data.insights.top_feature_requested}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', marginTop: '4px' }}>Top Metric</p>
              </div>
            </div>
          </motion.section>
        )}

        {/* PRODUCT GRID */}
        {loading ? (
          <div style={{ textAlign: 'center', marginTop: '100px', color: 'var(--text-muted)' }}>Aggregating AI insights...</div>
        ) : error ? (
          <div style={{ textAlign: 'center', marginTop: '100px', color: '#f87171' }}>{error}</div>
        ) : data.items.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '100px', color: 'var(--text-muted)' }}>No products found...</div>
        ) : (
          <section style={{ marginBottom: '8rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
              {[...data.items].sort((a, b) => {
                if (sortBy === 'price-low') return a.price - b.price;
                if (sortBy === 'price-high') return b.price - a.price;
                if (sortBy === 'rating') return b.score - a.score;
                if (sortBy === 'reviews') return b.review_count - a.review_count;
                return 0; // 'relevant' defaults to Apify payload order
              }).map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => navigate(`/product/${item.product_id}`)}
                  className="glass-panel product-card"
                  style={{ padding: '24px', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div style={{ background: 'white', padding: '12px', borderRadius: '12px', width: '100px', height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      {/* Real Amazon Product Image mapping from ASIN */}
                      <img
                        src={item.thumbnailImage}
                        alt={item.name}
                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                        onError={(e) => { e.target.src = 'https://dummyimage.com/100x100/f3f4f6/a1a1aa.png&text=No+Image' }}
                      />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(234, 179, 8, 0.1)', color: '#facc15', padding: '6px 12px', borderRadius: '99px', fontSize: '0.9rem', fontWeight: 600 }}>
                      <Star size={16} fill="currentColor" /> {item.score}
                    </div>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px' }}>{item.name}</h3>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>₹{(item.price * 83.5).toFixed(0)}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '16px' }}>ASIN: {item.product_id} | {item.review_count} Reviews</div>

                  <a href={item.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={{ display: 'inline-block', marginBottom: '16px', padding: '8px 16px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--text-main)', borderRadius: '8px', fontWeight: 500, textDecoration: 'none', textAlign: 'center', width: 'fit-content' }}>
                    View on Amazon
                  </a>

                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px', fontSize: '0.95rem', flex: 1 }}>
                    <strong style={{ color: 'var(--text-main)' }}>AI Summary:</strong> {item.summary}
                  </p>

                  <div style={{ marginTop: 'auto' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {item.pros.map((pro, i) => (
                        <span key={i} className={`pro-con-pill ${i === 0 ? 'pro' : 'con'}`}>{pro}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}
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
