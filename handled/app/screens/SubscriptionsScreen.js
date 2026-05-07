import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SubscriptionCard from '../components/SubscriptionCard';
import { subscriptions } from '../data/mockData';

const FILTERS = ['All', 'Unused (4)', 'Duplicate (2)', 'Keep (8)'];

const FILTER_MAP = {
  'All': null,
  'Unused (4)': 'unused',
  'Duplicate (2)': 'duplicate',
  'Keep (8)': 'keep',
};

export default function SubscriptionsScreen() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? subscriptions
    : subscriptions.filter(s => s.status === FILTER_MAP[activeFilter]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Your subscriptions</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Gmail scan: 3 days ago</Text>
        </View>
      </View>

      {/* Hero total */}
      <View style={styles.heroBox}>
        <Text style={styles.heroLabel}>Monthly total</Text>
        <Text style={styles.heroAmount}>$1,240<Text style={styles.heroSuffix}>/mo</Text></Text>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.progressLabel}>
          <Text style={styles.progressRed}>32% likely cuttable</Text>
          {' '}· ~$397/mo
        </Text>
      </View>

      {/* Filter pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterPill, activeFilter === f && styles.filterPillActive]}
            onPress={() => setActiveFilter(f)}
          >
            <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Subscription list */}
      <View style={styles.list}>
        {filtered.map((sub) => (
          <SubscriptionCard
            key={sub.id}
            name={sub.name}
            price={sub.price}
            meta={sub.meta}
            status={sub.status}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A18',
  },
  badge: {
    backgroundColor: '#F6F5F0',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    fontSize: 11,
    color: '#6B6B66',
    fontWeight: '500',
  },
  heroBox: {
    backgroundColor: '#F6F5F0',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  heroLabel: {
    fontSize: 13,
    color: '#6B6B66',
    marginBottom: 4,
  },
  heroAmount: {
    fontSize: 36,
    fontWeight: '800',
    color: '#1A1A18',
    marginBottom: 14,
  },
  heroSuffix: {
    fontSize: 18,
    fontWeight: '500',
    color: '#6B6B66',
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderRadius: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    width: '32%',
    height: '100%',
    backgroundColor: '#E24B4A',
    borderRadius: 4,
  },
  progressLabel: {
    fontSize: 13,
    color: '#6B6B66',
  },
  progressRed: {
    color: '#E24B4A',
    fontWeight: '600',
  },
  filterScroll: {
    marginBottom: 16,
    marginHorizontal: -20,
  },
  filterContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#F6F5F0',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterPillActive: {
    backgroundColor: '#1A1A18',
    borderColor: '#1A1A18',
  },
  filterText: {
    fontSize: 13,
    color: '#6B6B66',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  list: {},
});
