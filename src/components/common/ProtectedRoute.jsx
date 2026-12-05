import { Navigate, Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && user.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', minHeight: '60vh' }}>
        <h2 style={{ color: 'var(--error-color)', marginBottom: '1rem' }}>403 - Unauthorized</h2>
        <p style={{ color: 'var(--muted-text-color)', marginBottom: '2rem' }}>
          You do not have administrator permissions to view this page.
        </p>
        <Link 
          to="/" 
          style={{ 
            backgroundColor: 'var(--primary-color)', 
            color: 'white', 
            padding: '0.5rem 1rem', 
            borderRadius: 'var(--border-radius)',
            textDecoration: 'none' 
          }}
        >
          Return to Home
        </Link>
      </div>
    );
  }

  return children;
}