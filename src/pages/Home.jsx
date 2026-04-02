import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Home() {
  const { userId } = useAuth();

  return (
    <section className="content-card">
      <p className="eyebrow">Protected content</p>
      <h1>Home</h1>
      <p className="lead">
        You are authenticated as <strong>{userId}</strong>. Home and Profile remain hidden until login succeeds.
      </p>

      <div className="action-row">
        <Link to="/profile" className="secondary-button">
          Go to Profile
        </Link>
      </div>
    </section>
  );
}
