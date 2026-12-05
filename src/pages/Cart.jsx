import { useState } from 'react';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext';
import ConfirmDialog from '../components/common/ConfirmDialog';
import styles from './Cart.module.css';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const [itemToDelete, setItemToDelete] = useState(null);

  const handleQuantityChange = (id, newQuantity, stockQuantity) => {
    if (newQuantity >= 1 && newQuantity <= stockQuantity) {
      updateQuantity(id, newQuantity);
    }
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      removeFromCart(itemToDelete);
      setItemToDelete(null);
    }
  };

  if (cart.length === 0) {
    return (
      <main className={styles.emptyState}>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any products yet.</p>
        <Link to="/products" className={styles.continueBtn}>Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <h1 className={styles.pageTitle}>Shopping Cart</h1>
      
      <div className={styles.layout}>
        <section className={styles.cartItems}>
          {cart.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <Link to={`/products/${item.id}`} className={styles.imageWrapper}>
                <img src={item.image} alt={item.name} className={styles.image} />
              </Link>
              
              <div className={styles.itemInfo}>
                <Link to={`/products/${item.id}`} className={styles.name}>{item.name}</Link>
                <p className={styles.price}>${item.price.toFixed(2)}</p>
                
                <div className={styles.itemActions}>
                  <div className={styles.quantityControls}>
                    <button 
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1, item.stockQuantity)}
                      disabled={item.quantity <= 1}
                    >-</button>
                    <span className={styles.quantity}>{item.quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1, item.stockQuantity)}
                      disabled={item.quantity >= item.stockQuantity}
                    >+</button>
                  </div>
                  
                  <button 
                    onClick={() => setItemToDelete(item.id)} 
                    className={styles.removeBtn}
                  >
                    Remove
                  </button>
                </div>
              </div>
              
              <div className={styles.itemSubtotal}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </section>

        <aside className={styles.summary}>
          <h2>Order Summary</h2>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <hr className={styles.divider} />
          <div className={`${styles.summaryRow} ${styles.totalRow}`}>
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className={styles.checkoutBtn}>
            Proceed to Checkout
          </Link>
        </aside>
      </div>

      <ConfirmDialog 
        isOpen={itemToDelete !== null}
        title="Remove Item"
        message="Are you sure you want to remove this item from your cart?"
        onConfirm={confirmDelete}
        onCancel={() => setItemToDelete(null)}
      />
    </main>
  );
}