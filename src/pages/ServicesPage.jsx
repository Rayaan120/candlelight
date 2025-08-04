import React from 'react';
import { Calendar, MapPin, Package, Utensils, Music, Users, CheckCircle, ArrowRight, Sparkles, Heart, Star, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ServicesPage = () => {
  const services = [
    {
      icon: <Calendar className="h-12 w-12" />,
      title: 'Event Planning & Coordination',
      description: 'Masterful orchestration from vision to flawless execution',
      features: [
        'Comprehensive event timeline development',
        'Premium vendor coordination & management',
        'Strategic budget planning & optimization',
        'Dedicated day-of coordination services',
        'Advanced logistics & timeline management',
        'Proactive risk management & contingency planning'
      ],
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
      gradient: 'from-rose-500 to-pink-500',
      price: 'Starting from $2,500'
    },
    {
      icon: <MapPin className="h-12 w-12" />,
      title: 'Venue Sourcing & Management',
      description: 'Discover and secure extraordinary spaces that embody your vision',
      features: [
        'Exclusive venue database & insider access',
        'Personalized site visits & detailed evaluations',
        'Expert contract negotiation & terms',
        'Creative space planning & layout design',
        'Permit acquisition & licensing assistance',
        'Complete venue setup & breakdown coordination'
      ],
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
      gradient: 'from-amber-500 to-orange-500',
      price: 'Starting from $1,800'
    },
    {
      icon: <Package className="h-12 w-12" />,
      title: 'Luxury Rental Equipment',
      description: 'Premium furnishings and décor elements for sophisticated events',
      features: [
        'Designer tables, chairs & luxury lounge furniture',
        'Premium linens, ambient lighting & décor',
        'State-of-the-art audio/visual equipment',
        'Elegant tenting & weather protection solutions',
        'Professional dance floors & staging platforms',
        'Bespoke specialty items & custom installations'
      ],
      image: 'https://images.pexels.com/photos/1749238/pexels-photo-1749238.jpeg',
      gradient: 'from-purple-500 to-indigo-500',
      price: 'Custom Pricing'
    },
    {
      icon: <Utensils className="h-12 w-12" />,
      title: 'Gourmet Catering & Service',
      description: 'Culinary artistry that delights every palate and dietary preference',
      features: [
        'Bespoke menu development & tasting sessions',
        'Award-winning chef services & culinary team',
        'Comprehensive dietary restriction accommodations',
        'Premium bar & beverage service programs',
        'Elegant presentation & professional service staff',
        'Rigorous food safety & quality assurance protocols'
      ],
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg',
      gradient: 'from-emerald-500 to-teal-500',
      price: 'Starting from $85/person'
    },
    {
      icon: <Music className="h-12 w-12" />,
      title: 'Premium Entertainment',
      description: 'Captivating entertainment experiences that create lasting memories',
      features: [
        'Curated live bands & professional DJ services',
        'World-class entertainers & performance artists',
        'Interactive activities & immersive experiences',
        'Professional photography & cinematic videography',
        'Spectacular special effects & lighting design',
        'Tailored entertainment packages & show production'
      ],
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
      gradient: 'from-cyan-500 to-blue-500',
      price: 'Starting from $3,200'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery Consultation',
      description: 'In-depth exploration of your vision, preferences, and requirements to craft the perfect event blueprint.',
      icon: <Heart className="h-8 w-8" />
    },
    {
      step: '02',
      title: 'Strategic Planning',
      description: 'Comprehensive planning with detailed timelines, premium vendor curation, and meticulous logistics coordination.',
      icon: <Star className="h-8 w-8" />
    },
    {
      step: '03',
      title: 'Seamless Coordination',
      description: 'Expert management of all event aspects, proactive problem-solving, and continuous quality assurance.',
      icon: <Crown className="h-8 w-8" />
    },
    {
      step: '04',
      title: 'Flawless Execution',
      description: 'Perfect event day delivery where every detail unfolds beautifully, allowing you to savor every moment.',
      icon: <Sparkles className="h-8 w-8" />
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Expert Dream Team',
      description: 'Certified luxury event specialists with decades of combined experience and creative excellence.'
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: 'Perfection in Details',
      description: 'Obsessive attention to every element ensures flawless execution and unforgettable experiences.'
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: 'Complete Luxury Solutions',
      description: 'End-to-end premium services from initial concept to final cleanup, all managed seamlessly.'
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
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-rose-900 via-purple-900 to-amber-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
              Luxury Event
              <br />
              <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-rose-100 max-w-4xl mx-auto leading-relaxed">
              Comprehensive luxury event management solutions designed to transform your vision 
              into extraordinary experiences with unparalleled attention to detail and service excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="space-y-20"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
                variants={itemVariants}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <motion.div 
                    className="relative overflow-hidden rounded-3xl shadow-2xl group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    
                    <div className="absolute bottom-6 left-6">
                      <div className={`bg-gradient-to-r ${service.gradient} p-4 rounded-2xl text-white shadow-xl`}>
                        {service.icon}
                      </div>
                    </div>
                    
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-gray-900 font-semibold">{service.price}</span>
                    </div>
                  </motion.div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="space-y-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl text-white`}>
                      {service.icon}
                    </div>
                    
                    <h3 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
                      {service.title}
                    </h3>
                    
                    <p className="text-xl text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="space-y-4">
                      {service.features.map((feature, featureIndex) => (
                        <motion.div 
                          key={featureIndex} 
                          className="flex items-center space-x-4"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                        >
                          <div className={`bg-gradient-to-r ${service.gradient} p-1 rounded-full`}>
                            <CheckCircle className="h-5 w-5 text-white" />
                          </div>
                          <span className="text-gray-700 font-medium">{feature}</span>
                        </motion.div>
                      ))}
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
            <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-6">
              Our Signature Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A refined methodology that ensures every event is perfectly orchestrated from initial vision to final celebration
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {processSteps.map((step, index) => (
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
                
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-8 w-8 text-rose-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-8">
                Why Choose Candle Light Events?
              </h2>
              
              <div className="space-y-8">
                {whyChooseUs.map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start space-x-6"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                  >
                    <div className="bg-gradient-to-r from-rose-500 to-amber-500 p-3 rounded-2xl text-white flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 text-lg leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg" 
                  alt="Professional event team"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 to-transparent"></div>
              </div>
              
              <motion.div 
                className="absolute -bottom-8 -right-8 bg-gradient-to-r from-amber-400 to-rose-400 text-white p-6 rounded-2xl shadow-2xl"
                whileHover={{ scale: 1.05 }}
              >
                <Crown className="h-8 w-8 mb-2" />
                <div className="font-bold text-lg">Premium Service</div>
                <div className="text-sm opacity-90">Excellence Guaranteed</div>
              </motion.div>
            </motion.div>
          </div>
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
                Dream Event?
              </span>
            </h2>
            <p className="text-xl text-rose-100 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's discuss your vision and craft an extraordinary celebration that exceeds your wildest dreams
            </p>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="inline-flex items-center bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-12 py-6 rounded-full font-semibold text-xl shadow-2xl hover:shadow-rose-500/25 transition-all duration-300 space-x-3"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="h-6 w-6" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;