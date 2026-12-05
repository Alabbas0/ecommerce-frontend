import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import styles from './Products.module.css';

export default function Products() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');

  // Dynamically generate category list from the mock data
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Apply filters and sorting
  const filteredProducts = products
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      return a.name.localeCompare(b.name); // name-asc default
    });

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortBy('name-asc');
  };

  return (
    <main className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.filterGroup}>
          <label htmlFor="search">Search Products</label>
          <input
            id="search"
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className={styles.input}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="sort">Sort By</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={styles.input}
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
          </select>
        </div>

        <button onClick={clearFilters} className={styles.clearBtn}>
          Clear All Filters
        </button>
      </aside>

      <section className={styles.mainContent}>
        <header className={styles.resultsHeader}>
          <h2>All Products</h2>
          <span className={styles.resultCount}>
            Showing {filteredProducts.length} result{filteredProducts.length !== 1 && 's'}
          </span>
        </header>

        {filteredProducts.length > 0 ? (
          <div className={styles.grid}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters.</p>
          </div>
        )}
      </section>
    </main>
  );
}