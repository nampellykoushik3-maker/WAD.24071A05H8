import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Target, Zap } from 'lucide-react';
import CourseCard from '../components/CourseCard';

const dummyCourses = [
  {
    id: 1,
    title: 'Advanced React Patterns',
    description: 'Master React by building scalable and maintainable applications with modern patterns.',
    price: 89.99,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    level: 'Advanced',
    duration: '12 hours',
    instructor: 'Sarah Drasner'
  },
  {
    id: 2,
    title: 'UI/UX Masterclass',
    description: 'Learn the principles of beautiful and functional design from industry experts.',
    price: 69.99,
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    level: 'Beginner',
    duration: '8 hours',
    instructor: 'Gary Simon'
  },
  {
    id: 3,
    title: 'Fullstack Next.js',
    description: 'Build production-ready fullstack applications using the latest Next.js features.',
    price: 99.99,
    thumbnail: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80',
    level: 'Intermediate',
    duration: '15 hours',
    instructor: 'Lee Robinson'
  }
];

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ padding: '6rem 0', textAlign: 'center', position: 'relative' }}>
        <div className="container">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(79, 70, 229, 0.1)', borderRadius: '2rem', color: 'var(--primary)', marginBottom: '2rem', border: '1px solid rgba(79, 70, 229, 0.2)' }}>
            <Sparkles size={16} />
            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>The future of learning is here</span>
          </div>
          
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', maxWidth: '800px', margin: '0 auto 1.5rem auto' }}>
            Unlock Your Potential with <span className="text-gradient">EduSpace</span>
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            Elevate your skills with world-class courses designed to help you achieve your personal and professional goals.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/courses" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Explore Courses <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Join for Free
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 0', background: 'rgba(15, 23, 42, 0.3)' }}>
        <div className="container grid grid-cols-3 gap-8">
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(79, 70, 229, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', color: 'var(--primary)' }}>
              <Zap size={30} />
            </div>
            <h3 style={{ marginBottom: '1rem' }}>Fast Learning</h3>
            <p style={{ color: 'var(--text-muted)' }}>Accelerated curriculums designed to get you up to speed quickly.</p>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(236, 72, 153, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', color: 'var(--secondary)' }}>
              <Target size={30} />
            </div>
            <h3 style={{ marginBottom: '1rem' }}>Expert Instructors</h3>
            <p style={{ color: 'var(--text-muted)' }}>Learn from industry professionals with real-world experience.</p>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', color: '#10b981' }}>
              <Sparkles size={30} />
            </div>
            <h3 style={{ marginBottom: '1rem' }}>Premium Content</h3>
            <p style={{ color: 'var(--text-muted)' }}>High-quality videos, interactive exercises, and valuable resources.</p>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
            <div>
              <h2 style={{ marginBottom: '0.5rem' }}>Featured Courses</h2>
              <p style={{ color: 'var(--text-muted)' }}>Hand-picked courses to kickstart your journey.</p>
            </div>
            <Link to="/courses" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500' }}>
              View All <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-3 gap-8">
            {dummyCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
