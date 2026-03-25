import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { User } from '../types/user';
import { ArrowLeft, Mail, Phone, Globe, MapPin, Building2, Briefcase } from 'lucide-react';
import styles from './UserDetail.module.css';

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('User not found');
        return res.json();
      })
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className={styles.centerContainer}>
        <div className={styles.spinner}></div>
        <p>Loading user details...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className={styles.centerContainer}>
        <div className={styles.errorIcon}>⚠️</div>
        <h2>{error || 'User not found'}</h2>
        <button className={styles.backButton} onClick={() => navigate('/users')}>
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <button className={styles.backLink} onClick={() => navigate('/users')}>
        <ArrowLeft size={18} />
        Back to Directory
      </button>

      <div className={styles.headerCard}>
        <div className={styles.avatarLarge}>
          {user.name.charAt(0)}
        </div>
        <div className={styles.headerInfo}>
          <h1 className={styles.name}>{user.name}</h1>
          <p className={styles.username}>@{user.username}</p>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={`card ${styles.infoCard}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon}><Mail size={20} /></div>
            <h2>Contact Information</h2>
          </div>
          <div className={styles.cardContent}>
            <div className={styles.infoRow}>
              <Mail className={styles.infoIcon} size={16} />
              <div>
                <div className={styles.label}>Email Address</div>
                <a href={`mailto:${user.email}`} className={styles.valueLink}>{user.email}</a>
              </div>
            </div>
            <div className={styles.infoRow}>
              <Phone className={styles.infoIcon} size={16} />
              <div>
                <div className={styles.label}>Phone Number</div>
                <a href={`tel:${user.phone.split(' ')[0]}`} className={styles.valueLink}>{user.phone.split(' ')[0]}</a>
              </div>
            </div>
            <div className={styles.infoRow}>
              <Globe className={styles.infoIcon} size={16} />
              <div>
                <div className={styles.label}>Website</div>
                <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer" className={styles.valueLink}>{user.website}</a>
              </div>
            </div>
            <div className={styles.infoRow}>
              <MapPin className={styles.infoIcon} size={16} />
              <div>
                <div className={styles.label}>Address</div>
                <div className={styles.value}>
                  {user.address.street}, {user.address.suite}<br />
                  {user.address.city}, {user.address.zipcode}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`card ${styles.infoCard}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon}><Building2 size={20} /></div>
            <h2>Company Details</h2>
          </div>
          <div className={styles.cardContent}>
            <div className={styles.infoRow}>
              <Briefcase className={styles.infoIcon} size={16} />
              <div>
                <div className={styles.label}>Company Name</div>
                <div className={styles.valueBold}>{user.company.name}</div>
              </div>
            </div>
            <div className={styles.infoRow}>
              <div className={styles.infoIconWrapper}>
                <span className={styles.bullet}>•</span>
              </div>
              <div>
                <div className={styles.label}>Catch Phrase</div>
                <div className={styles.valueItalic}>"{user.company.catchPhrase}"</div>
              </div>
            </div>
            <div className={styles.infoRow}>
              <div className={styles.infoIconWrapper}>
                <span className={styles.bullet}>•</span>
              </div>
              <div>
                <div className={styles.label}>Business Strategy</div>
                <div className={styles.valueCaps}>{user.company.bs}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
