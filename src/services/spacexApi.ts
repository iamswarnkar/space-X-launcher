import { Launch, Launchpad } from '../types/spacex';

const BASE_URL = 'https://api.spacexdata.com';

export class SpaceXApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'SpaceXApiError';
  }
}

export const spacexApi = {
  /**
   * Fetch all launches from SpaceX API v5
   */
  async getLaunches(): Promise<Launch[]> {
    try {
      const response = await fetch(`${BASE_URL}/v5/launches`);
      
      if (!response.ok) {
        throw new SpaceXApiError(
          `Failed to fetch launches: ${response.statusText}`,
          response.status
        );
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      if (error instanceof SpaceXApiError) {
        throw error;
      }
      throw new SpaceXApiError('Network error while fetching launches');
    }
  },

  /**
   * Fetch a specific launchpad by ID from SpaceX API v4
   */
  async getLaunchpad(id: string): Promise<Launchpad> {
    try {
      const response = await fetch(`${BASE_URL}/v4/launchpads/${id}`);
      
      if (!response.ok) {
        throw new SpaceXApiError(
          `Failed to fetch launchpad: ${response.statusText}`,
          response.status
        );
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      if (error instanceof SpaceXApiError) {
        throw error;
      }
      throw new SpaceXApiError('Network error while fetching launchpad');
    }
  },

  /**
   * Fetch all launchpads from SpaceX API v4
   */
  async getAllLaunchpads(): Promise<Launchpad[]> {
    try {
      const response = await fetch(`${BASE_URL}/v4/launchpads`);
      
      if (!response.ok) {
        throw new SpaceXApiError(
          `Failed to fetch launchpads: ${response.statusText}`,
          response.status
        );
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      if (error instanceof SpaceXApiError) {
        throw error;
      }
      throw new SpaceXApiError('Network error while fetching launchpads');
    }
  },

  /**
   * Fetch launches with pagination support
   */
  async getLaunchesPaginated(
    page: number = 1,
    limit: number = 20
  ): Promise<{ launches: Launch[]; hasMore: boolean }> {
    try {
      const response = await fetch(`${BASE_URL}/v5/launches/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: {},
          options: {
            page,
            limit,
            sort: { date_unix: -1 }, // Sort by date descending (newest first)
          },
        }),
      });
      
      if (!response.ok) {
        throw new SpaceXApiError(
          `Failed to fetch launches: ${response.statusText}`,
          response.status
        );
      }
      
      const data = await response.json();
      return {
        launches: data.docs,
        hasMore: data.hasNextPage,
      };
    } catch (error) {
      if (error instanceof SpaceXApiError) {
        throw error;
      }
      throw new SpaceXApiError('Network error while fetching launches');
    }
  },
};

