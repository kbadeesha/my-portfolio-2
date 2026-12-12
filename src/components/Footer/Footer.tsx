import { ArrowUpRight } from 'lucide-react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <a className="footer-brand" href="#home">
        <span className="footer-monogram">A</span>
        <span>ADEESHA</span>
      </a>
      <p className="footer-note">Made with intention, in Sri Lanka.</p>
      <a className="footer-top-link" href="#home">
        Back to top <ArrowUpRight size={14} />
      </a>
      <span className="footer-copyright">
        © {new Date().getFullYear()} Adeesha
      </span>
    </div>
  </footer>
);

export default Footer;
