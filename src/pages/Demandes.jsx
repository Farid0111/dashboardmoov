import { useState } from 'react';
import Header from '../components/Header';
import { useOffres, useDemandes } from '../hooks/useFirebaseData';
import { getJoursRestants } from '../services/firebaseData';
import './Demandes.css';

function formatFCFA(n) {
  return (
    new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(n)) + ' FCFA'
  );
}

/** Résumé d'une offre pour affichage (type + durée). */
function offreLabel(offre) {
  if (!offre) return '—';
  const duree = offre.duree ?? `${offre.dureeJours ?? 0} j`;
  return `${offre.type} — ${duree}`;
}

export default function Demandes() {
  const { data: offres, loading: loadingOffres } = useOffres();
  const { data: demandes, loading } = useDemandes();
  const [selectedDemande, setSelectedDemande] = useState(null);

  const offreById = Object.fromEntries((offres || []).map((o) => [o.id, o]));
  const loadingAny = loadingOffres || loading;
  const selectedOffre = selectedDemande ? offreById[selectedDemande.offreId] : null;

  return (
    <>
      <Header
        title="Demandes"
        subtitle="Cliquez sur une demande pour voir les détails de l'offre associée"
      />
      <div className="page-content">
        {loadingAny ? (
          <p className="loading-message">Chargement des demandes…</p>
        ) : (
          <section className="card block">
            <div className="table-wrap">
              <table className="data-table data-table--clickable">
                <thead>
                  <tr>
                    <th>Offre</th>
                    <th>Contact</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {demandes.map((d) => (
                    <tr
                      key={d.id}
                      className="demande-row"
                      onClick={() => setSelectedDemande(d)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedDemande(d);
                        }
                      }}
                    >
                      <td>{offreLabel(offreById[d.offreId])}</td>
                      <td>{d.contact ?? '—'}</td>
                      <td>{d.message ?? '—'}</td>
                      <td>{d.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      {selectedDemande && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedDemande(null)}
          role="presentation"
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-labelledby="modal-offre-title"
          >
            <div className="modal-header">
              <h2 id="modal-offre-title">Détails de l'offre associée</h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedDemande(null)}
                aria-label="Fermer"
              >
                ×
              </button>
            </div>
            {selectedOffre ? (
              <div className="modal-body">
                <dl className="detail-list">
                  <dt>Type</dt>
                  <dd>{selectedOffre.type}</dd>
                  <dt>Durée</dt>
                  <dd>{selectedOffre.duree ?? `${selectedOffre.dureeJours ?? 0} j`}</dd>
                  <dt>Prix</dt>
                  <dd>{formatFCFA(selectedOffre.prix)}</dd>
                  <dt>Jours restants</dt>
                  <dd>{getJoursRestants(selectedOffre).libelle}</dd>
                  <dt>Date</dt>
                  <dd>{selectedOffre.date}</dd>
                  <dt>N° vendeur</dt>
                  <dd>{selectedOffre.contactVendeur ?? '—'}</dd>
                  <dt>N° dépôt</dt>
                  <dd>{selectedOffre.numeroDepot ?? '—'}</dd>
                </dl>
                <div className="modal-divider" />
                <h3 className="modal-subtitle">Demande concernée</h3>
                <dl className="detail-list">
                  <dt>Contact</dt>
                  <dd>{selectedDemande.contact ?? '—'}</dd>
                  <dt>Message</dt>
                  <dd>{selectedDemande.message ?? '—'}</dd>
                  <dt>Date</dt>
                  <dd>{selectedDemande.date}</dd>
                </dl>
              </div>
            ) : (
              <div className="modal-body">
                <p className="modal-muted">Offre introuvable pour cette demande.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
