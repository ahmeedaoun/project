import { motion } from 'framer-motion';
import { Code, Smartphone, BarChart3, Zap, Shield, Rocket } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom websites and web applications built with cutting-edge technologies',
      features: ['React & Next.js', 'Responsive Design', 'SEO Optimized', 'Performance Focused'],
      gradient: 'from-blue-600 to-blue-800',
      iconColor: 'text-blue-400'
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android',
      features: ['React Native', 'Flutter', 'Native Development', 'App Store Deployment'],
      gradient: 'from-cyan-600 to-cyan-800',
      iconColor: 'text-cyan-400'
    },
    {
      icon: BarChart3,
      title: 'Dashboards',
      description: 'Interactive dashboards and data visualization solutions',
      features: ['Real-time Analytics', 'Custom Charts', 'Data Integration', 'User-friendly UI'],
      gradient: 'from-orange-600 to-orange-800',
      iconColor: 'text-orange-400'
    }
  ];

  const additionalServices = [
    { icon: Zap, title: 'Performance', description: 'Lightning-fast load times' },
    { icon: Shield, title: 'Security', description: 'Enterprise-grade protection' },
    { icon: Rocket, title: 'Scalability', description: 'Built to grow with you' }
  ];

  return (
    <section id="services" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We deliver comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="glass-effect p-8 rounded-2xl h-full relative overflow-hidden group-hover:glow-effect transition-all duration-300">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 glass-effect rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      <service.icon size={32} className={service.iconColor} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-gray-400 mb-6">{service.description}</p>
                  </div>

                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-300">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    Learn More
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {additionalServices.map((service, index) => (
            <motion.div
              key={service.title}
              whileHover={{ scale: 1.05 }}
              className="text-center group cursor-pointer"
            >
              <div className="glass-effect p-6 rounded-xl group-hover:glow-effect transition-all duration-300">
                <service.icon size={40} className="text-gradient mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-white mb-2">{service.title}</h4>
                <p className="text-gray-400">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;