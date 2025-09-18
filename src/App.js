// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import CaptionGenerator from './components/CaptionGenerator';
import './components/CaptionGenerator.css';

function Toast({ message, onClose, duration = 2000 }) {
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(onClose, duration);
    return () => clearTimeout(id);
  }, [message, onClose, duration]);

  if (!message) return null;
  return (
    <div
      className="toast"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {message}
    </div>
  );
}

export default function App() {
  const [captions, setCaptions] = useState([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const generateCaptions = async ({ businessType, marketingGoal }) => {
    setError('');
    setPending(true);
    try {
      const res = await axios.post('/generate', {
        business: businessType,
        goal: marketingGoal,
      });
      const list =
        typeof res.data?.captions === 'string'
          ? res.data.captions.split('\n').filter(Boolean)
          : Array.isArray(res.data?.captions)
          ? res.data.captions
          : [];
      setCaptions(list);
      setToast('Captions generated');
    } catch (e) {
      setError(
        e?.response?.data?.error || 'Failed to generate captions. Please try again.'
      );
    } finally {
      setPending(false);
    }
  };

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast('Copied to clipboard');
    } catch {
      setError('Copy failed');
    }
  };

  return (
    <div className="page">
       <Header />

      {/* Error announcer (assertive for important failures) */}
      {error && (
        <div className="alert" role="alert" aria-live="assertive">
          {error}
        </div>
      )}

      <CaptionGenerator onGenerate={generateCaptions} pending={pending} />

      {captions.length > 0 && (
        <section className="mk-results" style={{ marginTop: 24 }}>
          <h2>Your AI-Generated Captions</h2>
          <div className="cards">
            {captions.map((c, i) => (
              <div className="card" key={i}>
                <p>✨ {c}</p>
                <button className="copy" onClick={() => copy(c)}>
                  Copy
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}
