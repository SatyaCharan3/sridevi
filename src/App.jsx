import React, { useState } from 'react';
import { Home, Palette, ShieldCheck, X, Eye, EyeOff, Lock, LogOut } from 'lucide-react';
import HomePage from './pages/HomePage';

const ADMIN_PIN = '1120';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'designs' | 'dashboard'
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [pin, setPin] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const handlePinChange = (e) => {
    const onlyNumbers = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPin(onlyNumbers);
    if (loginError) setLoginError('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (pin !== ADMIN_PIN) {
      setLoginError('Incorrect 4-digit PIN.');
      return;
    }

    setIsAdminLoggedIn(true);
    setActivePage('dashboard');
    setIsLoginOpen(false);
    setPin('');
    setLoginError('');
    setShowPassword(false);
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setActivePage('home');
  };

  const openLoginModal = () => {
    setLoginError('');
    setIsLoginOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-800">
      {/* Sticky OriginOS Glass Navigation Bar */}
      <header className="sticky top-0 z-40 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Left Side: Webapp Name */}
          <button
            type="button"
            onClick={() => setActivePage(isAdminLoggedIn ? 'dashboard' : 'home')}
            className="text-3xl font-bold tracking-tight text-pink-500 hover:text-green-400 transition cursor-pointer"
          >
            @Sure
          </button>

          {/* Center: Home & Designs Buttons */}
          <nav className="flex items-center gap-1.5 glass-pill p-1.5 rounded-full">
            <button
              type="button"
              onClick={() => setActivePage('home')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activePage === 'home'
                  ? 'bg-emerald-400 text-emerald-950 shadow-md shadow-emerald-400/35 scale-105'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => setActivePage('designs')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activePage === 'designs'
                  ? 'bg-emerald-400 text-emerald-950 shadow-md shadow-emerald-400/35 scale-105'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>Designs</span>
            </button>
          </nav>

          {/* Right Side: Admin Login / Logged-in State */}
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActivePage('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                  activePage === 'dashboard'
                    ? 'bg-emerald-400 text-emerald-950 shadow-md shadow-emerald-400/35'
                    : 'glass-pill text-slate-800 hover:bg-white/75'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Dashboard</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-pill text-sm font-semibold text-slate-600 hover:text-rose-600 hover:bg-white/75 transition cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={openLoginModal}
              className="flex items-center gap-2 px-5 py-2 rounded-full glass-pill hover:bg-white/75 transition-all duration-200 cursor-pointer group"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900">
                Admin Login
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activePage === 'home' && (
          <div key="home-view" className="animate-page-in">
            <HomePage />
          </div>
        )}

        {activePage === 'designs' && (
          <section
            key="designs-view"
            className="animate-page-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
          >
            {/* Clean blank frosted glass container for Designs */}
            <div className="glass-card rounded-[2rem] min-h-[65vh] w-full p-8">
              {/* Add your Designs content here */}
            </div>
          </section>
        )}

        {activePage === 'dashboard' && isAdminLoggedIn && (
          <section
            key="dashboard-view"
            className="animate-page-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
          >
            <div className="glass-card rounded-[2rem] min-h-[65vh] w-full p-8 flex flex-col items-center justify-start">
              <h1 className="text-5xl font-bold text-sky-600 text-center">
                Welcome!
              </h1>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="glass-nav py-6 mt-auto border-t border-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-600">
          <p className="font-bold text-slate-800">@Sure</p>
          <p>
            Copyright &copy; {new Date().getFullYear()} by{' '}
            <span className="text-emerald-700 font-semibold">
              @LaxmanSatya Development
            </span>
          </p>
        </div>
      </footer>

      {/* Animated Glass Admin Login Modal (4-Digit PIN Only) */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-sm">
          <div className="animate-modal-in relative w-full max-w-sm rounded-3xl border border-white/90 bg-white/75 backdrop-blur-2xl p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-white/70 transition cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center mb-6">
              <div className="p-3 rounded-2xl bg-emerald-400/25 border border-emerald-400/50 mb-3">
                <ShieldCheck className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Admin Login</h3>
              <p className="text-sm text-slate-600 mt-1">
                Enter your 4-digit PIN
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  4-Digit PIN
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    inputMode="numeric"
                    maxLength={4}
                    required
                    value={pin}
                    onChange={handlePinChange}
                    placeholder="••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-white/70 border border-white text-slate-900 text-center tracking-[0.5em] text-lg font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="text-sm font-medium text-rose-600 text-center">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={pin.length !== 4}
                className="w-full py-2.5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-950 font-semibold shadow-md shadow-emerald-400/35 transition cursor-pointer"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}