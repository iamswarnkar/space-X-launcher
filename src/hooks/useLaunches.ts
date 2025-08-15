import { useState, useEffect, useCallback } from 'react';
import { Launch, Launchpad, LaunchWithLaunchpad } from '../types/spacex';
import { spacexApi, SpaceXApiError } from '../services/spacexApi';

interface UseLaunchesState {
  launches: LaunchWithLaunchpad[];
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  hasMore: boolean;
  searchQuery: string;
  filteredLaunches: LaunchWithLaunchpad[];
}

interface UseLaunchesActions {
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  clearError: () => void;
}

export const useLaunches = (): UseLaunchesState & UseLaunchesActions => {
  const [state, setState] = useState<UseLaunchesState>({
    launches: [],
    loading: true,
    error: null,
    refreshing: false,
    hasMore: true,
    searchQuery: '',
    filteredLaunches: [],
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [launchpadCache, setLaunchpadCache] = useState<Map<string, Launchpad>>(new Map());

  // Filter launches based on search query
  const filterLaunches = useCallback((launches: LaunchWithLaunchpad[], query: string) => {
    if (!query.trim()) {
      return launches;
    }
    
    const lowercaseQuery = query.toLowerCase();
    return launches.filter(launch =>
      launch.name.toLowerCase().includes(lowercaseQuery) ||
      launch.details?.toLowerCase().includes(lowercaseQuery) ||
      launch.launchpadData?.full_name.toLowerCase().includes(lowercaseQuery)
    );
  }, []);

  // Fetch launchpad data for a launch
  const fetchLaunchpadData = useCallback(async (launchpadId: string): Promise<Launchpad | undefined> => {
    if (launchpadCache.has(launchpadId)) {
      return launchpadCache.get(launchpadId);
    }

    try {
      const launchpad = await spacexApi.getLaunchpad(launchpadId);
      setLaunchpadCache(prev => new Map(prev).set(launchpadId, launchpad));
      return launchpad;
    } catch (error) {
      console.warn(`Failed to fetch launchpad ${launchpadId}:`, error);
      return undefined;
    }
  }, [launchpadCache]);

  // Enrich launches with launchpad data
  const enrichLaunchesWithLaunchpads = useCallback(async (launches: Launch[]): Promise<LaunchWithLaunchpad[]> => {
    const enrichedLaunches = await Promise.all(
      launches.map(async (launch): Promise<LaunchWithLaunchpad> => {
        const launchpadData = await fetchLaunchpadData(launch.launchpad);
        return {
          ...launch,
          launchpadData,
        };
      })
    );
    return enrichedLaunches;
  }, [fetchLaunchpadData]);

  // Load initial data
  const loadLaunches = useCallback(async (page: number = 1, append: boolean = false) => {
    try {
      if (!append) {
        setState(prev => ({ ...prev, loading: true, error: null }));
      }

      const { launches: newLaunches, hasMore } = await spacexApi.getLaunchesPaginated(page, 20);
      const enrichedLaunches = await enrichLaunchesWithLaunchpads(newLaunches);

      setState(prev => {
        const updatedLaunches = append 
          ? [...prev.launches, ...enrichedLaunches]
          : enrichedLaunches;
        
        return {
          ...prev,
          launches: updatedLaunches,
          filteredLaunches: filterLaunches(updatedLaunches, prev.searchQuery),
          loading: false,
          refreshing: false,
          hasMore,
          error: null,
        };
      });
    } catch (error) {
      const errorMessage = error instanceof SpaceXApiError 
        ? error.message 
        : 'An unexpected error occurred';
      
      setState(prev => ({
        ...prev,
        loading: false,
        refreshing: false,
        error: errorMessage,
      }));
    }
  }, [enrichLaunchesWithLaunchpads, filterLaunches]);

  // Refresh data
  const refresh = useCallback(async () => {
    setState(prev => ({ ...prev, refreshing: true, error: null }));
    setCurrentPage(1);
    await loadLaunches(1, false);
  }, [loadLaunches]);

  // Load more data
  const loadMore = useCallback(async () => {
    if (state.loading || !state.hasMore) return;
    
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    await loadLaunches(nextPage, true);
  }, [state.loading, state.hasMore, currentPage, loadLaunches]);

  // Set search query and filter launches
  const setSearchQuery = useCallback((query: string) => {
    setState(prev => ({
      ...prev,
      searchQuery: query,
      filteredLaunches: filterLaunches(prev.launches, query),
    }));
  }, [filterLaunches]);

  // Clear error
  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  // Load initial data on mount
  useEffect(() => {
    loadLaunches(1, false);
  }, [loadLaunches]);

  return {
    ...state,
    refresh,
    loadMore,
    setSearchQuery,
    clearError,
  };
};

