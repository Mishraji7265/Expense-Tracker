import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ExpenseContext } from '../../src/context/ExpenseContext';
import { fetchExchangeRates } from '../../src/services/api';
import ExpenseItem from '../../src/components/ExpenseItem';
import AnimatedChart from '../../src/components/AnimatedChart';
import { colors } from '../../src/theme/colors';

export default function DashboardScreen() {
  const { expenses, loading, totalExpenses, deleteExpense } = useContext(ExpenseContext);
  const [exchangeRate, setExchangeRate] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Demonstration of API Networking Exam Requirement
    const loadRates = async () => {
      const data = await fetchExchangeRates();
      if (data && data.rates) {
        setExchangeRate(data.rates.EUR);
      }
    };
    loadRates();
  }, []);

  const handleDelete = (item) => {
    Alert.alert(
      "Delete Expense",
      `Are you sure you want to delete '${item.title}' permanently?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive", 
          onPress: () => deleteExpense(item.id) 
        }
      ]
    );
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <AnimatedChart spent={totalExpenses} budget={500} />
      
      {exchangeRate && (
        <View style={styles.rateCard}>
          <Text style={styles.rateText}>USD to EUR: {exchangeRate}</Text>
        </View>
      )}

      <Text style={styles.sectionTitle}>Recent Transactions</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
      ) : (
        <FlatList
          data={expenses}
          keyExtractor={(item) => item.id} // FlatList Optimization
          renderItem={({ item }) => (
            <ExpenseItem 
              item={item} 
              onLongPress={handleDelete} 
            />
          )}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContent}
          initialNumToRender={10} // FlatList Optimization
          maxToRenderPerBatch={10} // FlatList Optimization
          windowSize={5} // FlatList Optimization
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<Text style={styles.emptyText}>No expenses yet. Add one!</Text>}
        />
      )}

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => router.push('/expense/add')}
        activeOpacity={0.8}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
  listContent: {
    padding: 16,
  },
  headerContainer: {
    marginBottom: 16,
  },
  rateCard: {
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 20,
    alignItems: 'center',
  },
  rateText: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  emptyText: {
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8, // Android shadow
  },
  fabIcon: {
    color: colors.white,
    fontSize: 32,
    marginTop: -2, // Optical alignment
  }
});
