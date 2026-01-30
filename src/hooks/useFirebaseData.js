import { useState, useEffect } from "react";
import { subscribeOffres, subscribeDemandes } from "../services/firebaseData";
import { offres as mockOffres, demandes as mockDemandes } from "../data/mock";

export function useOffres() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeOffres((list) => {
      setLoading(false);
      setData(Array.isArray(list) && list.length > 0 ? list : mockOffres);
    });
    return () => {
      if (typeof unsub === "function") unsub();
    };
  }, []);

  return { data, loading };
}

export function useDemandes() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeDemandes((list) => {
      setLoading(false);
      setData(Array.isArray(list) && list.length > 0 ? list : mockDemandes);
    });
    return () => {
      if (typeof unsub === "function") unsub();
    };
  }, []);

  return { data, loading };
}

export function useOverviewData() {
  const [offres, setOffres] = useState([]);
  const [demandes, setDemandes] = useState([]);
  const [loadingOffres, setLoadingOffres] = useState(true);
  const [loadingDemandes, setLoadingDemandes] = useState(true);

  useEffect(() => {
    const unsub = subscribeOffres((list) => {
      const arr = Array.isArray(list) ? list : mockOffres;
      setOffres(arr.length > 0 ? arr : mockOffres);
      setLoadingOffres(false);
    });
    return () => {
      if (typeof unsub === "function") unsub();
    };
  }, []);

  useEffect(() => {
    const unsub = subscribeDemandes((list) => {
      const arr = Array.isArray(list) ? list : mockDemandes;
      setDemandes(arr.length > 0 ? arr : mockDemandes);
      setLoadingDemandes(false);
    });
    return () => {
      if (typeof unsub === "function") unsub();
    };
  }, []);

  const offresRecentes = offres.slice(0, 5);
  const demandesRecentes = demandes.slice(0, 5);
  const loading = loadingOffres || loadingDemandes;

  return {
    offres,
    demandes,
    offresRecentes,
    demandesRecentes,
    loading,
  };
}
