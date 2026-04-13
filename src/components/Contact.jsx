import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          className="contact-card glass"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag" style={{ textAlign: 'center', display: 'block' }}>04. Contact</span>
          <h2>Let's Build Something <span className="gradient-text">Amazing</span></h2>
          <p>
            I'm currently open to new opportunities. Whether you have a question
            or just want to say hi, I'll try my best to get back to you!
          </p>
          <p className="contact-details">
            <strong>Email:</strong> vaishnavijaiswal282@gmail.com <br/>
            <strong>Phone:</strong> +91 6394287177
          </p>
          <div className="contact-actions">
            <a href="mailto:vaishnavijaiswal282@gmail.com" className="btn btn-primary">
              <Mail size={18} /> Say Hello
            </a>
            <a href="https://drive.google.com/file/d/1327JpEuF8A2PNjiyQZjdbjZsxVP8HpsS/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <Send size={18} /> Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
