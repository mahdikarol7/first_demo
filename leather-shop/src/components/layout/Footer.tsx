"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, Truck, Shield, RotateCcw, Headphones, Download, Star, MessageCircle, CreditCard, BadgeCheck, Globe, Smartphone } from "lucide-react"

const footerSections = {
  services: [
    { label: "فروشگاه نووا", href: "/", description: "کیف و کفش چرم طبیعی" },
    { label: "تماس با ما", href: "/contact", description: "پشتیبانی ۲۴ ساعته" },
    { label: "شرایط و قوانین", href: "/terms", description: "قوانین استفاده از سایت" },
    { label: "حریم خصوصی", href: "/privacy", description: "سیاست حفظ حریم خصوصی" },
    { label: "فرصت‌های شغلی", href: "/careers", description: "به تیم ما بپیوندید" },
    { label: "بلاگ نووا", href: "/blog", description: "مقالات و راهنماها" },
  ],
  help: [
    { label: "راهنمای خرید", href: "/help/guide", description: "نحوه سفارش دادن" },
    { label: "پرسش‌های متداول", href: "/help/faq", description: "جوابات سوالات رایج" },
    { label: "روش‌های پرداخت", href: "/help/payment", description: "پرداخت آنلاین و درب منزل" },
    { label: "ارسال و تحویل", href: "/help/shipping", description: "شرایط ارسال کالا" },
    { label: "استبدال و مرجوعی", href: "/help/returns", description: "۷ روز ضمانت بازگشت" },
    { label: "گارانتی کالا", href: "/help/warranty", description: "ضمانت اصالت کالا" },
  ],
  account: [
    { label: "حساب کاربری من", href: "/account", description: "مدیریت پروفایل" },
    { label: "سفارش‌های من", href: "/account/orders", description: "پیگیری سفارش‌ها" },
    { label: "علاقه‌مندی‌ها", href: "/favorites", description: "محصولات ذخیره شده" },
    { label: "آدرس‌ها", href: "/account/addresses", description: "مدیریت آدرس‌ها" },
    { label: "تاریخچه خرید", href: "/account/history", description: "مشاهده خریدهای قبلی" },
    { label: "تنظیمات", href: "/account/settings", description: "تنظیمات حساب" },
  ],
}

// Custom SVG icons for social media
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
)

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M22 2L2 22l5-1 5 1 5-1 5 1 5-1 5 1 5-1 5 1-7-7-7-7 7-7-7-7z" />
  </svg>
)

const features = [
  { icon: Truck, title: "ارسال رایگان", desc: "برای سفارش‌های بالای ۲ میلیون تومان" },
  { icon: BadgeCheck, title: "اصالت کالا", desc: "۱۰۰٪ اورجینال و چرم طبیعی" },
  { icon: RotateCcw, title: "استبدال آسان", desc: "۷ روزه بدون دردسر" },
  { icon: Shield, title: "پشتیبانی ۲۴/۷", desc: "همیشه در خدمتیم" },
  { icon: CreditCard, title: "پرداخت امن", desc: "درگاه‌های بانکی معتبر" },
  { icon: Star, title: "برنامه وفاداری", desc: "امتیاز با هر خرید" },
]

const paymentMethods = [
  { name: "ماستر کارت", icon: CreditCard },
  { name: "ویزا", icon: CreditCard },
  { name: "شتاب", icon: CreditCard },
  { name: "پاسارگاد", icon: CreditCard },
  { name: "س Parlamento", icon: CreditCard },
  { name: "ملت", icon: CreditCard },
]

