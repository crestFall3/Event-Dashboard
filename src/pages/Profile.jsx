import { userProfile } from "../data/mockData.js";
import { useState } from 'react';
import "./profile.css"

export default function Profile() {
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('userProfile');
    return savedProfile ? JSON.parse(savedProfile) : userProfile;
  });
  const [isSaved, setIsSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setProfile({ ...profile, [name]: value });
    setIsSaved(false)
  };

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(profile))
    setIsSaved(true)

    // Refresh the page to reflect changes across the app
    window.location.reload()
  }

  return (
    <div className="profile-container">
      <h1>Profile</h1>

      <div className="profile-card">
        <form className="profile-form">
          <label className="form-label">
            <span className="label-text">Name</span>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="form-input"
            />
          </label>

          <label className="form-label">
            <span className="label-text">Email</span>
            <input
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="form-input"
            />
          </label>

          <label className="form-label">
            <span className="label-text">Role</span>
            <input
              name="role"
              value={profile.role}
              onChange={handleChange}
              className="form-input"
            />
          </label>

          <button type="button" className="profile-save-btn" onClick={handleSave}>
            Save Changes
          </button>
        </form>

        {isSaved && (
          <div className="success-message">
            <span className="success-icon">✓</span>
            <p>Profile updated successfully</p>
          </div>
        )}
      </div>
    </div>
  )
}