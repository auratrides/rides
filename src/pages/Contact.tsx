import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, ChevronDown, ChevronUp, Send, Building2, Handshake } from 'lucide-react';

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: 'pakistan',
    subject: '',
    message: ''
  });

  const faqs = [
    {
      question: 'How do I become a captain?',
      answer: 'Download the AuratRides app, complete the verification process, and start accepting rides. The process typically takes 3-5 business days.'
    },
    {
      question: 'Is AuratRides available in my city?',
      answer: 'We\'re currently operating in Pakistan, Saudi Arabia, Bangladesh, Nigeria, and Indonesia. Check our app for specific city coverage.'
    },
    {
      question: 'What safety measures are in place?',
      answer: 'All captains are 100% female with verified backgrounds. Every ride includes live GPS tracking, 24/7 SOS support, and number masking.'
    },
    {
      question: 'How are payments processed?',
      answer: 'We accept cash, credit/debit cards, and mobile wallets depending on your country. Payments are processed securely through our app.'
    },
    {
      question: 'Can I cancel my ride?',
      answer: 'Yes, you can cancel within 2 minutes of booking without any charge. After that, a small cancellation fee may apply.'
    },
    {
      question: 'How do I report an issue?',
      answer: 'Use the in-app support feature or call our 24/7 helpline. We investigate all reports within 24 hours.'
    },
    {
      question: 'Are deliveries also women-only?',
      answer: 'Yes! All our delivery captains are women. Whether it\'s food, packages, or business deliveries — you\'re in safe hands.'
    },
    {
      question: 'How do I partner my business with AuratRides?',
      answer: 'Fill out our partnership form or email partners@auratrides.com. We\'ll connect within 48 hours to discuss opportunities.'
    }
  ];

  const regionalContacts = [
    {
      country: 'Pakistan',
      flag: '🇵🇰',
      phone: '+92 300 1234567',
      email: 'pakistan@auratrides.com',
      address: 'Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan'
    },
    {
      country: 'Saudi Arabia',
      flag: '🇸🇦',
      phone: '+966 800 1234567',
      email: 'saudi@auratrides.com',
      address: 'Riyadh, Jeddah, Dammam'
    },
    {
      country: 'Bangladesh',
      flag: '🇧🇩',
      phone: '+880 1700 123456',
      email: 'bangladesh@auratrides.com',
      address: 'Dhaka, Chittagong, Sylhet, Khulna'
    },
    {
      country: 'Nigeria',
      flag: '🇳🇬',
      phone: '+234 800 1234567',
      email: 'nigeria@auratrides.com',
      address: 'Lagos, Abuja'
    },
    {
      country: 'Indonesia',
      flag: '🇮🇩',
      phone: '+62 21 12345678',
      email: 'indonesia@auratrides.com',
      address: 'Jakarta, Surabaya'
    }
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
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Contact & Support
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              We\'re here to help. Reach out to our team 24/7 for support, partnerships, or any questions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Regional Contacts */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Regional Offices</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Find local support in your country
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regionalContacts.map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#FF2E9F]/30 transition-all"
              >
                <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
                  <span className="text-4xl">{contact.flag}</span>
                  <h3 className="text-xl font-bold text-white">{contact.country}</h3>
                </div>
                
                <div className="space-y-3">
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex items-center space-x-3 rtl:space-x-reverse text-white/70 hover:text-[#FF2E9F] transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{contact.phone}</span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center space-x-3 rtl:space-x-reverse text-white/70 hover:text-[#FF2E9F] transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{contact.email}</span>
                  </a>
                  <div className="flex items-start space-x-3 rtl:space-x-reverse text-white/70">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{contact.address}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Send Us a Message</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Fill out the form below and we\'ll get back to you within 24 hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <form className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-white/70 mb-2 block">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FF2E9F] transition-all"
                  />
                </div>
                <div>
                  <label className="text-white/70 mb-2 block">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FF2E9F] transition-all"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-white/70 mb-2 block">Country</label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#FF2E9F] transition-all"
                  >
                    <option value="pakistan">🇵🇰 Pakistan</option>
                    <option value="saudi">🇸🇦 Saudi Arabia</option>
                    <option value="bangladesh">🇧🇩 Bangladesh</option>
                    <option value="nigeria">🇳🇬 Nigeria</option>
                    <option value="indonesia">🇮🇩 Indonesia</option>
                    <option value="other">🌍 Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-white/70 mb-2 block">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FF2E9F] transition-all"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="text-white/70 mb-2 block">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FF2E9F] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#FF2E9F] to-[#FF8FCF] hover:from-[#FF2E9F]/90 hover:to-[#FF8FCF]/90 text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Quick answers to common questions about AuratRides.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="text-white font-semibold pr-8">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-[#FF2E9F] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#FF2E9F] flex-shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5">
                        <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner CTA */}
      <section className="py-24 relative bg-[#0D0220]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Investors */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#FF2E9F]/20 to-[#FF8FCF]/10 backdrop-blur-xl border border-[#FF2E9F]/30 rounded-3xl p-8 md:p-12"
            >
              <Building2 className="w-16 h-16 text-[#FF2E9F] mb-6" />
              <h3 className="text-3xl font-bold text-white mb-4">Partner With Us</h3>
              <p className="text-white/70 mb-6">
                Are you an investor, corporation, or organization aligned with our mission? Let\'s explore how we can create impact together.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-3 rtl:space-x-reverse text-white/80">
                  <div className="w-2 h-2 bg-[#FF2E9F] rounded-full" />
                  <span>Venture Capital & Angel Investment</span>
                </li>
                <li className="flex items-center space-x-3 rtl:space-x-reverse text-white/80">
                  <div className="w-2 h-2 bg-[#FF2E9F] rounded-full" />
                  <span>Corporate Partnerships</span>
                </li>
                <li className="flex items-center space-x-3 rtl:space-x-reverse text-white/80">
                  <div className="w-2 h-2 bg-[#FF2E9F] rounded-full" />
                  <span>NGO & Government Collaborations</span>
                </li>
                <li className="flex items-center space-x-3 rtl:space-x-reverse text-white/80">
                  <div className="w-2 h-2 bg-[#FF2E9F] rounded-full" />
                  <span>Franchise Opportunities</span>
                </li>
              </ul>
              <a
                href="mailto:partners@auratrides.com"
                className="inline-flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-white text-[#1A0535] rounded-xl font-semibold hover:bg-white/90 transition-all"
              >
                <Mail className="w-5 h-5" />
                <span>partners@auratrides.com</span>
              </a>
            </motion.div>

            {/* NGOs */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12"
            >
              <Handshake className="w-16 h-16 text-[#FF2E9F] mb-6" />
              <h3 className="text-3xl font-bold text-white mb-4">NGO & Impact Partners</h3>
              <p className="text-white/70 mb-6">
                We work with NGOs and non-profits to extend our impact. From women\'s empowerment programs to rural mobility initiatives.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-3 rtl:space-x-reverse text-white/80">
                  <div className="w-2 h-2 bg-[#FF2E9F] rounded-full" />
                  <span>Women\'s Safety Programs</span>
                </li>
                <li className="flex items-center space-x-3 rtl:space-x-reverse text-white/80">
                  <div className="w-2 h-2 bg-[#FF2E9F] rounded-full" />
                  <span>Economic Empowerment Initiatives</span>
                </li>
                <li className="flex items-center space-x-3 rtl:space-x-reverse text-white/80">
                  <div className="w-2 h-2 bg-[#FF2E9F] rounded-full" />
                  <span>Rural Access Projects</span>
                </li>
                <li className="flex items-center space-x-3 rtl:space-x-reverse text-white/80">
                  <div className="w-2 h-2 bg-[#FF2E9F] rounded-full" />
                  <span>Training & Skill Development</span>
                </li>
              </ul>
              <a
                href="mailto:impact@auratrides.com"
                className="inline-flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-semibold hover:bg-white/20 transition-all"
              >
                <Mail className="w-5 h-5" />
                <span>impact@auratrides.com</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
