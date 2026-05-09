import { motion } from 'framer-motion';
import { ArrowRight, Shield, Car, Package, Building2, Globe, Star, Users, Zap, CheckCircle2, Play, Apple } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

export default function Home() {
  const { t } = useLanguage();

  const markets = [
    { flag: '🇵🇰', name: 'Pakistan' },
    { flag: '🇸🇦', name: 'Saudi Arabia' },
    { flag: '🇧🇩', name: 'Bangladesh' },
    { flag: '🇳🇬', name: 'Nigeria' },
    { flag: '🇮🇩', name: 'Indonesia' },
    { flag: '🇦🇪', name: 'UAE' },
    { flag: '🇪🇬', name: 'Egypt' },
    { flag: '🇲🇾', name: 'Malaysia' }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Safety First',
      description: '100% female drivers with rigorous background checks and real-time tracking'
    },
    {
      icon: Car,
      title: 'Multi-Vehicle',
      description: 'Bikes, cars, and rickshaws — choose what fits your budget and comfort'
    },
    {
      icon: Package,
      title: 'Business Delivery',
      description: 'Home chefs, boutiques, and handicrafts delivered by women, for women'
    },
    {
      icon: Building2,
      title: 'Culturally Localized',
      description: 'Designed for local needs with respect for cultural values'
    }
  ];

  const stats = [
    { value: '2M+', label: 'Women Served' },
    { value: '50K+', label: 'Female Captains' },
    { value: '4.9', label: 'App Rating' },
    { value: '0', label: 'Safety Incidents' }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A0535] via-[#2D1050] to-[#1A0535]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,46,159,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,143,207,0.1),transparent_50%)]" />

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF2E9F]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF8FCF]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-[#FF2E9F] rounded-full animate-pulse" />
                <span className="text-[#FF8FCF] text-sm font-medium">Now live in 5+ countries</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                {t('heroTitle')}
              </h1>

              <p className="text-xl text-white/70 mb-8 max-w-xl">
                {t('heroSubtitle')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href="#"
                  className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-2xl shadow-[#FF2E9F]/30"
                >
                  <Play className="w-5 h-5" />
                  <span>{t('downloadApp')}</span>
                </a>
                <Link
                  to="/drive"
                  className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105"
                >
                  <Car className="w-5 h-5" />
                  <span>{t('becomeCaptain')}</span>
                </Link>
              </div>

              {/* App Store Badges */}
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <a href="#" className="flex items-center space-x-2 rtl:space-x-reverse bg-white/10 hover:bg-white/20 px-4 py-3 rounded-lg transition-all">
                  <Play className="w-6 h-6 text-[#FF2E9F]" />
                  <div className="text-left rtl:text-right">
                    <p className="text-white/60 text-xs">GET IT ON</p>
                    <p className="text-white font-semibold">Google Play</p>
                  </div>
                </a>
                <a href="#" className="flex items-center space-x-2 rtl:space-x-reverse bg-white/10 hover:bg-white/20 px-4 py-3 rounded-lg transition-all">
                  <Apple className="w-6 h-6 text-[#FF2E9F]" />
                  <div className="text-left rtl:text-right">
                    <p className="text-white/60 text-xs">Download on the</p>
                    <p className="text-white font-semibold">App Store</p>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Hero Image/Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="aspect-square bg-gradient-to-br from-[#FF2E9F]/20 to-[#FF8FCF]/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#FF2E9F] to-[#FF8FCF] rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-[#FF2E9F]/50">
                      <Car className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-white text-xl font-semibold mb-2">Safe. Reliable. Women-Only.</p>
                    <p className="text-white/60">Your journey, your way</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Market Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16"
          >
            <p className="text-white/60 text-center mb-6">Available in these markets</p>
            <div className="flex flex-wrap justify-center gap-3">
              {markets.map((market, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 rtl:space-x-reverse bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full transition-all cursor-default hover:scale-105"
                >
                  <span className="text-2xl">{market.flag}</span>
                  <span className="text-white font-medium">{market.name}</span>
                </div>
              ))}
              <div className="flex items-center space-x-2 rtl:space-x-reverse bg-[#FF2E9F]/20 border border-[#FF2E9F]/40 px-4 py-2 rounded-full">
                <span className="text-[#FF2E9F] font-medium">+ More Coming Soon</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative bg-[#0D0220] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, label: t('femaleDrivers'), value: '100%' },
              { icon: Globe, label: t('countries'), value: '5+' },
              { icon: Zap, label: t('sos'), value: '24/7' },
              { icon: Star, label: t('gps'), value: 'Live' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-[#FF2E9F] mx-auto mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('howItWorks')}</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Get started in minutes. Safe, simple, and designed for you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Download & Sign Up',
                description: 'Get the app, create your profile, and verify your identity in minutes'
              },
              {
                step: '02',
                title: 'Book Your Ride',
                description: 'Choose your destination, select your vehicle type, and get matched with a female captain'
              },
              {
                step: '03',
                title: 'Ride Safe',
                description: 'Track your journey in real-time with 24/7 SOS support and live GPS monitoring'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative group"
              >
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-[#FF2E9F]/30 transition-all hover:scale-105">
                  <div className="text-6xl font-bold text-[#FF2E9F]/20 mb-4">{step.step}</div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/60">{step.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-[#FF2E9F]/30">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why AuratRides */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('whyAuratRides')}</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              More than just a ride-hailing app. A movement for women's safety and empowerment.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#FF2E9F]/30 transition-all hover:scale-105 group"
              >
                <div className="w-14 h-14 bg-[#FF2E9F]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#FF2E9F]/30 transition-all">
                  <feature.icon className="w-7 h-7 text-[#FF2E9F]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/60 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Trust Numbers */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Trusted by Millions (Target to acheieve)</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Join the growing community of women who choose AuratRides for safe, reliable transportation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#FF2E9F]/10 to-[#FF8FCF]/5 backdrop-blur-xl border border-[#FF2E9F]/20 rounded-2xl p-8 text-center"
              >
                <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] mb-2">
                  {stat.value}
                </p>
                <p className="text-white/80 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Link
              to="/drive"
              className="inline-flex items-center space-x-2 rtl:space-x-reverse px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-2xl shadow-[#FF2E9F]/30"
            >
              <span>Start Your Journey Today</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
