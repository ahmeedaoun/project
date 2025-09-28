import { motion } from 'framer-motion';
import { Users, Award, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, number: '50+', label: 'Happy Clients', color: 'text-blue-400' },
    { icon: CheckCircle, number: '120+', label: 'Projects Completed', color: 'text-cyan-400' },
    { icon: Award, number: '15+', label: 'Awards Won', color: 'text-orange-400' },
    { icon: Clock, number: '5+', label: 'Years Experience', color: 'text-green-400' }
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions.',
      icon: '🚀'
    },
    {
      title: 'Quality',
      description: 'Every project undergoes rigorous testing to ensure exceptional quality.',
      icon: '⭐'
    },
    {
      title: 'Collaboration',
      description: 'We work closely with clients to bring their vision to life.',
      icon: '🤝'
    },
    {
      title: 'Results',
      description: 'Our focus is on delivering measurable business outcomes.',
      icon: '📈'
    }
  ];

  const team = [
    {
      name: 'Alex Johnson',
      role: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Visionary leader with 10+ years in digital transformation.'
    },
    {
      name: 'Sarah Chen',
      role: 'Head of Development',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Full-stack expert specializing in scalable architecture.'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Lead Designer',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Creative designer passionate about user experience.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Codevia</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We're a passionate team of developers, designers, and strategists dedicated to 
            transforming businesses through innovative digital solutions.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 items-stretch"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05 }}
              className="text-center group cursor-pointer h-full"
            >
              <div className="glass-effect p-8 rounded-2xl group-hover:glow-effect transition-all duration-300 h-full flex flex-col">
                <stat.icon size={40} className={`${stat.color} mx-auto mb-4`} />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-3xl font-bold text-white mb-2"
                >
                  {stat.number}
                </motion.div>
                <p className="text-gray-400 flex-grow">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12 text-white">Our Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center group cursor-pointer h-full"
              >
                <div className="glass-effect p-6 rounded-xl group-hover:glow-effect transition-all duration-300 h-full flex flex-col">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h4 className="text-xl font-semibold text-white mb-3">{value.title}</h4>
                  <p className="text-gray-400 flex-grow">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/*
        -------------------------
        Team Section (commented)
        -------------------------
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12 text-white">Meet Our Team</h3>
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="text-center group cursor-pointer h-full"
              >
                <div className="glass-effect p-6 rounded-2xl group-hover:glow-effect transition-all duration-300 h-full flex flex-col">
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-1">{member.name}</h4>
                  <p className="text-blue-400 mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm flex-grow">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        */}

      </div>
    </section>
  );
};

export default About;
