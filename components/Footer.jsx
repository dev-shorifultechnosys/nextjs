import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/assets/img/logo.png" alt="Quimigrate.AI logo" />
          <p>AI-guided immigration form preparation for individuals and law firms. Built as a Quimigrate company micro-site.</p>
        </div>
        <div>
          <div className="footer-links">
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <a href="https://quimigrate.com/" target="_blank" rel="noopener noreferrer">Quimigrate.com ↗</a>
          </div>
          <div className="copyright">© 2026 Quimigrate.AI — A Quimigrate company</div>
        </div>
      </div>
    </footer>
  );
}
