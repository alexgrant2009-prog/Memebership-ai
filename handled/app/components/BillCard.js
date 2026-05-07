import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

const URGENCY_COLORS = {
  high: '#E24B4A',
  medium: '#EF9F27',
  low: '#1D9E75',
};

export default function BillCard({ service, amount, dueDate, urgency = 'medium' }) {
  const [autoPay, setAutoPay] = useState(false);
  const borderColor = URGENCY_COLORS[urgency] || URGENCY_COLORS.medium;

  return (
    <View style={[styles.card, { borderLeftColor: borderColor }]}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.service}>{service}</Text>
          <Text style={styles.due}>Due {dueDate}</Text>
        </View>
        <Text style={styles.amount}>{amount}</Text>
      </View>
      <View style={styles.autoPayRow}>
        <Text style={styles.autoPayLabel}>Auto-pay</Text>
        <Switch
          value={autoPay}
          onValueChange={setAutoPay}
          trackColor={{ false: '#E0E0E0', true: '#1D9E75' }}
          thumbColor="#FFFFFF"
          style={styles.switch}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderLeftWidth: 4,
    padding: 14,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  info: {
    flex: 1,
  },
  service: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A18',
    marginBottom: 2,
  },
  due: {
    fontSize: 12,
    color: '#6B6B66',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A18',
  },
  autoPayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
    paddingTop: 8,
  },
  autoPayLabel: {
    fontSize: 12,
    color: '#6B6B66',
  },
  switch: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
  },
});
