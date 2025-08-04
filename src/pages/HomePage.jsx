import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, Users, Award, ArrowRight, Quote, Play, CheckCircle, Sparkles, Heart, Trophy, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const HomePage = () => {
  const services = [
    {
      title: 'Event Planning & Coordination',
      description: 'Seamless orchestration from concept to celebration',
      image: '/Images/event.jpg',
      
      gradient: 'from-rose-500 to-pink-500'
    },
    {
      title: 'Venue Sourcing & Management',
      description: 'Perfect spaces that match your vision',
      image: '/Images/venue.jpg',
      
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      title: 'Rental Equipment',
      description: 'Premium furnishings and décor elements',
      image: '/Images/rentals.jpg',
      
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      title: 'Catering & Food Service',
      description: 'Culinary excellence that delights every palate',
      image: '/Images/catering.jpg',
      
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

 const stats = [
  { number: '4,000+', label: 'Events Delivered', icon: <Trophy className="h-6 w-6" /> },
  { number: '99.8%', label: 'Client Satisfaction', icon: <Star className="h-6 w-6" /> },
  { number: '30+', label: 'Awards Won', icon: <Award className="h-6 w-6" /> },
  { number: '10+', label: 'Years Excellence', icon: <Clock className="h-6 w-6" /> }
];


  const reviews = [
    {
      name: 'Isabella Rodriguez',
      rating: 5,
      text: 'Absolutely magical! They transformed our wedding into a fairytale beyond our wildest dreams. Every single detail was perfection.',
      event: 'Luxury Wedding',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg'
    },
    {
      name: 'Alexander Chen',
      rating: 5,
      text: 'Professional excellence at its finest. Our corporate gala was flawlessly executed and received rave reviews from all attendees.',
      event: 'Corporate Gala',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
    },
    {
      name: 'Sophia Williams',
      rating: 5,
      text: 'They made our anniversary celebration absolutely unforgettable. The attention to detail and personal touch was extraordinary.',
      event: 'Anniversary Celebration',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    {
  name: 'Liam Patel',
  rating: 5,
  text: 'The professionalism and creativity were unmatched. Our product launch event left a lasting impression on everyone involved.',
  event: 'Product Launch',
  image: 'https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg'
},
{
  name: 'Emily Nguyen',
  rating: 5,
  text: 'Their team handled every detail of our cultural festival with grace and expertise. It was a seamless, joyful experience.',
  event: 'Cultural Festival',
  image: 'https://images.pexels.com/photos/3101527/pexels-photo-3101527.jpeg'
},
{
  name: 'Noah Al-Farsi',
  rating: 5,
  text: 'An unforgettable birthday celebration! Everything from the theme to the execution was spot on. Highly recommended.',
  event: 'Birthday Celebration',
  image: 'https://images.pexels.com/photos/1859336/pexels-photo-1859336.jpeg'
}

  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Multi-layered Background */}
        <div className="absolute inset-0">
          {/* Primary background image */}
          <motion.div 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url("https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg")'
            }}
          />
          
          {/* Sophisticated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-rose-900/90 to-amber-900/95"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          
          {/* Animated geometric shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-rose-500/20 to-amber-500/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div
              className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
              animate={{
                scale: [1.2, 1, 1.2],
                rotate: [360, 180, 0],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </div>
          
          {/* Premium floating elements */}
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-30, 30, -30],
                  x: [-20, 20, -20],
                  opacity: [0.1, 0.6, 0.1],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 4 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "easeInOut"
                }}
              >
                {i % 3 === 0 ? (
                  <Sparkles className="w-4 h-4 text-amber-400/40" />
                ) : i % 3 === 1 ? (
                  <div className="w-2 h-2 bg-rose-400/40 rounded-full" />
                ) : (
                  <div className="w-1 h-1 bg-white/30 rounded-full" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-30 text-center text-white px-4 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Premium badge */}
            <motion.div 
              className="inline-flex items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
             
            </motion.div>
            
            {/* Main headline */}
            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[0.9]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <span className="block mb-4">Crafting</span>
              <span className="block bg-gradient-to-r from-rose-300 via-amber-300 to-pink-300 bg-clip-text text-transparent mb-4">
                Unforgettable
              </span>
              <span className="block text-4xl md:text-5xl lg:text-6xl font-light text-rose-100">
                Celebrations
              </span>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p 
              className="text-xl md:text-2xl mb-16 text-rose-100/90 max-w-5xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              From intimate gatherings to grand celebrations, we transform your vision into 
              extraordinary experiences that create lasting memories for you and your guests.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.98 }}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-300"></div>
                <Link
                  to="/contact"
                  className="relative bg-gradient-to-r from-rose-500 to-amber-500 text-white px-12 py-5 rounded-full font-semibold text-lg shadow-2xl flex items-center space-x-3 group"
                >
                  <span>Plan Your Event</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/services"
                  className="group bg-white/10 backdrop-blur-xl border-2 border-white/30 hover:border-white/60 hover:bg-white/20 text-white px-12 py-5 rounded-full font-semibold text-lg transition-all duration-300 flex items-center space-x-3"
                >
                  <Play className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>View Our Work</span>
                </Link>
              </motion.div>
            </motion.div>
            
            
          </motion.div>
        </div>

       

      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-rose-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center group"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-rose-100">
                  <div className="bg-gradient-to-r from-rose-500 to-amber-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-6">
              Our Signature Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive premium event solutions crafted to exceed your highest expectations
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                className="group cursor-pointer"
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative overflow-hidden rounded-3xl mb-8 h-80 shadow-2xl">
                  <motion.img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6">
                    
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-rose-200 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-rose-100 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link
              to="/services"
              className="inline-flex items-center text-rose-600 hover:text-amber-600 font-semibold text-xl transition-colors duration-300 group"
            >
              Discover All Services
              <ArrowRight className="ml-3 h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-24 bg-gradient-to-br from-rose-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-8">
              Client Love Stories
            </h2>
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-2">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                  >
                    <Star className="h-10 w-10 text-amber-400 fill-current" />
                  </motion.div>
                ))}
              </div>
              <span className="ml-4 text-3xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">4.9/5</span>
              <span className="ml-3 text-gray-600 text-lg">on Google Reviews</span>
            </div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {reviews.map((review, index) => (
              <motion.div 
                key={index} 
                className="group"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-rose-100 h-full">
                  <div className="flex items-center mb-6">
                    <div className="flex items-center space-x-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <Quote className="h-10 w-10 text-rose-300 mb-6" />
                  
                  <p className="text-gray-700 mb-8 leading-relaxed text-lg italic">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center space-x-4 border-t border-rose-100 pt-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-rose-400 to-amber-400 flex items-center justify-center text-white font-semibold">
                      {review.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{review.name}</p>
                      <p className="text-rose-600 text-sm font-medium">{review.event}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

     

      
      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-rose-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-6">
              Our Signature Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A refined methodology that ensures every event is perfectly orchestrated from vision to reality
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                step: '01',
                title: 'Discovery',
                description: 'Understanding your vision, preferences, and requirements',
                icon: <Heart className="h-8 w-8" />
              },
              {
                step: '02',
                title: 'Planning',
                description: 'Detailed timeline, vendor selection, and logistics coordination',
                icon: <Calendar className="h-8 w-8" />
              },
              {
                step: '03',
                title: 'Coordination',
                description: 'Managing all aspects with precision and attention to detail',
                icon: <Users className="h-8 w-8" />
              },
              {
                step: '04',
                title: 'Execution',
                description: 'Flawless event delivery where every moment unfolds perfectly',
                icon: <Sparkles className="h-8 w-8" />
              }
            ].map((step, index) => (
              <motion.div 
                key={index} 
                className="text-center relative group"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-rose-100 h-full">
                  <div className="text-6xl font-bold bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent mb-6">
                    {step.step}
                  </div>
                  
                  <div className="bg-gradient-to-r from-rose-500 to-amber-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-8 w-8 text-rose-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

     

     

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-rose-900 via-purple-900 to-amber-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
              Ready to Create
              <br />
              <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                Something Magical?
              </span>
            </h2>
            <p className="text-xl mb-12 text-rose-100 max-w-3xl mx-auto leading-relaxed">
              Let's transform your vision into an extraordinary celebration that will be remembered for a lifetime
            </p>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="inline-flex items-center bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-12 py-6 rounded-full font-semibold text-xl shadow-2xl hover:shadow-rose-500/25 transition-all duration-300 space-x-3"
              >
                <span>Begin Your Journey</span>
                <ArrowRight className="h-6 w-6" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;