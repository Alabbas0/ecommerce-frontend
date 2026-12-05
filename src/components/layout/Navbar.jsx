// src/components/layout/Navbar.jsx
import { Link } from 'react-router';
import { useCart } from '../../context/CartContext'; // Import the custom hook
import styles from './Navbar.module.css';

export default function Navbar() {
  const { itemCount } = useCart(); // Destructure itemCount from Context

  return (
    <header className={styles.header}>
      <div className={styles.navContainer}>
        <Link to="/" className={styles.logo}>
          BAT Techno Store
        </Link>
        
        <nav className={styles.navLinks}>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
        </nav>

        <div className={styles.navActions}>
          <Link to="/cart" className={styles.cartLink}>
            {/* The count will now dynamically react to cart additions */}
            Cart {itemCount > 0 && <span className={styles.cartCount}>({itemCount})</span>}
          </Link>
          <Link to="/login" className={styles.loginBtn}>Login</Link>
        </div>
      </div>
    </header>
  );
}