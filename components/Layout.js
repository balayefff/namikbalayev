import Head from "next/head";
import Link from "next/link";

export default function Layout({ title, children }) {
  return (
    <>
      <Head>
        <title>{title ? `${title} | Milk & Ember` : "Milk & Ember"}</title>
        <meta
          name="description"
          content="Milk & Ember is a modern, calm restaurant with refined seasonal cuisine."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="site">
        <header className="nav">
          <div className="nav__brand">Milk & Ember</div>
          <nav className="nav__links">
            {[
              ["/", "Home"],
              ["/about", "About"],
              ["/menu", "Menu"],
              ["/gallery", "Gallery"],
              ["/location", "Location"],
              ["/admin/login", "Admin"]
            ].map(([href, label]) => (
              <Link key={href} href={href} className="nav__link">
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div>
            <div className="footer__brand">Milk & Ember</div>
            <p>Calm dining, seasonal focus, refined hospitality.</p>
          </div>
          <div className="footer__links">
            <Link href="/menu">Menu</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/location">Visit Us</Link>
          </div>
        </footer>
      </div>
    </>
  );
}
