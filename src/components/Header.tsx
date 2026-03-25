import React from 'react';
import { Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <Link to="/users" className={styles.container}>
        <div className={styles.iconWrapper}>
          <Users className={styles.icon} size={24} />
        </div>
        <h1 className={styles.title}>Directory Dashboard</h1>
      </Link>
    </header>
  );
};

export default Header;
