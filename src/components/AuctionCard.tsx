import { Heart, Timer, Gavel, Users } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Auction } from '../types';

interface AuctionCardProps {
  auction: Auction;
}

export default function AuctionCard({ auction }: AuctionCardProps) {
  const [timeLeft, setTimeLeft] = useState<{h: number, m: number, s: number}>({h: 0, m: 0, s: 0});
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = auction.endTime.getTime() - now;
      
      if (distance < 0) {
        clearInterval(timer);
        return;
      }
      
      setTimeLeft({
        h: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        m: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        s: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [auction.endTime]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="card-standard group flex flex-col h-full bg-white hover:border-brand-navy shadow-none hover:shadow-2xl hover:shadow-brand-navy/5"
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden m-2 rounded-xl">
        <img 
          src={auction.image} 
          alt={auction.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        
        {/* Timer Overlay */}
        <div className="absolute bottom-3 left-3 z-10">
          <div className="bg-brand-ink/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg flex items-center gap-2 font-mono text-xs border border-white/20">
            <Timer className="w-3.5 h-3.5 text-brand-orange" />
            <span>{timeLeft.h.toString().padStart(2, '۰')}:{timeLeft.m.toString().padStart(2, '۰')}:{timeLeft.s.toString().padStart(2, '۰')}</span>
          </div>
        </div>

        <div className="absolute top-3 right-3 z-10">
          <button 
            onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
            className={`p-2 rounded-lg backdrop-blur-md transition-all ${isLiked ? 'bg-red-500 text-white' : 'bg-white/80 text-brand-ink hover:bg-white'}`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
            {auction.category}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span className="text-[10px] font-bold text-slate-400">{auction.bidCount} پیشنهاد</span>
        </div>

        <h3 className="text-lg font-[800] text-brand-ink mb-4 line-clamp-2 leading-snug group-hover:text-brand-navy transition-colors">
          {auction.title}
        </h3>
        
        <div className="mt-auto pt-6 border-t border-brand-line flex justify-between items-end">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">بالاترین پیشنهاد</p>
            <p className="text-brand-green font-[900] text-xl leading-none">{formatPrice(auction.currentBid)}</p>
          </div>
          <button className="p-3 bg-brand-navy text-white rounded-xl hover:bg-brand-orange transition-colors shadow-lg shadow-brand-navy/20">
            <Gavel className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
