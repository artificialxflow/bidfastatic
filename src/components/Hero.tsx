import { ArrowLeft, Gavel, Timer, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-16 sm:py-24">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 border-8 border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-brand-orange text-white px-3 py-1 rounded-md text-xs font-black mb-6 inline-block uppercase tracking-wider">فرصت طلایی</span>
            <h1 className="hero-title-bold text-white mb-8">
              گوشی هوشمند <br />
              <span className="text-brand-orange">سامسونگ S24 Ultra</span>
            </h1>
            <p className="text-white/80 text-lg sm:text-xl mb-12 max-w-lg leading-relaxed font-medium">
              شروع قیمت از ۱۰ میلیون تومان! همین حالا پیشنهاد خود را ثبت کنید و برنده این مزایده استثنایی باشید.
            </p>
            
            <div className="flex flex-wrap gap-6 items-center">
              <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/10">
                <p className="text-[10px] text-white/60 uppercase font-black mb-1">زمان باقیمانده</p>
                <p className="text-3xl font-black text-white">۰۴:۱۲:۵۹</p>
              </div>
              <button className="btn-primary text-xl px-12 py-5 shadow-2xl shadow-brand-orange/40">
                ثبت پیشنهاد
              </button>
            </div>

            <div className="mt-16 flex gap-12 items-center">
              <div className="flex -space-x-4 space-x-reverse">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/150?u=${i + 10}`} 
                    className="w-14 h-14 rounded-full border-4 border-brand-navy object-cover"
                    alt="user"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <p className="text-white font-black text-lg">۱۰,۰۰۰+</p>
                <p className="text-white/50 text-xs font-bold uppercase tracking-widest">کاربران فعال امروز</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800" 
                alt="Auction Banner" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="bg-brand-orange text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">پیشنهاد ویژه</span>
                    <h3 className="text-white text-2xl font-bold">کنسول بازی کلاسیک نینتندو</h3>
                  </div>
                  <div className="text-left">
                    <p className="text-slate-300 text-xs">بالاترین پیشنهاد</p>
                    <p className="text-brand-orange text-2xl font-black">۱۲,۵۰۰,۰۰۰ تومان</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20"
            >
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500">برندگان خوش‌شانس</p>
                <p className="text-sm font-bold">بیش از ۵۰۰ برنده در هفته</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20"
            >
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Timer className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500">زمان باقیمانده</p>
                <p className="text-sm font-bold">۰۴:۱۲:۴۵</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
