import { useState } from 'react';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext';
import styles from './Checkout.module.css';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cash'
  });
  
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, submitting, success
  const [orderNumber, setOrderNumber] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setStatus('submitting');
      
      // Simulate API call delay
      setTimeout(() => {
        const generatedOrderNum = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
        setOrderNumber(generatedOrderNum);
        setStatus('success');
        clearCart();
      }, 1500);
    }
  };

  // Success State View
  if (status === 'success') {
    return (
      <main className={styles.successContainer}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>✓</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you for your purchase.</p>
          <div className={styles.orderDetail}>
            <span>Order Number:</span>
            <strong>{orderNumber}</strong>
          </div>
          <Link to="/" className={styles.homeBtn}>Return to Home</Link>
        </div>
      </main>
    );
  }

  // Redirect if cart is empty and not on success page
  if (cart.length === 0 && status !== 'success') {
    return (
      <main className={styles.emptyContainer}>
        <h2>Checkout Unavailable</h2>
        <p>Your cart is empty.</p>
        <Link to="/products" className={styles.homeBtn}>Browse Products</Link>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <h1 className={styles.pageTitle}>Checkout</h1>
      
      <div className={styles.layout}>
        <form onSubmit={handleSubmit} className={styles.checkoutForm}>
          <section className={styles.formSection}>
            <h2>Shipping Information</h2>
            
            <div className={styles.formGroup}>
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                className={errors.fullName ? styles.inputError : styles.input}
              />
              {errors.fullName && <span className={styles.errorText}>{errors.fullName}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? styles.inputError : styles.input}
              />
              {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="address">Street Address</label>
              <input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? styles.inputError : styles.input}
              />
              {errors.address && <span className={styles.errorText}>{errors.address}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
                className={errors.city ? styles.inputError : styles.input}
              />
              {errors.city && <span className={styles.errorText}>{errors.city}</span>}
            </div>
          </section>

          <section className={styles.formSection}>
            <h2>Payment Method</h2>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={formData.paymentMethod === 'cash'}
                  onChange={handleChange}
                />
                Cash on Delivery
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === 'card'}
                  onChange={handleChange}
                />
                Credit Card (Simulated)
              </label>
            </div>
          </section>

          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Processing...' : 'Confirm Order'}
          </button>
        </form>

        <aside className={styles.summary}>
          <h2>Order Summary</h2>
          <div className={styles.summaryItems}>
            {cart.map(item => (
              <div key={item.id} className={styles.summaryItem}>
                <span className={styles.itemQty}>{item.quantity}x</span>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <hr className={styles.divider} />
          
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
        </aside>
      </div>
    </main>
  );
}