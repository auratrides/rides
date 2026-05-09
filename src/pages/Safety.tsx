import { motion } from 'framer-motion';
import { Shield, CheckCircle2, AlertTriangle, Phone, MapPin, Eye, Fingerprint, GraduationCap, Radio, FileText, Lock, Share2, Clock, ChevronRight } from 'lucide-react';

export default function Safety() {
  const verificationSteps = [
    {
      icon: FileText,
      title: 'ID Verification',
      description: 'Government-issued ID verification with facial recognition match'
    },
    {
      icon: Eye,
      title: 'Background Check',
      description: 'Criminal record and reference verification through local authorities'
    },
    {
      icon: Fingerprint,
      title: 'Biometric Verification',
      description: 'Fingerprint and live photo verification for identity confirmation'
    },
    {
      icon: GraduationCap,
      title: 'Safety Training',
      description: 'Mandatory safety protocol and customer service training'
    },
    {
      icon: Radio,
      title: 'Live Monitoring',
      description: 'Continuous monitoring and periodic check-ins during active hours'
    }
  ];

  const safetyFeatures = [
    {
      icon: AlertTriangle,
      title: '24/7 SOS Button',
      description: 'One-tap emergency alert that shares location with emergency contacts and local authorities',
      color: 'from-red-500/20 to-red-600/20',
      borderColor: 'border-red-500/30'
    },
    {
      icon: MapPin,
      title: 'Live GPS Tracking',
      description: 'Real-time location sharing with trusted contacts throughout the journey',
      color: 'from-blue-500/20 to-blue-600/20',
      borderColor: 'border-blue-500/30'
    },
    {
      icon: Lock,
      title: 'Number Masking',
      description: 'All calls are routed through our system — personal numbers never shared',
      color: 'from-purple-500/20 to-purple-600/20',
      borderColor: 'border-purple-500/30'
    },
    {
      icon: Phone,
      title: '24/7 Local Helpline',
      description: 'Dedicated support team available in your local language',
      color: 'from-green-500/20 to-green-600/20',
      borderColor: 'border-green-500/30'
    },
    {
      icon: Share2,
      title: 'Share Ride Status',
      description: 'One-click ride status sharing with family and friends',
      color: 'from-orange-500/20 to-orange-600/20',
      borderColor: 'border-orange-500/30'
    },
    {
      icon: Clock,
      title: 'Trip Recording',
      description: 'Optional audio and video recording for extra peace of mind',
      color: 'from-pink-500/20 to-pink-600/20',
      borderColor: 'border-pink-500/30'
    }
  ];

  const safetyStats = [
    { value: '0', label: 'Safety Incidents' },
    { value: '100%', label: 'Background Checks' },
    { value: '24/7', label: 'Support Available' },
    { value: '4.9', label: 'Safety Rating' }
  ];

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
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-[#FF2E9F]/20 border border-[#FF2E9F]/40 px-4 py-2 rounded-full mb-6">
              <Shield className="w-4 h-4 text-[#FF2E9F]" />
              <span className="text-[#FF8FCF] text-sm font-medium">Our Top Priority</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Safety First, Always
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Every ride is backed by rigorous verification, real-time monitoring, and 24/7 support. Your safety is not optional — it\'s our foundation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Safety Stats */}
      <section className="py-16 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {safetyStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] mb-2">
                  {stat.value}
                </p>
                <p className="text-white/70 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Driver Verification Flow */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">5-Step Captain Verification</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Every captain passes through our rigorous verification process before they can accept their first ride.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF2E9F]/50 via-[#FF8FCF] to-[#FF2E9F]/50 transform -translate-y-1/2" />
            
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              {verificationSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#FF2E9F]/30 transition-all hover:scale-105">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#FF2E9F] to-[#FF8FCF] rounded-2xl flex items-center justify-center">
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#1A0535] rounded-full flex items-center justify-center border-2 border-[#FF2E9F]">
                        <span className="text-[#FF2E9F] font-bold text-sm">{index + 1}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-white/60 text-sm">{step.description}</p>
                  </div>
                  
                  {index < verificationSteps.length - 1 && (
                    <div className="hidden lg:flex justify-center mt-4">
                      <ChevronRight className="w-6 h-6 text-[#FF2E9F]/50" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* In-App Safety Features */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">In-App Safety Features</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Advanced safety technology built into every ride. You\'re never alone on AuratRides.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safetyFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${feature.color} backdrop-blur-xl border ${feature.borderColor} rounded-2xl p-6 hover:scale-105 transition-all`}
              >
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Report CTA */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#FF2E9F]/20 to-[#FF8FCF]/10 backdrop-blur-xl border border-[#FF2E9F]/30 rounded-3xl p-12 text-center"
          >
            <Shield className="w-20 h-20 text-[#FF2E9F] mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Transparency Matters</h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              We publish regular safety reports to maintain accountability and trust. View our latest safety statistics and incident reports.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 flex items-center space-x-2 rtl:space-x-reverse mx-auto">
              <FileText className="w-5 h-5" />
              <span>View Safety Report</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Emergency Contacts</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              24/7 emergency support available in all our markets
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { country: 'Pakistan', flag: '🇵🇰', phone: '+92 300 AURAT' },
              { country: 'Saudi Arabia', flag: '🇸🇦', phone: '+966 800 AURAT' },
              { country: 'Bangladesh', flag: '🇧🇩', phone: '+880 1700 AURAT' },
              { country: 'Nigeria', flag: '🇳🇬', phone: '+234 800 AURAT' }
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:border-[#FF2E9F]/30 transition-all"
              >
                <span className="text-4xl mb-4 block">{contact.flag}</span>
                <h3 className="text-lg font-bold text-white mb-2">{contact.country}</h3>
                <p className="text-[#FF2E9F] font-semibold">{contact.phone}</p>
                <p className="text-white/50 text-sm mt-2">24/7 Emergency Line</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
