import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, ArrowLeft } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-ink/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[32px] overflow-hidden shadow-2xl"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-[900] text-brand-navy">
                  {mode === 'login' ? 'خوش آمدید' : 'ساخت حساب کاربری'}
                </h3>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4">
                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">نام و نام خانوادگی</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="نام خود را وارد کنید..."
                        className="w-full pl-4 pr-12 py-3.5 bg-brand-gray-light border-2 border-brand-line rounded-xl focus:border-brand-navy focus:outline-none transition-all font-bold text-sm"
                      />
                      <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    </div>
                  </div>
                )}
                
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">ایمیل یا شماره موبایل</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="ایمیل خود را وارد کنید..."
                      className="w-full pl-4 pr-12 py-3.5 bg-brand-gray-light border-2 border-brand-line rounded-xl focus:border-brand-navy focus:outline-none transition-all font-bold text-sm"
                    />
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">رمز عبور</label>
                  <div className="relative">
                    <input 
                      type="password" 
                      placeholder="رمز عبور خود را وارد کنید..."
                      className="w-full pl-4 pr-12 py-3.5 bg-brand-gray-light border-2 border-brand-line rounded-xl focus:border-brand-navy focus:outline-none transition-all font-bold text-sm"
                    />
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                </div>
              </div>

              <button className="w-full btn-primary py-4 mt-8 text-lg">
                {mode === 'login' ? 'ورود به بیدفا' : 'ثبت‌نام'}
              </button>

              <div className="mt-8 pt-8 border-t border-brand-line text-center">
                <p className="text-slate-400 text-sm font-bold">
                  {mode === 'login' ? 'هنوز عضو نشده‌اید؟' : 'قبلاً ثبت‌نام کرده‌اید؟'}
                  <button 
                    onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                    className="mr-2 text-brand-navy font-black hover:text-brand-orange transition-colors"
                  >
                    {mode === 'login' ? 'ساخت حساب رایگان' : 'ورود به حساب'}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
