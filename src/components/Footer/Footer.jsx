import { contactInfo, profile } from '../../data/content';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-bottom">
        <p className="copyright">
          © {new Date().getFullYear()} Muhammad Tufail — {profile.role}
        </p>
        <div className="footer-links">
          <a href={contactInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={contactInfo.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`mailto:${contactInfo.email}`}>Email</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
