import { readContent } from "@/lib/data";

export default function Footer() {
  const { info } = readContent();

  return (
    <footer>
      <div className="container grid">
        <div>
          <h3>{info.name}</h3>
          <p>{info.tagline}</p>
        </div>
        <div>
          <h4>Visit</h4>
          <p>{info.address}</p>
        </div>
        <div>
          <h4>Hours</h4>
          <p>{info.hours}</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>{info.contact}</p>
        </div>
      </div>
    </footer>
  );
}
