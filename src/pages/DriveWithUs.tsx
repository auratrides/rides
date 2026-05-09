import { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, DollarSign, Clock, Shield, Users, CheckCircle2, Calculator, ArrowRight, Play, Apple } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function DriveWithUs() {
  const { t } = useLanguage();
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [vehicleType, setVehicleType] = useState('car');

  const calculateEarnings = () => {
    const rates = {
      bike: 8,
      car: 12,
      rickshaw: 10
    };
    return Math.round(hoursPerWeek * rates[vehicleType as keyof typeof rates] * 4);
  };

  const benefits = [
    {
      icon: DollarSign,
      title: 'Flexible Income',
      description: 'Be your own boss. Work when you want, earn what you need.'
    },
    {
      icon: Shield,
      title: 'Safe Environment',
      description: 'Women-only platform with comprehensive safety features.'
    },
    {
      icon: Users,
      title: 'Global Community',
      description: 'Join 50,000+ female captains across 5 countries.'
    },
    {
      icon: Clock,
      title: 'Set Your Hours',
      description: 'Full-time or part-time — you decide your schedule.'
    }
  ];

  const requirements = [
    { text: 'Valid driving license', universal: true },
    { text: 'Minimum 21 years old', universal: true },
    { text: 'Smartphone with data plan', universal: true },
    { text: 'Vehicle in good condition', universal: true },
    { text: 'Clean background record', universal: true },
    { text: 'Local language proficiency', universal: true },
    { text: 'CNIC required (Pakistan)', universal: false },
    { text: 'Iqama required (Saudi Arabia)', universal: false },
    { text: 'NID required (Bangladesh)', universal: false }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A0535] via-[#2D1050] to-[#1A0535]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,46,159,0.15),transparent_50%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Car className="w-4 h-4 text-[#FF2E9F]" />
                <span className="text-[#FF8FCF] text-sm font-medium">Join 50,000+ Captains</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Drive with Us
              </h1>
              
              <p className="text-xl text-white/70 mb-8 max-w-xl">
                Be your own boss. Earn flexible income in a safe, women-only environment. Join the global community of female captains.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-2xl shadow-[#FF2E9F]/30">
                  <span>Apply Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-semibold text-lg transition-all">
                  <span>Learn More</span>
                </button>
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

            {/* Earnings Calculator */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
                  <Calculator className="w-8 h-8 text-[#FF2E9F]" />
                  <h2 className="text-2xl font-bold text-white">Earnings Calculator</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-white/70 mb-2 block">Vehicle Type</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['bike', 'car', 'rickshaw'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setVehicleType(type)}
                          className={`px-4 py-3 rounded-xl font-medium capitalize transition-all ${
                            vehicleType === type
                              ? 'bg-[#FF2E9F] text-white'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-white/70 mb-2 block">Hours per Week</label>
                    <input
                      type="range"
                      min="10"
                      max="60"
                      value={hoursPerWeek}
                      onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                      className="w-full accent-[#FF2E9F]"
                    />
                    <div className="flex justify-between text-white/50 text-sm mt-2">
                      <span>10h</span>
                      <span className="text-[#FF2E9F] font-bold">{hoursPerWeek}h</span>
                      <span>60h</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-[#FF2E9F]/20 to-[#FF8FCF]/10 border border-[#FF2E9F]/30 rounded-2xl p-6 text-center">
                    <p className="text-white/60 mb-2">Estimated Monthly Earnings</p>
                    <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF]">
                      ${calculateEarnings()}
                    </p>
                    <p className="text-white/50 text-sm mt-2">*Actual earnings may vary</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Why Drive with AuratRides?</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              More than just a job — it\'s a community that empowers women.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#FF2E9F]/30 transition-all hover:scale-105 group"
              >
                <div className="w-14 h-14 bg-[#FF2E9F]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#FF2E9F]/30 transition-all">
                  <benefit.icon className="w-7 h-7 text-[#FF2E9F]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-white/60">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">Requirements</h2>
              <p className="text-xl text-white/70 mb-8">
                Joining our captain community is simple. Meet these requirements and you\'re ready to start earning.
              </p>

              <div className="space-y-4">
                {requirements.map((req, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 rtl:space-x-reverse p-4 rounded-xl ${
                      req.universal
                        ? 'bg-white/5'
                        : 'bg-[#FF2E9F]/10 border border-[#FF2E9F]/20'
                    }`}
                  >
                    <CheckCircle2 className={`w-5 h-5 ${
                      req.universal ? 'text-green-400' : 'text-[#FF2E9F]'
                    }`} />
                    <span className="text-white/80">{req.text}</span>
                    {!req.universal && (
                      <span className="ml-auto text-xs text-[#FF8FCF] bg-[#FF2E9F]/20 px-2 py-1 rounded-full">
                        Country-specific
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Signup Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Apply to Become a Captain</h3>
                
                <form className="space-y-4">
                  <div>
                    <label className="text-white/70 mb-2 block">Full Name</label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FF2E9F] transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-white/70 mb-2 block">Phone Number</label>
                    <div className="flex space-x-2 rtl:space-x-reverse">
                      <select className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#FF2E9F]">
                        <option value="+92">🇵🇰 +92</option>
                        <option value="+966">🇸🇦 +966</option>
                        <option value="+880">🇧🇩 +880</option>
                        <option value="+234">🇳🇬 +234</option>
                        <option value="+62">🇮🇩 +62</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="300 1234567"
                        className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FF2E9F] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-white/70 mb-2 block">Country</label>
                    <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#FF2E9F]">
                      <option value="pakistan">🇵🇰 Pakistan</option>
                      <option value="saudi">🇸🇦 Saudi Arabia</option>
                      <option value="bangladesh">🇧🇩 Bangladesh</option>
                      <option value="nigeria">🇳🇬 Nigeria</option>
                      <option value="indonesia">🇮🇩 Indonesia</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-white/70 mb-2 block">Vehicle Type</label>
                    <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#FF2E9F]">
                      <option value="bike">🏍️ Bike</option>
                      <option value="car">🚗 Car</option>
                      <option value="rickshaw">🛺 Rickshaw</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center space-x-2 rtl:space-x-reverse"
                  >
                    <span>Submit Application</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>

                <p className="text-white/50 text-sm text-center mt-6">
                  By applying, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Captain Stories</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Hear from women who\'ve transformed their lives with AuratRides.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Fatima Ahmed',
                location: 'Karachi, Pakistan',
                story: 'As a single mother, AuratRides gave me the flexibility to earn while caring for my children. I\'ve never felt safer at work.',
                earnings: '$1,200/month'
              },
              {
                name: 'Sarah Al-Rashid',
                location: 'Riyadh, Saudi Arabia',
                story: 'I was looking for a job that respected my cultural values. AuratRides is perfect — I only transport women, and I feel completely comfortable.',
                earnings: '$1,500/month'
              },
              {
                name: 'Ayesha Rahman',
                location: 'Dhaka, Bangladesh',
                story: 'I used to stay home because my family didn\'t want me working with men. Now I\'m the breadwinner, driving for AuratRides.',
                earnings: '$900/month'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#FF2E9F]/30 transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#FF2E9F] to-[#FF8FCF] rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-white">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <p className="text-white/70 mb-4 italic">"{testimonial.story}"</p>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-white/50 text-sm">{testimonial.location}</p>
                  <p className="text-[#FF2E9F] font-semibold text-sm mt-2">{testimonial.earnings}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
