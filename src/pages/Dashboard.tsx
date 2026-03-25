import React, { useState, useEffect } from 'react';
import type { User } from '../types/user';
import UserTable from '../components/UserTable';
import { Search, ArrowUpDown } from 'lucide-react';
import styles from './Dashboard.module.css';

const Dashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'name' | 'company'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    
    if (sortField === 'company') {
      valA = a.company.name;
      valB = b.company.name;
    }

    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <div className={`animate-fade-in ${styles.dashboard}`}>
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.title}>All Users</h2>
          <p className={styles.subtitle}>Directory of all team members and clients.</p>
        </div>
        <div className={styles.controls}>
          <div className={styles.searchBox}>
            <Search className={styles.searchIcon} size={18} />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.sortBox}>
            <ArrowUpDown className={styles.sortIcon} size={18} />
            <select 
              value={`${sortField}-${sortOrder}`} 
              onChange={e => {
                const [f, o] = e.target.value.split('-');
                setSortField(f as 'name' | 'company');
                setSortOrder(o as 'asc' | 'desc');
              }}
              className={styles.sortSelect}
            >
              <option value="name-asc">Sort: Name (A-Z)</option>
              <option value="name-desc">Sort: Name (Z-A)</option>
              <option value="company-asc">Sort: Company (A-Z)</option>
              <option value="company-desc">Sort: Company (Z-A)</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className={styles.loaderContainer}>
          <div className={styles.spinner}></div>
          <p>Loading users...</p>
        </div>
      ) : (
        <UserTable users={sortedUsers} />
      )}
    </div>
  );
};

export default Dashboard;
