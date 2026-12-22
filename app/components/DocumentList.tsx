import type { Documento } from "../../lib/data";
import { IconArrowRight, IconDocument } from "./Icons";

export default function DocumentList({ documenti }: { documenti: Documento[] }) {
  return (
    <ul className="doc-list">
      {documenti.map((documento) => (
        <li key={documento.id}>
          <article className="doc-row">
            <span className="doc-icon">
              <IconDocument />
            </span>
            <span className="doc-text">
              <span className="doc-name">{documento.nome}</span>
              <span className="doc-meta">
                {documento.tipo} · {documento.data}
              </span>
            </span>
            <IconArrowRight className="doc-arrow" />
          </article>
        </li>
      ))}
    </ul>
  );
}