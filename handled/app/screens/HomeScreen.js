import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ActionCard from '../components/ActionCard';
import StatBox from '../components/StatBox';
import { actionItems } from '../data/mockData';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning, Alex</Text>
        <Text style={styles.subtitle}>3 things need attention</Text>
      </View>

      {/* Hero savings card */}
      <LinearGradient
        colors={['#1D9E75', '#16835f']}
        style={styles.heroCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.heroLabel}>Saved this month</Text>
        <Text style={styles.heroAmount}>$427</Text>
        <Text style={styles.heroSub}>From cancellations &amp; negotiated bills</Text>
      </LinearGradient>

      {/* Mini stats */}
      <View style={styles.statsRow}>
        <StatBox value="$1,240" label="Monthly spend" />
        <StatBox value="4" label="Flagged" />
      </View>

      {/* Today's actions */}
      <Text style={styles.sectionTitle}>Today's actions</Text>
      {actionItems.map((item) => (
        <ActionCard
          key={item.id}
          icon={item.icon}
          title={item.title}
          subtitle={item.subtitle}
          actionLabel={item.actionLabel}
          actionType={item.actionType}
        />
      ))}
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
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A18',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B6B66',
  },
  heroCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 14,
  },
  heroLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 6,
    fontWeight: '500',
  },
  heroAmount: {
    fontSize: 48,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  heroSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 24,
    marginHorizontal: -4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A18',
    marginBottom: 12,
  },
});
