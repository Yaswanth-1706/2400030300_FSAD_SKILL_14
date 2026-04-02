import React, { useEffect, useState } from 'react';
import { fetchUserById } from '../api';
import { useAuth } from '../auth/AuthContext';

export default function Profile() {
  const { userId } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadProfile = async () => {
      try {
        setLoading(true);
        setError('');
        const user = await fetchUserById(userId);
        if (isActive) {
          setProfile(user);
        }
      } catch (profileError) {
        if (isActive) {
          setError(profileError.message || 'Unable to load profile.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      isActive = false;
    };
  }, [userId]);

  return (
    <section className="content-card">
      <p className="eyebrow">Account details</p>
      <h1>Profile</h1>

      {loading ? <p className="status-text">Loading profile...</p> : null}
      {error ? <p className="form-error">{error}</p> : null}

      {profile ? (
        <div className="profile-grid">
          <div>
            <span className="profile-label">User ID</span>
            <p>{profile.userId ?? profile.id ?? userId}</p>
          </div>
          <div>
            <span className="profile-label">Name</span>
            <p>{profile.name ?? profile.fullName ?? 'N/A'}</p>
          </div>
          <div>
            <span className="profile-label">Email</span>
            <p>{profile.email ?? 'N/A'}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
