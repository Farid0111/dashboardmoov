import Header from '../components/Header';
import { useAcheteurs } from '../hooks/useFirebaseData';
import './Acheteurs.css';

export default function Acheteurs() {
  const { data: acheteurs, loading } = useAcheteurs();

  return (
    <>
      <Header
        title="Acheteurs"
        subtitle="Liste des acheteurs — numéros en base de données uniquement"
      />
      <div className="page-content">
        {loading ? (
          <p className="loading-message">Chargement des acheteurs…</p>
        ) : (
          <section className="card block">
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Offres rejointes</th>
                    <th>Dernière activité</th>
                  </tr>
                </thead>
                <tbody>
                  {acheteurs.map((a) => (
                    <tr key={a.id}>
                      <td><code>{a.id}</code></td>
                      <td>{a.offresRejointes}</td>
                      <td>{a.derniereActivite}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
