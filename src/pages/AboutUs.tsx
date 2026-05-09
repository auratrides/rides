import { motion } from 'framer-motion';
import { Globe, Heart, Shield, Target, Users, Award, ArrowRight, Play } from 'lucide-react';

export default function AboutUs() {
  const values = [
    {
      icon: Shield,
      title: 'Women-First',
      description: 'Every decision we make prioritizes women\'s safety, empowerment, and success.'
    },
    {
      icon: Globe,
      title: 'Global Vision',
      description: 'Born in Pakistan, but built for every woman, everywhere in the world.'
    },
    {
      icon: Heart,
      title: 'Community',
      description: 'More than a platform — we\'re a movement of women supporting women.'
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'Economic empowerment through safe, flexible work opportunities.'
    }
  ];

  const timeline = [
    {
      year: '2023',
      title: 'Founded in Karachi',
      description: 'Launched with 50 captains and one mission: safe rides for women.'
    },
    {
      year: '2023 Q4',
      title: 'Expanded to Lahore',
      description: 'Reached 10,000 rides and expanded to Pakistan\'s second-largest city.'
    },
    {
      year: '2024 Q2',
      title: 'International Launch',
      description: 'Launched in Saudi Arabia and Bangladesh, going global.'
    },
    {
      year: '2024 Q4',
      title: 'Series A Funding',
      description: 'Raised $20M to expand to 5 more countries.'
    },
    {
      year: '2025',
      title: 'Pan-Regional Presence',
      description: 'Operating in 5+ countries with 50,000+ active captains.'
    }
  ];

  const pressLogos = [
    { name: 'TechCrunch', color: 'text-white' },
    { name: 'Forbes', color: 'text-white' },
    { name: 'BBC', color: 'text-white' },
    { name: 'CNN', color: 'text-white' },
    { name: 'Reuters', color: 'text-white' },
    { name: 'Bloomberg', color: 'text-white' }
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
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Globe className="w-4 h-4 text-[#FF2E9F]" />
              <span className="text-[#FF8FCF] text-sm font-medium">Born in Pakistan. Built for the world.</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About AuratRides
            </h1>
            
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              We\'re on a mission to make transportation safe, accessible, and empowering for women everywhere. What started in Karachi is now a global movement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
              <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                <p>
                  It started with a simple observation: women in Pakistan needed safe transportation options. Traditional ride-hailing apps weren\'t designed with women\'s safety in mind, and cultural norms made many families uncomfortable with male drivers.
                </p>
                <p>
                  In 2023, we launched AuratRides in Karachi with just 50 female captains. The response was overwhelming. Women who had never used ride-hailing before felt comfortable booking rides. Families trusted us with their daughters, wives, and mothers.
                </p>
                <p>
                  Today, we\'re not just a Pakistani company — we\'re a global platform. We\'ve expanded to Saudi Arabia, Bangladesh, Nigeria, and Indonesia. But our mission remains the same: safe rides and deliveries, for women, by women, everywhere.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
                <div className="aspect-square bg-gradient-to-br from-[#FF2E9F]/20 to-[#FF8FCF]/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Globe className="w-24 h-24 text-[#FF2E9F] mx-auto mb-6" />
                    <p className="text-4xl font-bold text-white mb-2">5+</p>
                    <p className="text-white/60">Countries</p>
                    <p className="text-3xl font-bold text-[#FF2E9F] mt-6 mb-2">50K+</p>
                    <p className="text-white/60">Female Captains</p>
                    <p className="text-3xl font-bold text-white mt-6 mb-2">2M+</p>
                    <p className="text-white/60">Women Served</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Impact */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Our Purpose</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Everything we do is guided by our commitment to women\'s safety and empowerment.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Mission',
                content: 'To provide safe, reliable, and affordable transportation and delivery services for women, operated by women, across the globe.'
              },
              {
                title: 'Vision',
                content: 'A world where every woman has access to safe transportation and economic opportunity, regardless of geography or cultural barriers.'
              },
              {
                title: 'Impact',
                content: 'Empowering 1 million women by 2030 through flexible income opportunities and safe mobility solutions.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-[#FF2E9F]/30 transition-all"
              >
                <h3 className="text-2xl font-bold text-[#FF2E9F] mb-4">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.content}</p>
              </motion.div>
            ))}
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#FF2E9F]/30 transition-all group"
              >
                <div className="w-14 h-14 bg-[#FF2E9F]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#FF2E9F]/30 transition-all">
                  <value.icon className="w-7 h-7 text-[#FF2E9F]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-white/60 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Our Journey</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              From a small startup in Karachi to a global platform.
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FF2E9F] via-[#FF8FCF] to-[#FF2E9F] transform md:-translate-x-1/2" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-[#FF2E9F] rounded-full border-4 border-[#1A0535] transform md:-translate-x-1/2 z-10" />
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                  }`}>
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#FF2E9F]/30 transition-all">
                      <span className="text-[#FF2E9F] font-bold text-lg">{item.year}</span>
                      <h3 className="text-xl font-bold text-white mt-2 mb-2">{item.title}</h3>
                      <p className="text-white/60">{item.description}</p>
                    </div>
                  </div>
                  
                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Leadership Team</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Meet the people building AuratRides.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Ayesha Khan',
                role: 'Founder & CEO',
                bio: 'Former product lead at Careem. Built AuratRides after her sister\'s unsafe ride experience.'
              },
              {
                name: 'Sarah Hassan',
                role: 'COO',
                bio: 'Operations expert with 15+ years in logistics. Scaling our global footprint.'
              },
              {
                name: 'Fatima Malik',
                role: 'CTO',
                bio: 'Tech visionary building our safety-first platform architecture.'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center hover:border-[#FF2E9F]/30 transition-all"
              >
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#FF2E9F] to-[#FF8FCF] rounded-full flex items-center justify-center mb-6">
                  <span className="text-3xl font-bold text-white">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-[#FF2E9F] font-medium mb-4">{member.role}</p>
                <p className="text-white/60 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Award className="w-12 h-12 text-[#FF2E9F] mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-white mb-4">As Seen In</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Our mission has been recognized by leading media outlets worldwide.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {pressLogos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-white/40 hover:text-white/80 transition-all text-2xl font-bold"
              >
                {logo.name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#FF2E9F]/20 to-[#FF8FCF]/10 backdrop-blur-xl border border-[#FF2E9F]/30 rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Join Our Movement</h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Whether you\'re a rider, a captain, or an investor — there\'s a place for you in the AuratRides community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105">
                <Play className="w-5 h-5" />
                <span>Download App</span>
              </button>
              <button className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-semibold text-lg transition-all">
                <span>Partner With Us</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
