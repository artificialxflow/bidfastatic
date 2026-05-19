import { 
  BarChart3, 
  Users, 
  Gavel, 
  TrendingUp, 
  MessageSquare, 
  Settings, 
  LogOut,
  Bell,
  Search,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import { Stat } from '../types';

export default function AdminPanel() {
  const stats: Stat[] = [
    { label: 'کل فروش', value: '۱۲۵,۸۰۰,۰۰۰', change: '+۱۲%', trend: 'up' },
    { label: 'مزایده‌های فعال', value: '۴۸', change: '+۵', trend: 'up' },
    { label: 'کاربران آنلاین', value: '۱,۲۴۰', change: '-۲%', trend: 'down' },
    { label: 'پیشنهادات امروز', value: '۸۵۰', change: '+۱۸%', trend: 'up' },
  ];

  const recentAuctions = [
    { id: '#102', user: 'علی علوی', item: 'آنتیک چایخوری', bid: '۵,۴۰۰,۰۰۰', time: '۱۰ دقیقه پیش', status: 'active' },
    { id: '#101', user: 'مریم حسینی', item: 'ساعت لاکچری', bid: '۱۲,۰۰۰,۰۰۰', time: '۲۵ دقیقه پیش', status: 'success' },
    { id: '#099', user: 'رضا سهرابی', item: 'گوشی موبایل', bid: '۸,۷۰۰,۰۰۰', time: '۱ ساعت پیش', status: 'failed' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-l-2 border-brand-line fixed h-full transition-all">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-navy rounded-xl flex items-center justify-center">
              <span className="text-white font-[900] text-xl">B</span>
            </div>
            <span className="text-2xl font-[900] text-brand-navy tracking-tighter">بیدفا</span>
          </div>
        </div>

        <nav className="flex-1 px-4 flex flex-col gap-1">
          <NavItem icon={<BarChart3 />} label="داشبورد" active />
          <NavItem icon={<Gavel />} label="مدیریت مزایده‌ها" />
          <NavItem icon={<Users />} label="کاربران" />
          <NavItem icon={<MessageSquare />} label="پیام‌ها" />
          <NavItem icon={<Settings />} label="تنظیمات" />
        </nav>

        <div className="p-6 mt-auto">
          <button className="w-full flex items-center gap-3 p-4 text-slate-400 hover:text-brand-navy hover:bg-slate-50 rounded-xl transition-all font-bold">
            <LogOut className="w-5 h-5" />
            <span>خروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:mr-72 p-4 sm:p-10">
        {/* Top Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-[900] text-brand-ink mb-1">پنل پایش لحظه‌ای 📊</h1>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">گزارش وضعیت امروز بیدفا</p>
          </div>
          
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-80">
              <input 
                type="text" 
                placeholder="جستجو در پنل..." 
                className="w-full pr-12 pl-4 py-3 bg-white border-2 border-brand-line rounded-xl focus:border-brand-navy focus:outline-none transition-all font-bold text-sm"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
            </div>
            <button className="relative p-3 bg-white border-2 border-brand-line rounded-xl text-slate-400 hover:text-brand-navy hover:border-brand-navy transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-3 h-3 bg-brand-orange rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[24px] border-2 border-brand-line shadow-none hover:border-brand-navy transition-all group"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="p-3 bg-brand-gray-light rounded-2xl group-hover:bg-brand-navy group-hover:text-white transition-colors">
                  {i === 0 && <TrendingUp className="w-6 h-6" />}
                  {i === 1 && <Gavel className="w-6 h-6" />}
                  {i === 2 && <Users className="w-6 h-6" />}
                  {i === 3 && <MessageSquare className="w-6 h-6" />}
                </div>
                <span className={`text-[10px] font-black px-2 py-1 rounded-md ${stat.trend === 'up' ? 'bg-green-50 text-brand-green' : 'bg-red-50 text-red-500'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-3xl font-[900] text-brand-ink">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        {/* Main Grid Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity Table */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h2 className="text-lg font-black text-slate-800">مزایده‌های اخیر</h2>
              <button className="text-brand-orange text-sm font-bold flex items-center gap-1">
                <Plus className="w-4 h-4" />
                <span>مزایده جدید</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">کاربر</th>
                    <th className="px-6 py-4">کالا</th>
                    <th className="px-6 py-4">آخرین پیشنهاد</th>
                    <th className="px-6 py-4">وضعیت</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {recentAuctions.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={`https://i.pravatar.cc/150?u=${row.id}`} className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                          <span className="font-bold text-slate-700 text-sm">{row.user}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-600">{row.item}</td>
                      <td className="px-6 py-4">
                        <span className="font-black text-brand-navy">{row.bid} تومان</span>
                      </td>
                      <td className="px-6 py-4">
                        {row.status === 'active' && <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold">فعال</span>}
                        {row.status === 'success' && <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold">تایید شده</span>}
                        {row.status === 'failed' && <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-bold">لغو شده</span>}
                      </td>
                      <td className="px-6 py-4">
                        <button className="p-2 text-slate-400 hover:text-slate-600"><MoreVertical className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* User Log Section */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-lg font-black text-slate-800 mb-6 font-sans">آخرین فعالیت‌ها</h2>
            <div className="space-y-6">
              <ActivityLog icon="🔥" text="پیشنهاد جدید توسط رضا در مزایده نینتندو ثبت شد." time="۲ دقیقه پیش" />
              <ActivityLog icon="✅" text="مزایده شماره ۴۵ با موفقیت به پایان رسید." time="۱۵ دقیقه پیش" />
              <ActivityLog icon="👤" text="کاربر جدید به پلتفرم بیدفا پیوست." time="۳۰ دقیقه پیش" />
              <ActivityLog icon="⚠️" text="قیمت پایه مزایده دوربین لایکا تغییر کرد." time="۱ ساعت پیش" />
            </div>
            <button className="w-full mt-8 py-3 text-slate-500 font-bold border-2 border-slate-100 rounded-2xl hover:bg-slate-50 transition-all">
              مشاهده همه لاگ‌ها
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${active ? 'bg-brand-orange text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
      <span className="w-6 h-6">{icon}</span>
      <span className="font-bold">{label}</span>
      {active && <div className="mr-auto w-1.5 h-1.5 bg-white rounded-full"></div>}
    </a>
  );
}

function ActivityLog({ icon, text, time }: { icon: string, text: string, time: string }) {
  return (
    <div className="flex gap-4">
      <div className="shrink-0 w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-lg">{icon}</div>
      <div>
        <p className="text-sm font-medium text-slate-700 leading-relaxed">{text}</p>
        <span className="text-[10px] text-slate-400 mt-1 block">{time}</span>
      </div>
    </div>
  );
}
