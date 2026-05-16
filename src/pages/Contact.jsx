import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '4rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ marginBottom: '1rem' }}>Get in <span className="text-gradient">Touch</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Have a question or need support? Our team is here to help you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Contact Information */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(79, 70, 229, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <Mail size={24} />
              </div>
              <div>
                <h3 style={{ marginBottom: '0.5rem' }}>Email Us</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Our friendly team is here to help.</p>
                <a href="mailto:hello@eduspace.com" style={{ color: 'var(--primary)', fontWeight: '500' }}>hello@eduspace.com</a>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(236, 72, 153, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)' }}>
                <MapPin size={24} />
              </div>
              <div>
                <h3 style={{ marginBottom: '0.5rem' }}>Visit Us</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Come say hello at our office HQ.</p>
                <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>100 Innovation Drive<br/>Tech City, TC 90210</span>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                <Phone size={24} />
              </div>
              <div>
                <h3 style={{ marginBottom: '0.5rem' }}>Call Us</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Mon-Fri from 8am to 5pm.</p>
                <a href="tel:+15550000000" style={{ color: '#10b981', fontWeight: '500' }}>+1 (555) 000-0000</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-panel" style={{ padding: '3rem 2rem' }}>
            <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Send us a message</h3>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="input-group">
                  <label htmlFor="firstName">First Name</label>
                  <input type="text" id="firstName" className="input-field" placeholder="Jane" />
                </div>
                <div className="input-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" className="input-field" placeholder="Doe" />
                </div>
              </div>
              
              <div className="input-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" className="input-field" placeholder="jane@example.com" />
              </div>
              
              <div className="input-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" className="input-field" rows="5" placeholder="How can we help you?" style={{ resize: 'vertical' }}></textarea>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
