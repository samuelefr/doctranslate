import CronologiaClient from "./CronologiaClient";

export default function CronologiaPage() {
  return (
    <>
      <h1 className="page-title">Cronologia</h1>
      <p className="page-sub">Tutti i documenti che hai caricato</p>
      <CronologiaClient />
    </>
  );
}