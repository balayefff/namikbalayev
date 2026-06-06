import Link from "next/link";

export default function Header() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link href="/" aria-label="Atelier Ember">
          <strong>Atelier Ember</strong>
        </Link>
        <div className="nav-links">
          <Link href="/about">About</Link>
          <Link href="/menu">Menu</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/location">Location</Link>
          <Link href="/admin">Admin</Link>
        </div>
      </div>
    </nav>
  );
}
