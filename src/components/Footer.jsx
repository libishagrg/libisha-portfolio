import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';
import './Footer.css';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {YEAR} {profile.name}. Built with React &amp; Vite.
        </p>
        <a href="#home" className="footer-top">
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
