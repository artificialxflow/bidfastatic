import { Menu, Search, User, LogIn, Bell } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenAuth: () => void;
  onGoToAdmin: () => void;
  onSearch: (query: string) => void;
}

export default function Header({ onOpenAuth, onGoToAdmin, onSearch }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-brand-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Desktop Nav */}
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 bg-brand-navy rounded-xl flex items-center justify-center transform group-hover:rotate-[24deg] transition-transform duration-300">
                <span className="text-white font-black text-xl">B</span>
              </div>
              <h1 className="text-3xl font-[900] text-brand-navy tracking-tighter">بیدفا</h1>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#auctions" className="text-slate-500 hover:text-brand-navy font-bold text-sm transition-colors uppercase">مزایده‌ها</a>
              <a href="#categories" className="text-slate-500 hover:text-brand-navy font-bold text-sm transition-colors uppercase">دسته‌بندی‌ها</a>
              <a href="#how-it-works" className="text-slate-500 hover:text-brand-navy font-bold text-sm transition-colors uppercase">راهنما</a>
              <button onClick={onGoToAdmin} className="text-slate-400 hover:text-brand-orange font-bold text-[10px] uppercase tracking-widest border border-slate-200 px-3 py-1 rounded-lg transition-all">ورود ادمین</button>
            </nav>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-12">
            <div className="relative w-full">
              <input 
                type="text" 
                onChange={(e) => onSearch(e.target.value)}
                placeholder="جستجوی کالا، برند یا عتیقه..." 
                className="w-full pl-4 pr-12 py-3 bg-brand-gray-light border-2 border-brand-line rounded-xl focus:border-brand-navy focus:outline-none transition-all text-sm font-medium"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            <button onClick={onOpenAuth} className="hidden sm:block btn-outline py-2 font-bold">ورود</button>
            <button onClick={onOpenAuth} className="hidden sm:block btn-primary py-2 font-bold">ثبت‌نام رایگان</button>
            <button className="sm:hidden p-2 text-slate-600">
              <Search className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-brand-navy"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-white border-b-2 border-brand-line p-6 md:hidden z-50 shadow-xl"
          >
            <nav className="flex flex-col gap-4">
              <a href="#auctions" className="text-lg font-black text-brand-ink p-2 hover:bg-slate-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>مزایده‌ها</a>
              <a href="#categories" className="text-lg font-black text-brand-ink p-2 hover:bg-slate-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>دسته‌بندی‌ها</a>
              <a href="#how-it-works" className="text-lg font-black text-brand-ink p-2 hover:bg-slate-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>راهنما</a>
              <div className="border-t-2 border-brand-line pt-6 flex flex-col gap-3">
                <button onClick={() => { onOpenAuth(); setIsMenuOpen(false); }} className="btn-primary w-full">ثبت‌نام در بیدفا</button>
                <button onClick={() => { onOpenAuth(); setIsMenuOpen(false); }} className="btn-outline w-full">ورود به حساب</button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
