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
  },
  {
    id: 4,
    title: 'Python for Data Science',
    description: 'A comprehensive guide to using Python for data analysis, visualization, and machine learning.',
    price: 79.99,
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
    level: 'Intermediate',
    duration: '20 hours',
    instructor: 'Jose Portilla'
  },
  {
    id: 5,
    title: 'Mastering Tailwind CSS',
    description: 'Learn how to build modern, responsive interfaces quickly with utility-first CSS.',
    price: 49.99,
    thumbnail: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80',
    level: 'Beginner',
    duration: '5 hours',
    instructor: 'Adam Wathan'
  },
  {
    id: 6,
    title: 'Node.js Backend Architecture',
    description: 'Design and build scalable APIs and microservices using Node.js and Express.',
    price: 119.99,
    thumbnail: 'https://images.unsplash.com/photo-1627398240210-eb55b11152a5?w=800&q=80',
    level: 'Advanced',
    duration: '18 hours',
    instructor: 'Maximilian Schwarzmüller'
  }
];

const Courses = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '4rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ marginBottom: '1rem' }}>Explore Our <span className="text-gradient">Courses</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Discover hundreds of courses taught by industry experts to help you advance your career.
          </p>
        </div>
        
        <div className="grid grid-cols-3 gap-8">
          {dummyCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
