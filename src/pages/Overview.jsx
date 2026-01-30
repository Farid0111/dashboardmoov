import { useState } from 'react';
import Header from '../components/Header';
import { useOverviewData } from '../hooks/useFirebaseData';
import { getJoursRestants } from '../services/firebaseData';
import './Overview.css';

function formatFCFA(n) {
  return (
    new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(n)) + ' FCFA'
  );
}

function offreLabel(offre) {
  if (!offre) return '—';
  const duree = offre.duree ?? `${offre.dureeJours ?? 0} j`;
  return `${offre.type} — ${duree}`;
}

export default function Overview() {
  const { offres, demandes, offresRecentes, demandesRecentes, loading } = useOverviewData();
  const offreById = Object.fromEntries((offres || []).map((o) => [o.id, o]));
  const [selectedDemande, setSelectedDemande] = useState(null);
  const selectedOffre = selectedDemande ? offreById[selectedDemande.offreId] : null;

  const cards = [
    {
      label: 'Offres',
      value: offres.length,
      icon: '📦',
      color: 'primary',
    },
    {
      label: 'Demandes',
      value: demandes.length,
      icon: '🛒',
      color: 'accent',
    },
  ];

  if (loading) {
    return (
      <>
        <Header
          title="Vue d'ensemble"
          subtitle="Tableau de bord Moov Famille — Offre et Demande"
        />
        <div className="overview">
          <p className="loading-message">Chargement des données…</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        title="Vue d'ensemble"
        subtitle="Tableau de bord Moov Famille — Offre et Demande"
      />
      <div className="overview">
        <section className="stats-grid">
          {cards.map((card) => (
            <div
              key={card.label}
              className={`stat-card stat-card--${card.color}`}
            >
              <span className="stat-card-icon">{card.icon}</span>
              <div>
                <p className="stat-card-value">{card.value}</p>
                <p className="stat-card-label">{card.label}</p>
                {card.sub && (
                  <p className="stat-card-sub">{card.sub}</p>
                )}
              </div>
            </div>
          ))}
        </section>

        <div className="overview-grid">
          <section className="card block">
            <h2 className="block-title">Offres récentes</h2>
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
                  {offresRecentes.map((o) => {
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

          <section className="card block">
            <h2 className="block-title">Demandes récentes</h2>
            <p className="overview-hint">Cliquez sur une demande pour voir les détails de l'offre.</p>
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
                  {demandesRecentes.map((d) => (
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
        </div>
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
