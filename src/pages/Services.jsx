import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaMobileAlt, FaPaintBrush, FaCloud, FaCheckCircle } from 'react-icons/fa';
import Section from '../components/Section';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Build powerful, responsive web applications with modern frameworks and best practices.',
      features: [
        'Custom web application development',
        'E-commerce solutions',
        'Progressive Web Apps (PWA)',
        'API development and integration',
        'Performance optimization'
      ]
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile App Development',
      description: 'Create stunning mobile experiences for iOS and Android platforms.',
      features: [
        'Native iOS and Android apps',
        'Cross-platform development (React Native)',
        'Mobile UI/UX design',
        'App store optimization',
        'Maintenance and updates'
      ]
    },
    {
      icon: <FaPaintBrush />,
      title: 'UI/UX Design',
      description: 'Design beautiful, intuitive interfaces that delight users and drive engagement.',
      features: [
        'User research and persona development',
        'Wireframing and prototyping',
        'Visual design and branding',
        'Usability testing',
        'Design system creation'
      ]
    },
    {
      icon: <FaCloud />,
      title: 'Cloud & DevOps',
      description: 'Deploy and scale applications with modern cloud infrastructure and DevOps practices.',
      features: [
        'Cloud migration (AWS, Azure, GCP)',
        'CI/CD pipeline setup',
        'Infrastructure as Code',
        'Container orchestration (Docker, Kubernetes)',
        'Monitoring and logging'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="services-page">
      <section className="services-hero">
        <motion.div
          className="services-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Our Services</h1>
          <p>Comprehensive IT solutions to accelerate your digital transformation</p>
        </motion.div>
      </section>

      <Section>
        <motion.div
          className="services-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-item"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="service-item-header">
                <div className="service-item-icon">{service.icon}</div>
                <div>
                  <h2>{service.title}</h2>
                  <p className="service-item-description">{service.description}</p>
                </div>
              </div>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    <FaCheckCircle className="feature-check" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </div>
  );
};

export default Services;
