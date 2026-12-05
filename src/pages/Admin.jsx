import { useState } from 'react';
import { products as initialProducts } from '../data/products';
import { mockOrders } from '../data/orders';
import ConfirmDialog from '../components/common/ConfirmDialog';
import styles from './Admin.module.css';

export default function Admin() {
  const [localProducts, setLocalProducts] = useState(initialProducts);
  const [productToDisable, setProductToDisable] = useState(null);
  
  // Calculate mock statistics
  const totalSales = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = mockOrders.length;
  const activeProducts = localProducts.filter(p => p.isActive).length;

  const confirmDisable = () => {
    if (productToDisable) {
      setLocalProducts(prev => 
        prev.map(p => p.id === productToDisable ? { ...p, isActive: false } : p)
      );
      setProductToDisable(null);
    }
  };

  const handleMockAdd = () => {
    alert("This would open an 'Add Product' modal in the full implementation.");
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1>Admin Dashboard</h1>
        <button onClick={handleMockAdd} className={styles.addBtn}>+ Add New Product</button>
      </header>

      <section className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total Revenue</h3>
          <p className={styles.statValue}>${totalSales.toFixed(2)}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Total Orders</h3>
          <p className={styles.statValue}>{totalOrders}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Active Products</h3>
          <p className={styles.statValue}>{activeProducts}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Registered Users</h3>
          <p className={styles.statValue}>2 (Mocked)</p>
        </div>
      </section>

      <section className={styles.managementSection}>
        <h2>Product Inventory</h2>
        
        <div className={styles.tableResponsive}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {localProducts.map(product => (
                <tr key={product.id} className={!product.isActive ? styles.disabledRow : ''}>
                  <td>#{product.id}</td>
                  <td className={styles.productName}>{product.name}</td>
                  <td>{product.category}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>
                    <span className={product.stockQuantity === 0 ? styles.outOfStock : ''}>
                      {product.stockQuantity}
                    </span>
                  </td>
                  <td>
                    <span className={product.isActive ? styles.badgeActive : styles.badgeDisabled}>
                      {product.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionButtons}>
                      <button className={styles.editBtn}>Edit</button>
                      <button 
                        className={styles.disableBtn}
                        onClick={() => setProductToDisable(product.id)}
                        disabled={!product.isActive}
                      >
                        Disable
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ConfirmDialog 
        isOpen={productToDisable !== null}
        title="Disable Product"
        message="Are you sure you want to disable this product? It will no longer appear in the customer storefront."
        onConfirm={confirmDisable}
        onCancel={() => setProductToDisable(null)}
      />
    </main>
  );
}