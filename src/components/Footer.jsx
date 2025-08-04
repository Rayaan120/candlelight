import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Sparkles, Heart, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { icon: <Facebook className="h-6 w-6" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="h-6 w-6" />, href: '#', label: 'Instagram' },
    { icon: <Twitter className="h-6 w-6" />, href: '#', label: 'Twitter' }
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' }
  ];

  const services = [
    'Event Planning & Coordination',
    'Venue Sourcing & Management',
    'Luxury Rental Equipment',
    'Gourmet Catering & Service',
    'Premium Entertainment'
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/" className="flex items-center space-x-4 mb-8 group">
  <motion.img
    src="/Images/full-logo.png" // Replace with your actual logo path
    alt="Candle Light Events Logo"
    className="h-32 md:h-40 object-contain"
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 400, damping: 10 }}
  />
</Link>

              
              <p className="text-gray-300 mb-8 max-w-md leading-relaxed text-lg">
                Creating extraordinary moments and unforgettable experiences through luxury event management. 
                We transform your vision into breathtaking reality with our premium services and meticulous attention to detail.
              </p>
              
              <div className="flex space-x-6">
                {socialLinks.map((social, index) => (
                  <motion.a 
                    key={index}
                    href={social.href} 
                    className="bg-gradient-to-r from-rose-500 to-amber-500 p-3 rounded-full text-white hover:from-rose-600 hover:to-amber-600 transition-all duration-300 group"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                Quick Links
              </h3>
              <ul className="space-y-4">
                {quickLinks.map((item, index) => (
                  <motion.li 
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link 
                      to={item.path}
                      className="text-gray-300 hover:text-white transition-colors duration-300 text-lg font-medium group flex items-center"
                    >
                      <span className="w-2 h-2 bg-gradient-to-r from-rose-400 to-amber-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                Contact Info
              </h3>
              <div className="space-y-6">
                <motion.div 
                  className="flex items-center space-x-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-gradient-to-r from-rose-500 to-amber-500 p-2 rounded-lg">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">+971 4 272 2462</p>
                    <p className="text-gray-400 text-sm">Dedicated support during business hours</p>
                  </div>
                </motion.div>
                
                <motion.div 
  className="flex items-center space-x-4 group"
  whileHover={{ x: 5 }}
  transition={{ duration: 0.2 }}
>
  <div className="bg-gradient-to-r from-rose-500 to-amber-500 p-2 rounded-lg">
    <Mail className="h-5 w-5 text-white" />
  </div>
  <div>
    <p className="text-white font-semibold">sales@candlelightevents.ae</p>
    <p className="text-white font-semibold">info@candlelightevents.ae</p>
    <p className="text-gray-400 text-sm">Your inquiry is our top priority</p>
  </div>
</motion.div>

                
                <motion.div 
                  className="flex items-start space-x-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-gradient-to-r from-rose-500 to-amber-500 p-2 rounded-lg">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">123 Event Street</p>
                    <p className="text-white font-semibold">New York, NY 10001</p>
                    <p className="text-gray-400 text-sm">Luxury Showroom</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Services List */}
        <motion.div 
          className="mt-16 pt-12 border-t border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
            Our Luxury Services
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {services.map((service, index) => (
              <motion.span 
                key={index}
                className="bg-gradient-to-r from-rose-500/20 to-amber-500/20 border border-rose-400/30 px-6 py-3 rounded-full text-gray-300 hover:text-white hover:border-rose-400/60 transition-all duration-300 text-sm font-medium"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {service}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          className="mt-16 pt-12 border-t border-gray-700 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="h-5 w-5 text-rose-400" />
            <span className="text-gray-400">Crafted with excellence for unforgettable moments</span>
            <Heart className="h-5 w-5 text-rose-400" />
          </div>
          <p className="text-gray-400 text-lg">
            © 2025 Candle Light Events. All rights reserved.
          </p>
          <div className="flex items-center justify-center space-x-2 mt-2">
            <Star className="h-4 w-4 text-amber-400 fill-current" />
            <span className="text-gray-500 text-sm">Luxury Event Management Excellence Since 2015</span>
            <Star className="h-4 w-4 text-amber-400 fill-current" />
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;