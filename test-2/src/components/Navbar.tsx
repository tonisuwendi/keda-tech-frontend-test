const MENU_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  onLoginClick?: () => void;
}

export function Navbar({ onLoginClick }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar__content">
        <a href="#home" className="navbar__brand">
          KeDA ERP
        </a>

        <nav className="navbar__nav">
          {MENU_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button className="button button--outline" onClick={onLoginClick}>
          Login
        </button>
      </div>
    </header>
  );
}
