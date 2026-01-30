import Header from '../components/Header';
import { useVendeurs } from '../hooks/useFirebaseData';
import './Vendeurs.css';

export default function Vendeurs() {
  const { data: vendeurs, loading } = useVendeurs();

  return (
    <>
      <Header
        title="Vendeurs"
        subtitle="Liste des vendeurs — 10 % commission, 90 % versés sur numéro de dépôt"
      />
      <div className="page-content">
        {loading ? (
          <p className="loading-message">Chargement des vendeurs…</p>
        ) : (
          <section className="card block">
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Offres publiées</th>
                    <th>Acheteurs total</th>
                    <th>Dernière activité</th>
                  </tr>
                </thead>
                <tbody>
                  {vendeurs.map((v) => (
                    <tr key={v.id}>
                      <td><code>{v.id}</code></td>
                      <td>{v.offresPubliees}</td>
                      <td>{v.acheteursTotal}</td>
                      <td>{v.derniereActivite}</td>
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
