import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0D0220] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FF2E9F] to-[#FF8FCF] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">A</span>
              </div>
              <span className="text-white font-bold text-2xl">AuratRides</span>
            </div>
            <p className="text-white/60 mb-6 max-w-sm">
              {t('tagline')}
            </p>
            <p className="text-white/40 text-sm mb-6">
              Born in Pakistan. Built for the world.
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#FF2E9F]/20 rounded-lg flex items-center justify-center text-white/60 hover:text-[#FF2E9F] transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#FF2E9F]/20 rounded-lg flex items-center justify-center text-white/60 hover:text-[#FF2E9F] transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#FF2E9F]/20 rounded-lg flex items-center justify-center text-white/60 hover:text-[#FF2E9F] transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#FF2E9F]/20 rounded-lg flex items-center justify-center text-white/60 hover:text-[#FF2E9F] transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#FF2E9F]/20 rounded-lg flex items-center justify-center text-white/60 hover:text-[#FF2E9F] transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-white/60 hover:text-[#FF2E9F] transition-all">{t('home')}</Link></li>
              <li><Link to="/markets" className="text-white/60 hover:text-[#FF2E9F] transition-all">{t('markets')}</Link></li>
              <li><Link to="/services" className="text-white/60 hover:text-[#FF2E9F] transition-all">{t('services')}</Link></li>
              <li><Link to="/safety" className="text-white/60 hover:text-[#FF2E9F] transition-all">{t('safety')}</Link></li>
              <li><Link to="/drive" className="text-white/60 hover:text-[#FF2E9F] transition-all">{t('drive')}</Link></li>
              <li><Link to="/about" className="text-white/60 hover:text-[#FF2E9F] transition-all">{t('about')}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-[#FF2E9F] transition-all">Ride Hailing</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#FF2E9F] transition-all">Food Delivery</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#FF2E9F] transition-all">Business Delivery</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#FF2E9F] transition-all">Corporate Shuttles</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#FF2E9F] transition-all">Become a Captain</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <Mail className="w-5 h-5 text-[#FF2E9F] mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@auratrides.com" className="text-white/60 hover:text-[#FF2E9F] transition-all">
                  hello@auratrides.com
                </a>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <Phone className="w-5 h-5 text-[#FF2E9F] mt-0.5 flex-shrink-0" />\n                <a href="tel:+923001234567" className="text-white/60 hover:text-[#FF2E9F] transition-all">
                  +92 300 1234567
                </a>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <MapPin className="w-5 h-5 text-[#FF2E9F] mt-0.5 flex-shrink-0" />\n                <span className="text-white/60">
                  Global Headquarters<br />Karachi, Pakistan
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-white/40 text-sm">
              © 2025 AuratRides. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 rtl:space-x-reverse text-sm">
              <a href="#" className="text-white/40 hover:text-[#FF2E9F] transition-all">Privacy Policy</a>
              <a href="#" className="text-white/40 hover:text-[#FF2E9F] transition-all">Terms of Service</a>
              <a href="#" className="text-white/40 hover:text-[#FF2E9F] transition-all">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
