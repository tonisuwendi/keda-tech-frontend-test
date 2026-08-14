const LINKS = [
  { href: "#privacy", label: "Privacy Policy" },
  { href: "#terms", label: "Terms of Service" },
  { href: "#help", label: "Help Center" },
  { href: "#linkedin", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__content">
        <a href="#home" className="footer__brand">
          KeDA ERP
        </a>
        <p className="footer__copyright">
          &copy; 2026 KeDA ERP. All rights reserved.
        </p>
        <nav className="footer__links" aria-label="Footer navigation">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
