import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { signInWithGoogle } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Zap, Activity, Github, Instagram, Linkedin, Brain, Database, Link as LinkIcon, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const [showIntro, setShowIntro] = useState(true);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 200);
      cursorY.set(e.clientY - 200);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
      navigate('/recommendations');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* INTRO SPLASH SCREEN */}
      {showIntro && (
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: "-100%" }}
          transition={{ delay: 3, duration: 1.2, ease: [0.85, 0, 0.15, 1] }}
          onAnimationComplete={() => setShowIntro(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 99999, background: '#09090b', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ fontSize: 'clamp(4rem, 8vw, 6rem)', fontWeight: 800, letterSpacing: '-0.06em', color: '#fff', margin: 0 }}
          >
            NeuralCart
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '16px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}
          >
            Initializing Engine
          </motion.div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{ delay: 1.2, duration: 1.5, ease: "easeInOut" }}
            style={{ height: '2px', background: 'rgba(255,255,255,0.05)', marginTop: '40px', borderRadius: '2px', overflow: 'hidden', position: 'relative' }}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ delay: 1.2, duration: 1.5, ease: "easeInOut" }}
              style={{ position: 'absolute', inset: 0, background: '#fff' }}
            />
          </motion.div>
        </motion.div>
      )}

      {/* MAGICAL COLOR FUME Tracking Cursor */}
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          position: 'fixed',
          top: 0,
          left: 0,
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.45) 0%, rgba(162, 79, 255, 0.2) 40%, transparent 70%)',
          filter: 'blur(60px)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <nav style={{ padding: '24px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 10 }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.05em' }}>NeuralCart</div>
        <div style={{ display: 'flex', gap: '24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <a href="#how" style={{ color: 'inherit', textDecoration: 'none' }}>How it Works</a>
        </div>
      </nav>

      <main style={{ position: 'relative', zIndex: 10, padding: '0 5vw', maxWidth: '1400px', margin: '0 auto', textAlign: 'center', minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <motion.h1
          className="text-gradient"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }}
          style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', fontWeight: 800, letterSpacing: '-0.06em', lineHeight: 1.05, maxWidth: '1000px', marginBottom: '1.5rem' }}
        >
          Discover Perfect Products with AI.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}
          style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: '3.5rem', lineHeight: 1.6 }}
        >
          Stop sifting through fake descriptions. Our neural engine analyzes hundreds of thousands of live Amazon reviews to recommend the exact gear you need, instantly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, ease: 'backOut' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <button className="btn-primary" onClick={handleLogin} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.2rem', padding: '16px 36px', borderRadius: '16px', fontWeight: 700, boxShadow: '0 10px 40px -10px rgba(59, 130, 246, 0.5)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <img src="https://www.google.com/favicon.ico" alt="Google" style={{ width: 24, height: 24 }} />
            Sign in with Google to Access
          </button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 1, duration: 1 }} style={{ display: 'flex', gap: '40px', marginTop: '6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', fontWeight: 500 }}><ShieldCheck size={24} color="#3b82f6" /> Secure Encrypted Auth</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', fontWeight: 500 }}><Activity size={24} color="#a855f7" /> 500k+ Authentic Reviews</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', fontWeight: 500 }}><Zap size={24} color="#10b981" /> Real-Time Apify Sync</div>
        </motion.div>
      </main>

      {/* FEATURE SECTION: scroll revealing */}
      <section id="how" style={{ padding: '120px 5vw', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-0.05em', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Smarter Commerce, Engineered.</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>We bypass algorithmic bias by directly mapping raw datasets and deploying neural analysis to find your absolute best match.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {/* Feature Card 1 */}
            <motion.div className="glass-panel" whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} style={{ padding: '48px 40px', borderRadius: '24px' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <Database size={32} color="var(--text-main)" />
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>Live Data Synchronization</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem' }}>We operate directly connected to the Apify dataset network. When you search, you are querying the live Amazon market catalog—not stale, static files.</p>
            </motion.div>

            {/* Feature Card 2 */}
            <motion.div className="glass-panel" whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} style={{ padding: '48px 40px', borderRadius: '24px' }}>
              <div style={{ background: 'rgba(168, 85, 247, 0.1)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px', border: '1px solid rgba(168, 85, 247, 0.2)' }}>
                <Brain size={32} color="#a855f7" />
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>Deep Neural Profiling</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem' }}>For every product, the engine compiles verbatim reviews and summarizes authentic sentiment, exposing hidden pros and cons before you buy.</p>
            </motion.div>

            {/* Feature Card 3 */}
            <motion.div className="glass-panel" whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} style={{ padding: '48px 40px', borderRadius: '24px' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <LinkIcon size={32} color="#10b981" />
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>Direct Procurement</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem' }}>Once our intelligence dashboard flags the optimal product, you can purchase it instantly via a securely authenticated direct Amazon URL conduit.</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* CALL TO ACTION */}
      <section style={{ padding: '120px 5vw', position: 'relative', zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="glass-panel"
          style={{ padding: '80px 40px', borderRadius: '32px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 100%)' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '99px', marginBottom: '24px', fontSize: '0.9rem', color: 'var(--text-muted)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <CheckCircle2 size={16} color="#3b82f6" /> No credit card required. Free platform.
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: '24px' }}>Start your AI journey today.</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6 }}>Join the dashboard in seconds using an active Google Account. Start querying the market with absolute precision.</p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} style={{ display: 'inline-block' }}>
            <button className="btn-primary" onClick={handleLogin} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.25rem', padding: '18px 40px', borderRadius: '99px', fontWeight: 700, background: '#ffffff', color: '#000', border: 'none', boxShadow: '0 20px 40px -10px rgba(255, 255, 255, 0.3)' }}>
              Open Dashboard <ArrowRight size={24} />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* SOCIAL FOOTER */}
      <footer style={{ position: 'relative', zIndex: 10, padding: '40px 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)', marginTop: '40px', background: 'var(--bg-surface)' }}>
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
