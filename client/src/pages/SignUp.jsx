import React from 'react';

function SignUp({ 
  signUpName, 
  setSignUpName, 
  signUpEmail, 
  setSignUpEmail, 
  signUpUni, 
  setSignUpUni, 
  signUpPassword, 
  setSignUpPassword, 
  onSignUp, 
  onSignInRedirect, 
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
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1.25rem' }}>"Collaboration is the spark that turns individual ideas into academic breakthroughs."</h2>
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
            <div className="auth-dot"></div>
            <div className="auth-dot active"></div>
            <div className="auth-dot"></div>
          </div>
        </div>

        <div className="auth-form-container" style={{ padding: '3.5rem', flex: 1.1, maxWidth: '100%', overflowY: 'auto' }}>
          <div className="auth-header" style={{ marginBottom: '1.75rem' }}>
            <h1 style={{ fontSize: '1.85rem' }}>Create your Account</h1>
            <p style={{ fontSize: '0.9rem' }}>Start collaborating with peers and organizing your research today.</p>
          </div>

          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={onSignUp}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                style={{ paddingLeft: '1rem' }} 
                placeholder="e.g. Alex Johnson"
                value={signUpName}
                onChange={(e) => setSignUpName(e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Campus Email</label>
              <input 
                type="email" 
                className="form-input" 
                style={{ paddingLeft: '1rem' }} 
                placeholder="e.g. alex@stanford.edu"
                value={signUpEmail}
                onChange={(e) => setSignUpEmail(e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">University / Institution</label>
              <input 
                type="text" 
                className="form-input" 
                style={{ paddingLeft: '1rem' }} 
                placeholder="e.g. Stanford University"
                value={signUpUni}
                onChange={(e) => setSignUpUni(e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-input" 
                style={{ paddingLeft: '1rem' }} 
                placeholder="At least 8 characters"
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '1rem', borderRadius: '10px' }} disabled={loading}>
              {loading ? 'Initializing Profile...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer" style={{ marginTop: '1.5rem' }}>
            Already have an account? <a href="#signin" className="form-link" onClick={onSignInRedirect}>Sign In</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
