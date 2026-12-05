import { Link } from 'react-router';

export default function NotFound() {
  return (
    <main style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '60vh',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '4rem', color: 'var(--primary-color)', margin: '0' }}>404</h1>
      <h2 style={{ marginBottom: '1rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--muted-text-color)', marginBottom: '2rem' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link 
        to="/" 
        style={{ 
          backgroundColor: 'var(--primary-color)', 
          color: 'white', 
          padding: '0.75rem 1.5rem', 
          borderRadius: 'var(--border-radius)',
          fontWeight: 'bold'
        }}
      >
        Return to Homepage
      </Link>
    </main>
  );
}