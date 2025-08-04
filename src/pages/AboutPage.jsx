import React from 'react';
import { Award, Heart, Users, Target, Clock, CheckCircle, Sparkles, Trophy, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPage = () => {
  const values = [
    {
      
      title: 'Passionate Excellence',
      description: 'Every event is crafted with genuine love and unwavering dedication to perfection.',
      gradient: 'from-rose-500 to-pink-500'
    },
    {
      
      title: 'Signature Standards',
      description: 'We set the gold standard for premium event experiences that exceed expectations.',
      gradient: 'from-amber-500 to-yellow-500'
    },
    {
    
      title: 'Collaborative Spirit',
      description: 'Your vision becomes our mission through seamless partnership and communication.',
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      
      title: 'Flawless Execution',
      description: 'Meticulous attention to every detail ensures perfection in every moment.',
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  const achievements = [
    'International Event Excellence Award Winner',
    'Certified Luxury Event Specialists',
    'Featured in Vogue, Harper\'s Bazaar & Elle',
    'Trusted by Fortune 100 Companies',
    'Sustainable Event Pioneer Recognition',
    '99.8% Client Satisfaction Rating'
  ];

  const milestones = [
    { year: '2016', title: 'Founded', description: 'Started with a vision to redefine luxury events' },
    { year: '2018', title: 'Recognition', description: 'First industry award for innovative design' },
    { year: '2020', title: 'Expansion', description: 'Grew to serve clients across the region' },
    { year: '2022', title: 'Excellence', description: 'Achieved 99.8% client satisfaction rate' },
    { year: '2024', title: 'Innovation', description: 'Launched sustainable luxury event solutions' }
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
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
                Our Story of
                <br />
                <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                  Excellence
                </span>
              </h1>
              <p className="text-xl text-rose-100 leading-relaxed mb-10">
                For over eight years, we've been the architects of extraordinary moments, 
                transforming dreams into breathtaking realities. Our passion for perfection 
                and dedication to luxury have made us the premier choice for discerning clients.
              </p>
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-400 mb-2">1,200+</div>
                  <div className="text-rose-200 text-sm">Events</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-400 mb-2">8+</div>
                  <div className="text-rose-200 text-sm">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-400 mb-2">99.8%</div>
                  <div className="text-rose-200 text-sm">Satisfaction</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg" 
                  alt="Our team creating magic"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 to-transparent"></div>
              </div>
              <motion.div 
                className="absolute -bottom-8 -left-8 bg-gradient-to-r from-amber-400 to-rose-400 text-white p-6 rounded-2xl shadow-2xl"
                whileHover={{ scale: 1.05 }}
              >
                <Clock className="h-8 w-8 mb-2" />
                <div className="font-bold text-lg">24/7 Excellence</div>
                <div className="text-sm opacity-90">Always here for you</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-8">
              The Journey Behind the Magic
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-rose-500 to-amber-500 mx-auto mb-8"></div>
          </motion.div>
          
          <motion.div 
            className="prose prose-xl max-w-none text-gray-700 leading-relaxed space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-xl leading-relaxed">
              Candle Light Events was born from a profound belief that every celebration deserves to be 
              extraordinary. We began with an unwavering commitment 
              to transform ordinary moments into magical experiences that resonate for a lifetime.
            </p>
            
            <p className="text-xl leading-relaxed">
             We are a comprehensive premium event management company, trusted by discerning clients to deliver flawless, unforgettable experiences where every detail is executed to perfection. 
              Our success is built on understanding that behind every event lies a unique story waiting to 
              be told with elegance and sophistication.
            </p>
            
            <p className="text-xl leading-relaxed">
              Today, we continue to push the boundaries of creativity and innovation, incorporating cutting-edge 
              trends while maintaining the personal touch that defines our brand. Our team of passionate 
              professionals brings together decades of expertise, ensuring every event becomes a masterpiece 
              of unforgettable moments.
            </p>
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
                    <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                      We don't just plan events - we craft extraordinary experiences that leave lasting impressions.
                    </p>
                    
                    <div className="space-y-8">
                      {[
                        {
                          icon: <Award className="h-8 w-8" />,
                          title: 'Award-Winning Excellence',
                          description: 'Recognized industry leaders with multiple prestigious awards for event innovation and client satisfaction.'
                        },
                        {
                          icon: <Users className="h-8 w-8" />,
                          title: 'Expert Team',
                          description: 'Certified event professionals with decades of combined experience in luxury event management.'
                        },
                        {
                          icon: <CheckCircle className="h-8 w-8" />,
                          title: 'Flawless Execution',
                          description: 'Meticulous attention to detail ensures every element of your event is perfectly orchestrated.'
                        }
                      ].map((item, index) => (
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
                        src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg" 
                        alt="Professional event team"
                        className="w-full h-96 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 to-transparent"></div>
                    </div>
                    
                    <motion.div 
                      className="absolute -bottom-8 -right-8 bg-gradient-to-r from-amber-400 to-rose-400 text-white p-6 rounded-2xl shadow-2xl"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Trophy className="h-8 w-8 mb-2" />
                      <div className="font-bold text-lg">Industry Leaders</div>
                      <div className="text-sm opacity-90">Since 2016</div>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </section>

      {/* Timeline */}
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
              Our Journey of Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Milestones that mark our evolution into the premier luxury event management company
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-rose-400 to-amber-400"></div>
            
            <motion.div 
              className="space-y-16"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {milestones.map((milestone, index) => (
                <motion.div 
                  key={index} 
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  variants={itemVariants}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-xl border border-rose-100">
                      <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{milestone.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center shadow-xl">
                      <Sparkles className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our passion and shape every extraordinary experience we create
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div 
                key={index} 
                className="group text-center"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="bg-gradient-to-br from-white to-rose-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-rose-100 h-full">
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      

      {/* Philosophy */}
     <section className="relative py-24 bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
  {/* Soft golden glows */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute -top-20 -left-20 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse delay-300" />
  </div>

  {/* Sparkles */}
  <div className="absolute inset-0 overflow-hidden">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`
        }}
        animate={{
          y: [-10, 10, -10],
          opacity: [0.2, 0.6, 0.2],
          scale: [0.8, 1.2, 0.8]
        }}
        transition={{
          duration: 5 + Math.random() * 3,
          repeat: Infinity,
          delay: Math.random() * 2,
          ease: "easeInOut"
        }}
      >
        <Sparkles className="w-3 h-3 text-amber-300" />
      </motion.div>
    ))}
  </div>

  {/* Content */}
  <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-5xl font-extrabold mb-12 bg-gradient-to-r from-amber-300 via-yellow-200 to-white bg-clip-text text-transparent">
        Our Philosophy
      </h2>

      <blockquote className="relative text-2xl italic text-gray-200 leading-relaxed mb-8 max-w-4xl mx-auto">
        <span className="absolute -left-6 -top-4 text-6xl text-amber-300 opacity-40">“</span>
        We believe that every event is a canvas for creating magic. It's not merely about
        coordinating details; it's about understanding dreams, capturing emotions, and
        weaving them into extraordinary experiences that touch souls and create timeless memories.
        <span className="absolute -right-6 -bottom-4 text-6xl text-amber-300 opacity-40">”</span>
      </blockquote>

      <div className="flex items-center justify-center space-x-4">
        <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30">
          <Heart className="h-8 w-8 text-white" />
        </div>
        <div className="text-left">
          <div className="text-xl font-bold text-amber-300">The Candle Light Events Team</div>
          <div className="text-gray-400">Creators of Extraordinary Moments</div>
        </div>
      </div>
    </motion.div>
  </div>
</section>

     
    </div>
  );
};

export default AboutPage;