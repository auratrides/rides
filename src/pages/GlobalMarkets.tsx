import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, ArrowRight, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function GlobalMarkets() {
  const { t } = useLanguage();
  const [activeRegion, setActiveRegion] = useState('pakistan');

  const regions = [
    {
      id: 'pakistan',
      name: 'Pakistan',
      flag: '🇵🇰',
      context: 'Pakistan is our founding market, where we launched in Karachi in 2023. With over 110 million women, the need for safe transportation is critical. Cultural norms often restrict women from traveling with male drivers, creating a massive market opportunity.',
      whyNeeded: 'Women face harassment and safety concerns when using traditional ride-hailing services. Many families prefer women-only transportation for their daughters, wives, and mothers.',
      cities: ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan'],
      stats: { captains: '15,000+', rides: '1.2M+', rating: '4.9' }
    },
    {
      id: 'middleeast',
      name: 'Middle East',
      flag: '🇸🇦',
      context: 'The Middle East presents unique opportunities with progressive policies supporting women\'s mobility. Saudi Arabia\'s Vision 2030 actively promotes women\'s participation in the workforce and economy.',
      whyNeeded: 'While regulations have changed, cultural preferences for women drivers remain strong. Many women feel more comfortable with female captains, especially for family transportation.',
      cities: ['Riyadh', 'Jeddah', 'Dammam', 'Dubai', 'Abu Dhabi', 'Doha'],
      stats: { captains: '8,000+', rides: '600K+', rating: '4.8' }
    },
    {
      id: 'southeastasia',
      name: 'Southeast Asia',
      flag: '🇮🇩',
      context: 'Indonesia and Malaysia have large Muslim populations with strong cultural preferences for women-only services. The gig economy is booming, and women are eager for flexible income opportunities.',
      whyNeeded: 'Safety concerns and religious values drive demand for women-only transportation. Many women avoid traditional ride-hailing due to harassment reports.',
      cities: ['Jakarta', 'Surabaya', 'Kuala Lumpur', 'Penang', 'Bangkok'],
      stats: { captains: '12,000+', rides: '800K+', rating: '4.7' }
    },
    {
      id: 'africa',
      name: 'Africa',
      flag: '🇳🇬',
      context: 'Nigeria and Kenya represent our African expansion. Rapid urbanization, smartphone penetration, and growing middle class create ideal conditions for our platform.',
      whyNeeded: 'Women face significant safety challenges in African cities. AuratRides provides a safe alternative while creating economic opportunities for female drivers.',
      cities: ['Lagos', 'Abuja', 'Nairobi', 'Mombasa', 'Accra'],
      stats: { captains: '5,000+', rides: '300K+', rating: '4.8' }
    },
    {
      id: 'bangladesh',
      name: 'Bangladesh',
      flag: '🇧🇩',
      context: 'Dhaka\'s traffic challenges and conservative social norms make Bangladesh a perfect fit. Women\'s workforce participation is increasing, driving demand for safe transportation.',
      whyNeeded: 'Cultural restrictions on male-female interaction in vehicles create a natural market. Women need reliable transportation for work, education, and healthcare.',
      cities: ['Dhaka', 'Chittagong', 'Sylhet', 'Khulna'],
      stats: { captains: '10,000+', rides: '500K+', rating: '4.9' }
    }
  ];

  const activeRegionData = regions.find(r => r.id === activeRegion) || regions[0];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A0535] via-[#2D1050] to-[#1A0535]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,46,159,0.1),transparent_70%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Global Markets
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              From Pakistan to the world. We\'re building a global platform that respects local cultures while providing universal safety.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Region Selector */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Region Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setActiveRegion(region.id)}
                className={`flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 rounded-xl font-medium transition-all ${
                  activeRegion === region.id
                    ? 'bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] text-white shadow-lg shadow-[#FF2E9F]/30'
                    : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/10'
                }`}
              >
                <span className="text-2xl">{region.flag}</span>
                <span>{region.name}</span>
              </button>
            ))}
          </div>

          {/* Region Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-3 gap-8"
            >
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <div className="flex items-center space-x-4 rtl:space-x-reverse mb-6">
                    <span className="text-6xl">{activeRegionData.flag}</span>
                    <div>
                      <h2 className="text-3xl font-bold text-white">{activeRegionData.name}</h2>
                      <p className="text-[#FF2E9F] font-medium">Active Market</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                        <MapPin className="w-5 h-5 text-[#FF2E9F] mr-2" />
                        Market Context
                      </h3>
                      <p className="text-white/70 leading-relaxed">{activeRegionData.context}</p>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                        <Users className="w-5 h-5 text-[#FF2E9F] mr-2" />
                        Why Women Need This
                      </h3>
                      <p className="text-white/70 leading-relaxed">{activeRegionData.whyNeeded}</p>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                        <CheckCircle2 className="w-5 h-5 text-[#FF2E9F] mr-2" />
                        Launch Cities
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {activeRegionData.cities.map((city) => (
                          <span
                            key={city}
                            className="bg-[#FF2E9F]/20 text-[#FF8FCF] px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {city}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Card */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-[#FF2E9F]/20 to-[#FF8FCF]/10 backdrop-blur-xl border border-[#FF2E9F]/30 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-6">Market Performance</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <Users className="w-5 h-5 text-[#FF2E9F]" />
                        <span className="text-white/70">Active Captains</span>
                      </div>
                      <span className="text-white font-bold">{activeRegionData.stats.captains}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <TrendingUp className="w-5 h-5 text-[#FF2E9F]" />
                        <span className="text-white/70">Total Rides</span>
                      </div>
                      <span className="text-white font-bold">{activeRegionData.stats.rides}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <CheckCircle2 className="w-5 h-5 text-[#FF2E9F]" />
                        <span className="text-white/70">App Rating</span>
                      </div>
                      <span className="text-white font-bold">{activeRegionData.stats.rating} ⭐</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <Clock className="w-5 h-5 text-[#FF2E9F] mr-2" />
                    Expansion Timeline
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2 rtl:space-x-reverse">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Launched</p>
                        <p className="text-white/60 text-sm">Full operations live</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2 rtl:space-x-reverse">
                      <CheckCircle2 className="w-5 h-5 text-[#FF2E9F] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Expanding</p>
                        <p className="text-white/60 text-sm">Adding new cities</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#FF2E9F]/20 to-[#FF8FCF]/10 backdrop-blur-xl border border-[#FF2E9F]/30 rounded-3xl p-12 text-center"
          >
            <MapPin className="w-16 h-16 text-[#FF2E9F] mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Expand to Your City</h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Want AuratRides in your city? Join our waitlist and we\'ll notify you when we launch.
            </p>
            
            <form className="max-w-md mx-auto space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FF2E9F] transition-all"
              />
              <input
                type="text"
                placeholder="Your city"
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FF2E9F] transition-all"
              />
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <span>Join Waitlist</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <p className="text-white/50 text-sm mt-6">
              Join 50,000+ people waiting for AuratRides in their city
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
