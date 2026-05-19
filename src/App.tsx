import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gavel, Smartphone, Watch, Camera, Car, Palette, Diamond, CheckCircle2 } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import AuctionCard from './components/AuctionCard';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import AuthModal from './components/AuthModal';
import { Auction } from './types';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<Auction | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  // Sample Auction Data in state to allow "updates"
  const [auctions, setAuctions] = useState<Auction[]>([
    {
      id: '1',
      title: 'مک‌بوک پرو M3 Max با ۳۲ گیگابایت رم',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
      currentBid: 125000000,
      bidCount: 24,
      endTime: new Date(Date.now() + 1000 * 60 * 60 * 4), 
      category: 'تکنولوژی'
    },
    {
      id: '2',
      title: 'ساعت رولکس ساب‌مارینر نو (Ref 126610LN)',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800',
      currentBid: 850000000,
      bidCount: 12,
      endTime: new Date(Date.now() + 1000 * 60 * 60 * 2), 
      category: 'لوکس'
    },
    {
      id: '3',
      title: 'آیفون ۱۵ پرو تیتانیوم طبیعی - ۱ ترابایت',
      image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
      currentBid: 98000000,
      bidCount: 45,
      endTime: new Date(Date.now() + 1000 * 60 * 60 * 24), 
      category: 'موبایل'
    },
    {
      id: '4',
      title: 'تابلو نقاشی خط استاد بختیاری - اصل',
      image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800',
      currentBid: 45000000,
      bidCount: 8,
      endTime: new Date(Date.now() + 1000 * 60 * 60 * 8), 
      category: 'آنتیک'
    }
  ]);

  const categories = [
    { name: 'موبایل', icon: <Smartphone />, color: 'bg-blue-100 text-blue-600' },
    { name: 'ساعت', icon: <Watch />, color: 'bg-purple-100 text-purple-600' },
    { name: 'دوربین', icon: <Camera />, color: 'bg-green-100 text-green-600' },
    { name: 'خودرو', icon: <Car />, color: 'bg-orange-100 text-orange-600' },
    { name: 'آنتیک', icon: <Palette />, color: 'bg-amber-100 text-amber-600' },
    { name: 'جواهرات', icon: <Diamond />, color: 'bg-pink-100 text-pink-600' },
  ];

  const filteredAuctions = auctions.filter(a => {
    const matchesCategory = activeCategory ? a.category === activeCategory : true;
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePlaceBid = (auction: Auction) => {
    setSelectedAuction(auction);
    setShowBidModal(true);
    setBidAmount((auction.currentBid + 1000000).toString());
  };

  const submitBid = () => {
    if (!selectedAuction) return;
    const amount = parseInt(bidAmount);
    if (amount <= selectedAuction.currentBid) {
      alert('مبلغ پیشنهادی باید بیشتر از قیمت فعلی باشد.');
      return;
    }

    setAuctions(prev => prev.map(a => 
      a.id === selectedAuction.id 
        ? { ...a, currentBid: amount, bidCount: a.bidCount + 1 }
        : a
    ));
    
    setShowBidModal(false);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  if (isAdmin) {
    return (
      <div dir="rtl">
        <AdminPanel />
        <button 
          onClick={() => setIsAdmin(false)}
          className="fixed bottom-6 left-6 btn-primary shadow-2xl z-50 px-8"
        >
          بازگشت به سایت
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" dir="rtl">
      <Header onOpenAuth={() => setShowAuthModal(true)} onGoToAdmin={() => setIsAdmin(true)} onSearch={setSearchQuery} />
      
      <main className="flex-1">
        <div id="home">
          <Hero />
        </div>

        {/* Categories Section */}
        <section id="categories" className="py-16 bg-white border-b-2 border-brand-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-[900] text-brand-ink tracking-tighter">دسته‌بندی‌های محبوب</h2>
              <button 
                onClick={() => setActiveCategory(null)}
                className={`text-brand-navy font-black text-xs uppercase tracking-widest hover:text-brand-orange transition-colors ${!activeCategory ? 'opacity-50 pointer-events-none' : ''}`}
              >
                پاکسازی فیلتر
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
              {categories.map((cat, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -8 }}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`flex flex-col items-center gap-6 p-8 rounded-[32px] bg-brand-gray-light border-2 transition-all group cursor-pointer ${activeCategory === cat.name ? 'border-brand-navy ring-4 ring-brand-navy/5' : 'border-transparent hover:border-brand-navy'}`}
                >
                  <div className={`w-20 h-20 rounded-[24px] flex items-center justify-center ${cat.color} text-4xl group-hover:scale-110 transition-transform`}>
                    {cat.icon}
                  </div>
                  <span className={`font-black transition-colors ${activeCategory === cat.name ? 'text-brand-navy' : 'text-slate-500 group-hover:text-brand-navy'}`}>{cat.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Auctions Grid */}
        <section id="auctions" className="py-24 bg-brand-gray-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
              <div>
                <span className="text-brand-orange font-[900] tracking-[0.2em] uppercase text-[10px] mb-3 block">Auction Floor</span>
                <h2 className="text-5xl font-[900] text-brand-navy leading-none tracking-tighter">
                  {activeCategory ? `مزایده‌های ${activeCategory}` : 'جدیدترین پیشنهادها 🔥'}
                </h2>
              </div>
              <div className="flex bg-white p-1.5 rounded-2xl border-2 border-brand-line">
                <button className="px-8 py-2.5 bg-brand-navy text-white rounded-xl font-black text-xs uppercase transition-all shadow-lg shadow-brand-navy/20">جدیدترین</button>
                <button className="px-8 py-2.5 text-slate-400 font-black text-xs uppercase hover:text-brand-navy transition-colors">محبوب‌ترین</button>
              </div>
            </div>

            {filteredAuctions.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {filteredAuctions.map((auction) => (
                  <div key={auction.id} onClick={() => handlePlaceBid(auction)}>
                    <AuctionCard auction={auction} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center bg-white rounded-[32px] border-2 border-dashed border-brand-line">
                <p className="text-xl font-bold text-slate-400">موردی یافت نشد 🧐</p>
                <button onClick={() => setActiveCategory(null)} className="mt-4 text-brand-navy font-black hover:text-brand-orange transition-colors">مشاهده همه محصولات</button>
              </div>
            )}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-32 bg-white border-y-2 border-brand-line overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-4xl font-[900] text-brand-ink mb-6 tracking-tighter">چگونه در بیدفا برنده شویم؟</h2>
              <p className="text-slate-400 font-bold leading-loose">ساده‌ترین راه برای رسیدن به کالای رویایی شما با قیمت مناسب در ۳ مرحله هوشمندانه</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-16 relative">
              <Step number="۰۱" title="ایجاد حساب کاربری" desc="در کمتر از ۱ دقیقه ثبت‌نام کنید و حساب خود را برای شروع مزایده شارژ کنید." color="bg-brand-navy" />
              <Step number="۰۲" title="انتخاب کالا" desc="در میان صدها کالای متنوع جستجو کنید و کالاهای مورد علاقه خود را انتخاب کنید." color="bg-brand-orange" />
              <Step number="۰۳" title="ثبت پیشنهاد برنده" desc="در مزایده شرکت کنید، پیشنهاد بدهید و کالا را مال خود کنید." color="bg-brand-green" />
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Admin Panel Toggle (for testing) */}
      <button 
        onClick={() => setIsAdmin(true)}
        className="fixed bottom-6 left-6 bg-white border-2 border-brand-navy text-brand-navy px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all z-40 shadow-2xl"
      >
        مشاهده پنل مدیریت
      </button>

      {/* Bid Modal */}
      <AnimatePresence>
        {showBidModal && selectedAuction && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBidModal(false)}
              className="absolute inset-0 bg-brand-ink/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] overflow-hidden shadow-2xl"
            >
              <div className="bg-brand-navy p-8 text-white flex justify-between items-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-12 -translate-y-12"></div>
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-12 h-12 bg-brand-orange rounded-2xl flex items-center justify-center shadow-lg transform -rotate-12">
                    <Gavel className="w-6 h-6 rotate-12" />
                  </div>
                  <h3 className="text-2xl font-[900]">ثبت پیشنهاد</h3>
                </div>
                <button onClick={() => setShowBidModal(false)} className="p-2 hover:bg-white/20 rounded-xl transition-colors relative z-10">
                  <X />
                </button>
              </div>
              
              <div className="p-10">
                <div className="flex gap-6 mb-10 pb-10 border-b border-brand-line">
                  <img src={selectedAuction.image} className="w-24 h-24 rounded-3xl object-cover border-4 border-brand-gray-light" referrerPolicy="no-referrer" />
                  <div className="flex flex-col justify-center">
                    <span className="text-[10px] font-black text-brand-orange uppercase tracking-widest mb-1">{selectedAuction.category}</span>
                    <h4 className="font-[800] text-brand-ink text-lg leading-snug mb-2">{selectedAuction.title}</h4>
                    <p className="text-slate-400 text-xs font-bold">آخرین پیشنهاد: <span className="text-brand-green font-black">{new Intl.NumberFormat('fa-IR').format(selectedAuction.currentBid)} تومان</span></p>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3 px-2">
                    <label className="text-sm font-black text-brand-ink uppercase tracking-wider">مبلغ پیشنهادی (تومان)</label>
                    <span className="text-[10px] font-black text-slate-300">گام مزایده: ۱,۰۰۰,۰۰۰</span>
                  </div>
                  <input 
                    type="number" 
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder="مبلغ را وارد کنید..."
                    className="w-full px-6 py-5 bg-brand-gray-light border-2 border-brand-line rounded-[24px] focus:border-brand-navy focus:outline-none transition-all text-2xl font-black text-center text-brand-navy shadow-inner"
                  />
                  <div className="flex justify-center gap-2 mt-4">
                    {[1, 5, 10].map(val => (
                      <button 
                        key={val}
                        onClick={() => setBidAmount((selectedAuction.currentBid + (val * 1000000)).toString())}
                        className="px-4 py-2 bg-slate-50 border border-brand-line rounded-xl text-xs font-black text-slate-500 hover:bg-brand-navy hover:text-white transition-all shadow-sm"
                      >
                        +{val} میلیون
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={submitBid}
                  className="w-full btn-primary py-5 text-xl shadow-2xl shadow-brand-orange/30 group"
                >
                  <span className="group-hover:scale-110 transition-transform inline-block">ارسال پیشنهاد نهایی</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />

      {/* Notification Toast */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-brand-navy text-white px-8 py-5 rounded-[24px] shadow-2xl z-[150] flex items-center gap-4 min-w-[300px] border-2 border-white/10"
          >
            <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="font-black text-lg leading-none mb-1">تبریک!</p>
              <p className="text-xs font-bold text-white/60">پیشنهاد شما با موفقیت در سیستم ثبت شد.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Step({ number, title, desc, color }: { number: string, title: string, desc: string, color: string }) {
  return (
    <div className="flex flex-col items-center text-center group cursor-default">
      <div className={`w-20 h-20 ${color} rounded-[32px] flex items-center justify-center text-white text-4xl font-[900] mb-8 shadow-2xl transform rotate-[15deg] group-hover:rotate-0 transition-all duration-500 border-4 border-white`}>
        <span className="-rotate-[15deg] group-hover:rotate-0 transition-all duration-500">{number}</span>
      </div>
      <h3 className="text-2xl font-[900] text-brand-ink mb-6 group-hover:text-brand-navy transition-colors">{title}</h3>
      <p className="text-slate-400 font-bold leading-loose max-w-xs">{desc}</p>
    </div>
  );
}
