import React from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaEye, FaHeart, FaUsers, FaLightbulb, FaTrophy } from 'react-icons/fa';
import Section from '../components/Section';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <FaLightbulb />,
      title: 'Innovation',
      description: 'We constantly explore new technologies and methodologies to deliver cutting-edge solutions.'
    },
    {
      icon: <FaHeart />,
      title: 'Passion',
      description: 'We love what we do and are committed to excellence in every project we undertake.'
    },
    {
      icon: <FaUsers />,
      title: 'Collaboration',
      description: 'We believe in working closely with our clients to achieve shared success.'
    },
    {
      icon: <FaTrophy />,
      title: 'Excellence',
      description: 'We strive for the highest quality in everything we create and deliver.'
    }
  ];

  const stats = [
    { number: '10+', label: 'Years Experience' },
    { number: '200+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '30+', label: 'Team Members' }
  ];

  const timeline = [
    { year: '2014', event: 'Company Founded', description: 'Started with a small team of 5 passionate developers' },
    { year: '2017', event: 'First Major Client', description: 'Secured partnership with Fortune 500 company' },
    { year: '2020', event: 'Global Expansion', description: 'Opened offices in 3 countries' },
    { year: '2023', event: 'Industry Recognition', description: 'Awarded Best Software Company of the Year' }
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
    <div className="about-page">
      <section className="about-hero">
        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>About TechNova</h1>
          <p>Empowering businesses through innovative technology solutions since 2014</p>
        </motion.div>
      </section>

      <Section>
        <div className="about-content">
          <motion.div
            className="about-story"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Our Story</h2>
            <p>
              TechNova was founded in 2014 with a simple mission: to help businesses leverage technology
              to achieve their goals. What started as a small team of passionate developers has grown into
              a full-service software development company with expertise across web, mobile, and cloud technologies.
            </p>
            <p>
              Over the years, we've had the privilege of working with clients ranging from startups to
              Fortune 500 companies, helping them build innovative solutions that drive real business value.
            </p>
          </motion.div>

          <div className="mission-vision">
            <motion.div
              className="mission-vision-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mission-vision-icon">
                <FaRocket />
              </div>
              <h3>Our Mission</h3>
              <p>
                To deliver exceptional software solutions that empower businesses to thrive in the digital age
                through innovation, quality, and dedicated partnership.
              </p>
            </motion.div>

            <motion.div
              className="mission-vision-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="mission-vision-icon">
                <FaEye />
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted technology partner for businesses worldwide, known for our innovation,
                reliability, and commitment to client success.
              </p>
            </motion.div>
          </div>
        </div>
      </Section>

      <Section className="stats-section">
        <motion.div
          className="stats-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div key={index} className="stat-item" variants={itemVariants}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Section>
        <div className="section-header">
          <h2>Our Values</h2>
          <p>The principles that guide everything we do</p>
        </div>
        <motion.div
          className="values-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="value-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Section className="timeline-section">
        <div className="section-header">
          <h2>Our Journey</h2>
          <p>Milestones that shaped our company</p>
        </div>
        <div className="timeline">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-content">
                <h3>{item.event}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default About;
