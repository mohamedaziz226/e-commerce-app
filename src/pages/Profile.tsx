import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+216 XX XXX XXX',
    address: 'Tunis, Tunisia',
    bio: 'Welcome to my Ridex profile!',
    avatar: user?.avatar || 'https://static.vecteezy.com/system/resources/thumbnails/009/383/461/small/man-face-clipart-design-illustration-free-png.png'
  });

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData({ ...profileData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Simuler un appel API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // TODO: Remplacer par votre appel API
      // await axios.put('http://localhost:8000/profile', profileData);

      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      
      // Mettre à jour le localStorage
      const storedUser = localStorage.getItem('ridex_user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        userData.name = profileData.name;
        userData.email = profileData.email;
        localStorage.setItem('ridex_user', JSON.stringify(userData));
      }
    } catch (err) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setProfileData({
      name: user?.name || '',
      email: user?.email || '',
      phone: '+216 XX XXX XXX',
      address: 'Tunis, Tunisia',
      bio: 'Welcome to my Ridex profile!',
      avatar: user?.avatar || 'https://static.vecteezy.com/system/resources/thumbnails/009/383/461/small/man-face-clipart-design-illustration-free-png.png'
    });
    setIsEditing(false);
    setError('');
  };

  return (
    <>
      <style>{`
        .profile-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          padding-top: 140px;
        }

        .profile-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          overflow: hidden;
          animation: slideUp 0.6s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .profile-header {
          background: linear-gradient(135deg, #ea580c 0%, #f97316 100%);
          padding: 3rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .profile-header::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%);
          border-radius: 50%;
        }

        .avatar-container {
          position: relative;
          width: 150px;
          height: 150px;
          margin: 0 auto 1.5rem;
        }

        .avatar {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          border: 5px solid white;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
          object-fit: cover;
        }

        .avatar-edit {
          position: absolute;
          bottom: 5px;
          right: 5px;
          width: 40px;
          height: 40px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
          transition: all 0.3s;
        }

        .avatar-edit:hover {
          transform: scale(1.1);
          background: #ea580c;
          color: white;
        }

        .info-row {
          display: grid;
          grid-template-columns: 120px 1fr;
          gap: 1rem;
          padding: 1rem;
          border-bottom: 1px solid #e5e7eb;
          transition: background 0.2s;
        }

        .info-row:hover {
          background: #f9fafb;
        }

        .info-label {
          font-weight: 600;
          color: #6b7280;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .info-value {
          color: #1f2937;
          font-weight: 500;
        }

        .input-field {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          transition: all 0.3s;
        }

        .input-field:focus {
          outline: none;
          border-color: #ea580c;
          box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.1);
        }

        .btn-primary {
          background: linear-gradient(135deg, #ea580c, #f97316);
          color: white;
          padding: 0.75rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(234, 88, 12, 0.3);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-secondary {
          background: #6b7280;
          color: white;
          padding: 0.75rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-secondary:hover {
          background: #4b5563;
        }

        .btn-back {
          background: white;
          color: #6b7280;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          border: 2px solid #e5e7eb;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-back:hover {
          border-color: #ea580c;
          color: #ea580c;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1.5rem;
          padding: 2rem;
          background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
        }

        .stat-card {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          transition: all 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        .stat-number {
          font-size: 2rem;
          font-weight: bold;
          color: #ea580c;
        }

        .stat-label {
          color: #6b7280;
          font-size: 0.875rem;
          margin-top: 0.5rem;
        }

        @media (max-width: 768px) {
          .profile-container {
            padding: 1rem;
            padding-top: 120px;
          }

          .info-row {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
        }
      `}</style>

      <div className='profile-container'>
        <div className='max-w-4xl mx-auto'>
          
          {/* Back Button */}
          <div className='mb-6'>
            <button onClick={() => navigate('/home')} className='btn-back'>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </button>
          </div>

          {/* Profile Card */}
          <div className='profile-card'>
            
            {/* Header with Avatar */}
            <div className='profile-header'>
              <div className='avatar-container'>
                <img 
                  src={profileData.avatar} 
                  alt="Profile" 
                  className='avatar'
                />
                {isEditing && (
                  <>
                    <div className='avatar-edit' onClick={handleAvatarClick}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      style={{ display: 'none' }}
                    />
                  </>
                )}
              </div>

              <div className='text-center relative z-10'>
                <h1 className='text-3xl font-bold text-white mb-2'>{profileData.name}</h1>
                <p className='text-white/90 text-lg'>{profileData.email}</p>
                <span className='inline-block mt-3 px-4 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-semibold'>
                  {user?.role || 'User'} Account
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className='stats-grid'>
              <div className='stat-card'>
                <div className='stat-number'>0</div>
                <div className='stat-label'>Orders</div>
              </div>
              <div className='stat-card'>
                <div className='stat-number'>0</div>
                <div className='stat-label'>Wishlist</div>
              </div>
              <div className='stat-card'>
                <div className='stat-number'>0</div>
                <div className='stat-label'>Reviews</div>
              </div>
              <div className='stat-card'>
                <div className='stat-number'>$0</div>
                <div className='stat-label'>Spent</div>
              </div>
            </div>

            {/* Messages */}
            {success && (
              <div className='mx-6 mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2'>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{success}</span>
              </div>
            )}

            {error && (
              <div className='mx-6 mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2'>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Profile Information */}
            <div className='p-6'>
              <div className='flex justify-between items-center mb-4'>
                <h2 className='text-2xl font-bold text-gray-800'>Profile Information</h2>
                {!isEditing && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className='flex items-center gap-2 px-4 py-2 text-orange-600 hover:bg-orange-50 rounded-lg transition font-semibold'
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Profile
                  </button>
                )}
              </div>

              <div className='space-y-0'>
                {/* Full Name */}
                <div className='info-row'>
                  <div className='info-label'>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Full Name
                  </div>
                  <div className='info-value'>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className='input-field'
                      />
                    ) : (
                      profileData.name
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className='info-row'>
                  <div className='info-label'>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Email
                  </div>
                  <div className='info-value'>
                    {isEditing ? (
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className='input-field'
                      />
                    ) : (
                      profileData.email
                    )}
                  </div>
                </div>

                {/* Phone */}
                <div className='info-row'>
                  <div className='info-label'>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Phone
                  </div>
                  <div className='info-value'>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className='input-field'
                      />
                    ) : (
                      profileData.phone
                    )}
                  </div>
                </div>

                {/* Address */}
                <div className='info-row'>
                  <div className='info-label'>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Address
                  </div>
                  <div className='info-value'>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profileData.address}
                        onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                        className='input-field'
                      />
                    ) : (
                      profileData.address
                    )}
                  </div>
                </div>

                {/* Bio */}
                <div className='info-row'>
                  <div className='info-label'>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                    Bio
                  </div>
                  <div className='info-value'>
                    {isEditing ? (
                      <textarea
                        value={profileData.bio}
                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                        className='input-field'
                        rows={3}
                      />
                    ) : (
                      profileData.bio
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {isEditing && (
                <div className='flex gap-3 mt-6'>
                  <button 
                    onClick={handleSave}
                    disabled={loading}
                    className='btn-primary flex-1'
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button 
                    onClick={handleCancel}
                    className='btn-secondary'
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* Danger Zone */}
            <div className='p-6 bg-red-50 border-t border-red-200'>
              <h3 className='text-lg font-bold text-red-800 mb-4'>Danger Zone</h3>
              <div className='flex flex-col sm:flex-row gap-3'>
                <button className='px-4 py-2 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition'>
                  Change Password
                </button>
                <button 
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                      // Handle account deletion
                      console.log('Delete account');
                    }
                  }}
                  className='px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition'
                >
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;