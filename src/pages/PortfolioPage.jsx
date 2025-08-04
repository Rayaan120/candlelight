import React, { useState } from 'react';
import { Calendar, MapPin, Users, Star, Filter, Search, ArrowRight, Play, Heart, Award, Sparkles, Crown, Trophy, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const PortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Weddings', 'Corporate', 'Private Parties', 'Galas', 'Anniversaries'];

  const portfolioItems = [
    {
      id: 1,
      title: 'Enchanted Garden Wedding',
      category: 'Weddings',
      location: 'The Plaza Hotel, NYC',
      guests: 250,
      budget: '$150,000',
      date: 'June 2024',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
      description: 'A magical outdoor ceremony with cascading florals, crystal chandeliers, and rose gold accents creating an enchanted garden atmosphere.',
      features: ['Custom Floral Installations', 'Crystal Chandeliers', 'Live String Quartet', 'Gourmet 5-Course Menu'],
      rating: 5,
      testimonial: 'Absolutely magical! They transformed our wedding into a fairytale beyond our wildest dreams.',
      client: 'Isabella & Michael Rodriguez'
    },
    {
      id: 2,
      title: 'Fortune 500 Annual Gala',
      category: 'Corporate',
      location: 'Metropolitan Museum, NYC',
      guests: 500,
      budget: '$300,000',
      date: 'September 2024',
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
      description: 'Sophisticated corporate gala featuring premium networking spaces, world-class entertainment, and exquisite dining experiences.',
      features: ['Premium Entertainment', 'VIP Networking Lounges', 'Award Ceremony Production', 'Celebrity Chef Catering'],
      rating: 5,
      testimonial: 'Professional excellence at its finest. Our gala received rave reviews from all 500 attendees.',
      client: 'TechCorp Industries'
    },
    {
      id: 3,
      title: 'Golden Anniversary Celebration',
      category: 'Anniversaries',
      location: 'Private Estate, Hamptons',
      guests: 150,
      budget: '$85,000',
      date: 'August 2024',
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
      description: 'Intimate golden anniversary celebration with vintage elegance, live jazz ensemble, and personalized touches honoring 50 years of love.',
      features: ['Vintage Décor Theme', 'Live Jazz Ensemble', 'Custom Photo Timeline', 'Champagne Toast Ceremony'],
      rating: 5,
      testimonial: 'They made our anniversary celebration absolutely unforgettable with such personal attention to detail.',
      client: 'Robert & Margaret Williams'
    },
    {
      id: 4,
      title: 'Luxury Product Launch',
      category: 'Corporate',
      location: 'Rooftop Venue, Manhattan',
      guests: 200,
      budget: '$120,000',
      date: 'October 2024',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
      description: 'High-end product launch with modern aesthetics, interactive displays, and premium brand experiences for luxury clientele.',
      features: ['Interactive Product Displays', 'LED Light Installations', 'Premium Bar Service', 'Influencer Management'],
      rating: 5,
      testimonial: 'The event perfectly captured our brand essence and generated incredible buzz in the industry.',
      client: 'Luxe Beauty Co.'
    },
    {
      id: 5,
      title: 'Charity Fundraising Gala',
      category: 'Galas',
      location: 'Grand Ballroom, NYC',
      guests: 400,
      budget: '$200,000',
      date: 'November 2024',
      image: 'https://images.pexels.com/photos/1749238/pexels-photo-1749238.jpeg',
      description: 'Elegant charity gala featuring silent auctions, celebrity appearances, and inspiring presentations raising over $1M for children\'s education.',
      features: ['Silent Auction Management', 'Celebrity Coordination', 'Live Streaming Setup', 'Donation Processing'],
      rating: 5,
      testimonial: 'They helped us exceed our fundraising goals while creating an unforgettable evening for our donors.',
      client: 'Children\'s Future Foundation'
    },
    {
      id: 6,
      title: 'Intimate Birthday Soirée',
      category: 'Private Parties',
      location: 'Private Penthouse, NYC',
      guests: 80,
      budget: '$45,000',
      date: 'December 2024',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg',
      description: 'Sophisticated birthday celebration with personalized cocktails, live entertainment, and stunning city skyline views.',
      features: ['Custom Cocktail Menu', 'Live DJ Performance', 'Personalized Décor', 'Professional Photography'],
      rating: 5,
      testimonial: 'The most incredible birthday party I\'ve ever had! Every detail was absolutely perfect.',
      client: 'Alexandra Chen'
    },
    {
      id: 7,
      title: 'Destination Wedding Extravaganza',
      category: 'Weddings',
      location: 'Vineyard Estate, Napa Valley',
      guests: 180,
      budget: '$180,000',
      date: 'May 2024',
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
      description: 'Breathtaking vineyard wedding with rustic elegance, wine pairings, and panoramic valley views creating an unforgettable celebration.',
      features: ['Vineyard Ceremony Setup', 'Wine Pairing Dinner', 'Rustic Chic Décor', 'Guest Transportation'],
      rating: 5,
      testimonial: 'Our dream destination wedding came to life perfectly! The vineyard setting was absolutely magical.',
      client: 'Emma & James Thompson'
    },
    {
      id: 8,
      title: 'Corporate Holiday Party',
      category: 'Corporate',
      location: 'Historic Mansion, Brooklyn',
      guests: 300,
      budget: '$95,000',
      date: 'December 2023',
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
      description: 'Festive corporate holiday celebration with winter wonderland theme, live entertainment, and gourmet seasonal cuisine.',
      features: ['Winter Wonderland Theme', 'Live Band Performance', 'Seasonal Menu', 'Employee Recognition Ceremony'],
      rating: 5,
      testimonial: 'The best corporate holiday party our company has ever hosted! Employees are still talking about it.',
      client: 'Global Finance Group'
    }
  ];

  const filteredItems = portfolioItems.filter(item => {
    const matchesFilter = activeFilter === 'All' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = [
    { number: '1,200+', label: 'Events Delivered', icon: <Trophy className="h-6 w-6" /> },
    { number: '$50M+', label: 'Total Event Value', icon: <Crown className="h-6 w-6" /> },
    { number: '99.8%', label: 'Client Satisfaction', icon: <Star className="h-6 w-6" /> },
    { number: '150+', label: 'Venue Partners', icon: <MapPin className="h-6 w-6" /> }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-rose-900 via-purple-900 to-amber-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                opacity: [0.1, 0.4, 0.1],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="w-4 h-4 text-amber-400/40" />
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div 
              className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-8 py-4 mb-12"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Camera className="h-6 w-6 text-amber-400" />
              <span className="text-lg font-semibold">Our Finest Creations</span>
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
                ))}
              </div>
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
              Event
              <br />
              <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                Portfolio
              </span>
            </h1>
            <p className="text-xl text-rose-100 max-w-4xl mx-auto leading-relaxed mb-12">
              Discover our most spectacular events and celebrations. Each project represents our commitment 
              to creating extraordinary experiences that exceed expectations and create lasting memories.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                >
                  <div className="bg-white/10 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 text-amber-400">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-amber-400 mb-1">{stat.number}</div>
                  <div className="text-rose-200 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="py-16 bg-gradient-to-br from-rose-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
            {/* Search */}
            <motion.div 
              className="relative flex-1 max-w-md"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg bg-white"
              />
            </motion.div>

            {/* Filter Buttons */}
            <motion.div 
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeFilter === category
                      ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-rose-50 border border-rose-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeFilter + searchTerm}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredItems.map((item) => (
                <motion.div 
                  key={item.id} 
                  className="group cursor-pointer"
                  variants={itemVariants}
                  layout
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-gradient-to-br from-white to-rose-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-rose-100">
                    {/* Image */}
                    <div className="relative overflow-hidden h-64">
                      <motion.img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="bg-gradient-to-r from-rose-500 to-amber-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                          {item.category}
                        </span>
                      </div>

                      {/* Rating */}
                      <div className="absolute top-4 right-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <Star className="h-4 w-4 text-amber-400 fill-current" />
                        <span className="text-sm font-semibold text-gray-900">{item.rating}.0</span>
                      </div>

                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center">
                          <Play className="h-8 w-8 text-white ml-1" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-rose-600 transition-colors duration-300">
                        {item.title}
                      </h3>
                      
                      <div className="flex items-center text-gray-600 mb-4 space-x-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-rose-500" />
                          <span className="text-sm font-medium">{item.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-rose-500" />
                          <span className="text-sm font-medium">{item.guests} guests</span>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Features */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Features:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {item.features.slice(0, 4).map((feature, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-gradient-to-r from-rose-400 to-amber-400 rounded-full"></div>
                              <span className="text-xs text-gray-600 font-medium">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Client Testimonial */}
                      <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl p-4 mb-6">
                        <p className="text-gray-700 italic text-sm mb-2">"{item.testimonial}"</p>
                        <p className="text-rose-600 font-semibold text-sm">- {item.client}</p>
                      </div>

                      {/* Details */}
                      <div className="flex items-center justify-between text-sm text-gray-500 border-t border-rose-100 pt-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>{item.date}</span>
                        </div>
                        <div className="font-semibold text-rose-600">
                          {item.budget}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <motion.div 
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-gradient-to-r from-rose-100 to-amber-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-12 w-12 text-rose-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Events Found</h3>
              <p className="text-gray-600 text-lg">Try adjusting your search or filter criteria.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-rose-900 via-purple-900 to-amber-900 text-white">
        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-8 leading-tight">
              Ready to Create Your
              <br />
              <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                Next Masterpiece?
              </span>
            </h2>
            <p className="text-xl text-rose-100 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's discuss your vision and create an extraordinary event that will be featured in our next portfolio showcase
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-10 py-5 rounded-full font-semibold text-lg shadow-2xl hover:shadow-rose-500/25 transition-all duration-300 space-x-3"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/services"
                  className="inline-flex items-center border-2 border-white/50 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 space-x-3"
                >
                  <Award className="h-5 w-5" />
                  <span>View Our Services</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;