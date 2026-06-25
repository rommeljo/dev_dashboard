// hooks/useMetrics.js
import { useState, useEffect, useCallback } from 'react';
import {
  generateCommitActivity,
  generateTeamData,
  generateDeployments,
  kpiMetrics,
} from '../utils/mockData';

const POLL_INTERVAL = parseInt(process.env.REACT_APP_POLL_INTERVAL || '30000', 10);
const API_URL = process.env.REACT_APP_API_URL;

/**
 * useMetrics
 * Fetches dashboard data from the configured API, falling back to mock data
 * when REACT_APP_API_URL is not set. Polls on the configured interval.
 */
export const useMetrics = () => {
  const [state, setState] = useState({
    loading: true,
    error: null,
    commitActivity: [],
    teamData: [],
    deployments: [],
    kpis: {},
  });

  const fetchData = useCallback(async () => {
    try {
      if (API_URL) {
        const [activityRes, teamRes, deploymentsRes, kpisRes] = await Promise.all([
          fetch(`${API_URL}/metrics/activity`),
          fetch(`${API_URL}/team`),
          fetch(`${API_URL}/deployments?limit=5`),
          fetch(`${API_URL}/metrics/kpis`),
        ]);

        if (!activityRes.ok) throw new Error(`API error: ${activityRes.status}`);

        setState({
          loading: false,
          error: null,
          commitActivity: await activityRes.json(),
          teamData: await teamRes.json(),
          deployments: await deploymentsRes.json(),
          kpis: await kpisRes.json(),
        });
      } else {
        // Offline / dev mode — use mock data
        setState({
          loading: false,
          error: null,
          commitActivity: generateCommitActivity(),
          teamData: generateTeamData(),
          deployments: generateDeployments(),
          kpis: kpiMetrics,
        });
      }
    } catch (err) {
      setState((prev) => ({ ...prev, loading: false, error: err.message }));
    }
  }, []);

  useEffect(() => {
    fetchData();
    const id = setInterval(fetchData, POLL_INTERVAL);
    return () => clearInterval(id);
  }, [fetchData]);

  return state;
};
