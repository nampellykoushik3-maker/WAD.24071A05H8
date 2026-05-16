const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid var(--glass-border)',
      padding: '3rem 0',
      marginTop: 'auto',
      background: 'rgba(15, 23, 42, 0.4)'
    }}>
      <div className="container grid grid-cols-3 gap-8">
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem' }}>
            <span className="text-gradient">EduSpace</span>
          </h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            Empowering learners worldwide with premium educational content and interactive experiences.
          </p>
        </div>
        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-muted)' }}>
            <li><a href="/" style={{ transition: 'color 0.2s' }}>Home</a></li>
            <li><a href="/courses" style={{ transition: 'color 0.2s' }}>All Courses</a></li>
            <li><a href="/contact" style={{ transition: 'color 0.2s' }}>Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Legal</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-muted)' }}>
            <li><a href="#" style={{ transition: 'color 0.2s' }}>Privacy Policy</a></li>
            <li><a href="#" style={{ transition: 'color 0.2s' }}>Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '3rem', fontSize: '1rem' }}>
        <p>copyright@24071A05H8</p>
      </div>
    </footer>
  );
};

export default Footer;
