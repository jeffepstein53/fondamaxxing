/** Pied de page et fil d'Ariane (composants serveur). */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <p className="disclaimer-line">
          <b>Contenu éducatif, pas un conseil en investissement.</b> Investir comporte un risque de perte en capital.
          Pour une décision personnelle, adresse-toi à un professionnel agréé.
        </p>
        <nav aria-label="Liens de pied de page">
          <a href="/guide-de-lecture">Guide de lecture</a>
          <a href="/a-propos">À propos</a>
          <a href="/avertissement">Avertissement</a>
        </nav>
      </div>
    </footer>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Fil d'Ariane">
      <ol>
        <li><a href="/">Carte</a></li>
        {items.map((it, i) => (
          <li key={i}>{it.href && i < items.length - 1 ? <a href={it.href}>{it.label}</a> : <span aria-current="page">{it.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
