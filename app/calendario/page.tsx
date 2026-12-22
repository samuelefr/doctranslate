import { visiteFittizie } from "../../lib/data";

export default function CalendarioPage() {
  return (
    <>
      <h1 className="page-title">Calendario</h1>
      <p className="page-sub">Le tue prossime visite e gli appuntamenti</p>
      {visiteFittizie.length > 0 ? (
        <ul className="list-gap">
          {visiteFittizie.map((visita) => (
            <li className="visit-card" key={visita.id}>
              <span className="visit-date">{visita.data} · {visita.ora}</span>
              <span className="visit-doc">{visita.tipo}</span>
              <span className="visit-type">{visita.luogo}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">Non hai appuntamenti in programma.</p>
      )}
    </>
  );
}