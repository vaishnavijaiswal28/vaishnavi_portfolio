import { Code2, Briefcase, MessageSquare } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-socials">
          <a href="#" aria-label="GitHub"><Code2 size={20} /></a>
          <a href="https://www.linkedin.com/in/vaishnavi-jaiswal28" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Briefcase size={20} /></a>
          <a href="#" aria-label="Twitter"><MessageSquare size={20} /></a>
        </div>
        <p className="footer-credit">
          Designed & Built by <strong>Vaishnavi Jaiswal</strong>
        </p>
        <p className="footer-copy">© 2026 All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
