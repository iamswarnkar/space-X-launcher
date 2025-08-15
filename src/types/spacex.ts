export interface Launch {
  id: string;
  name: string;
  flight_number: number;
  date_utc: string;
  date_unix: number;
  date_local: string;
  date_precision: string;
  upcoming: boolean;
  success: boolean | null;
  details: string | null;
  launchpad: string;
  rocket: string;
  crew: string[];
  ships: string[];
  capsules: string[];
  payloads: string[];
  links: {
    patch: {
      small: string | null;
      large: string | null;
    };
    reddit: {
      campaign: string | null;
      launch: string | null;
      media: string | null;
      recovery: string | null;
    };
    flickr: {
      small: string[];
      original: string[];
    };
    presskit: string | null;
    webcast: string | null;
    youtube_id: string | null;
    article: string | null;
    wikipedia: string | null;
  };
  static_fire_date_utc: string | null;
  static_fire_date_unix: number | null;
  tdb: boolean;
  net: boolean;
  window: number;
  failures: any[];
  cores: {
    core: string;
    flight: number;
    gridfins: boolean;
    legs: boolean;
    reused: boolean;
    landing_attempt: boolean;
    landing_success: boolean | null;
    landing_type: string | null;
    landpad: string | null;
  }[];
  auto_update: boolean;
  fairings: any;
}

export interface Launchpad {
  id: string;
  name: string;
  full_name: string;
  status: 'active' | 'inactive' | 'unknown' | 'retired' | 'lost' | 'under construction';
  locality: string;
  region: string;
  timezone: string;
  latitude: number;
  longitude: number;
  launch_attempts: number;
  launch_successes: number;
  rockets: string[];
  launches: string[];
}

export interface LaunchWithLaunchpad extends Launch {
  launchpadData?: Launchpad;
}

