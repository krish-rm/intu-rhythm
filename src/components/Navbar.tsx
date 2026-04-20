// ============================================================================
// intu-rhythm — Navbar Component
// Bottom navigation bar with 3 tabs: Home, Library, Profile
// ============================================================================

import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, LayoutGrid, User } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/library', label: 'Library', icon: LayoutGrid },
  { path: '/profile', label: 'Profile', icon: User },
];

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Don't show navbar on session page
  if (location.pathname.startsWith('/session')) return null;

  return (
    <nav className="navbar" aria-label="Main navigation">
      {navItems.map(item => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        return (
          <button
            key={item.path}
            className={`navbar-item ${isActive ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={22} strokeWidth={isActive ? 2.5 : 1.5} />
            <span className="navbar-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navbar;
