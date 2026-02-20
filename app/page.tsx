'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  Video, 
  Sparkles, 
  Copy, 
  Check, 
  RefreshCw, 
  Zap,
  Instagram,
  Youtube,
  Smartphone,
  ChevronRight,
  Globe
} from 'lucide-react';

interface Trend {
  title: string;
  reason: string;
  niche: string;
}

export default function Home() {
  const [trends, setTrends] = useState<Trend[]>([]);
  const [isPredicting, setIsPredicting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [platform, setPlatform] = useState('Instagram Reels');
  const [niche, setNiche] = useState('Tech & AI');
  const [script, setScript] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const fetchTrends = async () => {
    setIsPredicting(true);
    setTrends([]);
    setError('');
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'predict', niche }),
      });
      const data = await response.json();
      if (response.ok) {
        setTrends(data.trends || []);
      } else {
        setError('Failed to fetch trends. Try again.');
      }
    } catch {
      setError('Connection error. Check your API key.');
    } finally {
      setIsPredicting(false);
    }
  };

  const generateScript = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedTopic) return;

    setIsGenerating(true);
    setScript('');
    setError('');
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          type: 'script', 
          topic: selectedTopic, 
          platform, 
          niche 
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setScript(data.script);
      } else {
        setError('Failed to generate script.');
      }
    } catch {
      setError('Connection error.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main>
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <span style={{ 
              background: 'rgba(142, 18, 254, 0.1)', 
              color: 'var(--primary)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              fontSize: '0.8rem', 
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Zap size={14} /> AI-POWERED TREND FORECASTING
            </span>
          </div>
          <h1>TrendScript AI</h1>
          <p className="subtitle">
            Predict viral spikes before they happen and generate high-retention video scripts in seconds.
          </p>
        </motion.div>
      </section>

      <div className="glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp color="var(--primary)" /> Emerging Trends
          </h2>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select 
              value={niche} 
              onChange={(e) => setNiche(e.target.value)}
              style={{ padding: '0.5rem', width: 'auto', fontSize: '0.9rem' }}
            >
              <option>Tech & AI</option>
              <option>Lifestyle & Fashion</option>
              <option>Business & Finance</option>
              <option>Gaming</option>
              <option>Entertainment</option>
            </select>
            <button 
              onClick={fetchTrends} 
              disabled={isPredicting}
              style={{ padding: '0.5rem 1.2rem', width: 'auto', fontSize: '0.9rem' }}
            >
              {isPredicting ? <RefreshCw className="spinner" size={16} /> : <Globe size={16} />}
              {isPredicting ? 'Forecasting...' : 'Scan Market'}
            </button>
          </div>
        </div>

        <div className="grid">
          <AnimatePresence mode="popLayout">
            {trends.length > 0 ? (
              trends.map((trend, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`trend-card ${selectedTopic === trend.title ? 'active' : ''}`}
                  onClick={() => setSelectedTopic(trend.title)}
                  style={selectedTopic === trend.title ? { borderColor: 'var(--primary)', background: 'rgba(142, 18, 254, 0.1)' } : {}}
                >
                  <span className="badge">{trend.niche}</span>
                  <h3>{trend.title}</h3>
                  <p>{trend.reason}</p>
                </motion.div>
              ))
            ) : !isPredicting && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                Click "Scan Market" to see what's trending right now.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="glass-panel" id="generator">
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Video color="var(--secondary)" /> Script Architect
        </h2>
        
        <form onSubmit={generateScript} className="input-section">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                PLATFORM
              </label>
              <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
                <option>Instagram Reels</option>
                <option>TikTok</option>
                <option>YouTube Shorts</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                NICHE
              </label>
              <input 
                type="text" 
                value={niche} 
                onChange={(e) => setNiche(e.target.value)} 
                placeholder="e.g. Finance, Cooking..."
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              TOPIC OR TREND TITLE
            </label>
            <textarea 
              value={selectedTopic} 
              onChange={(e) => setSelectedTopic(e.target.value)}
              placeholder="Select a trend above or type your own topic..."
              style={{ minHeight: '80px' }}
            />
          </div>

          <button type="submit" disabled={isGenerating || !selectedTopic}>
            {isGenerating ? (
              <>
                <RefreshCw size={20} className="spinner" />
                Scripting Magic...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Generate Viral Script
              </>
            )}
          </button>
        </form>

        <AnimatePresence>
          {script && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="script-output"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {platform === 'Instagram Reels' && <Instagram size={18} />}
                  {platform === 'TikTok' && <Smartphone size={18} />}
                  {platform === 'YouTube Shorts' && <Youtube size={18} />}
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{platform} SCRIPT</span>
                </div>
              </div>
              {script}
              
              <div className="actions">
                <button 
                  onClick={copyToClipboard}
                  className="btn-outline"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
                <button 
                  onClick={() => generateScript()} 
                  className="btn-outline"
                >
                  <RefreshCw size={18} />
                  Re-generate
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} TrendScript AI. Ride the wave.</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.5 }}>Powered by GPT-4o Mini & Market Insights.</p>
      </footer>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 2s linear infinite;
        }
      `}</style>
    </main>
  );
}

