import Link from "next/link";
import DocumentList from "./components/DocumentList";
import FilePickButton from "./components/FilePickButton";
import { IconUser } from "./components/Icons";
import { documentiFittizi } from "../lib/data";

export default function HomePage() {
  return (
    <>
      <header className="top">
        <div className="brand">
          <span className="logo" aria-hidden="true">DT</span>
          <span>DocTranslate</span>
        </div>
        <button type="button" className="icon-btn" aria-label="Profilo">
          <IconUser />
          <span>Profilo</span>
        </button>
      </header>

      <h1 className="greeting">Buongiorno, Mario</h1>
      <p className="subtitle">I tuoi documenti sanitari, tutti in un unico posto</p>

      <section className="hero-card" aria-labelledby="carica-titolo">
        <h2 id="carica-titolo">Carica un documento</h2>
        <p>Fotografa un referto oppure scegli un documento dal tuo dispositivo.</p>
        <FilePickButton accept="image/*,application/pdf" className="btn-primary btn-white">
          Carica documento
        </FilePickButton>
      </section>

      <section>
        <h2 className="section-title">I miei documenti</h2>
        <DocumentList documenti={documentiFittizi.slice(0, 3)} />
        <Link href="/cronologia" className="link-more">Vedi tutti i documenti</Link>
      </section>

      <Link href="/aiuto" className="help-btn">Hai bisogno di aiuto?</Link>
    </>
  );
}