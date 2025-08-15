import React from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { LaunchWithLaunchpad } from '../types/spacex';
import { useLaunches } from '../hooks/useLaunches';
import LaunchItem from '../components/LaunchItem';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';

type LaunchListNavigationProp = StackNavigationProp<
  RootStackParamList,
  'LaunchList'
>;

const LaunchListScreen = () => {
  const navigation = useNavigation<LaunchListNavigationProp>();
  const {
    filteredLaunches,
    loading,
    error,
    refreshing,
    hasMore,
    searchQuery,
    refresh,
    loadMore,
    setSearchQuery,
    clearError,
  } = useLaunches();

  const handleLaunchPress = (launch: LaunchWithLaunchpad) => {
    navigation.navigate('LaunchDetails', {
      launch,
      launchpad: launch.launchpadData,
    });
  };

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      loadMore();
    }
  };

  const handleRetry = () => {
    clearError();
    refresh();
  };

  const renderLaunchItem = ({ item }: { item: LaunchWithLaunchpad }) => (
    <LaunchItem launch={item} onPress={handleLaunchPress} />
  );

  const renderFooter = () => {
    if (!hasMore) {
      return (
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>No more launches to load</Text>
        </View>
      );
    }

    if (loading && filteredLaunches.length > 0) {
      return (
        <View style={styles.footerContainer}>
          <LoadingSpinner message="Loading more launches..." size="small" />
        </View>
      );
    }

    return null;
  };

  const renderEmptyState = () => {
    if (loading) {
      return null;
    }

    if (error) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>Unable to load launches</Text>
          <Text style={styles.emptyMessage}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (searchQuery && filteredLaunches.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No launches found</Text>
          <Text style={styles.emptyMessage}>
            Try adjusting your search terms
          </Text>
        </View>
      );
    }

    if (filteredLaunches.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No launches available</Text>
          <Text style={styles.emptyMessage}>
            Pull down to refresh and try again
          </Text>
        </View>
      );
    }

    return null;
  };

  if (loading && filteredLaunches.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <LoadingSpinner message="Loading SpaceX launches..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search launches, missions, or launchpads..."
      />

      <FlatList
        data={filteredLaunches}
        renderItem={renderLaunchItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor="#007AFF"
            colors={['#007AFF']}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
        getItemLayout={(data, index) => ({
          length: 140,
          offset: 140 * index,
          index,
        })}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  listContainer: {
    paddingBottom: 20,
  },
  footerContainer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default LaunchListScreen;
