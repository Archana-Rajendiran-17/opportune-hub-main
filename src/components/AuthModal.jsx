import React, { useState } from 'react';
import { User, Mail, Lock, Sparkles, CheckCircle2, Eye, EyeOff, Briefcase, ShieldCheck } from 'lucide-react';

export default function AuthModal({ onClose, onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const submitAuth = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    if (isSignUp && password.length < 6) {
      setError('Create a password with at least 6 characters.');
      return;
    }
    onLoginSuccess({
      name: name.trim() || email.split('@')[0].replace(/[._-]/g, ' '),
      email: email.trim()
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth: '820px', padding: 0, overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>✕</button>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 0.8fr) minmax(320px, 1.2fr)', minHeight: '520px' }}>
          <div style={{ background: 'linear-gradient(145deg, #0f172a, #1d4ed8)', color: 'white', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(255,255,255,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <Sparkles size={24} />
              </div>
              <h2 style={{ color: 'white', fontSize: '1.65rem', marginBottom: '0.6rem' }}>Build your career with clarity.</h2>
              <p style={{ color: '#cbd5e1', lineHeight: 1.7, fontSize: '0.9rem' }}>
                Discover internship opportunities, improve your resume, and prepare with an AI career coach.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                [Briefcase, 'Explore live openings'],
                [CheckCircle2, 'Save and track applications'],
                [ShieldCheck, 'Get ATS-focused resume feedback']
              ].map(([Icon, text]) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#e2e8f0', fontSize: '0.85rem' }}>
                  <Icon size={17} color="#93c5fd" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 style={{ fontSize: '1.55rem', marginBottom: '0.35rem' }}>{isSignUp ? 'Create your account' : 'Welcome back'}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.35rem' }}>
              {isSignUp ? 'Join Opportune Hub and start building your career.' : 'Sign in to continue to your career dashboard.'}
            </p>

            <form onSubmit={submitAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {isSignUp && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.4rem' }}>Full name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={17} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input type="text" className="input-field" style={{ paddingLeft: '2.5rem' }} placeholder="Your full name" required value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.4rem' }}>Email address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={17} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input type="email" className="input-field" style={{ paddingLeft: '2.5rem' }} placeholder="you@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>Password</label>
                  {!isSignUp && <button type="button" style={{ border: 0, background: 'transparent', color: 'var(--brand-primary)', fontSize: '0.78rem', cursor: 'pointer' }}>Forgot password?</button>}
                </div>
                <div style={{ position: 'relative' }}>
                  <Lock size={17} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input type={showPassword ? 'text' : 'password'} className="input-field" style={{ paddingLeft: '2.5rem', paddingRight: '2.75rem' }} placeholder={isSignUp ? 'Minimum 6 characters' : 'Enter your password'} required value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', border: 0, background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}>
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {error && <div style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: '8px', padding: '0.65rem 0.75rem', fontSize: '0.82rem' }}>{error}</div>}

              <button type="submit" className="btn-post-job" style={{ justifyContent: 'center', width: '100%', marginTop: '0.25rem' }}>
                {isSignUp ? 'Create account' : 'Sign in'}
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {isSignUp ? 'Already have an account?' : 'New to Opportune Hub?'}{' '}
              <button onClick={() => { setIsSignUp(!isSignUp); setError(''); }} style={{ background: 'none', border: 'none', color: 'var(--brand-primary)', fontWeight: 800, cursor: 'pointer' }}>
                {isSignUp ? 'Sign in' : 'Create account'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
