import { Link } from 'react-router';
import { useCart } from '../../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const isOutOfStock = product.stockQuantity === 0;

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product, 1);
    }
  };

  return (
    <div className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.imageLink}>
        <img src={product.image} alt={product.name} className={styles.image} />
      </Link>
      
      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        
        <Link to={`/products/${product.id}`}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        
        <div className={styles.stockStatus}>
          {isOutOfStock ? (
            <span className={styles.outOfStock}>Out of Stock</span>
          ) : (
            <span className={styles.inStock}>
              {product.stockQuantity < 5 ? `Only ${product.stockQuantity} left!` : 'In Stock'}
            </span>
          )}
        </div>

        <button 
          className={styles.addToCartBtn} 
          onClick={handleAddToCart}
          disabled={isOutOfStock}
        >
          {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}