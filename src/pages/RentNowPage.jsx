import React, { useState } from 'react';
import { Search, Filter, ShoppingCart, Star, Check, Truck, Shield, Clock, Phone, Package, Zap, Volume2, Lightbulb, Utensils, Armchair, Power, Sparkles, Crown, Award, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const RentNowPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);


  const categories = ['All', 'Kitchen Machinery', 'Furniture', 'Generators', 'Audio Equipment', 'Lighting', 'Chairs'];

  const rentalItems = [
    // Kitchen Machinery
    {
      id: 1,
      name: 'Professional Coffee Machine',
      category: 'Kitchen Machinery',
      price: 45,
      image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg',
      description: 'High-end espresso machine perfect for events and catering',
      features: ['Serves 200+ cups/hour', 'Multiple brew options', 'Professional grade'],
      rating: 4.9,
      availability: 'Available',
      icon: <Utensils className="h-6 w-6" />
    },
    {
      id: 2,
      name: 'Commercial Ice Maker',
      category: 'Kitchen Machinery',
      price: 35,
      image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg',
      description: 'Large capacity ice maker for events and parties',
      features: ['300 lbs/day capacity', 'Energy efficient', 'Easy maintenance'],
      rating: 4.8,
      availability: 'Available',
      icon: <Utensils className="h-6 w-6" />
    },
    {
      id: 3,
      name: 'Industrial Blender',
      category: 'Kitchen Machinery',
      price: 25,
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg',
      description: 'Heavy-duty blender for smoothies and cocktails',
      features: ['3HP motor', 'Stainless steel blades', 'Variable speed'],
      rating: 4.7,
      availability: 'Available',
      icon: <Utensils className="h-6 w-6" />
    },
    // Furniture
    {
      id: 4,
      name: 'Luxury Velvet Sofa',
      category: 'Furniture',
      price: 85,
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      description: 'Elegant 3-seater velvet sofa for VIP lounges',
      features: ['Premium velvet upholstery', 'Comfortable seating', 'Multiple colors'],
      rating: 4.9,
      availability: 'Available',
      icon: <Armchair className="h-6 w-6" />
    },
    {
      id: 5,
      name: 'Modern Lounge Set',
      category: 'Furniture',
      price: 120,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      description: 'Contemporary lounge furniture set for events',
      features: ['Modular design', 'Weather resistant', 'Stylish appearance'],
      rating: 4.8,
      availability: 'Available',
      icon: <Armchair className="h-6 w-6" />
    },
    {
      id: 6,
      name: 'Executive Office Chair',
      category: 'Furniture',
      price: 40,
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg',
      description: 'High-end executive chairs for corporate events',
      features: ['Ergonomic design', 'Leather upholstery', 'Adjustable height'],
      rating: 4.7,
      availability: 'Available',
      icon: <Armchair className="h-6 w-6" />
    },
    // Generators
    {
      id: 7,
      name: 'Silent Power Generator 10KW',
      category: 'Generators',
      price: 150,
      image: 'https://images.pexels.com/photos/2539462/pexels-photo-2539462.jpeg',
      description: 'Quiet running generator for outdoor events',
      features: ['10KW capacity', 'Ultra-quiet operation', 'Fuel efficient'],
      rating: 4.9,
      availability: 'Available',
      icon: <Power className="h-6 w-6" />
    },
    {
      id: 8,
      name: 'Portable Generator 5KW',
      category: 'Generators',
      price: 95,
      image: 'https://images.pexels.com/photos/2539462/pexels-photo-2539462.jpeg',
      description: 'Compact generator for smaller events',
      features: ['5KW output', 'Easy transport', 'Reliable performance'],
      rating: 4.6,
      availability: 'Available',
      icon: <Power className="h-6 w-6" />
    },
    // Audio Equipment
    {
      id: 9,
      name: 'Professional Audio Hub',
      category: 'Audio Equipment',
      price: 200,
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg',
      description: 'Complete audio system for events and presentations',
      features: ['16-channel mixer', 'Wireless microphones', 'Premium speakers'],
      rating: 4.9,
      availability: 'Available',
      icon: <Volume2 className="h-6 w-6" />
    },
    {
      id: 10,
      name: 'Wireless Microphone Set',
      category: 'Audio Equipment',
      price: 75,
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg',
      description: 'Professional wireless microphone system',
      features: ['4 wireless mics', 'Long battery life', 'Clear sound quality'],
      rating: 4.8,
      availability: 'Available',
      icon: <Volume2 className="h-6 w-6" />
    },
    // Lighting
    {
      id: 11,
      name: 'LED Stage Lighting Kit',
      category: 'Lighting',
      price: 180,
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      description: 'Professional LED lighting system for stages',
      features: ['RGB color mixing', 'DMX control', 'Energy efficient'],
      rating: 4.9,
      availability: 'Available',
      icon: <Lightbulb className="h-6 w-6" />
    },
    {
      id: 12,
      name: 'Ambient String Lights',
      category: 'Lighting',
      price: 35,
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      description: 'Beautiful string lights for ambient decoration',
      features: ['Warm white LEDs', '100ft length', 'Weather resistant'],
      rating: 4.7,
      availability: 'Available',
      icon: <Lightbulb className="h-6 w-6" />
    },
    // Chairs
    {
      id: 13,
      name: 'Chiavari Gold Chairs',
      category: 'Chairs',
      price: 12,
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
      description: 'Elegant gold Chiavari chairs for weddings',
      features: ['Premium gold finish', 'Comfortable seating', 'Stackable design'],
      rating: 4.9,
      availability: 'Available',
      icon: <Package className="h-6 w-6" />
    },
    {
      id: 14,
      name: 'Modern Acrylic Chairs',
      category: 'Chairs',
      price: 18,
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
      description: 'Transparent acrylic chairs for modern events',
      features: ['Crystal clear acrylic', 'Modern design', 'Lightweight'],
      rating: 4.8,
      availability: 'Available',
      icon: <Package className="h-6 w-6" />
    },
    {
      id: 15,
      name: 'Vintage Wooden Chairs',
      category: 'Chairs',
      price: 15,
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
      description: 'Rustic wooden chairs for outdoor events',
      features: ['Solid wood construction', 'Rustic finish', 'Comfortable seating'],
      rating: 4.6,
      availability: 'Available',
      icon: <Package className="h-6 w-6" />
    }
  ];

  const filteredItems = rentalItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (itemId) => {
    setCart(prev => [...prev, itemId]);
  };

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(id => id !== itemId));
  };

  const isInCart = (itemId) => cart.includes(itemId);

  const features = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: 'Free Delivery & Setup',
      description: 'Complimentary delivery and professional setup for all rentals',
      gradient: 'from-rose-500 to-pink-500'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Quality Guarantee',
      description: 'All equipment is professionally maintained and quality tested',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: '24/7 Support',
      description: 'Round-the-clock technical support during your event',
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: 'Expert Consultation',
      description: 'Professional advice to choose the right equipment',
      gradient: 'from-emerald-500 to-teal-500'
    }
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
          {[...Array(25)].map((_, i) => (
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
              <Package className="h-6 w-6 text-amber-400" />
              <span className="text-lg font-semibold">Premium Equipment Rentals</span>
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
                ))}
              </div>
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
              Rent Premium
              <br />
              <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                Event Equipment
              </span>
            </h1>
            <p className="text-xl text-rose-100 max-w-4xl mx-auto leading-relaxed mb-12">
              Transform your events with our extensive collection of premium rental equipment. 
              From kitchen machinery to luxury furniture, we have everything you need for unforgettable celebrations.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { number: '500+', label: 'Equipment Items', icon: <Package className="h-6 w-6" /> },
                { number: '24/7', label: 'Support Available', icon: <Clock className="h-6 w-6" /> },
                { number: 'Free', label: 'Delivery & Setup', icon: <Truck className="h-6 w-6" /> },
                { number: '100%', label: 'Quality Guaranteed', icon: <Shield className="h-6 w-6" /> }
              ].map((stat, index) => (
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

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-rose-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-6">
              Why Choose Our Rentals?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional-grade equipment with premium service and support
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                className="text-center group"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-rose-100 h-full">
                  <div className={`bg-gradient-to-r ${feature.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-between mb-12">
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
                placeholder="Search equipment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg bg-white"
              />
            </motion.div>

            {/* Category Filters */}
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
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-rose-50 border border-rose-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>

            {/* Cart */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <button className="bg-gradient-to-r from-rose-500 to-amber-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 relative">
                <ShoppingCart className="h-6 w-6" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
            </motion.div>
          </div>

          {/* Equipment Grid */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeCategory + searchTerm}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredItems.map((item) => (
                <motion.div 
                  key={item.id} 
                  className="group"
                  variants={itemVariants}
                  layout
                  whileHover={{ y: -5 }}
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-rose-100">
                    {/* Image */}
                    <div className="relative overflow-hidden h-48">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                      
                      {/* Category Icon */}
                      <div className="absolute top-4 left-4">
                        <div className="bg-gradient-to-r from-rose-500 to-amber-500 p-2 rounded-full text-white">
                          {item.icon}
                        </div>
                      </div>

                      {/* Availability Badge */}
                      <div className="absolute top-4 right-4">
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                          {item.availability}
                        </span>
                      </div>

                      {/* Rating */}
                      <div className="absolute bottom-4 left-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                        <Star className="h-3 w-3 text-amber-400 fill-current" />
                        <span className="text-xs font-semibold text-gray-900">{item.rating}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors duration-300">
                        {item.name}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {item.description}
                      </p>

                      {/* Features */}
                      <div className="mb-4">
                        <h4 className="text-xs font-semibold text-gray-900 mb-2">Features:</h4>
                        <div className="space-y-1">
                          {item.features.slice(0, 2).map((feature, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <Check className="h-3 w-3 text-green-500" />
                              <span className="text-xs text-gray-600">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Price and Action */}
                      <div className="flex items-center justify-between border-t border-rose-100 pt-4">
                        <div>
                          <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
                            ${item.price}
                          </span>
                          <span className="text-gray-500 text-sm">/day</span>
                        </div>
                        
                        <motion.button
                          onClick={() => isInCart(item.id) ? removeFromCart(item.id) : addToCart(item.id)}
                          className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                            isInCart(item.id)
                              ? 'bg-green-500 text-white'
                              : 'bg-gradient-to-r from-rose-500 to-amber-500 text-white hover:from-rose-600 hover:to-amber-600'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {isInCart(item.id) ? 'Added' : 'Add to Cart'}
                        </motion.button>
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
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Equipment Found</h3>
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
              Need Help Choosing
              <br />
              <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                The Right Equipment?
              </span>
            </h2>
            <p className="text-xl text-rose-100 mb-12 max-w-3xl mx-auto leading-relaxed">
              Our equipment specialists are here to help you select the perfect items for your event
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
                  <Phone className="h-5 w-5" />
                  <span>Get Expert Advice</span>
                </Link>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
              >
                <button className="inline-flex items-center border-2 border-white/50 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 space-x-3">
                  <ShoppingCart className="h-5 w-5" />
                  <span>Request Quote</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default RentNowPage;