import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/products/ProductCard';
import styles from './ProductDetails.module.css';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  // Find the product matching the URL parameter
  const product = products.find(p => p.id === parseInt(id));
  
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h2>Product Not Found</h2>
        <Link to="/products" className={styles.backLink}>Back to Products</Link>
      </div>
    );
  }

  const isOutOfStock = product.stockQuantity === 0;

  // Find up to 4 similar products in the same category
  const similarProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1 && value <= product.stockQuantity) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product, quantity);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000); // Hide toast after 3 seconds
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.detailsGrid}>
        <div className={styles.imageWrapper}>
          <img src={product.image} alt={product.name} className={styles.image} />
        </div>

        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.stockStatus}>
            {isOutOfStock ? (
              <span className={styles.outOfStock}>Out of Stock</span>
            ) : (
              <span className={styles.inStock}>
                {product.stockQuantity < 5 
                  ? `Only ${product.stockQuantity} left in stock!` 
                  : 'In Stock'}
              </span>
            )}
          </div>

          <div className={styles.actions}>
            <div className={styles.quantityWrapper}>
              <label htmlFor="quantity">Quantity:</label>
              <input
                id="quantity"
                type="number"
                min="1"
                max={product.stockQuantity}
                value={quantity}
                onChange={handleQuantityChange}
                disabled={isOutOfStock}
                className={styles.quantityInput}
              />
            </div>

            <button 
              className={styles.addToCartBtn} 
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
            </button>
          </div>

          {showSuccess && (
            <div className={styles.successToast}>
              Added to cart successfully!
            </div>
          )}
        </div>
      </div>

      {similarProducts.length > 0 && (
        <section className={styles.similarSection}>
          <h2>Similar Products</h2>
          <div className={styles.similarGrid}>
            {similarProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}