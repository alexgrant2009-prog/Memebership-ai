import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { alerts } from '../data/mockData';

const DOT_COLORS = {
  amber: '#EF9F27',
  blue: '#378ADD',
  green: '#1D9E75',
};

function UrgentCard({ alert }) {
  return (
    <View style={styles.urgentCard}>
      <Text style={styles.urgentTitle}>{alert.title}</Text>
      <Text style={styles.urgentSubtitle}>{alert.subtitle}</Text>
      <View style={styles.urgentButtons}>
        <TouchableOpacity style={styles.urgentPrimary}>
          <Text style={styles.urgentPrimaryText}>{alert.primaryAction}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.urgentSecondary}>
          <Text style={styles.urgentSecondaryText}>{alert.secondaryAction}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function WeekCard({ alert }) {
  const dotColor = DOT_COLORS[alert.dot] || DOT_COLORS.blue;
  return (
    <View style={styles.weekCard}>
      <View style={[styles.weekDot, { backgroundColor: dotColor }]} />
      <View style={styles.weekText}>
        <Text style={styles.weekTitle}>{alert.title}</Text>
        <Text style={styles.weekSubtitle}>{alert.subtitle}</Text>
      </View>
    </View>
  );
}

export default function AlertsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Alerts</Text>
        <View style={styles.newBadge}>
          <Text style={styles.newBadgeText}>5 new</Text>
        </View>
      </View>

      {/* Urgent section */}
      <Text style={styles.sectionTitle}>Urgent</Text>
      {alerts.urgent.map((alert) => (
        <UrgentCard key={alert.id} alert={alert} />
      ))}

      {/* This week section */}
      <Text style={[styles.sectionTitle, styles.sectionTitleSpaced]}>This week</Text>
      {alerts.thisWeek.map((alert) => (
        <WeekCard key={alert.id} alert={alert} />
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A18',
  },
  newBadge: {
    backgroundColor: '#E24B4A',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  newBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A18',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionTitleSpaced: {
    marginTop: 24,
  },
  urgentCard: {
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E24B4A',
    backgroundColor: '#FFF8F8',
    padding: 16,
    marginBottom: 12,
  },
  urgentTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A18',
    marginBottom: 4,
  },
  urgentSubtitle: {
    fontSize: 13,
    color: '#6B6B66',
    marginBottom: 14,
    lineHeight: 18,
  },
  urgentButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  urgentPrimary: {
    backgroundColor: '#E24B4A',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  urgentPrimaryText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  urgentSecondary: {
    backgroundColor: 'rgba(226,75,74,0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  urgentSecondaryText: {
    color: '#E24B4A',
    fontSize: 13,
    fontWeight: '600',
  },
  weekCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    padding: 14,
    marginBottom: 8,
    gap: 12,
  },
  weekDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 3,
    flexShrink: 0,
  },
  weekText: {
    flex: 1,
  },
  weekTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A18',
    marginBottom: 2,
  },
  weekSubtitle: {
    fontSize: 12,
    color: '#6B6B66',
  },
});
