import { useState } from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="animate-fade-in" style={{ minHeight: 'calc(100vh - 150px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '3rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            {isLogin ? 'Enter your details to access your courses.' : 'Sign up to start your learning journey.'}
          </p>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div className="input-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" className="input-field" placeholder="John Doe" />
            </div>
          )}
          
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input type="email" id="email" className="input-field" style={{ paddingLeft: '2.5rem' }} placeholder="you@example.com" />
            </div>
          </div>
          
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input type="password" id="password" className="input-field" style={{ paddingLeft: '2.5rem' }} placeholder="••••••••" />
            </div>
          </div>

          {isLogin && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
              <a href="#" style={{ fontSize: '0.875rem', color: 'var(--primary)' }}>Forgot Password?</a>
            </div>
          )}

          <button className="btn btn-primary" style={{ width: '100%', padding: '0.875rem', marginTop: !isLogin ? '1.5rem' : '0' }}>
            {isLogin ? 'Sign In' : 'Sign Up'} <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ margin: '2rem 0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>or continue with</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
        </div>

        <button className="btn btn-outline" style={{ width: '100%', padding: '0.875rem' }}>
          GitHub
        </button>

        <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setIsLogin(!isLogin)} style={{ color: 'var(--primary)', background: 'transparent', fontWeight: '500' }}>
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
