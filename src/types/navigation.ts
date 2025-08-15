import { Launch, Launchpad } from './spacex';

export type RootStackParamList = {
  LaunchList: undefined;
  LaunchDetails: {
    launch: Launch;
    launchpad?: Launchpad;
  };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

