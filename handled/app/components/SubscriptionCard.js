import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

const STATUS_CONFIG = {
  unused: { color: '#E24B4A', label: 'Unused', icon: 'x-circle' },
  duplicate: { color: '#EF9F27', label: 'Duplicate', icon: 'copy' },
  review: { color: '#EF9F27', label: 'Review', icon: 'eye' },
  keep: { color: '#1D9E75', label: 'Keep', icon: 'check-circle' },
};

export default function SubscriptionCard({ name, price, meta, status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.review;

  return (
    <View style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: config.color + '20' }]}>
        <Feather name={config.icon} size={18} color={config.color} />
      </View>
      <View style={styles.text}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.meta}>{price} · {meta}</Text>
      </View>
      <TouchableOpacity style={[styles.pill, { backgroundColor: config.color + '18' }]}>
        <Text style={[styles.pillText, { color: config.color }]}>{config.label}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    padding: 12,
    marginBottom: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  text: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A18',
    marginBottom: 2,
  },
  meta: {
    fontSize: 12,
    color: '#6B6B66',
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginLeft: 8,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
