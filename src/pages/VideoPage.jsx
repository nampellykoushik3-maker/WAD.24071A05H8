import { useParams, Link } from 'react-router-dom';
import { PlayCircle, CheckCircle, FileText, MessageCircle, ArrowLeft } from 'lucide-react';

const lessons = [
  { id: 1, title: 'Introduction to the Course', duration: '5:20', completed: true },
  { id: 2, title: 'Setting up the Environment', duration: '12:45', completed: true },
  { id: 3, title: 'Core Concepts Explained', duration: '18:30', completed: false, active: true },
  { id: 4, title: 'Building the First Component', duration: '25:15', completed: false },
  { id: 5, title: 'State Management Deep Dive', duration: '32:10', completed: false },
  { id: 6, title: 'Routing and Navigation', duration: '20:05', completed: false },
];

const VideoPage = () => {
  const { id } = useParams();

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
      <div className="container">
        <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          <ArrowLeft size={16} /> Back to Courses
        </Link>
        
        <div className="grid" style={{ gridTemplateColumns: '3fr 1fr', gap: '2rem' }}>
          {/* Main Video Section */}
          <div>
            <div style={{ 
              width: '100%', 
              aspectRatio: '16/9', 
              background: '#000', 
              borderRadius: '1rem', 
              overflow: 'hidden',
              position: 'relative',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
            }}>
              {/* Dummy Video Player */}
              <img src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80" alt="Video thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <button style={{ background: 'var(--primary)', color: 'white', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none', boxShadow: '0 0 30px rgba(79, 70, 229, 0.6)' }}>
                  <PlayCircle size={40} />
                </button>
              </div>
            </div>

            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Core Concepts Explained</h1>
            
            <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Instructor" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                <div>
                  <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>Sarah Drasner</div>
                  <div style={{ fontSize: '0.875rem' }}>Instructor</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                <FileText size={18} /> Resources
              </button>
              <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                <MessageCircle size={18} /> Discussion
              </button>
            </div>

            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
              In this lesson, we dive deep into the core concepts required to build scalable applications. 
              We'll cover the fundamental architecture, data flow patterns, and how to structure your 
              components for maximum reusability. Make sure to download the attached resources before 
              continuing to the exercise.
            </p>
          </div>

          {/* Playlist Sidebar */}
          <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content', position: 'sticky', top: '100px' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Course Content</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {lessons.map(lesson => (
                <div key={lesson.id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  padding: '1rem', 
                  borderRadius: '0.5rem', 
                  background: lesson.active ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
                  border: lesson.active ? '1px solid rgba(79, 70, 229, 0.3)' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}>
                  {lesson.completed ? (
                    <CheckCircle size={20} color="#10b981" />
                  ) : lesson.active ? (
                    <PlayCircle size={20} color="var(--primary)" />
                  ) : (
                    <PlayCircle size={20} color="var(--text-muted)" />
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.875rem', fontWeight: lesson.active ? '600' : '500', color: lesson.active ? 'var(--primary)' : 'var(--text-main)', marginBottom: '0.25rem' }}>
                      {lesson.id}. {lesson.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{lesson.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 992px) {
          .grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default VideoPage;
