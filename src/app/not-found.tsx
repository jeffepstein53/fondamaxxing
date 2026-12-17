export default function NotFound() {
  return (
    <main className="page narrow" style={{ paddingTop: 50 }}>
      <p className="label">Erreur 404</p>
      <h1 className="page-title">Cette page n&apos;existe pas (ou plus)</h1>
      <p className="lead">L&apos;adresse est peut-être mal écrite, ou la notion a changé de place sur la carte.</p>
      <div className="actions" style={{ marginTop: 18 }}>
        <a className="btn" href="/">Retour à la carte</a>
        <a className="btn ghost" href="/parcours">Parcours conseillé</a>
        <a className="btn ghost" href="/glossaire">Glossaire</a>
      </div>
      <p className="muted" style={{ marginTop: 18 }}>Astuce : <kbd>Ctrl K</kbd> pour chercher une notion.</p>
    </main>
  );
}
