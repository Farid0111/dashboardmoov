import Header from '../components/Header';
import './Parametres.css';

export default function Parametres() {
  return (
    <>
      <Header
        title="Paramètres"
        subtitle="Configuration du dashboard et de la plateforme"
      />
      <div className="page-content">
        <section className="card block">
          <h2 className="param-section-title">Rappel plateforme</h2>
          <ul className="param-list">
            <li>Montant payé par l'acheteur : <strong>250 FCFA</strong> par jour restant (max 7 500 FCFA pour 30 jours).</li>
            <li>Commission plateforme : <strong>10 %</strong> — le vendeur reçoit 90 % sur le numéro de dépôt.</li>
            <li>Maximum <strong>3 acheteurs</strong> par groupe.</li>
            <li>Aucun contact direct : numéros en base de données uniquement, pas de chat.</li>
          </ul>
          <p className="param-note">
            Les transactions (paiement, livraison) sont gérées hors plateforme.
          </p>
        </section>
        <section className="card block">
          <h2 className="param-section-title">Lien site public</h2>
          <a
            href="https://matrix-moovfamille.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="param-link"
          >
            https://matrix-moovfamille.netlify.app/
          </a>
        </section>
      </div>
    </>
  );
}
