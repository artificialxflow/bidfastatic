import { Instagram, Twitter, MessageCircle, Mail, MapPin, Phone, ShieldCheck, Award, CreditCard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo and About */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl">B</span>
              </div>
              <h2 className="text-2xl font-black text-white tracking-tighter font-sans">بیدفا</h2>
            </div>
            <p className="text-slate-400 leading-loose">
              بیدفا، پیشرو در ارائه خدمات مزایده آنلاین در ایران. ما با فراهم آوردن محیطی امن و رقابتی، فرصتی برابر برای خرید کالاهای باارزش به شما می‌دهیم.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Instagram />} />
              <SocialIcon icon={<Twitter />} />
              <SocialIcon icon={<MessageCircle />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-black text-lg mb-8">دسترسی سریع</h3>
            <ul className="flex flex-col gap-4">
              <li><FooterLink label="مزایده‌های جاری" /></li>
              <li><FooterLink label="دسته‌بندی‌ها" /></li>
              <li><FooterLink label="سوالات متداول" /></li>
              <li><FooterLink label="قوانین و مقررات" /></li>
              <li><FooterLink label="تماس با ما" /></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-black text-lg mb-8">ارتباط با ما</h3>
            <ul className="flex flex-col gap-6">
              <li className="flex items-start gap-4">
                <MapPin className="text-brand-orange shrink-0" />
                <span>تهران، خیابان آزادی، برج فناوری، طبقه ۴، واحد ۴۰۲</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-brand-orange shrink-0" />
                <span dir="ltr">+۹۸ ۲۱ ۲۸۴۲ ۱۹۰۰</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-brand-orange shrink-0" />
                <span>info@bidfa.ir</span>
              </li>
            </ul>
          </div>

          {/* Trust Badges */}
          <div>
            <h3 className="text-white font-black text-lg mb-8">نمادهای اعتماد</h3>
            <div className="grid grid-cols-3 gap-3">
              <TrustBadge icon={<ShieldCheck />} label="امنیت کامل" />
              <TrustBadge icon={<Award />} label="برترین برند" />
              <TrustBadge icon={<CreditCard />} label="درگاه شتاب" />
            </div>
            <div className="mt-8 bg-white/5 p-4 rounded-2xl flex items-center justify-center border border-white/5">
              <p className="text-xs text-slate-500 text-center leading-relaxed">
                تمامی حقوق مادی و معنوی این پلتفرم متعلق به مجموعه بیدفا می‌باشد.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">© ۱۴۰۳ بیدفا | طراحی با ❤️ برای برندگان</p>
          <div className="flex gap-6 text-xs">
            <a href="#" className="hover:text-white">حریم خصوصی</a>
            <a href="#" className="hover:text-white">شرایط استفاده</a>
            <a href="#" className="hover:text-white">نقشه سایت</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label }: { label: string }) {
  return (
    <a href="#" className="flex items-center gap-2 group transition-colors hover:text-white">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-orange scale-0 group-hover:scale-100 transition-transform"></div>
      <span>{label}</span>
    </a>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all transform hover:-translate-y-1">
      {icon}
    </a>
  );
}

function TrustBadge({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-full aspect-square bg-white/5 rounded-xl flex items-center justify-center text-slate-500 hover:text-brand-orange border border-white/5 transition-colors">
        {icon}
      </div>
      <span className="text-[10px] text-center">{label}</span>
    </div>
  );
}
