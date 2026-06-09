import React from 'react';

function SignIn({ 
  authEmail, 
  setAuthEmail, 
  authPassword, 
  setAuthPassword, 
  onSignIn, 
  onSignUpRedirect, 
  error, 
  loading 
}) {
  return (
    <div className="auth-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', padding: '2rem' }}>
      <div className="auth-card" style={{ display: 'flex', width: '1000px', height: '620px', borderRadius: '32px', overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: 'var(--shadow-lg)' }}>
        <div className="auth-sidebar" style={{ padding: '2.5rem', flex: 0.9 }}>
          <div className="auth-brand" style={{ fontSize: '1.4rem' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            Project Canvas
          </div>
          
          <div className="auth-sidebar-content" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1.25rem' }}>"Spark brilliant ideas, together."</h2>
            <p style={{ opacity: 0.9, fontSize: '0.95rem', lineHeight: '1.5' }}>The premier workspace for academic collaboration and high-end creative synthesis.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '2rem' }}>
              <div style={{ display: 'flex', marginLeft: '0.25rem' }}>
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #8B5CF6' }} alt="" />
                <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=60&h=60" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #8B5CF6', marginLeft: '-8px' }} alt="" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #8B5CF6', marginLeft: '-8px' }} alt="" />
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.95 }}>Join 10,000+ researchers</span>
            </div>
          </div>
          <div className="auth-dots">
            <div className="auth-dot active"></div>
            <div className="auth-dot"></div>
            <div className="auth-dot"></div>
          </div>
        </div>

        <div className="auth-form-container" style={{ padding: '3.5rem', flex: 1.1, maxWidth: '100%' }}>
          <div className="auth-header" style={{ marginBottom: '1.75rem' }}>
            <h1 style={{ fontSize: '1.85rem' }}>Welcome Back</h1>
            <p style={{ fontSize: '0.9rem' }}>Enter your credentials to access your collaborative studio.</p>
          </div>

          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={onSignIn}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="e.g. alex@stanford.edu"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="••••••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem', borderRadius: '10px' }} disabled={loading}>
              {loading ? 'Entering Workspace...' : 'Sign In'}
            </button>
          </form>

          <div className="divider">or continue with</div>

          <div className="social-buttons" style={{ marginBottom: '1.5rem' }}>
            <button className="btn-social" type="button" onClick={() => { setAuthEmail('alex@stanford.edu'); alert('Demo Account Mock Loaded! Click Sign In.'); }}>
              <span style={{ fontWeight: 'bold', color: '#ea4335' }}>G</span> Google
            </button>
            <button className="btn-social" type="button" onClick={() => { setAuthEmail('alex@stanford.edu'); alert('Demo Account Mock Loaded! Click Sign In.'); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              GitHub
            </button>
          </div>

          <div className="auth-footer">
            Don't have an account? <a href="#signup" className="form-link" onClick={onSignUpRedirect}>Create one</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
