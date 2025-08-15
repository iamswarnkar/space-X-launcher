import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';
import { formatDateTime, getLaunchStatus } from '../utils/formatters';
import LaunchpadMap from '../components/LaunchpadMap';

type LaunchDetailsRouteProp = RouteProp<RootStackParamList, 'LaunchDetails'>;

const LaunchDetailsScreen = () => {
  const route = useRoute<LaunchDetailsRouteProp>();
  const { launch, launchpad } = route.params;
  const [activeTab, setActiveTab] = useState<'details' | 'map'>('details');

  const status = getLaunchStatus(launch);
  const hasImage = launch.links.patch.large || launch.links.patch.small;
  const imageUri = launch.links.patch.large || launch.links.patch.small;

  const handleLinkPress = async (url: string) => {
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.error('Failed to open link:', error);
    }
  };

  const renderTabButton = (tab: 'details' | 'map', title: string) => (
    <TouchableOpacity
      style={[styles.tabButton, activeTab === tab && styles.activeTabButton]}
      onPress={() => setActiveTab(tab)}
    >
      <Text
        style={[
          styles.tabButtonText,
          activeTab === tab && styles.activeTabButtonText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  const renderDetailsTab = () => (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      {/* Mission Patch */}
      {hasImage && imageUri && (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: imageUri }}
            style={styles.missionPatch}
            resizeMode="contain"
          />
        </View>
      )}

      {/* Basic Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mission Information</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Flight Number:</Text>
          <Text style={styles.infoValue}>#{launch.flight_number}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Launch Date:</Text>
          <Text style={styles.infoValue}>
            {formatDateTime(launch.date_utc)}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Status:</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
            <Text style={styles.statusText}>{status.text}</Text>
          </View>
        </View>
        {launch.upcoming && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Precision:</Text>
            <Text style={styles.infoValue}>{launch.date_precision}</Text>
          </View>
        )}
      </View>

      {/* Launchpad Info */}
      {launchpad && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Launchpad</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Name:</Text>
            <Text style={styles.infoValue}>{launchpad.full_name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Location:</Text>
            <Text style={styles.infoValue}>
              {launchpad.locality}, {launchpad.region}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Status:</Text>
            <Text style={styles.infoValue}>{launchpad.status}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Success Rate:</Text>
            <Text style={styles.infoValue}>
              {launchpad.launch_attempts > 0
                ? `${Math.round((launchpad.launch_successes / launchpad.launch_attempts) * 100)}%`
                : 'N/A'}{' '}
              ({launchpad.launch_successes}/{launchpad.launch_attempts})
            </Text>
          </View>
        </View>
      )}

      {/* Mission Details */}
      {launch.details && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mission Details</Text>
          <Text style={styles.description}>{launch.details}</Text>
        </View>
      )}

      {/* Links */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Links</Text>
        <View style={styles.linksContainer}>
          {launch.links.webcast && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => handleLinkPress(launch.links.webcast!)}
            >
              <Text style={styles.linkButtonText}>🎥 Watch Launch</Text>
            </TouchableOpacity>
          )}
          {launch.links.article && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => handleLinkPress(launch.links.article!)}
            >
              <Text style={styles.linkButtonText}>📰 Read Article</Text>
            </TouchableOpacity>
          )}
          {launch.links.wikipedia && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => handleLinkPress(launch.links.wikipedia!)}
            >
              <Text style={styles.linkButtonText}>📖 Wikipedia</Text>
            </TouchableOpacity>
          )}
          {launch.links.presskit && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => handleLinkPress(launch.links.presskit!)}
            >
              <Text style={styles.linkButtonText}>📋 Press Kit</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );

  const renderMapTab = () => (
    <View style={styles.tabContent}>
      {launchpad ? (
        <View style={styles.mapContainer}>
          <LaunchpadMap launchpad={launchpad} />
        </View>
      ) : (
        <View style={styles.noMapContainer}>
          <Text style={styles.noMapText}>No launchpad location available</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabContainer}>
        {renderTabButton('details', 'Details')}
        {renderTabButton('map', 'Map')}
      </View>

      {/* Tab Content */}
      {activeTab === 'details' ? renderDetailsTab() : renderMapTab()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    lineHeight: 30,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 20,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabButton: {
    borderBottomColor: '#007AFF',
  },
  tabButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666666',
  },
  activeTabButtonText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  tabContent: {
    flex: 1,
  },
  imageContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#f8f8f8',
  },
  missionPatch: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 16,
    color: '#666666',
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: '#1a1a1a',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  linksContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  linkButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 8,
  },
  linkButtonText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  mapContainer: {
    flex: 1,
    padding: 20,
  },
  noMapContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  noMapText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
});

export default LaunchDetailsScreen;
