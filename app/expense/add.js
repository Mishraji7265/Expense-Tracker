import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ExpenseContext } from '../../src/context/ExpenseContext';
import CustomInput from '../../src/components/CustomInput';
import CustomButton from '../../src/components/CustomButton';
import { colors } from '../../src/theme/colors';

export default function AddExpenseScreen() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState({});
  const { addExpense } = useContext(ExpenseContext);
  const router = useRouter();

  const validate = () => {
    let valid = true;
    let errs = {};
    if (!title.trim()) { errs.title = 'Title is required'; valid = false; }
    if (!amount || isNaN(amount) || Number(amount) <= 0) { 
      errs.amount = 'Valid amount is required'; 
      valid = false; 
    }
    if (!category.trim()) { errs.category = 'Category is required'; valid = false; }
    setErrors(errs);
    return valid;
  };

  const handleSave = () => {
    if (!validate()) return;

    addExpense({
      title,
      amount: parseFloat(amount),
      category
    });

    Alert.alert("Success", "Expense added correctly!", [
      { text: "OK", onPress: () => router.back() }
    ]);
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView 
        contentContainerStyle={styles.container} 
        keyboardShouldPersistTaps="always"
        style={{ backgroundColor: colors.background }}
      >
        <View style={styles.card}>
          <Text style={styles.heading}>New Transaction</Text>

          <CustomInput 
            label="Title"
            placeholder="e.g., Grocery Shopping"
            value={title}
            onChangeText={setTitle}
            error={errors.title}
          />

          <CustomInput 
            label="Amount ($)"
            placeholder="0.00"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            error={errors.amount}
          />

          <CustomInput 
            label="Category"
            placeholder="e.g., Food, Transport"
            value={category}
            onChangeText={setCategory}
            error={errors.category}
          />

          <CustomButton 
            title="Save Expense" 
            onPress={handleSave} 
            style={styles.submitBtn}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexGrow: 1,
  },
  card: {
    backgroundColor: colors.surface,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 24,
  },
  submitBtn: {
    marginTop: 20,
  }
});
