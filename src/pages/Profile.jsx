import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { mockOrders } from '../data/orders';
import ConfirmDialog from '../components/common/ConfirmDialog';
import styles from './Profile.module.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Local state for mock updates
  const [profileData, setProfileData] = useState({ name: user.name, phone: '0791234567' });
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [updateMsg, setUpdateMsg] = useState('');

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setUpdateMsg('Profile updated locally (Mock)');
    setTimeout(() => setUpdateMsg(''), 3000);
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      setUpdateMsg('New passwords do not match!');
    } else {
      setUpdateMsg('Password updated locally (Mock)');
      setPasswords({ current: '', new: '', confirm: '' });
    }
    setTimeout(() => setUpdateMsg(''), 3000);
  };

  const executeLogout = () => {
    logout();
    navigate('/login');
  };

  const getStatusClass = (status) => {
    if (status === 'Delivered') return styles.statusSuccess;
    if (status === 'Cancelled') return styles.statusError;
    return styles.statusPending;
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1>My Account</h1>
        <button onClick={() => setShowLogoutConfirm(true)} className={styles.logoutBtn}>
          Log Out
        </button>
      </header>

      <div className={styles.grid}>
        <div className={styles.formsColumn}>
          {updateMsg && <div className={styles.alert}>{updateMsg}</div>}
          
          <section className={styles.card}>
            <h2>Personal Information</h2>
            <form onSubmit={handleProfileUpdate} className={styles.form}>
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={profileData.name} 
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Phone Number</label>
                <input 
                  type="tel" 
                  value={profileData.phone} 
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  className={styles.input}
                />
              </div>
              <button type="submit" className={styles.saveBtn}>Save Changes</button>
            </form>
          </section>

          <section className={styles.card}>
            <h2>Change Password</h2>
            <form onSubmit={handlePasswordUpdate} className={styles.form}>
              <div className={styles.formGroup}>
                <label>Current Password</label>
                <input 
                  type="password" 
                  value={passwords.current}
                  onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                  className={styles.input} required
                />
              </div>
              <div className={styles.formGroup}>
                <label>New Password</label>
                <input 
                  type="password" 
                  value={passwords.new}
                  onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                  className={styles.input} required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Confirm New Password</label>
                <input 
                  type="password" 
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                  className={styles.input} required
                />
              </div>
              <button type="submit" className={styles.saveBtn}>Update Password</button>
            </form>
          </section>
        </div>

        <section className={styles.card}>
          <h2>Order History</h2>
          <div className={styles.orderList}>
            {mockOrders.map(order => (
              <div key={order.id} className={styles.orderItem}>
                <div className={styles.orderHeader}>
                  <span className={styles.orderId}>{order.id}</span>
                  <span className={`${styles.orderStatus} ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <div className={styles.orderDetails}>
                  <span>Date: {order.date}</span>
                  <span>Items: {order.items}</span>
                  <span className={styles.orderTotal}>Total: ${order.total.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ConfirmDialog 
        isOpen={showLogoutConfirm}
        title="Confirm Logout"
        message="Are you sure you want to log out of your account?"
        onConfirm={executeLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </main>
  );
}