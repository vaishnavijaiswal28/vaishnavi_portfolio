import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">01. About</span>
          <h2>About Me & Experience</h2>
        </motion.div>
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>
            I am an enthusiastic and motivated <strong>Software Engineer</strong> with a strong foundation in Full-Stack Web Development and a growing expertise in Generative AI. I hold a Bachelor of Computer Applications from Goel Institute of Higher Studies Mahavidyalaya (2022 - 2025).
          </p>
          <p>
            With a passion for continuous learning and problem-solving, I have contributed to real-world applications ranging from complex Quiz Platforms to AI-powered RAG systems, focusing heavily on intuitive frontend interfaces and deep backend integration.
          </p>
          
          <div className="experience-timeline">
            <div className="exp-item glass">
              <span className="exp-date">July 2024 - Sep 2024</span>
              <h4>Web Development Intern</h4>
              <h5>Reliance Jio Platforms Limited</h5>
              <p>Developed responsive user interfaces and integrated frontend components with Java-based backend logic for a Quiz Application.</p>
            </div>
            
            <div className="exp-item glass">
              <span className="exp-date">April 2025 - June 2025</span>
              <h4>Web Development Intern</h4>
              <h5>Technoviaan Software Solutions</h5>
              <p>Contributed to a real-time web development project in an agile environment, honing skills in API integration, UI optimization, and version control.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
