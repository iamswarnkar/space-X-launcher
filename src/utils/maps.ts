import { Linking, Platform, Alert } from 'react-native';

export interface MapLocation {
  latitude: number;
  longitude: number;
  name?: string;
}

/**
 * Open native Maps app with directions to a specific location
 */
export const openMapsWithDirections = async (destination: MapLocation): Promise<void> => {
  const { latitude, longitude, name } = destination;
  const label = name ? encodeURIComponent(name) : 'Destination';

  try {
    if (Platform.OS === 'ios') {
      // Try Apple Maps first
      const appleMapsUrl = `maps://app?daddr=${latitude},${longitude}&dirflg=d`;
      const canOpenAppleMaps = await Linking.canOpenURL(appleMapsUrl);
      
      if (canOpenAppleMaps) {
        await Linking.openURL(appleMapsUrl);
        return;
      }
      
      // Fallback to Google Maps
      const googleMapsUrl = `https://maps.google.com/maps?daddr=${latitude},${longitude}&dirflg=d`;
      await Linking.openURL(googleMapsUrl);
    } else {
      // Android - try Google Maps app first
      const googleMapsAppUrl = `google.navigation:q=${latitude},${longitude}&mode=d`;
      const canOpenGoogleMaps = await Linking.canOpenURL(googleMapsAppUrl);
      
      if (canOpenGoogleMaps) {
        await Linking.openURL(googleMapsAppUrl);
        return;
      }
      
      // Fallback to web Google Maps
      const googleMapsWebUrl = `https://maps.google.com/maps?daddr=${latitude},${longitude}&dirflg=d`;
      await Linking.openURL(googleMapsWebUrl);
    }
  } catch (error) {
    console.error('Failed to open maps:', error);
    Alert.alert(
      'Unable to Open Maps',
      'Could not open the maps application. Please check if you have a maps app installed.',
      [{ text: 'OK' }]
    );
  }
};

/**
 * Open location in maps app (without directions)
 */
export const openLocationInMaps = async (location: MapLocation): Promise<void> => {
  const { latitude, longitude, name } = location;
  const label = name ? encodeURIComponent(name) : 'Location';

  try {
    if (Platform.OS === 'ios') {
      const appleMapsUrl = `maps://app?ll=${latitude},${longitude}&q=${label}`;
      const canOpenAppleMaps = await Linking.canOpenURL(appleMapsUrl);
      
      if (canOpenAppleMaps) {
        await Linking.openURL(appleMapsUrl);
        return;
      }
      
      const googleMapsUrl = `https://maps.google.com/maps?q=${latitude},${longitude}(${label})`;
      await Linking.openURL(googleMapsUrl);
    } else {
      const googleMapsUrl = `geo:${latitude},${longitude}?q=${latitude},${longitude}(${label})`;
      const canOpenGeoUrl = await Linking.canOpenURL(googleMapsUrl);
      
      if (canOpenGeoUrl) {
        await Linking.openURL(googleMapsUrl);
        return;
      }
      
      const googleMapsWebUrl = `https://maps.google.com/maps?q=${latitude},${longitude}(${label})`;
      await Linking.openURL(googleMapsWebUrl);
    }
  } catch (error) {
    console.error('Failed to open location in maps:', error);
    Alert.alert(
      'Unable to Open Maps',
      'Could not open the maps application.',
      [{ text: 'OK' }]
    );
  }
};

/**
 * Show options for opening maps
 */
export const showMapsOptions = (location: MapLocation): void => {
  const { name } = location;
  const locationName = name || 'this location';

  Alert.alert(
    'Open in Maps',
    `Choose how you'd like to view ${locationName}:`,
    [
      {
        text: 'Get Directions',
        onPress: () => openMapsWithDirections(location),
      },
      {
        text: 'View Location',
        onPress: () => openLocationInMaps(location),
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]
  );
};

