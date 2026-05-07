import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatBox({ value, label }) {
  return (
    <View style={styles.container}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F5F0',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A18',
    marginBottom: 2,
  },
  label: {
    fontSize: 12,
    color: '#6B6B66',
  },
});
