import { motion } from 'framer-motion';
import { Car, Bike, Utensils, ShoppingBag, Pill, Briefcase, Building2, Shield, Clock, MapPin, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const vehicleTypes = [
    {
      icon: Bike,
      name: 'Bike',
      description: 'Quick, affordable rides through traffic',
      features: ['Fastest option', 'Best for short trips', 'Budget-friendly'],
      popular: true
    },
    {
      icon: Car,
      name: 'Car',
      description: 'Comfortable private rides with AC',
      features: ['Private vehicle', 'AC comfort', 'Up to 4 passengers'],
      popular: false
    },
    {
      icon: Bike,
      name: 'Rickshaw',
      description: 'Traditional local transport, modern safety',
      features: ['Cultural experience', 'Open-air comfort', 'Local favorite'],
      popular: false
    }
  ];

  const deliveryServices = [
    {
      icon: Utensils,
      name: 'Home Chef',
      description: 'Home-cooked meals delivered by women chefs',
      features: ['Authentic homemade food', 'Women chefs only', 'Hygiene guaranteed'],
      color: 'from-orange-500/20 to-yellow-500/20'
    },
    {
      icon: ShoppingBag,
      name: 'Boutique',
      description: 'Fashion and accessories from women-owned businesses',
      features: ['Women entrepreneurs', 'Curated collections', 'Try-before-buy'],
      color: 'from-pink-500/20 to-purple-500/20'
    },
    {
      icon: ShoppingBag,
      name: 'Handicraft',
      description: 'Traditional crafts from women artisans',
      features: ['Support artisans', 'Unique products', 'Cultural heritage'],
      color: 'from-green-500/20 to-teal-500/20'
    },
    {
      icon: Pill,
      name: 'Pharmacy',
      description: 'Discreet medicine delivery by women',
      features: ['Privacy assured', 'Licensed pharmacies', '24/7 available'],
      color: 'from-blue-500/20 to-cyan-500/20'
    }
  ];

  const corporateFeatures = [
    {
      icon: Shield,
      title: 'Safe Employee Transport',
      description: 'Women-only shuttle services for your female employees'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Round-the-clock service for shift workers'
    },
    {
      icon: MapPin,
      title: 'Multiple Routes',
      description: 'Custom routes to serve all your office locations'
    },
    {
      icon: Star,
      title: 'Premium Service',
      description: 'Dedicated account manager and priority support'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A0535] via-[#2D1050] to-[#1A0535]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,46,159,0.15),transparent_50%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Safe rides and deliveries designed for women. Choose from multiple options that fit your needs and budget.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ride Hailing Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Ride Hailing</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Choose your vehicle type. All rides are with 100% verified female captains.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {vehicleTypes.map((vehicle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white/5 backdrop-blur-xl border rounded-2xl p-8 transition-all hover:scale-105 ${
                  vehicle.popular
                    ? 'border-[#FF2E9F] shadow-lg shadow-[#FF2E9F]/20'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                {vehicle.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] text-white text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                  vehicle.popular ? 'bg-[#FF2E9F]/20' : 'bg-white/10'
                }`}>
                  <vehicle.icon className={`w-8 h-8 ${
                    vehicle.popular ? 'text-[#FF2E9F]' : 'text-white'
                  }`} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{vehicle.name}</h3>
                <p className="text-white/60 mb-6">{vehicle.description}</p>
                <ul className="space-y-3">
                  {vehicle.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-2 rtl:space-x-reverse text-white/70">
                      <div className="w-1.5 h-1.5 bg-[#FF2E9F] rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Safety Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 flex flex-wrap justify-center gap-6"
          >
            {[
              '100% Female Drivers',
              'Live GPS Tracking',
              '24/7 SOS Support',
              'Background Verified',
              'Share Ride Status'
            ].map((badge, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 rtl:space-x-reverse bg-[#FF2E9F]/10 border border-[#FF2E9F]/30 px-4 py-2 rounded-full"
              >
                <Shield className="w-4 h-4 text-[#FF2E9F]" />
                <span className="text-[#FF8FCF] font-medium text-sm">{badge}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Business Delivery Section */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Business Delivery</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Support women entrepreneurs. Order from home chefs, boutiques, and more — delivered by women, for women.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliveryServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${service.color} backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-105 transition-all`}
              >
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                <p className="text-white/60 text-sm mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-2 rtl:space-x-reverse text-white/70 text-xs">
                      <div className="w-1 h-1 bg-[#FF2E9F] rounded-full mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Become a Partner CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="inline-block bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Run a Women-Only Business?</h3>
              <p className="text-white/60 mb-6 max-w-lg mx-auto">
                Partner with AuratRides to reach millions of women customers. Home chefs, boutiques, and artisans welcome.
              </p>
              <button className="px-8 py-3 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold transition-all hover:scale-105">
                Become a Partner
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Corporate Services Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">For Corporates</h2>
              <p className="text-xl text-white/70 mb-8">
                Provide safe, reliable transportation for your female employees. AuratRides offers dedicated corporate shuttle services with women-only drivers.
              </p>
              
              <div className="space-y-6 mb-8">
                {corporateFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div className="w-12 h-12 bg-[#FF2E9F]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-[#FF2E9F]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">{feature.title}</h3>
                      <p className="text-white/60">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold transition-all hover:scale-105">
                Request Corporate Quote
              </button>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                <Building2 className="w-24 h-24 text-[#FF2E9F] mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Trusted by Leading Companies</h3>
                <p className="text-white/60 mb-6">
                  From tech startups to multinational corporations, companies trust AuratRides for their female employees\' transportation needs.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-[#FF2E9F]">200+</p>
                    <p className="text-white/60 text-sm">Corporate Clients</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-[#FF2E9F]">50K+</p>
                    <p className="text-white/60 text-sm">Daily Shuttles</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
