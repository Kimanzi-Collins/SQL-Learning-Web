import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Search, Menu, X, ChevronUp } from 'lucide-react';
import { sqlCategories } from './data/sqlCommands';
import CategorySection from './components/CategorySection';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('ddl');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const splashTimer = window.setTimeout(() => {
      setShowSplash(false);
    }, 2200);

    return () => window.clearTimeout(splashTimer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showSplash ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [showSplash]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategoryClick = (id: string) => {
    setActiveCategory(id);
    setSearchQuery('');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentCategory = sqlCategories.find((c) => c.id === activeCategory);

  // Filter commands based on search
  const filteredCategory = currentCategory
    ? {
        ...currentCategory,
        commands: searchQuery
          ? currentCategory.commands.filter(
              (cmd) =>
                cmd.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                cmd.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                cmd.example.toLowerCase().includes(searchQuery.toLowerCase())
            )
          : currentCategory.commands,
      }
    : null;

  // Global search across all categories
  const globalResults = searchQuery
    ? sqlCategories
        .map((cat) => ({
          ...cat,
          commands: cat.commands.filter(
            (cmd) =>
              cmd.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              cmd.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
              cmd.example.toLowerCase().includes(searchQuery.toLowerCase())
          ),
        }))
        .filter((cat) => cat.commands.length > 0)
    : [];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950"
          >
            <div className="flex flex-col items-center gap-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="relative"
              >
                <motion.div
                  animate={{ scale: [1, 1.05, 1], opacity: [0.45, 0.75, 0.45] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full bg-blue-600/30 blur-2xl"
                />
                <svg
                  viewBox="0 0 200 180"
                  className="relative w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_0_18px_rgba(239,68,68,0.55)]"
                  aria-label="Superman style loading icon"
                  role="img"
                >
                  <polygon
                    points="100,8 188,58 155,168 45,168 12,58"
                    fill="#c1121f"
                    stroke="#facc15"
                    strokeWidth="10"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M56 56 H144 L136 76 H90 C82 76 79 81 84 85 L119 110 C133 119 130 140 112 140 H54 L62 120 H107 C115 120 118 115 112 111 L77 86 C62 75 68 56 88 56 Z"
                    fill="#facc15"
                  />
                  <path
                    d="M88 86 H126 L120 98 H94 C88 98 86 100 88 103 L100 112 H74 L66 100 Z"
                    fill="#c1121f"
                  />
                </svg>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-sm sm:text-base font-semibold tracking-[0.2em] uppercase text-gray-300"
              >
                Made by Collins Mwandikwa........
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-emerald-500/3 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-800/60 bg-gray-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Database className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  SQL Visual Guide
                </h1>
                <p className="text-[10px] text-gray-500 -mt-0.5 tracking-wider uppercase">
                  Interactive Command Reference
                </p>
              </div>
            </div>

            {/* Search */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search SQL commands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-900/80 border border-gray-700/50 rounded-xl text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Category Tabs - Desktop */}
          <div className="hidden md:flex items-center gap-1 pb-3 -mt-1">
            {sqlCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer group"
                style={{
                  backgroundColor:
                    activeCategory === cat.id ? `${cat.color}15` : 'transparent',
                  color: activeCategory === cat.id ? cat.color : '#9ca3af',
                }}
              >
                <span className="flex items-center gap-2">
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="text-[10px] opacity-60 hidden lg:inline">
                    {cat.fullName}
                  </span>
                </span>
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-gray-800/60 bg-gray-950/95 backdrop-blur-xl z-40 relative"
          >
            <div className="px-4 py-3 space-y-1">
              {/* Mobile search */}
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search SQL commands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-900/80 border border-gray-700/50 rounded-xl text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500/50"
                />
              </div>

              {sqlCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all cursor-pointer"
                  style={{
                    backgroundColor:
                      activeCategory === cat.id ? `${cat.color}15` : 'transparent',
                    color: activeCategory === cat.id ? cat.color : '#9ca3af',
                  }}
                >
                  <span className="text-xl">{cat.icon}</span>
                  <div>
                    <div className="font-bold text-sm">{cat.name}</div>
                    <div className="text-xs opacity-60">{cat.fullName}</div>
                  </div>
                  <span
                    className="ml-auto text-xs px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                  >
                    {cat.commands.length}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Hero when no search */}
        {!searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-3">
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Master SQL
              </span>{' '}
              <span className="text-white">Commands</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
              Interactive visual guide to all SQL commands organized by category. Click any
              command to see syntax, examples, and visual demonstrations. Copy code with one click.
            </p>

            {/* Category summary cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mt-8">
              {sqlCategories.map((cat) => (
                <motion.button
                  key={cat.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer text-center ${
                    activeCategory === cat.id
                      ? 'border-opacity-40 shadow-lg'
                      : 'border-gray-700/30 hover:border-gray-600/50'
                  }`}
                  style={{
                    borderColor: activeCategory === cat.id ? cat.color : undefined,
                    backgroundColor: activeCategory === cat.id ? `${cat.color}08` : '#111827',
                    boxShadow: activeCategory === cat.id ? `0 0 20px ${cat.color}15` : 'none',
                  }}
                >
                  <div className="text-3xl mb-2">{cat.icon}</div>
                  <div className="font-extrabold text-lg" style={{ color: cat.color }}>
                    {cat.name}
                  </div>
                  <div className="text-[10px] text-gray-500 mt-0.5 leading-tight">
                    {cat.fullName}
                  </div>
                  <div
                    className="text-xs mt-2 font-semibold"
                    style={{ color: `${cat.color}aa` }}
                  >
                    {cat.commands.length} commands
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Search Results */}
        {searchQuery ? (
          <div className="space-y-10">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-300">
                Search results for{' '}
                <span className="text-indigo-400">"{searchQuery}"</span>
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {globalResults.reduce((acc, cat) => acc + cat.commands.length, 0)} commands
                found across {globalResults.length} categories
              </p>
            </div>
            {globalResults.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-400 text-lg">No commands found matching your search.</p>
                <p className="text-gray-500 text-sm mt-1">Try different keywords like "SELECT", "INSERT", or "GRANT".</p>
              </div>
            ) : (
              globalResults.map((cat) => (
                <CategorySection key={cat.id} category={cat} />
              ))
            )}
          </div>
        ) : (
          /* Active Category */
          filteredCategory && <CategorySection category={filteredCategory} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/40 py-8 mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            SQL Visual Guide — Interactive reference for DDL, DML, DQL, TCL & DCL commands
          </p>
          <div className="flex items-center justify-center gap-4 mt-3 flex-wrap">
            {sqlCategories.map((cat) => (
              <span
                key={cat.id}
                className="text-xs px-2 py-1 rounded-full"
                style={{ backgroundColor: `${cat.color}10`, color: `${cat.color}90` }}
              >
                {cat.icon} {cat.name}
              </span>
            ))}
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 w-12 h-12 bg-indigo-600 hover:bg-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/30 transition-colors z-50 cursor-pointer"
          >
            <ChevronUp className="w-5 h-5 text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
