
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const navigation = [
  { name: 'Dashboard', path: '/dashboard', icon: '◈' },
  { name: 'Transactions', path: '/transactions', icon: '⇄' },
  { name: 'Budget', path: '/budget', icon: '▤' },
  { name: 'Reports', path: '/reports', icon: '▥' },
  { name: 'Profile', path: '/profile', icon: '◉' }
];

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium
    transition-all duration-300 transform
    ${
      isActive
        ? 'bg-gradient-to-r from-purple-600/30 to-cyan-500/20 text-cyan-300 border border-cyan-400/30 shadow-lg shadow-cyan-500/10'
        : 'text-gray-400 hover:text-white hover:bg-white/10 hover:-translate-y-1'
    }`;

  return (
    <nav className="sticky top-0 z-50 px-4 sm:px-6 pt-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-[#111A2D]/90 backdrop-blur-xl border border-gray-700/70 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.4)]">

          {/* Navbar Main */}
          <div className="flex items-center justify-between px-5 py-4">

            {/* Brand */}
            <NavLink
              to="/dashboard"
              className="flex items-center gap-3 no-underline"
              onClick={() => setMenuOpen(false)}
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-purple-500/30 transform hover:rotate-6 hover:scale-110 transition duration-300">
                <span className="text-white text-2xl font-bold">₹</span>
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-purple-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  Finance Tracker
                </h2>
                <p className="text-[10px] text-gray-500 tracking-[2px] uppercase">
                  Smart Money Management
                </p>
              </div>
            </NavLink>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={linkStyle}
                >
                  <span className="text-base">{item.icon}</span>
                  {item.name}
                </NavLink>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleLogout}
                className="hidden sm:block px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-500 text-white text-sm font-semibold shadow-lg shadow-red-500/20 hover:shadow-red-500/40 hover:-translate-y-1 active:scale-95 transition-all duration-300"
              >
                Logout ↗
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden w-10 h-10 rounded-xl bg-white/10 border border-gray-700 text-white text-xl hover:bg-white/20 transition"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
              >
                {menuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <div className="lg:hidden border-t border-gray-700/70 p-4 space-y-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={linkStyle}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </NavLink>
              ))}

              <button
                onClick={handleLogout}
                className="sm:hidden w-full text-left px-4 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-500 text-white font-semibold"
              >
                Logout ↗
              </button>
            </div>
          )}

          {/* Decorative Glow */}
          <div className="absolute -bottom-1 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-purple-500/60 to-transparent blur-sm pointer-events-none" />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
