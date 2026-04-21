import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AuthContext } from '../../src/context/AuthContext';
import CustomButton from '../../src/components/CustomButton';
import { colors } from '../../src/theme/colors';

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      console.log('Error logging out', e);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.email?.charAt(0).toUpperCase() || 'U'}</Text>
        </View>
        <Text style={styles.emailText}>{user?.email || 'test@example.com'}</Text>
        
        <CustomButton 
          title="Sign Out" 
          onPress={handleLogout} 
          variant="danger" 
          style={styles.logoutButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.surface,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    color: colors.white,
    fontWeight: 'bold',
  },
  emailText: {
    color: colors.text,
    fontSize: 18,
    marginBottom: 24,
  },
  logoutButton: {
    marginTop: 'auto',
  }
});
