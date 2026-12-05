
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout, getMe } from '../redux/authSlice';
import API from '../services/api';
import Navbar from '../components/Navbar';

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const [stats, setStats] = useState(null);
  const [transactionCount, setTransactionCount] = useState(0);

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch profile statistics and transaction count
  useEffect(() => {
    const fetchProfileStats = async () => {
      try {
        const statsResponse = await API.get('/auth/stats');

        setStats(
          statsResponse.data.data || statsResponse.data
        );
      } catch (err) {
        console.error(
          'Unable to load account statistics:',
          err.response?.data?.message || err.message
        );
      }

      try {
        const transactionResponse = await API.get(
          '/transactions?page=1&limit=1'
        );

        setTransactionCount(
          Number(transactionResponse.data.pagination?.total || 0)
        );
      } catch (err) {
        console.error(
          'Unable to load transaction count:',
          err.response?.data?.message || err.message
        );
      }
    };

    fetchProfileStats();
  }, []);

  // Update form fields when user data changes
  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
  }, [user]);

  // Logout
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  // Update profile
  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage('');
      setError('');

      await API.put('/auth/profile', { name, email });

      await dispatch(getMe());

      setMessage('Profile updated successfully!');
      setEditMode(false);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to update profile'
      );
    } finally {
      setLoading(false);
    }
  };

  // Change password
  const handleChangePassword = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage('');
      setError('');

      await API.put('/auth/password', {
        currentPassword,
        newPassword
      });

      setMessage('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to change password'
      );
    } finally {
      setLoading(false);
    }
  };

  // Currency formatting
  const formatAmount = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`;

  // Profile initials
  const initials = (user?.name || 'User')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const accountId = user?._id || user?.id || 'Not available';

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN')
    : 'Not available';

  // Corrected statistics
  const totalTransactions = transactionCount;
  const totalIncome = Number(stats?.totalIncome ?? 0);
  const totalExpenses = Number(
    stats?.totalExpenses ?? stats?.totalExpense ?? 0
  );

  const inputStyle =
    'w-full bg-[#0B1222] border border-gray-700 text-white p-4 rounded-xl outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20';

  // Statistics cards
  const statCards = [
    {
      title: 'Total Transactions',
      value: totalTransactions.toLocaleString('en-IN'),
      icon: '⇄',
      color: 'text-cyan-400',
      background: 'from-cyan-500/20 to-blue-500/5',
      border: 'border-cyan-500/20'
    },
    {
      title: 'Total Income',
      value: formatAmount(totalIncome),
      icon: '↗',
      color: 'text-emerald-400',
      background: 'from-emerald-500/20 to-green-500/5',
      border: 'border-emerald-500/20'
    },
    {
      title: 'Total Expenses',
      value: formatAmount(totalExpenses),
      icon: '↘',
      color: 'text-rose-400',
      background: 'from-rose-500/20 to-orange-500/5',
      border: 'border-rose-500/20'
    }
  ];

  return (
    <div className="min-h-screen bg-[#080D1A] text-gray-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Page Header */}
        <div className="mb-8">
          <p className="text-cyan-400 text-sm font-semibold tracking-[3px]">
            ACCOUNT MANAGEMENT
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold mt-3">
            My Profile
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your personal information and account security.
          </p>
        </div>

        {/* Success Message */}
        {message && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl mb-5">
            ✓ {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl mb-5">
            {error}
          </div>
        )}

        {/* Profile Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#172747] via-[#111A2D] to-[#101827] border border-cyan-500/20 rounded-3xl p-6 sm:p-9 shadow-2xl mb-8">

          <div className="absolute -right-20 -top-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute -left-20 -bottom-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

          <div className="relative flex flex-col sm:flex-row items-center gap-6">

            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-1 shadow-xl shadow-cyan-500/20">
              <div className="w-full h-full rounded-full bg-[#111A2D] flex items-center justify-center text-4xl font-extrabold text-cyan-300">
                {initials}
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold">
                {user?.name || 'User'}
              </h2>

              <p className="text-gray-400 mt-2 break-all">
                {user?.email || 'Email not available'}
              </p>

              <div className="flex justify-center sm:justify-start mt-4">
                <span className="px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm">
                  ● Finance Tracker Account
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setEditMode(!editMode);
                setMessage('');
                setError('');
              }}
              className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 hover:-translate-y-1 hover:shadow-cyan-500/40 transition-all duration-300"
            >
              {editMode ? 'Close Editor ✕' : '✎ Edit Profile'}
            </button>

          </div>
        </section>

        {/* Personal Information */}
        <section className="bg-[#111A2D] border border-gray-700/70 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">

          <div className="mb-7">
            <h2 className="text-xl sm:text-2xl font-bold">
              Personal Information
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              Your personal and account details.
            </p>
          </div>

          {editMode ? (
            <form onSubmit={handleUpdateProfile}>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={inputStyle}
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={inputStyle}
                    placeholder="Enter your email"
                  />
                </div>

              </div>

              <div className="flex flex-wrap gap-3 mt-7">

                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/20 hover:-translate-y-1 transition-all disabled:opacity-50"
                >
                  {loading ? 'Saving...' : '✓ Save Changes'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditMode(false);
                    setName(user?.name || '');
                    setEmail(user?.email || '');
                  }}
                  className="px-6 py-3 rounded-xl bg-gray-700/60 text-gray-200 border border-gray-600 hover:bg-gray-700 transition"
                >
                  Cancel
                </button>

              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div className="bg-[#0B1222] border border-gray-800 rounded-2xl p-5">
                <p className="text-gray-500 text-sm mb-2">Full Name</p>
                <p className="font-semibold text-gray-100">
                  {user?.name || 'Not available'}
                </p>
              </div>

              <div className="bg-[#0B1222] border border-gray-800 rounded-2xl p-5">
                <p className="text-gray-500 text-sm mb-2">Email Address</p>
                <p className="font-semibold text-gray-100 break-all">
                  {user?.email || 'Not available'}
                </p>
              </div>

              <div className="bg-[#0B1222] border border-gray-800 rounded-2xl p-5">
                <p className="text-gray-500 text-sm mb-2">Account ID</p>
                <p className="font-semibold text-gray-300 text-sm break-all">
                  {accountId}
                </p>
              </div>

              <div className="bg-[#0B1222] border border-gray-800 rounded-2xl p-5">
                <p className="text-gray-500 text-sm mb-2">Member Since</p>
                <p className="font-semibold text-gray-100">
                  {joinedDate}
                </p>
              </div>

            </div>
          )}
        </section>

        {/* Account Statistics */}
        <section className="mb-8">

          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-bold">
              Account Statistics
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              An overview of your financial activity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {statCards.map((card) => (
              <div
                key={card.title}
                className={`relative overflow-hidden bg-gradient-to-br ${card.background} border ${card.border} rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-2`}
              >
                <div className="flex justify-between items-center">
                  <p className="text-gray-400 text-sm">
                    {card.title}
                  </p>

                  <span className={`text-3xl ${card.color}`}>
                    {card.icon}
                  </span>
                </div>

                <h3 className={`text-2xl font-bold mt-5 ${card.color}`}>
                  {card.value}
                </h3>
              </div>
            ))}

          </div>
        </section>

        {/* Security Settings */}
        <section className="bg-[#111A2D] border border-gray-700/70 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">

          <div className="mb-7">
            <div className="flex items-center gap-3">
              <span className="text-2xl text-cyan-400">♢</span>

              <h2 className="text-xl sm:text-2xl font-bold">
                Security Settings
              </h2>
            </div>

            <p className="text-gray-400 text-sm mt-2">
              Keep your account secure by updating your password.
            </p>
          </div>

          <form onSubmit={handleChangePassword}>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Current Password
                </label>

                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className={inputStyle}
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  New Password
                </label>

                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={6}
                  required
                  autoComplete="new-password"
                  className={inputStyle}
                  placeholder="Enter new password"
                />
              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold shadow-lg shadow-purple-500/20 hover:-translate-y-1 hover:shadow-purple-500/40 transition-all disabled:opacity-50"
            >
              {loading ? 'Updating...' : '🔒 Change Password'}
            </button>

          </form>
        </section>

        {/* Account Actions */}
        <section className="bg-gradient-to-br from-rose-500/10 to-[#111A2D] border border-rose-500/20 rounded-3xl p-6 sm:p-8 shadow-xl">

          <h2 className="text-xl font-bold">
            Account Actions
          </h2>

          <p className="text-gray-400 text-sm mt-2 mb-6">
            Sign out of your Finance Tracker account.
          </p>

          <button
            onClick={handleLogout}
            className="px-7 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-700 text-white font-semibold shadow-lg shadow-rose-500/20 hover:-translate-y-1 hover:shadow-rose-500/40 transition-all"
          >
            ↪ Logout
          </button>

        </section>

        <footer className="text-center text-gray-600 text-sm py-8">
          AI-Powered Finance Tracker · Account Settings
        </footer>

      </main>
    </div>
  );
}

export default Profile;
