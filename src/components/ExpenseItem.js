import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

const ExpenseItem = ({ item, onPress, onLongPress }) => {
  const isPositive = item.amount < 0; // if we had income vs expense

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.7}
      onPress={() => onPress && onPress(item)}
      onLongPress={() => onLongPress && onLongPress(item)}
    >
      <View style={styles.iconContainer}>
        {/* Placeholder for real icons */}
        <Text style={styles.iconText}>{item.category?.charAt(0) || 'E'}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.date}>{formatDate(item.date)}</Text>
      </View>
      <View style={styles.amountContainer}>
        <Text style={[styles.amount, { color: isPositive ? colors.success : colors.danger }]}>
          {isPositive ? '+' : '-'} ${Math.abs(item.amount).toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// React.memo used to prevent unnecessary re-renders of list items (Exam requirement)
export default memo(ExpenseItem, (prevProps, nextProps) => {
  return prevProps.item.id === nextProps.item.id && 
         prevProps.item.amount === nextProps.item.amount;
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primary + '20', // 20% opacity
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  details: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  date: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  amountContainer: {
    marginLeft: 10,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
  }
});
