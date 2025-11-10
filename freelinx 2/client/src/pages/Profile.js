import React from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="container" style={{ padding: '3rem 0' }}>
      <h1>Profile</h1>
      <div className="card" style={{ marginTop: '2rem' }}>
        <h2>{user?.name}</h2>
        <p>Email: {user?.email}</p>
        <p>Role: {user?.role}</p>
        <p>Rating: {user?.rating || 0} ⭐</p>
        
        {user?.skills && user.skills.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <h3>Skills:</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              {user.skills.map((skill, index) => (
                <span key={index} className="skill-badge" style={{
                  background: 'linear-gradient(135deg, var(--primary-purple), var(--secondary-purple))',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
