import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Star, Calendar, Users, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import emailjs from "@emailjs/browser"; // at top

const ContactPage = () => {
  
  const EMAILJS_SERVICE_ID = "service_wpyjduc";
const EMAILJS_TEMPLATE_ID = "template_7yi4pw8";
const EMAILJS_PUBLIC_KEY = "_MaMl2caEo5gsW8HH";

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
const [isSending, setIsSending] = useState(false);
const [errorMsg, setErrorMsg] = useState("");

// optional honeypot
const [botField, setBotField] = useState("");
  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSending(true);
  setErrorMsg("");

  // honeypot check (if a bot fills it, skip)
  if (botField) {
    setIsSending(false);
    return;
  }

  const templateParams = {
    name: formData.name,
    email: formData.email,
    phone: formData.phone || "-",
    event_type: formData.eventType,
    event_date: formData.eventDate || "-",
    guest_count: formData.guestCount || "-",
    message: formData.message,
  };

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      { publicKey: EMAILJS_PUBLIC_KEY }
    );

    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      eventType: "",
      eventDate: "",
      guestCount: "",
      message: "",
    });
    setTimeout(() => setIsSubmitted(false), 3000);
  } catch (err) {
    console.error("EmailJS error:", err);
    setErrorMsg("Couldn’t send your inquiry. Please try again in a moment.");
  } finally {
    setIsSending(false);
  }
};

  const contactInfo = [
    {
      icon: <Phone className="h-8 w-8" />,
      title: 'Phone',
      details: ['+971 4 272 2462', '+971 56 811 5119'],
      description: 'Available during business hours  for  event inquiries',
      gradient: 'from-rose-500 to-pink-500'
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: 'Email',
      details: ['sales@candlelightevents.ae', 'info@candlelightevents.ae'],
      description: 'We respond within business hours',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: 'Office',
      details: ['Salah Al Din St - Al Muraqqabat - Dubai - United Arab Emirates'],
      description: 'Visit by exclusive appointment',
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: 'Business Hours',
      details: ['All Days: 10:00 AM - 7:00 PM'],
      description: 'Extended hours during event season',
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  const eventTypes = [
    'Luxury Wedding',
    'Corporate Gala',
    'Private Celebration',
    'Anniversary Party',
    'Baby Shower',
    'Graduation Celebration',
    'Holiday Soirée',
    'Custom Event'
  ];

  

  const quickStats = [
    { icon: <Calendar className="h-6 w-6" />, number: '1,200+', label: 'Events Created' },
    { icon: <Users className="h-6 w-6" />, number: '99.8%', label: 'Client Satisfaction' },
    { icon: <Heart className="h-6 w-6" />, number: '24/7', label: 'Support Available' },
    { icon: <Star className="h-6 w-6" />, number: '4.9★', label: 'Google Rating' }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-gradient-to-br from-rose-50 to-amber-50">
        <motion.div 
          className="text-center p-12 bg-white rounded-3xl shadow-2xl border border-rose-100 max-w-md mx-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="bg-gradient-to-r from-emerald-400 to-teal-400 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <CheckCircle className="h-12 w-12 text-white" />
          </motion.div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-6">
            Thank You!
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Your luxury event inquiry has been received. Our team will contact you within 2 hours to begin crafting your extraordinary experience.
          </p>
          <div className="text-sm text-gray-500">
            Redirecting back to the form...
          </div>
        </motion.div>
      </div>
    );
  }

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
              Let's Create
              <br />
              <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                Magic Together
              </span>
            </h1>
            <p className="text-xl text-rose-100 max-w-4xl mx-auto leading-relaxed mb-12">
              Ready to transform your vision into an extraordinary celebration? Contact us today 
              for a complimentary luxury consultation and let's bring your dream event to life.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {quickStats.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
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

      {/* Contact Form & Info */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-10">
                  Contact Information
                </h2>
                
                <div className="space-y-8">
                  {contactInfo.map((info, index) => (
                    <motion.div 
                      key={index} 
                      className="group"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="flex items-start space-x-6">
                        <div className={`bg-gradient-to-r ${info.gradient} w-16 h-16 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                          {info.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">{info.title}</h3>
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-gray-700 font-semibold text-lg">{detail}</p>
                          ))}
                          <p className="text-gray-600 mt-2">{info.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  className="mt-16 p-8 bg-gradient-to-br from-rose-50 to-amber-50 rounded-3xl border border-rose-100"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Flawless Service Guarantee</h3>
                  <p className="text-gray-600 leading-relaxed">
                    We understand that event planning requires immediate attention and personalized service. 
                    That's why we guarantee a response to all inquiries within business hours, with most responses coming much sooner.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div 
                className="bg-gradient-to-br from-rose-50 to-amber-50 rounded-3xl p-10 border border-rose-100"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-10">
                  Tell Us About Your Dream Event
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-3">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-6 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-6 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-3">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label htmlFor="eventType" className="block text-sm font-semibold text-gray-700 mb-3">
                        Event Type *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-6 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg"
                      >
                        <option value="">Select event type</option>
                        {eventTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label htmlFor="eventDate" className="block text-sm font-semibold text-gray-700 mb-3">
                        Preferred Event Date
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg"
                      />
                    </div>
                    <div>
                      <label htmlFor="guestCount" className="block text-sm font-semibold text-gray-700 mb-3">
                        Expected Guest Count
                      </label>
                      <input
                        type="number"
                        id="guestCount"
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg"
                        placeholder="100"
                        min="1"
                      />
                    </div>
                  </div>

                  

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-3">
                      Tell us about your vision *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-6 py-4 border-2 border-rose-200 rounded-2xl focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all duration-300 text-lg"
                      placeholder="Describe your dream event, special requirements, themes, or any questions you have..."
                    ></textarea>
                  </div>

                  {errorMsg && <p className="text-rose-600 font-semibold">{errorMsg}</p>}

<motion.button
  type="submit"
  disabled={isSending}
  className="w-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600
             disabled:opacity-60 disabled:cursor-not-allowed
             text-white py-6 px-8 rounded-2xl font-semibold text-xl shadow-xl hover:shadow-2xl
             transition-all duration-300 flex items-center justify-center space-x-3"
  whileHover={{ scale: isSending ? 1 : 1.02 }}
  whileTap={{ scale: isSending ? 1 : 0.98 }}
>
  {isSending ? <span>Sending…</span> : (<><Send className="h-6 w-6"/><span>Send Inquiry</span></>)}
</motion.button>

                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-gradient-to-br from-rose-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-6">
              Visit the Heart of Our Creations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Book a private appointment to visit our creative space, explore exquisite event designs, discover premium décor selections, and connect with our expert team.
            </p>
          </motion.div>
          
         <motion.div 
  className="bg-white h-96 rounded-3xl overflow-hidden shadow-xl border border-rose-200"
  initial={{ opacity: 0, scale: 0.95 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <div className="relative h-full w-full">
    <iframe
      title="Candle Light Events Map"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="absolute inset-0 h-full w-full"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d16289.029437552243!2d55.31898124693731!3d25.26908797089824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d71586a955b%3A0xcb10a9c7ae58b935!2sCandle%20Light%20Events!5e0!3m2!1sen!2sae!4v1754217571337!5m2!1sen!2sae"
    />
    <div className="absolute left-4 bottom-4 flex items-center gap-3 bg-white/90 backdrop-blur px-4 py-2 rounded-2xl shadow">
      <MapPin className="h-5 w-5 text-rose-600" />
      <div className="text-sm">
        <p className="font-semibold text-gray-900">Candle Light Events, Dubai, UAE</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Candle Light Events, Dubai, UAE")}`}
          target="_blank"
          rel="noreferrer"
          className="text-rose-600 hover:underline font-medium"
        >
          Get Directions
        </a>
      </div>
    </div>
  </div>
</motion.div>

        </div>
      </section>

     
    </div>
  );
};

export default ContactPage;