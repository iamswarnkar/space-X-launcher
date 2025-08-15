import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LaunchWithLaunchpad } from '../types/spacex';
import { formatDate, getLaunchStatus, truncateText } from '../utils/formatters';

interface LaunchItemProps {
  launch: LaunchWithLaunchpad;
  onPress: (launch: LaunchWithLaunchpad) => void;
}

const LaunchItem: React.FC<LaunchItemProps> = ({ launch, onPress }) => {
  const status = getLaunchStatus(launch);
  const hasImage = launch.links.patch.small;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(launch)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        {hasImage && launch.links.patch.small && (
          <Image
            source={{ uri: launch.links.patch.small }}
            style={styles.patchImage}
            resizeMode="contain"
          />
        )}
        
        <View style={[styles.textContainer, !hasImage && styles.textContainerFull]}>
          <View style={styles.header}>
            <Text style={styles.missionName} numberOfLines={1}>
              {launch.name}
            </Text>
            <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
              <Text style={styles.statusText}>{status.text}</Text>
            </View>
          </View>
          
          <Text style={styles.flightNumber}>Flight #{launch.flight_number}</Text>
          <Text style={styles.date}>{formatDate(launch.date_utc)}</Text>
          
          {launch.launchpadData && (
            <Text style={styles.launchpad} numberOfLines={1}>
              📍 {launch.launchpadData.full_name}
            </Text>
          )}
          
          {launch.details && (
            <Text style={styles.details} numberOfLines={2}>
              {truncateText(launch.details, 100)}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    padding: 16,
  },
  patchImage: {
    width: 60,
    height: 60,
    marginRight: 16,
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
  },
  textContainer: {
    flex: 1,
  },
  textContainerFull: {
    marginLeft: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  missionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  flightNumber: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  launchpad: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 8,
  },
  details: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
  },
});

export default LaunchItem;

