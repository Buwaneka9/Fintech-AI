import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiBarChart2,
  FiBriefcase,
  FiChevronLeft,
  FiChevronRight,
  FiCreditCard,
  FiHome,
  FiLogOut,
  FiMenu,
  FiPercent,
  FiUser,
  FiX,
  FiZap,
} from 'react-icons/fi';
import { isAdmin, clearSession } from '../utils/auth';
import { getCurrentUser, saveProfileImage } from '../services/profileApi';
import '../dashboard.css';

const MAX_PROFILE_IMAGE_SIZE = 1024 * 1024;

const navigation = [
  { to: '/Dashboard', label: 'Dashboard', icon: FiHome },
  { to: '/Dashboard-Expenses', label: 'Expenses', icon: FiBarChart2 },
  { to: '/income_dashboard', label: 'Income', icon: FiCreditCard },
  { to: '/BudgetHome', label: 'Budget', icon: FiPercent },
  { to: '/unlock', label: 'Smart AI', icon: FiZap },
];

const SideBar = ({ onCollapsedChange, profile: profileProp, loadProfile = true }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [profileImage, setProfileImage] = useState('');
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loadProfile) return undefined;
    let active = true;
    getCurrentUser()
      .then((user) => {
        if (!active) return;
        setProfile(user);
        setProfileImage(user.profileImage || '');
      })
      .catch((error) => console.error('Error fetching current user:', error));

    return () => {
      active = false;
    };
  }, [loadProfile]);

  useEffect(() => {
    if (!profileProp) return;
    setProfile(profileProp);
    setProfileImage(profileProp.profileImage || '');
  }, [profileProp]);

  useEffect(() => {
    onCollapsedChange?.(isCollapsed);
  }, [isCollapsed, onCollapsedChange]);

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
        setProfile(user);
      } catch (error) {
        window.alert(error.response?.data?.message || 'Could not save your profile photo.');
      }
    };
    reader.onerror = () => window.alert('Could not read this image. Please try another file.');
    reader.readAsDataURL(file);
  };

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="fin-sidebar-backdrop"
          aria-label="Close navigation"
          onClick={closeMobileMenu}
        />
      )}
      <aside className={`fin-sidebar${isCollapsed ? ' fin-sidebar-collapsed' : ''}${mobileOpen ? ' fin-sidebar-mobile-open' : ''}`} aria-label="Dashboard sidebar">
        <div className="fin-sidebar-brand">
          <span className="fin-sidebar-logo" aria-hidden="true"><FiTrendingLogo /></span>
          {!isCollapsed && <span className="fin-sidebar-brand-name">Fintech<span>AI</span></span>}
        </div>

        <div className="fin-sidebar-profile">
          <button
            type="button"
            className="fin-profile-photo-button"
            onClick={() => fileInputRef.current?.click()}
            title="Add or change profile photo"
            aria-label="Add or change profile photo"
          >
            {profileImage ? (
              <img src={profileImage} alt="Your profile" className="fin-profile-photo" />
            ) : (
              <span className="fin-profile-placeholder" aria-hidden="true"><FiUser /></span>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleProfileImageChange}
              className="fin-sr-only"
              aria-label="Choose profile photo"
            />
          </button>
          {!isCollapsed && (
            <div className="fin-profile-copy">
              <strong>{profile?.name || 'Your account'}</strong>
              <span>Personal account</span>
            </div>
          )}
        </div>

        <span className="fin-sidebar-section-label">{!isCollapsed && 'MENU'}</span>
        <nav className="fin-sidebar-nav" aria-label="Main navigation">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/Dashboard'}
              onClick={closeMobileMenu}
              title={isCollapsed ? label : undefined}
              className={({ isActive }) => `fin-sidebar-link${isActive ? ' fin-sidebar-link-active' : ''}`}
            >
              <Icon aria-hidden="true" />
              {!isCollapsed && <span>{label}</span>}
              {!isCollapsed && <span className="fin-sidebar-active-mark" />}
            </NavLink>
          ))}
          {isAdmin() && (
            <NavLink
              to="/admin"
              onClick={closeMobileMenu}
              title={isCollapsed ? 'Admin Panel' : undefined}
              className={({ isActive }) => `fin-sidebar-link${isActive ? ' fin-sidebar-link-active' : ''}`}
            >
              <FiBriefcase aria-hidden="true" />
              {!isCollapsed && <span>Admin Panel</span>}
              {!isCollapsed && <span className="fin-sidebar-active-mark" />}
            </NavLink>
          )}
        </nav>

        <div className="fin-sidebar-bottom">
          <button type="button" className="fin-sidebar-link fin-sidebar-logout" onClick={handleLogout} title={isCollapsed ? 'Log out' : undefined}>
            <FiLogOut aria-hidden="true" />
            {!isCollapsed && <span>Log out</span>}
          </button>
          <button
            type="button"
            className="fin-sidebar-collapse"
            onClick={() => setIsCollapsed((collapsed) => !collapsed)}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <FiChevronRight /> : <><FiChevronLeft /><span>Collapse menu</span></>}
          </button>
        </div>
      </aside>

      <header className={`fin-app-topbar${isCollapsed ? ' fin-app-topbar-collapsed' : ''}`}>
        <button
          type="button"
          className="fin-mobile-menu-button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => {
            if (!open) setIsCollapsed(false);
            return !open;
          })}
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
        <div className="fin-topbar-brand">Fintech<span>AI</span></div>
        <div className="fin-topbar-date">
          <span className="fin-topbar-status" />
          Your finances, at a glance
        </div>
      </header>
    </>
  );
};

function FiTrendingLogo() {
  return <FiBarChart2 aria-hidden="true" />;
}

export default SideBar;
