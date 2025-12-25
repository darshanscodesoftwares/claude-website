import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCode, FaMobileAlt, FaPaintBrush, FaCloud, FaCheckCircle } from 'react-icons/fa';
import Button from '../components/Button';
import Section from '../components/Section';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Build responsive and scalable web applications using modern technologies.'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile App Development',
      description: 'Create native and cross-platform mobile applications for iOS and Android.'
    },
    {
      icon: <FaPaintBrush />,
      title: 'UI/UX Design',
      description: 'Design beautiful and intuitive user interfaces that engage your audience.'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud & DevOps',
      description: 'Deploy and manage scalable cloud infrastructure with modern DevOps practices.'
    }
  ];

  const reasons = [
    'Expert team with 10+ years of experience',
    'Cutting-edge technology stack',
    'Agile development methodology',
    'On-time project delivery',
    '24/7 support and maintenance',
    'Competitive pricing'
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">
            Transform Your Business with
            <span className="gradient-text"> Innovative Solutions</span>
          </h1>
          <p className="hero-subtitle">
            We build cutting-edge software solutions that drive growth and innovation for businesses worldwide.
          </p>
          <div className="hero-buttons">
            <Button onClick={() => navigate('/services')}>Our Services</Button>
            <Button variant="secondary" onClick={() => navigate('/contact')}>Get in Touch</Button>
          </div>
        </motion.div>
      </section>

      <Section className="services-preview">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive solutions tailored to your business needs</p>
        </div>
        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
        <div className="section-cta">
          <Button onClick={() => navigate('/services')}>View All Services</Button>
        </div>
      </Section>

      <Section className="why-choose-us">
        <div className="section-header">
          <h2>Why Choose TechNova?</h2>
          <p>We deliver excellence in every project</p>
        </div>
        <motion.div
          className="reasons-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="reason-item"
              variants={itemVariants}
            >
              <FaCheckCircle className="check-icon" />
              <span>{reason}</span>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Start Your Project?</h2>
          <p>Let's work together to bring your ideas to life</p>
          <Button onClick={() => navigate('/contact')}>Contact Us Today</Button>
        </motion.div>
      </Section>
    </div>
  );
};

export default Home;
