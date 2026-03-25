import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/user';
import { Mail, Phone, Building2 } from 'lucide-react';
import styles from './UserTable.module.css';

interface Props {
  users: User[];
}

const UserTable: React.FC<Props> = ({ users }) => {
  const navigate = useNavigate();

  if (users.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>🔍</div>
        <h3>No users found</h3>
        <p>Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <div className={`card ${styles.tableContainer}`}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>User</th>
            <th>Contact Info</th>
            <th>Company</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr 
              key={user.id} 
              onClick={() => navigate(`/users/${user.id}`)} 
              className={styles.row}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <td>
                <div className={styles.userInfo}>
                  <div className={styles.avatar}>
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <div className={styles.name}>{user.name}</div>
                    <div className={styles.username}>@{user.username}</div>
                  </div>
                </div>
              </td>
              <td>
                <div className={styles.contactInfo}>
                  <div className={styles.contactItem}>
                    <Mail size={14} className={styles.icon} />
                    <span>{user.email}</span>
                  </div>
                  <div className={styles.contactItem}>
                    <Phone size={14} className={styles.icon} />
                    <span>{user.phone.split(' ')[0]}</span>
                  </div>
                </div>
              </td>
              <td>
                <div className={styles.companyInfo}>
                  <Building2 size={16} className={styles.icon} />
                  <div>
                    <div className={styles.companyName}>{user.company.name}</div>
                    <div className={styles.companyBs}>{user.company.bs}</div>
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
