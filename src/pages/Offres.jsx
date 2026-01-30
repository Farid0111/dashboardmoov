import Header from '../components/Header';
import { useOffres } from '../hooks/useFirebaseData';
import { getJoursRestants } from '../services/firebaseData';
import './Offres.css';

function formatFCFA(n) {
  return (
    new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(n)) + ' FCFA'
  );
}

export default function Offres() {
  const { data: offres, loading } = useOffres();

  return (
    <>
      <Header
        title="Offres"
        subtitle="Toutes les offres Moov Famille (type, durée, prix)"
      />
      <div className="page-content">
        {loading ? (
          <p className="loading-message">Chargement des offres…</p>
        ) : (
          <section className="card block">
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Durée</th>
                    <th>Prix</th>
                    <th>N° vendeur</th>
                    <th>N° dépôt</th>
                    <th>Jours restants</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {offres.map((o) => {
                    const { libelle } = getJoursRestants(o);
                    return (
                      <tr key={o.id}>
                        <td>{o.type}</td>
                        <td>{o.duree ?? `${o.dureeJours ?? 0} j`}</td>
                        <td>{formatFCFA(o.prix)}</td>
                        <td>{o.contactVendeur ?? '—'}</td>
                        <td>{o.numeroDepot ?? '—'}</td>
                        <td>{libelle}</td>
                        <td>{o.date}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
