import React, { useEffect, useContext } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { AuthProvider, AuthContext } from '../src/context/AuthContext';
import { ExpenseProvider } from '../src/context/ExpenseContext';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../src/theme/colors';

// This component acts as a gatekeeper to redirect users based on auth state
function RootLayoutNav() {
  const { user, isLoading } = useContext(AuthContext);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inDrawerGroup = segments[0] === '(drawer)';

    if (!user && !inAuthGroup) {
      // Redirect unauthenticated users to login
      router.replace('/(auth)/login');
    } else if (user && inAuthGroup) {
      // Redirect authenticated users to the main app drawer
      router.replace('/(drawer)');
    }
  }, [user, isLoading, segments]);

  if (isLoading) {
    return null; // Could show a loading splash wrapper here
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="expense/add" 
        options={{ 
          headerShown: true, 
          presentation: 'modal',
          title: 'Add Expense',
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
        }} 
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ExpenseProvider>
        <StatusBar style="light" backgroundColor={colors.background} />
        <RootLayoutNav />
      </ExpenseProvider>
    </AuthProvider>
  );
}
