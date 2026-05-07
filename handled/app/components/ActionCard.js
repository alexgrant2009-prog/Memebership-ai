import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

const ACTION_COLORS = {
  cancel: '#E24B4A',
  call: '#378ADD',
  review: '#EF9F27',
  default: '#1D9E75',
};

export default function ActionCard({ icon, title, subtitle, actionLabel, actionType }) {
  const color = ACTION_COLORS[actionType] || ACTION_COLORS.default;

  return (
    <View style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: color + '18' }]}>
        <Feather name={icon} size={18} color={color} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <TouchableOpacity style={[styles.pill, { backgroundColor: color + '18' }]}>
        <Text style={[styles.pillText, { color }]}>{actionLabel}</Text>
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
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  text: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A18',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#6B6B66',
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 8,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
