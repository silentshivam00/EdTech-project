import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './MyProfiles.css';
import { useAuth } from '../store/auth';

const MyProfiles = () => {
  const [profile, setProfile] = useState(null);
  const { user, isLoggedIn, isLoading } = useAuth();

  useEffect(() => {
    if (user) {
      setProfile(user);
    }
  }, [user]);

  // Loading State
  if (isLoading) {
    return (
      <div className="profile-wrapper">
        <div className="profile-loading">
          <div className="spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Not Logged In State
  if (!isLoggedIn) {
    return (
      <div className="profile-wrapper">
        <div className="profile-error-card">
          <h2>🔒 Access Denied</h2>
          <p>Profile dekhne ke liye kripya pehle login karein.</p>
          <Link to="/login" className="profile-login-btn">Login Now</Link>
        </div>
      </div>
    );
  }

  // Fallback if logged in but server data didn't load (e.g. server down)
  if (!profile) {
    return (
      <div className="profile-wrapper">
        <div className="profile-error-card">
          <h2>⚠️ Connection Issue</h2>
          <p>Database se user profile fetch nahi ho pa raha hai.</p>
          <p className="sub-text">Check karein ki aapka backend server run ho raha hai ya page ko refresh (Reload) karein.</p>
          <button onClick={() => window.location.reload()} className="profile-login-btn">
            🔄 Refresh Page
          </button>
        </div>
      </div>
    );
  }

  // Format Date of Birth
  const formatDate = (dateStr) => {
    if (!dateStr) return "Not Provided";
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (e) {
      return dateStr;
    }
  };

  // Get first letter of username for avatar
  const avatarLetter = profile.username ? profile.username.charAt(0).toUpperCase() : 'U';

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        {/* Banner Area */}
        <div className="profile-banner"></div>

        {/* User Quick Info */}
        <div className="profile-header-info">
          <div className="profile-avatar-container">
            <div className="profile-avatar-circle">{avatarLetter}</div>
          </div>
          <h2 className="profile-username">{profile.username}</h2>
          <span className={`profile-badge ${profile.isAdmin ? 'admin' : 'student'}`}>
            {profile.isAdmin ? '🛡️ Administrator' : '🎓 Student'}
          </span>
        </div>

        {/* Profile Details List */}
        <div className="profile-body">
          <h3 className="profile-section-title">Personal Details</h3>
          
          <div className="profile-details-grid">
            <div className="profile-detail-item">
              <div className="detail-icon">👤</div>
              <div className="detail-content">
                <span className="detail-label">Full Name</span>
                <span className="detail-value">{profile.username}</span>
              </div>
            </div>

            <div className="profile-detail-item">
              <div className="detail-icon">✉️</div>
              <div className="detail-content">
                <span className="detail-label">Email Address</span>
                <span className="detail-value">{profile.email}</span>
              </div>
            </div>

            <div className="profile-detail-item">
              <div className="detail-icon">📅</div>
              <div className="detail-content">
                <span className="detail-label">Date of Birth</span>
                <span className="detail-value">{formatDate(profile.dateOfBirth)}</span>
              </div>
            </div>

            <div className="profile-detail-item">
              <div className="detail-icon">📞</div>
              <div className="detail-content">
                <span className="detail-label">Mobile Number</span>
                <span className="detail-value">{profile.mobile || "Not Provided"}</span>
              </div>
            </div>
          </div>

          <div className="profile-actions">
            <Link to={`/edit-profile/${profile._id}`} className="profile-edit-btn">
              ✏️ Edit Profile Info
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfiles;