export function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200" role="contentinfo">
      {/* Trust Badges */}
      <div className="bg-white border-b border-neutral-200">
        <div className="container-dk py-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href="#"
                className="flex flex-col items-center gap-3 text-center group"
              >
                <span className="w-11 h-11 rounded-full bg-leather-50 ring-1 ring-leather-100 flex items-center justify-center transition-colors group-hover:bg-leather-100">
                  <feature.icon className="h-5 w-5 text-leather-600" />
                </span>
                <div>
                  <p className="font-semibold text-neutral-900 text-sm">{feature.title}</p>
                  <p className="text-neutral-500 text-xs mt-0.5">{feature.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="bg-neutral-50 py-10 lg:py-16">
        <div className="container-dk">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2 xl:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-6" aria-label="NOVA - صفحه اصلی">
                <div className="w-10 h-10 rounded-lg bg-black-900 flex items-center justify-center">
                  <span className="font-bold text-white text-xl">ن</span>
                </div>
                <span className="font-bold text-xl text-neutral-900">NOVA</span>
              </Link>
              <p className="text-neutral-600 text-sm leading-relaxed mb-6 max-w-xs">
                فروشگاه آنلاین کیف و کفش چرم طبیعی با کیفیت بالا، طراحی مدرن و ارسال سریع به سراسر ایران.
              </p>

              {/* Newsletter */}
              <div className="mb-6 rounded-xl bg-white p-4 ring-1 ring-leather-100">
                <p className="font-medium text-neutral-900 text-sm mb-1">خبرنامه نووا</p>
                <p className="text-neutral-500 text-xs mb-3">تخفیف‌ها، کالکشن‌های جدید و اخبار را اول شما می‌دانیم</p>
                <form className="flex gap-2" action="/newsletter" method="POST">
                  <input
                    type="email"
                    placeholder="ایمیل خود را وارد کنید"
                    className="input-dk flex-1 py-2.5 text-sm"
                    required
                  />
                  <button type="submit" className="btn-luxe px-4 py-2.5 whitespace-nowrap border-0">
                    عضویت
                  </button>
                </form>
              </div>

              {/* App Download */}
              <div>
                <p className="font-medium text-neutral-900 text-sm mb-3">اپلیکیشن نووا</p>
                <div className="flex gap-3">
                  <a href="#" className="flex items-center gap-2 px-3 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors" aria-label="دانلود از کافه بازار">
                    <Smartphone className="h-5 w-5" />
                    <div className="text-left">
                      <p className="text-xs text-neutral-400">دانلود از</p>
                      <p className="font-medium text-sm">کافه بازار</p>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-2 px-3 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors" aria-label="دانلود از مایکت">
                    <Smartphone className="h-5 w-5" />
                    <div className="text-left">
                      <p className="text-xs text-neutral-400">دانلود از</p>
                      <p className="font-medium text-sm">مایکت</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-neutral-900 mb-4">خدمات نووا</h4>
              <nav aria-label="خدمات">
                <ul className="space-y-2.5">
                  {footerSections.services.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="flex items-start gap-2 text-sm text-neutral-600 hover:text-leather-600 transition-colors group">
                        <span className="text-neutral-400 group-hover:text-leather-500 transition-colors">•</span>
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Help */}
            <div>
              <h4 className="font-bold text-neutral-900 mb-4">راهنما و پشتیبانی</h4>
              <nav aria-label="راهنما">
                <ul className="space-y-2.5">
                  {footerSections.help.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="flex items-start gap-2 text-sm text-neutral-600 hover:text-leather-600 transition-colors group">
                        <span className="text-neutral-400 group-hover:text-leather-500 transition-colors">•</span>
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Account */}
            <div>
              <h4 className="font-bold text-neutral-900 mb-4">حساب کاربری</h4>
              <nav aria-label="حساب کاربری">
                <ul className="space-y-2.5">
                  {footerSections.account.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="flex items-start gap-2 text-sm text-neutral-600 hover:text-leather-600 transition-colors group">
                        <span className="text-neutral-400 group-hover:text-leather-500 transition-colors">•</span>
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold text-neutral-900 mb-4">در شبکه‌های اجتماعی</h4>
              <nav aria-label="شبکه‌های اجتماعی">
                <ul className="space-y-2.5">
                  <li>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-neutral-600 hover:text-leather-600 transition-colors group" aria-label="اینستاگرام">
                      <InstagramIcon />
                      <span>اینستاگرام</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://telegram.me" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-neutral-600 hover:text-leather-600 transition-colors group" aria-label="تلگرام">
                      <TelegramIcon />
                      <span>تلگرام</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-neutral-600 hover:text-leather-600 transition-colors group" aria-label="توییتر (X)">
                      <TwitterIcon />
                      <span>توییتر (X)</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-neutral-600 hover:text-leather-600 transition-colors group" aria-label="لینکدین">
                      <LinkedinIcon />
                      <span>لینکدین</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-neutral-600 hover:text-leather-600 transition-colors group" aria-label="یوتیوب">
                      <YoutubeIcon />
                      <span>یوتیوب</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-white border-t border-neutral-200">
        <div className="container-dk py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Copyright & Info */}
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 text-neutral-500 text-sm">
              <p>© {new Date().getFullYear()} نووا. تمام حقوق محفوظ است.</p>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>تهران، خیابان ولیعصر، پلاک ۱۲۳</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+982112345678" className="hover:text-leather-600 transition-colors">۰۲۱-۱۲۳۴۵۶۷۸</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:support@nova.ir" className="hover:text-leather-600 transition-colors">support@nova.ir</a>
              </div>
            </div>

            {/* Payment Methods & Certificates */}
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-4">
              <div className="flex items-center gap-2" aria-label="روش‌های پرداخت">
                <span className="text-xs font-medium text-neutral-500">پرداخت با:</span>
                <div className="flex items-center gap-2">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.name}
                      className="w-12 h-7 rounded bg-neutral-100 border border-neutral-200 flex items-center justify-center text-xs font-bold text-neutral-500"
                      title={method.name}
                    >
                      {method.name.slice(0, 3).toUpperCase()}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2" aria-label="نمادها و مجوزها">
                <span className="text-xs font-medium text-neutral-500">مجوزها:</span>
                <div className="flex items-center gap-2">
                  <div className="w-14 h-7 rounded bg-neutral-100 border border-neutral-200 flex items-center justify-center text-xs font-medium text-neutral-500">
                    نماد اعتماد
                  </div>
                  <div className="w-14 h-7 rounded bg-neutral-100 border border-neutral-200 flex items-center justify-center text-xs font-medium text-neutral-500">
                    ساماندهی
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}