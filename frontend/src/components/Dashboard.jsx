import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';

export default function Dashboard() {
  const [allSkills, setAllSkills] = useState([]);
  const [teachSkillIds, setTeachSkillIds] = useState([]);
  const [learnSkillIds, setLearnSkillIds] = useState([]);
  const [profilePictureUrl, setProfilePictureUrl] = useState('');
  const [userInfo, setUserInfo] = useState({ username: '', email: '' });
  const [statusMessage, setStatusMessage] = useState('');

  // 1. Fetch all available skills when the dashboard loads
  useEffect(() => {
    // Fetch all skills
    fetch(`${API_BASE_URL}/skills`)
      .then((res) => res.json())
      .then((data) => setAllSkills(data))
      .catch((err) => console.error("Failed to fetch skills", err));
      
    // Fetch user profile info
    const token = localStorage.getItem('token');
    fetch(`${API_BASE_URL}/users/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.profile_picture_url) setProfilePictureUrl(data.profile_picture_url);
        setUserInfo({ username: data.username, email: data.email });
      })
      .catch(err => console.error(err));
  }, []);

  // 2. Handle checking and unchecking the boxes
  const handleToggleSkill = (skillId, type) => {
    if (type === 'teach') {
      setTeachSkillIds(prev => 
        prev.includes(skillId) ? prev.filter(id => id !== skillId) : [...prev, skillId]
      );
    } else {
      setLearnSkillIds(prev => 
        prev.includes(skillId) ? prev.filter(id => id !== skillId) : [...prev, skillId]
      );
    }
  };

  // 3. Send the selected IDs to the backend
  const handleSaveSkills = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`${API_BASE_URL}/users/me/skills`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          teach_skill_ids: teachSkillIds,
          learn_skill_ids: learnSkillIds,
          profile_picture_url: profilePictureUrl || null
        })
      });

      if (response.ok) {
        setStatusMessage('Skills updated successfully! 🎉');
        setTimeout(() => setStatusMessage(''), 3000);
      } else {
        setStatusMessage('Failed to update skills.');
      }
    } catch (error) {
      setStatusMessage('Network error.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="animate-in delay-1" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="title">My Profile</h1>
          <p className="subtitle">Select what you can teach and what you want to learn</p>
        </div>
        <button onClick={handleLogout} className="btn-danger">
          Log Out
        </button>
      </div>

      {/* Success Message */}
      {statusMessage && (
        <div className={`alert ${statusMessage.includes('error') || statusMessage.includes('Failed') ? 'alert-error' : 'alert-success'} animate-in`}>
          {statusMessage}
        </div>
      )}

      {/* Profile Info Card */}
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '24px' }}>👤</span> Personal Info
        </h2>
        <div style={{ display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap' }}>
          
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--item-bg)', border: 'var(--border-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
              {profilePictureUrl ? (
                <img src={profilePictureUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ fontSize: '40px', opacity: 0.5 }}>📸</span>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <h3 style={{ margin: 0, fontSize: '22px', fontWeight: '700', color: 'var(--text-primary)' }}>
                {userInfo.username || 'Loading...'}
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
                {userInfo.email || 'Loading...'}
              </p>
            </div>
          </div>

          <div style={{ width: '1px', height: '80px', background: 'var(--border-glass)' }}></div>

          <div className="input-group" style={{ flex: 1, minWidth: '300px' }}>
            <label className="input-label">Update Profile Picture URL</label>
            <input 
              type="text"
              className="input-field"
              value={profilePictureUrl}
              onChange={(e) => setProfilePictureUrl(e.target.value)}
              placeholder="https://example.com/my-photo.jpg"
            />
            <p style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '8px', marginBottom: 0 }}>
              Paste a direct link to an image (e.g. Imgur, GitHub) to use it as your avatar.
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid Container */}
      <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', padding: '3rem' }}>
        
        {/* TEACH COLUMN */}
        <div>
          <h2 style={{ color: 'var(--accent-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '24px' }}>🎓</span> Skills I Can Teach
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {allSkills.length === 0 ? <p className="subtitle">Loading skills...</p> : allSkills.map(skill => {
              const isChecked = teachSkillIds.includes(skill.id); 
              return (
                <label key={`teach-${skill.id}`} className={`skill-item ${isChecked ? 'active' : ''}`}>
                  <input 
                    type="checkbox" 
                    className="skill-checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleSkill(skill.id, 'teach')}
                  />
                  {skill.name}
                </label>
              );
            })}
          </div>
        </div>

        {/* LEARN COLUMN */}
        <div>
          <h2 style={{ color: 'var(--accent-secondary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '24px' }}>🌱</span> Skills I Want to Learn
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {allSkills.length === 0 ? <p className="subtitle">Loading skills...</p> : allSkills.map(skill => {
              const isChecked = learnSkillIds.includes(skill.id);
              return (
                <label key={`learn-${skill.id}`} className={`skill-item ${isChecked ? 'active' : ''}`}>
                  <input 
                    type="checkbox" 
                    className="skill-checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleSkill(skill.id, 'learn')}
                  />
                  {skill.name}
                </label>
              );
            })}
          </div>
        </div>

      </div>

      {/* Save Button */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem', paddingBottom: '2rem' }}>
        <button onClick={handleSaveSkills} className="btn-primary" style={{ maxWidth: '300px' }}>
          Save My Skills
        </button>
      </div>
      
    </div>
  );
}