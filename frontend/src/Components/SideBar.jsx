import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaRegChartBar, FaWallet, FaPercent, FaRobot, FaBars, FaUserShield, FaSignOutAlt } from 'react-icons/fa';
import { isAdmin, clearSession } from '../utils/auth';
import { getCurrentUser, saveProfileImage } from '../services/profileApi';

const MAX_PROFILE_IMAGE_SIZE = 1024 * 1024;

const SideBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [profileImage, setProfileImage] = useState('');
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    getCurrentUser()
      .then((user) => setProfileImage(user.profileImage || ''))
      .catch((error) => console.error('Error fetching profile image:', error));
  }, []);

  const handleLogout = () => {
    clearSession();
    navigate('/Login');
  };

  const handleProfileImageChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      window.alert('Choose a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > MAX_PROFILE_IMAGE_SIZE) {
      window.alert('Choose an image smaller than 1 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') {
        window.alert('Could not read this image. Please try another file.');
        return;
      }

      try {
        const user = await saveProfileImage(reader.result);
        setProfileImage(user.profileImage || '');
      } catch (error) {
        window.alert(error.response?.data?.message || 'Could not save your profile photo.');
      }
    };
    reader.onerror = () => window.alert('Could not read this image. Please try another file.');
    reader.readAsDataURL(file);
  };

  return (
    <div className={`flex ${isCollapsed ? 'ml-0' : 'ml-[225px]'} transition-all`}>
      <nav
        className={`fixed top-0 left-0 w-[225px] h-full bg-[#0F1B3C] p-5 transition-all ${isCollapsed ? 'left-[-225px]' : 'left-0'}`}
        aria-label="Main navigation"
      >
        <div className="mb-8 text-center">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mx-auto block h-20 w-20 cursor-pointer rounded-md focus:outline-none focus:ring-2 focus:ring-[#c9a84c]"
            title="Add or change profile photo"
            aria-label="Add or change profile photo"
          >
            {profileImage ? (
              <img src={profileImage} alt="Your profile photo" className="h-20 w-20 rounded-md object-cover" />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-md bg-[#172554] text-[#c9a84c]" aria-label="Default user avatar">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
                </svg>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleProfileImageChange}
              className="sr-only"
              aria-label="Choose profile photo"
            />
          </button>
        </div>

        <ul className="space-y-1">
          <li>
            <Link to="/" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaHome className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/Dashboard-Expenses" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaRegChartBar className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Expenses</span>
            </Link>
          </li>
          <li>
            <Link to="/income_dashboard" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaWallet className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Income</span>
            </Link>
          </li>
          <li>
            <Link to="/BudgetHome" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaPercent className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Budget</span>
            </Link>
          </li>
          <li>
            <Link to="/unlock" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaRobot className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Smart AI</span>
            </Link>
          </li>
          {isAdmin() && (
            <li>
              <Link to="/admin" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
                <FaUserShield className="text-[#c9a84c] w-5 h-5" />
                <span className="font-medium">Admin Panel</span>
              </Link>
            </li>
          )}
          <li>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaSignOutAlt className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Log out</span>
            </button>
          </li>
        </ul>
      </nav>

      <div className="flex-1">
        <header className="flex items-center justify-between bg-[#0F1B3C] p-4 border-b border-gray-800">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-label="Toggle navigation"
            className="text-white text-2xl p-1 rounded hover:bg-[#0b2742]"
          >
            <FaBars />
          </button>
        </header>
      </div>
    </div>
  );
};

export default SideBar;
