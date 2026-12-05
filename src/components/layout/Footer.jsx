import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--surface-color)',
      padding: '2rem',
      marginTop: '4rem',
      borderTop: '1px solid #eee',
      textAlign: 'center',
      color: 'var(--muted-text-color)'
    }}>
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
      </div>
      <p>&copy; {new Date().getFullYear()} BAT Techno Store. All rights reserved.</p>
      <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
        Trainee Project - Amman, Jordan
      </p>
    </footer>
  );
}