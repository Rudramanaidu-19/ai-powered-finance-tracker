
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { signupUser } from '../redux/authSlice';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      signupUser({ name, email, password })
    );

    if (signupUser.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080D1A] flex items-center justify-center px-4 py-10">

      {/* Background Effects */}
      <div className="absolute w-80 h-80 bg-purple-600/20 rounded-full blur-[110px] -top-20 -right-20" />
      <div className="absolute w-72 h-72 bg-cyan-500/20 rounded-full blur-[110px] -bottom-20 -left-20" />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Left Content */}
        <div className="hidden md:block px-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-3xl font-bold shadow-2xl shadow-purple-500/40 mb-7 transform hover:rotate-6 hover:scale-110 transition duration-500">
            ₹
          </div>

          <p className="text-cyan-400 tracking-[4px] text-sm font-semibold">
            START YOUR FINANCIAL JOURNEY
          </p>

          <h1 className="text-5xl font-extrabold leading-tight mt-5">
            Build Better
            <span className="block bg-gradient-to-r from-purple-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Money Habits.
            </span>
          </h1>

          <p className="text-gray-400 mt-6 leading-7 max-w-md">
            Create your account and start tracking income,
            expenses, budgets and financial progress.
          </p>

          <div className="mt-10 space-y-4">
            {[
              'Track your daily transactions',
              'Manage monthly budgets',
              'Get AI-powered financial insights'
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-xl shadow-xl hover:translate-x-2 transition duration-300"
              >
                <span className="text-cyan-400 text-xl">✓</span>
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Signup Card */}
        <div className="w-full max-w-md mx-auto">
          <form
            onSubmit={handleSubmit}
            className="relative bg-[#131D32]/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-7 sm:p-9 shadow-[0_25px_80px_rgba(0,0,0,0.6)]"
          >
            <div className="absolute inset-0 rounded-3xl border border-purple-400/10 pointer-events-none" />

            <div className="text-center mb-7">
              <div className="md:hidden w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-3xl font-bold shadow-lg shadow-purple-500/30">
                ₹
              </div>

              <h2 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
                Finance Tracker
              </h2>

              <h3 className="text-2xl font-bold text-white mt-5">
                Create Account
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Join us and take control of your money
              </p>
            </div>

            {/* Name */}
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0B1222] border border-gray-700 text-white p-4 rounded-xl outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition placeholder-gray-600"
                required
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0B1222] border border-gray-700 text-white p-4 rounded-xl outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition placeholder-gray-600"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="block text-gray-300 text-sm mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0B1222] border border-gray-700 text-white p-4 pr-16 rounded-xl outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition placeholder-gray-600"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm hover:text-white"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-sm mb-5">
                {error}
              </div>
            )}

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full p-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-lg shadow-purple-500/25 hover:shadow-cyan-500/30 hover:-translate-y-1 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>

            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-gray-700" />
              <span className="text-gray-500 text-xs">ALREADY REGISTERED?</span>
              <div className="flex-1 h-px bg-gray-700" />
            </div>

            <p className="text-center text-gray-400 text-sm">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-cyan-400 font-bold hover:text-purple-400 transition"
              >
                Login
              </Link>
            </p>
          </form>

          <p className="text-center text-gray-600 text-xs mt-6">
            AI-Powered Finance Tracker · Create Your Account
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
