import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Brain, Cog, Shield, Zap, Globe, Users, CheckCircle, Building2, Factory} from 'lucide-react';

const EcosystemSection = () => {
  const ecosystemFeatures = [
    {
      icon: Brain,
      title: "Accelerate productivity",
      description: "Daster, smarter execution with data-driven insights",
      gradient: "from-primary-500 to-primary-600"
    },
    {
      icon: Cog,
      title: "Enterprise-ready",
      description: "Flexible, scalable robotics components that can be configured for any industry application or use case",
      gradient: "from-success-500 to-success-600"
    },
    {
      icon: Building2,
      title: "Modular Architecture",
      description: "Designed to evolve with your needs",
      gradient: "from-red-500 to-red-600"
    },
    {
      icon: Zap,
      title: "Real-time Analytics",
      description: "Comprehensive monitoring and analytics dashboard providing insights into robot performance and operations",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Globe,
      title: "Cloud Integration",
      description: "Seamless cloud connectivity for remote monitoring, updates, and centralized management of robot fleets",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      icon: Factory,
      title: "Industry-Agnostic",
      description: "Built to solve robotics automation challenges across diverse sectors",
      gradient: "from-purple-500 to-pink-500"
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
      transition: { duration: 0.8 }
    }
  };

  return (
    <section id="ecosystem" className="py-24 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-100 border border-primary-200 rounded-full text-sm font-medium text-primary-600 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Cpu className="h-4 w-4" />
            <span>Robotics Ecosystem</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
            Powering the Future of
            <span className="block gradient-text">Intelligent Automation</span>
          </h2>
          
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Our integrated robotics ecosystem combines modular hardware, 
            and intelligent software to deliver robotics solutions across industries.
          </p>
        </motion.div>

        {/* Main Ecosystem Visual */}
        <motion.div
          className="relative mb-20"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="relative rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm border border-primary-100 p-8 shadow-xl">
            <img
              src="https://images.pexels.com/photos/1476321/pexels-photo-1476321.jpeg"
              alt="Robotics Ecosystem Components"
              className="w-full h-96 object-cover rounded-2xl"
            />
            
            {/* Overlay Content */}
            <div className="absolute inset-8 bg-gradient-to-r from-white/95 to-transparent rounded-2xl flex items-center">
              <div className="max-w-2xl p-8">
                <h3 className="text-3xl font-bold text-secondary-900 mb-4">
                  Integrated Intelligence
                </h3>
                <p className="text-secondary-600 text-lg leading-relaxed">
                  Every component in our ecosystem is designed to work seamlessly together, 
                  creating a unified platform that scales with your business needs.
                </p>
                
                <div className="flex items-center space-x-4 mt-6">
                  <CheckCircle className="h-6 w-6 text-success-500" />
                  <span className="text-secondary-900 font-medium">Industry Agnostic</span>
                </div>
                <div className="flex items-center space-x-4 mt-2">
                  <CheckCircle className="h-6 w-6 text-success-500" />
                  <span className="text-secondary-900 font-medium">Scalable Architecture</span>
                </div>
                <div className="flex items-center space-x-4 mt-2">
                  <CheckCircle className="h-6 w-6 text-success-500" />
                  <span className="text-secondary-900 font-medium">24/7 Autonomous Operation</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {ecosystemFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="group relative"
                variants={itemVariants}
              >
                <div className="h-full p-8 bg-white/80 backdrop-blur-sm border border-primary-100 rounded-2xl hover-lift hover:bg-white/90 transition-all duration-300 hover:shadow-xl">
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-secondary-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-secondary-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-purple-500/0 group-hover:from-primary-500/10 group-hover:to-purple-500/10 transition-all duration-300 pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-secondary-600 text-lg mb-8">
            Ready to transform your industry with intelligent robots?
          </p>
          
          <motion.button
            className="inline-flex items-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all duration-300 hover:shadow-lg hover:shadow-primary-600/25 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            <span>Reach out</span>
            <motion.div
              className="ml-2"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default EcosystemSection;
