import { Link } from 'react-router';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import styles from './Home.module.css';

export default function Home() {
  // Grab a few products for the featured section
  const featuredProducts = products.slice(0, 4);
  const categories = ['Laptops', 'Audio', 'Components', 'Accessories'];

  return (
    <main>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Next-Gen Tech, Delivered.</h1>
          <p>Discover the latest laptops, gaming components, and premium audio gear.</p>
          <Link to="/products" className={styles.ctaBtn}>Shop Now</Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
        <div className={styles.categoryGrid}>
          {categories.map(cat => (
            <Link key={cat} to="/products" className={styles.categoryCard}>
              <h3>{cat}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured Products</h2>
        <div className={styles.productGrid}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className={styles.promoBanner}>
        <h2>Upgrade Your Setup Today</h2>
        <p>Get free shipping on all orders over $500.</p>
      </section>
    </main>
  );
}